// PV-658: every translation keeps the English message's {slots}, carries no em dash, and its
// _locales file has the English keys within the Chrome Web Store limits.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');

const SRC = path.join(__dirname, '../src/i18n');
const LOCALES = path.join(__dirname, '../static/_locales');
const LANGS = { es: ['es', 'es'], 'pt-BR': ['ptBR', 'pt_BR'], de: ['de', 'de'], fr: ['fr', 'fr'], it: ['it', 'it'], pl: ['pl', 'pl'] };

function load(file) {
  const source = fs.readFileSync(path.join(SRC, file), 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
  const module = { exports: {} };
  vm.runInNewContext(compiled.outputText, { module, exports: module.exports, require: () => ({}) });
  return module.exports;
}

const { en } = load('en.ts');
const slots = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
const enLocale = JSON.parse(fs.readFileSync(path.join(LOCALES, 'en/messages.json'), 'utf8'));

for (const [code, [ident, dir]] of Object.entries(LANGS)) {
  test(`${code}: the same messages and slots as English, without em dashes`, () => {
    const messages = load(`${code}.ts`)[ident];
    assert.deepEqual(Object.keys(messages), Object.keys(en));
    for (const [key, english] of Object.entries(en)) {
      const text = messages[key];
      assert.ok(typeof text === 'string' && text.trim(), `${code} ${key} is empty`);
      assert.deepEqual(slots(text), slots(english), `${code} ${key} changed its slots`);
      assert.ok(!text.includes('—'), `${code} ${key} has an em dash`);
    }
  });

  test(`${code}: the Store name and description, within the Store's limits`, () => {
    const locale = JSON.parse(fs.readFileSync(path.join(LOCALES, dir, 'messages.json'), 'utf8'));
    assert.deepEqual(Object.keys(locale).sort(), Object.keys(enLocale).sort());
    assert.ok(locale.appName.message.length <= 75, `${code} appName too long`);
    assert.ok(locale.appDesc.message.length <= 132, `${code} appDesc too long`);
    assert.match(locale.appName.message, /Permavault/);
  });
}
