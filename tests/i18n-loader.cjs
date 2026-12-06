// PV-657: the real message catalog and t() for tests that run src/*.ts in a vm
// sandbox, transpiled the same way the tests transpile the modules they check.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

function load(file, requireFn) {
  const source = fs.readFileSync(path.join(__dirname, '../src/i18n', file), 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
  const module = { exports: {} };
  vm.runInNewContext(compiled.outputText, { module, exports: module.exports, require: requireFn });
  return module.exports;
}

let cached;
/** src/i18n/index.ts with src/i18n/en.ts, in English. */
function loadI18n() {
  if (!cached) {
    const en = load('en.ts', () => ({}));
    cached = load('index.ts', name => (name === './en' ? en : {}));
  }
  return cached;
}

/** The stub for "./i18n/detect": English, with no network. */
const detectStub = { detectLanguage: async () => 'en' };

module.exports = { loadI18n, detectStub };
