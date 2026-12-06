// PV-657: the English catalog is well formed, and every message the UI asks for exists.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadI18n } = require('./i18n-loader.cjs');

const SRC = path.join(__dirname, '../src');
const { en } = (() => {
  // en.ts through the same transpile the other tests use.
  const ts = require('typescript');
  const vm = require('node:vm');
  const source = fs.readFileSync(path.join(SRC, 'i18n/en.ts'), 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
  const module = { exports: {} };
  vm.runInNewContext(compiled.outputText, { module, exports: module.exports });
  return module.exports;
})();

test('every English message is a non-empty string with word-named slots', () => {
  const entries = Object.entries(en);
  assert.ok(entries.length > 1);
  for (const [key, value] of entries) {
    assert.match(key, /^[a-z][A-Za-z0-9]*(\.[A-Za-z0-9]+)+$|^language\.label$/, `key ${key}`);
    assert.equal(typeof value, 'string', key);
    assert.ok(value.trim().length > 0, `${key} is empty`);
    for (const [, slot] of value.matchAll(/\{([^}]*)\}/g)) {
      assert.match(slot, /^\w+$/, `${key} has a slot {${slot}} that is not a word`);
    }
  }
});

test('plural messages come in one/other pairs', () => {
  for (const key of Object.keys(en)) {
    const form = key.match(/\.(one|few|many|other)$/)?.[1];
    if (form) assert.ok(`${key.slice(0, -form.length)}other` in en, `${key} has no .other form`);
  }
});

function sources() {
  const files = [path.join(SRC, 'popup.ts')];
  for (const dir of ['ui', 'pv']) {
    for (const name of fs.readdirSync(path.join(SRC, dir))) if (name.endsWith('.ts')) files.push(path.join(SRC, dir, name));
  }
  return files;
}

test('every message key used in the popup, library and pv code exists in en.ts', () => {
  let used = 0;
  for (const file of sources()) {
    const text = fs.readFileSync(file, 'utf8');
    // t("key"), tParts("key", ...), and the one:/other: keys handed to plural().
    const patterns = [/\b(?:t|tParts)\(\s*["']([^"']+)["']/g, /\b(?:zero|one|two|few|many|other):\s*["']([^"']+)["']/g];
    for (const pattern of patterns) {
      for (const [, key] of text.matchAll(pattern)) {
        used++;
        assert.ok(Object.prototype.hasOwnProperty.call(en, key), `${path.relative(SRC, file)} uses missing key "${key}"`);
      }
    }
  }
  assert.ok(used > 100, `found ${used} keys in use`);
});

test('t() fills slots and keeps English prices as written', () => {
  const { t, formatUsd, plural } = loadI18n();
  assert.equal(t('popup.done.makePermanent', { price: formatUsd(99) }), 'Make permanent for $0.99');
  assert.equal(formatUsd(1234), '$12.34');
  assert.equal(plural(1, { one: 'popup.idle.capturesLeft.one', other: 'popup.idle.capturesLeft.other' }), '1 capture left');
  assert.equal(plural(3, { one: 'popup.idle.capturesLeft.one', other: 'popup.idle.capturesLeft.other' }), '3 captures left');
});
