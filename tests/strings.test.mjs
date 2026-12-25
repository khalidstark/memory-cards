import test from 'node:test';
import assert from 'node:assert/strict';
import { STRINGS } from '../js/i18n.js';

test('English and Arabic define exactly the same UI string keys', () => {
  assert.deepEqual(Object.keys(STRINGS.ar).sort(), Object.keys(STRINGS.en).sort());
});

test('every UI string is non-empty', () => {
  for (const [lang, table] of Object.entries(STRINGS)) {
    for (const [key, value] of Object.entries(table)) {
      assert.ok(typeof value === 'string' && value.trim(), `${lang}.${key} is empty`);
    }
  }
});

test('text direction matches the language', () => {
  assert.equal(STRINGS.en.dir, 'ltr');
  assert.equal(STRINGS.ar.dir, 'rtl');
});
