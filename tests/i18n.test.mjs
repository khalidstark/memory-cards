import test from 'node:test';
import assert from 'node:assert/strict';
import { pick, hasText } from '../js/i18n.js';

test('pick returns a plain string unchanged', () => {
  assert.equal(pick('hello', 'ar'), 'hello');
});

test('pick returns an empty string for null or undefined', () => {
  assert.equal(pick(null, 'en'), '');
  assert.equal(pick(undefined, 'ar'), '');
});

test('pick chooses the requested language', () => {
  assert.equal(pick({ en: 'Hi', ar: 'أهلا' }, 'ar'), 'أهلا');
  assert.equal(pick({ en: 'Hi', ar: 'أهلا' }, 'en'), 'Hi');
});

test('pick falls back to the other language when one is missing or empty', () => {
  assert.equal(pick({ en: 'Hi' }, 'ar'), 'Hi');
  assert.equal(pick({ en: '', ar: 'أهلا' }, 'en'), 'أهلا');
  assert.equal(pick({}, 'en'), '');
});

test('hasText is true when either language has non-blank text', () => {
  assert.equal(hasText({ en: 'Hi' }), true);
  assert.equal(hasText({ en: '', ar: 'أهلا' }), true);
});

test('hasText is false for blank, missing or non-string values', () => {
  assert.equal(hasText({ en: '  ', ar: '' }), false);
  assert.equal(hasText({ en: 5 }), false);
  assert.equal(hasText(undefined), false);
});
