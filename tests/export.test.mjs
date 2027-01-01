import test from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../js/export.js';

test('slugify joins words with dashes', () => {
  assert.equal(slugify('  Lina  Ahmed '), 'Lina-Ahmed');
});

test('slugify keeps Arabic letters and drops punctuation', () => {
  assert.equal(slugify('بيشو!'), 'بيشو');
  assert.equal(slugify('a/b\\c.d'), 'abcd');
});

test('slugify falls back to "card" when nothing usable is left', () => {
  assert.equal(slugify('???'), 'card');
  assert.equal(slugify(''), 'card');
});

test('slugify keeps digits and existing dashes', () => {
  assert.equal(slugify('Ali-2 Hassan'), 'Ali-2-Hassan');
});

test('slugify caps the length at 40 characters', () => {
  assert.equal(slugify('x'.repeat(100)).length, 40);
});

import { isIOS } from '../js/export.js';

function withNavigator(nav, fn) {
  const desc = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.defineProperty(globalThis, 'navigator', { value: nav, configurable: true });
  try {
    return fn();
  } finally {
    if (desc) Object.defineProperty(globalThis, 'navigator', desc);
    else delete globalThis.navigator;
  }
}

test('isIOS recognises iPhone and iPad user agents', () => {
  assert.equal(withNavigator({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)', platform: 'iPhone', maxTouchPoints: 5 }, isIOS), true);
  assert.equal(withNavigator({ userAgent: 'Mozilla/5.0 (iPad; CPU OS 17_0)', platform: 'iPad', maxTouchPoints: 5 }, isIOS), true);
});

test('isIOS recognises iPadOS, which reports as a touch-capable Mac', () => {
  assert.equal(withNavigator({ userAgent: 'Mozilla/5.0 (Macintosh)', platform: 'MacIntel', maxTouchPoints: 5 }, isIOS), true);
});

test('isIOS is false for a desktop Mac and for Android', () => {
  assert.equal(withNavigator({ userAgent: 'Mozilla/5.0 (Macintosh)', platform: 'MacIntel', maxTouchPoints: 0 }, isIOS), false);
  assert.equal(withNavigator({ userAgent: 'Mozilla/5.0 (Linux; Android 14)', platform: 'Linux armv8l', maxTouchPoints: 5 }, isIOS), false);
});
