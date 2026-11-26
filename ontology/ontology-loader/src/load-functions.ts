// Load an app's COMPILED functions modules and bind them into the ontology.
//
// Decision A: apps ship compiled `.js` (authors write `.ts`, `tsc` builds, the
// kernel `import()`s the `.js`) — no runtime TS loader, consistent with how the
// example apps already build. This imports every `<dir>/*.js`, collects the
// FnSpecs each module exports (`collectSpecs`), binds compute/action bodies via
// the SDK SPI (`defineFunctionImpl` / `defineActionImpl`, per `ctx` tenant), and
// returns the rules grouped by entity type for the `check` step.
//
// LAYERING (the overlay seam): `loadFunctions` accepts MANY dirs — a base layer
// plus optional overlays (e.g. an industry app). Dirs load in order; a later
// layer OVERRIDES an earlier one by rule `id` (and compute/action `name`). This
// is how an industry overlay ADDS rules or REPLACES a base rule without forking
// the base — no kernel/base change needed. (Disable a base rule = override it
// with a no-op predicate.) A single dir (string) is the back-compatible default.

import fs from 'fs-extra'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import type { Ontology, Ctx } from '@dqa-ai-solutions/ontology-sdk'
import {
  collectSpecs, groupRulesByType, overrideLast, ruleFromIR, assertRuleIRSchema,
  type CollectedSpecs, type RuleSpec, type RuleIR, type RuleRuntime, type RulesByType,
} from '@dqa-ai-solutions/core-runtime'

/**
 * Import + bind an app's functions across one or more layer dirs. Returns the
 * rules-by-type map (empty when no dir exists). Compute/Action bodies are bound
 * into `ontology` for `ctx.tenantId`; rules are returned (the kernel sweeps them
 * in the check step). Later dirs override earlier by id/name (see file header).
 */
export async function loadFunctions(ontology: Ontology, functionsDirs: string | string[], ctx: Ctx): Promise<RulesByType> {
  const dirs = Array.isArray(functionsDirs) ? functionsDirs : [functionsDirs]
  const collected: CollectedSpecs = { computes: [], actions: [], rulesByType: {} }
  for (const dir of dirs) {
    if (!(await fs.pathExists(dir))) continue
    const files = (await fs.readdir(dir)).filter((f) => f.endsWith('.js')).sort()
    for (const f of files) {
      const mod = (await import(pathToFileURL(path.join(dir, f)).href)) as Record<string, unknown>
      collectSpecs(mod, collected)
    }
  }
  const merged = overrideLast(collected)
  for (const c of merged.computes) {
    await ontology.defineFunctionImpl({ def: { name: c.name }, body: c.body }, ctx)
  }
  for (const a of merged.actions) {
    await ontology.defineActionImpl({ def: { name: a.name }, guard: a.guard, effect: a.effect }, ctx)
  }
  return merged.rulesByType
}

/**
 * Runtime LOAD+BUILD path for rules-as-DATA. Reads a directory (or layers) of
 * JSON rule files — each a {@link RuleIR} or an array of them — compiles each via
 * `ruleFromIR`, and groups them by entity type for the `check` sweep. This is what
 * makes a persisted JSON rule store (rules a user authored + an expert approved)
 * actually RUN: no TypeScript per rule, same sweep as `functions/*.js` rules.
 *
 * Only `active` rules run — a rule with `status` set to anything other than
 * 'active' (draft/pending-review/deprecated) is skipped, so the same store can
 * hold in-flight drafts. Later dirs override earlier by `id` (overlay semantics).
 * `computes` (optional) exposes named macros to `call` nodes.
 */
export async function loadRuleStore(ruleDirs: string | string[], rt: RuleRuntime = {}): Promise<RulesByType> {
  const dirs = Array.isArray(ruleDirs) ? ruleDirs : [ruleDirs]
  const specs: RuleSpec[] = []
  for (const dir of dirs) {
    if (!(await fs.pathExists(dir))) continue
    // `_`/`.`-prefixed files are meta (schema, notes) — not rules. Skip them.
    const files = (await fs.readdir(dir)).filter((f) => f.endsWith('.json') && !f.startsWith('_') && !f.startsWith('.')).sort()
    for (const f of files) {
      const raw = (await fs.readJson(path.join(dir, f))) as RuleIR | RuleIR[]
      const list = Array.isArray(raw) ? raw : [raw]
      // FIXED-schema gate FIRST — a malformed store fails loud at load with file
      // context, never silently dropping a rule or blowing up mid check-sweep.
      list.forEach((ir, i) => assertRuleIRSchema(ir, `${f}[${i}]${ir && typeof ir === 'object' && 'id' in ir ? ` id=${(ir as RuleIR).id}` : ''}`))
      for (const ir of list) {
        if (ir.status && ir.status !== 'active') continue
        specs.push(ruleFromIR(ir, rt))
      }
    }
  }
  return groupRulesByType(specs)
}
