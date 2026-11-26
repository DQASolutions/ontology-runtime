// Package entry / composition root. Consumers import the API + the concrete
// adapter(s) they choose, then wire them via createOntology({ adapter, ... }).

// Public API (Layer 3)
export { Ontology, createOntology, type OntologyDeps, type ContextOpts } from './api/index.js'

// Everything pure — concepts, value checks, rules, schema surface, ports — is the shared core,
// re-exported here so a backend has the whole ontology from one name.
export * from '@dqa-ai-solutions/core-runtime'

export type { MigrateOptions } from './api/ontology.js'


export { NullEventStore } from './adapters/event-store/null-event-store.js'
export { InMemoryEventStore } from './adapters/event-store/in-memory-event-store.js'
export { PostgresEventStore } from './adapters/event-store/postgres-event-store.js'


export { idFor, uuidv5 } from './shared/deterministic-id.js'

// Operator surface — flat SQL views generated from the ontology, so an
// administrator can read the store with plain SQL instead of jsonb operators.
export {
  buildViewsDDL,
  buildViewsSQL,
  type BuildViewsOptions,
} from './adapters/postgres/views.js'

// v1 adapters
export { InMemoryAdapter } from './adapters/in-memory/in-memory-adapter.js'
export { PostgresAdapter, type PostgresAdapterOptions } from './adapters/postgres/postgres-adapter.js'
// Native relational storage — same contract, real tables instead of jsonb.
export {
  NativeTableAdapter,
  type NativeTableAdapterOptions,
} from './adapters/postgres/native-table-adapter.js'
export {
  buildNativeDDL,
  linkPlacement,
  tableFor,
  joinTableFor,
  fkColumnFor,
  type BuildNativeDDLOptions,
} from './adapters/postgres/native-ddl.js'
export { buildNativeViewsSQL } from './adapters/postgres/native-views.js'
export { QdrantVectorAdapter, type QdrantAdapterOptions } from './adapters/qdrant/qdrant-adapter.js'
export { FilesystemAdapter } from './adapters/filesystem/filesystem-adapter.js'
export { Neo4jAdapter, type Neo4jAdapterOptions } from './adapters/neo4j/neo4j-adapter.js'

// FileStore adapters — a directory for a single node, an S3-compatible object
// store (MinIO/Ceph/AWS) for every other case. Neither needs a peer dependency.
export { LocalFileStore, type LocalFileStoreOptions } from './adapters/local-files/local-file-store.js'
export { S3FileStore, type S3FileStoreOptions } from './adapters/s3/s3-file-store.js'
