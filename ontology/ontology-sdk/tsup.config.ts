import { defineConfig } from 'tsup'

export default defineConfig({
  // The pure part (concepts, value checks, typed input) is @dqa-ai-solutions/core-runtime; this
  // package is the engine over a store, so it has one entry and stays on the server.
  entry: { index: 'src/index.ts' },
  format: ['esm'],
  dts: true,
  clean: true,
  sourcemap: false,
  target: 'es2022',
  // Backend libs are peer/optional — never inline them into the bundle; the core is a peer too.
  external: ['pg', '@qdrant/js-client-rest', 'neo4j-driver', /^@dqa-ai-solutions\/core-runtime/],
})
