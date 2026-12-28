import test from 'node:test';
import assert from 'node:assert/strict';
import { getLang } from '../js/i18n.js';

function stubBrowser({ search = '', stored = null, language = 'en-US', storageThrows = false } = {}) {
  globalThis.location = { search };
  Object.defineProperty(globalThis, 'navigator', { value: { language }, configurable: true, writable: true });
  globalThis.localStorage = {
    getItem() {
      if (storageThrows) throw new Error('blocked');
      return stored;
    },
  };
}

test.afterEach(() => {
  delete globalThis.location;
  delete globalThis.localStorage;
  Object.defineProperty(globalThis, 'navigator', { value: undefined, configurable: true });
});

test('getLang prefers the ?lang= URL parameter', () => {
  stubBrowser({ search: '?lang=ar', stored: 'en', language: 'en-US' });
  assert.equal(getLang(), 'ar');
});

test('getLang ignores an unsupported ?lang= value and uses the stored choice', () => {
  stubBrowser({ search: '?lang=fr', stored: 'ar' });
  assert.equal(getLang(), 'ar');
});

test('getLang falls back to the browser language', () => {
  stubBrowser({ language: 'ar-EG' });
  assert.equal(getLang(), 'ar');
  stubBrowser({ language: 'de-DE' });
  assert.equal(getLang(), 'en');
});

test('getLang still works when storage is blocked', () => {
  stubBrowser({ storageThrows: true, language: 'ar' });
  assert.equal(getLang(), 'ar');
});

test('getLang prefers a stored choice over the browser language', () => {
  stubBrowser({ stored: 'en', language: 'ar-EG' });
  assert.equal(getLang(), 'en');
  stubBrowser({ stored: 'ar', language: 'en-US' });
  assert.equal(getLang(), 'ar');
});

test('getLang ignores an unsupported stored value', () => {
  stubBrowser({ stored: 'fr', language: 'ar' });
  assert.equal(getLang(), 'ar');
});
