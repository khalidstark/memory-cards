import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { hasText } from '../js/i18n.js';

const poem = JSON.parse(await readFile(new URL('../data/poem.json', import.meta.url), 'utf8'));

test('poem verses is an array', () => {
  assert.ok(Array.isArray(poem.verses));
});

test('every verse is a pair of non-empty hemistichs', () => {
  for (const [i, verse] of poem.verses.entries()) {
    const halves = [].concat(verse);
    assert.equal(halves.length, 2, `verse ${i + 1} should have two halves`);
    for (const half of halves) assert.ok(hasText(half), `verse ${i + 1} has an empty half`);
  }
});

test('author, when present, is a string', () => {
  if (poem.author !== undefined) assert.equal(typeof poem.author, 'string');
});
