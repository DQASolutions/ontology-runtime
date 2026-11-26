// @dqa-ai-solutions/ontology-runtime — the ontology on a server, in one import: `createOntology` and
// the write gate, the storage adapters (memory, filesystem, Postgres, Neo4j, Qdrant) and file
// stores, the loaders that read packs, functions and rule stores from disk, governance, and the
// rule registry. It re-exports @dqa-ai-solutions/core-runtime, so a backend has the whole ontology
// from this one name; a screen imports the core alone and never meets a driver.
export * from '@dqa-ai-solutions/ontology-sdk'
export * from '@dqa-ai-solutions/ontology-loader'
export * from '@dqa-ai-solutions/ontology-storage'
export * from '@dqa-ai-solutions/ontology-governance'
export * from '@dqa-ai-solutions/module-rule-registry'
// The core again, at this entry: the sdk re-exports it from inside, and a bundler turns a star
// re-export of an external package that sits in a nested module into a runtime copy — the named
// imports would not exist in the sealed package.
export * from '@dqa-ai-solutions/core-runtime'
