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

test('slugify caps the length at 40 characters', () => {
  assert.equal(slugify('x'.repeat(100)).length, 40);
});
