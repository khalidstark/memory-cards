import test from 'node:test';
import assert from 'node:assert/strict';
import { applyLang, STRINGS } from '../js/i18n.js';

function stubDocument(groups) {
  const documentElement = { lang: '', dir: '' };
  globalThis.document = {
    documentElement,
    querySelectorAll(selector) {
      return groups[selector] || [];
    },
  };
  return documentElement;
}

test.afterEach(() => {
  delete globalThis.document;
});

test('applyLang sets the page language and direction', () => {
  const root = stubDocument({});
  applyLang('ar');
  assert.equal(root.lang, 'ar');
  assert.equal(root.dir, STRINGS.ar.dir);
});

test('applyLang fills text, href and placeholder from the string table', () => {
  const key = Object.keys(STRINGS.en).find((k) => k !== 'dir');
  const text = { dataset: { i18n: key }, textContent: '' };
  const link = { dataset: { i18nHref: key }, href: '' };
  const input = { dataset: { i18nPlaceholder: key }, placeholder: '' };
  stubDocument({
    '[data-i18n]': [text],
    '[data-i18n-href]': [link],
    '[data-i18n-placeholder]': [input],
  });
  applyLang('en');
  assert.equal(text.textContent, STRINGS.en[key]);
  assert.equal(link.href, STRINGS.en[key]);
  assert.equal(input.placeholder, STRINGS.en[key]);
});

test('applyLang leaves elements with an unknown key untouched', () => {
  const text = { dataset: { i18n: 'noSuchKey' }, textContent: 'keep me' };
  stubDocument({ '[data-i18n]': [text] });
  applyLang('en');
  assert.equal(text.textContent, 'keep me');
});
