export {
  loadOntology,
  loadRules,
  type OntologyDecl,
  type RuleDecl,
  type RulesDecl,
  type RuleDefaults,
} from './loaders.js'
export {
  loadOntologyFiles,
  clearOntologyFilesCache,
  type OntologyFile,
  type OntologyDoc,
  type OntologyPack,
  type LoadOntologyFilesOptions,
} from './load-ontology-files.js'
// An app's compiled functions modules and its JSON rule store, read from disk. The grouping and
// later-wins merge they share are pure and live in the core (`groupRulesByType`, `overrideLast`…).
export { loadFunctions, loadRuleStore } from './load-functions.js'
