import test from 'node:test';
import assert from 'node:assert/strict';
import { CARD_LAYOUT, CARD_ART, TYPE, EXPORT_SCALE, MAX_NAME_LENGTH, SITE } from '../js/config.js';
import { hasText } from '../js/i18n.js';

test('every card side has artwork and a text box', () => {
  for (const side of ['front', 'back']) {
    assert.ok(CARD_ART[side].src, `${side} has no artwork path`);
    assert.ok(CARD_ART[side].width > 0 && CARD_ART[side].height > 0, `${side} has no size`);
    assert.ok(CARD_LAYOUT[side], `${side} has no layout box`);
  }
});

test('text boxes are fractions of the card and have positive size', () => {
  for (const [side, box] of Object.entries(CARD_LAYOUT)) {
    for (const key of ['x0', 'y0', 'x1', 'y1']) {
      assert.ok(box[key] >= 0 && box[key] <= 1, `${side}.${key} is outside 0..1`);
    }
    assert.ok(box.x0 < box.x1, `${side} box has no width`);
    assert.ok(box.y0 < box.y1, `${side} box has no height`);
  }
});

test('font size range and export settings are sensible', () => {
  assert.ok(TYPE.minSize > 0 && TYPE.minSize < TYPE.maxSize);
  assert.ok(Number.isInteger(EXPORT_SCALE) && EXPORT_SCALE >= 1);
  assert.ok(Number.isInteger(MAX_NAME_LENGTH) && MAX_NAME_LENGTH > 0);
});

test('site org and author have text in both languages', () => {
  for (const key of ['org', 'author']) {
    assert.ok(hasText({ en: SITE[key].en }), `SITE.${key} has no English text`);
    assert.ok(hasText({ ar: SITE[key].ar }), `SITE.${key} has no Arabic text`);
  }
});
