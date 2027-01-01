import test from 'node:test';
import assert from 'node:assert/strict';

// export.js reads `document` only when withBusy runs, so a stub is enough.
globalThis.document = { documentElement: { lang: 'en' } };
const { withBusy } = await import('../js/export.js');
const { STRINGS } = await import('../js/i18n.js');

function fakeButton(label, key) {
  return { textContent: label, disabled: false, dataset: key ? { i18n: key } : {} };
}

test('withBusy disables the button with the busy label while running', async () => {
  const button = fakeButton('Save');
  let seen;
  const result = await withBusy(button, 'Working…', async () => {
    seen = { disabled: button.disabled, text: button.textContent };
    return 42;
  });
  assert.deepEqual(seen, { disabled: true, text: 'Working…' });
  assert.equal(result, 42);
  assert.equal(button.disabled, false);
  assert.equal(button.textContent, 'Save');
});

test('withBusy restores the button even when the export throws', async () => {
  const button = fakeButton('Save');
  await assert.rejects(
    withBusy(button, 'Working…', async () => {
      throw new Error('boom');
    }),
    /boom/,
  );
  assert.equal(button.disabled, false);
  assert.equal(button.textContent, 'Save');
});

test('withBusy restores the label in the language current at the end', async () => {
  const key = Object.keys(STRINGS.en).find((k) => k !== 'dir' && STRINGS.ar[k] !== STRINGS.en[k]);
  const button = fakeButton('stale', key);
  await withBusy(button, 'Working…', async () => {
    document.documentElement.lang = 'ar';
  });
  document.documentElement.lang = 'en';
  assert.equal(button.textContent, STRINGS.ar[key]);
});
