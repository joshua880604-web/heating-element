import assert from 'node:assert/strict';
import test from 'node:test';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { prioritizeDecision, productSectionWithAnchor } from '../src/product-decisions.mjs';
import { decisionEvidence } from '../src/decision-evidence.mjs';
import { answerSources, sourceForAnswer } from '../src/answer-sources.mjs';

function opening(product) {
  const { lead, entry } = prioritizeDecision(
    product.id,
    productSectionWithAnchor(product.entrySelection, 'start-selection'),
    productSectionWithAnchor(product.selection, 'selection-checklist'),
    productReferences.get(product.id) ?? [],
  );
  return lead ?? entry;
}

// The existing references can be in the explanation, comparison table or reading list.
function containsLink(parts) {
  if (!Array.isArray(parts)) return false;
  if (parts.length === 2 && typeof parts[1] === 'string' && parts[1].startsWith('https://')) {
    return new URL(parts[1]).hostname !== 'heatthermo.com';
  }
  return parts.some(containsLink);
}

test('each opening question has a source and new notes cannot shadow existing evidence', () => {
  const remaining = new Set(answerSources.keys());
  const text = new Set();
  for (const product of products) {
    const section = opening(product);
    const [, copy, { anchor, table, links }] = section;
    const note = sourceForAnswer(product.id, section);
    const existing = containsLink([copy, table, links, decisionEvidence.get(anchor)]);
    if (!note) {
      assert.ok(existing, product.id);
      continue;
    }
    assert.ok(!existing, product.id);
    assert.ok(remaining.delete(product.id));
    const [intro, [label, url], ending] = note;
    assert.ok(intro && label.trim() && ending && containsLink(note), product.id);
    assert.ok(!text.has(intro + ending), product.id);
    text.add(intro + ending);
    assert.throws(() => sourceForAnswer(product.id, [section[0], copy,
      { ...section[2], anchor: 'different-question' }]), /Opening answer changed/);
    assert.ok(URL.canParse(url));
  }
  assert.deepEqual([...remaining], []);
});

test('two parameter examples keep their own sources despite sharing a fragment', () => {
  const food = opening(products.find(p => p.id === 'food-thermocouple-probes'));
  const shield = opening(products.find(p => p.id === 'shielded-thermocouples'));
  assert.equal(food[2].anchor, shield[2].anchor);
  assert.match(sourceForAnswer('food-thermocouple-probes', food)[1][1], /asme\.org/);
  assert.match(sourceForAnswer('shielded-thermocouples', shield)[1][1], /ni\.com/);
});

test('printed numerical checks use unrounded quantities before formatting', () => {
  const note = id => answerSources.get(id).at(-1);
  const ratio = (208 / 240) ** 2;
  const voltageExample = note('low-watt-density-water-heating-elements');
  assert.ok(voltageExample.includes(ratio.toFixed(3)));
  assert.ok(voltageExample.includes((100 * ratio).toFixed(1) + '%'));
  assert.ok(note('reference-thermometers').includes((0.30 - 0.24).toFixed(2) + ' °C'));
  assert.ok(note('scr-power-controllers').includes('one quarter'));
  assert.equal((0.5 ** 2), 1 / 4);
});
