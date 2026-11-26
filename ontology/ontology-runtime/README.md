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
