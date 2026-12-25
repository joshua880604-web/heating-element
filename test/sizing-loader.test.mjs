import test from 'node:test';
import assert from 'node:assert/strict';
import { sizingGroups } from '../public/product-sizing.js';

// Each import gets a fresh module scope, like visiting a new product page.
async function load(query, ...forms) {
  globalThis.document = { querySelectorAll: () => forms, querySelector: () => null };
  try {
    const result = await import('../public/product-sizing.js?' + query);
    assert.ok(forms.every(form => !form.hidden));
    return result;
  } finally {
    delete globalThis.document;
  }
}

function mockForm(key, group = sizingGroups[key]) {
  return {
    dataset: { sizing: key, sizingGroup: group },
    hidden: true,
    querySelector: () => ({}),
    addEventListener() {},
  };
}

test('multiple forms share their modules and skip unrelated groups', async () => {
  const forms = [mockForm('drainTiming'), mockForm('fanEnvelope'), mockForm('plugPitch')];
  const result = await load('mixed', ...forms);
  assert.deepEqual(new Set(Object.values(result.sizingGroups)), new Set(['processChecks', 'installationChecks']));
  assert.ok(forms.every(form => result.sizingTools[form.dataset.sizing]));
});

test('legacy markup without a group still finds its sizing tool', async () => {
  const form = mockForm('plugPitch');
  delete form.dataset.sizingGroup;
  const result = await load('legacy', form);
  assert.deepEqual(result.sizingGroups, sizingGroups);
});
