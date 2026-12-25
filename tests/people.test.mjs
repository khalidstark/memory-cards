import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { hasText } from '../js/i18n.js';

const people = JSON.parse(
  await readFile(new URL('../data/people.example.json', import.meta.url), 'utf8'),
);
const entries = Object.entries(people).filter(([slug]) => !slug.startsWith('_'));

test('the example file has at least one card entry', () => {
  assert.ok(entries.length > 0);
});

test('example slugs are lowercase letters, numbers and dashes', () => {
  for (const [slug] of entries) {
    assert.match(slug, /^[a-z0-9][a-z0-9-]*$/, `bad slug: ${slug}`);
  }
});

test('every example card has text on at least one side of front and back', () => {
  for (const [slug, entry] of entries) {
    assert.ok(hasText(entry.front), `${slug} has no front text`);
    assert.ok(hasText(entry.back), `${slug} has no back text`);
  }
});
