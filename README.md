# @dqa-ai-solutions/ontology-runtime

The ontology on a server: `createOntology` and its write gate, the storage adapters (memory,
filesystem, Postgres, native tables, Neo4j, Qdrant) and file stores (local, S3-compatible), the loaders
that read ontology packs, functions and rule stores from disk, the storage builders, governance, and
the rule registry. Stands on `@dqa-ai-solutions/core-runtime` and re-exports it, so a backend has the
whole ontology from this one name.

```bash
npm i @dqa-ai-solutions/core-runtime @dqa-ai-solutions/ontology-runtime
```

| Import | What |
|---|---|
| `@dqa-ai-solutions/ontology-runtime` | everything in `core-runtime`, plus `createOntology`, adapters, `loadOntology`/`loadRules`/`loadOntologyFiles`/`loadFunctions`/`loadRuleStore`, `buildStorage`/`buildFileStore`, governance, rule registry |
| `@dqa-ai-solutions/ontology-runtime/rule-registry/migrations/*` | SQL migrations for the rule registry's own Postgres schema |

Database drivers are optional peers, loaded only when an adapter needs them: `neo4j-driver`,
`@qdrant/js-client-rest`. `pg` is installed with the package.

Server only. ES modules only.

## This repository

The source of `@dqa-ai-solutions/ontology-runtime`. One package is published; the others are its parts and are bundled into it.

| Folder | | |
|---|---|---|
| `ontology/module-rule-registry` | inside | Rule governance: scope (firm/client) + template + versioning + subscription; resolve(client, asOf) → merged rule-set + run manifest |
| `ontology/ontology-governance` | inside | Governance binding over @dqa-ai-solutions/ontology-sdk: an interceptor chain (RBAC · audit · provenance) wrapping the single write door (applyAction). |
| `ontology/ontology-loader` | inside | Ontology pack loaders: ontology.yaml / rules.yaml declarations → Ontology Port registrations, and the multi-file ontology loader |
| `ontology/ontology-runtime` | **published** | The ontology on a server: createOntology and the write gate, storage adapters and file stores, loaders that read packs, functions and rule stores from disk, governance, the rule registry |
| `ontology/ontology-sdk` | inside | Backend-agnostic TypeScript ontology SDK — entity / relationship / rule / traversal / provenance over a StorageAdapter |
| `ontology/ontology-storage` | inside | Storage and file-store builders from an app manifest (memory · filesystem · postgres · neo4j; local · s3). |

Examples, each installing only published names: `examples/accounting-audit`.

Companion repositories: [core-runtime](https://github.com/DQASolutions/core-runtime) · [app-runtime](https://github.com/DQASolutions/app-runtime) · [ui-runtime](https://github.com/DQASolutions/ui-runtime) · [agent-runtime](https://github.com/DQASolutions/agent-runtime).

## Build from source

```sh
npm install
npm run build
npm test
npm run lint
```

This repository builds against the published `@dqa-ai-solutions/core-runtime`, installed from the registry as dev dependencies.

## License

Apache License 2.0 — see [LICENSE](LICENSE) and [NOTICE](NOTICE).
