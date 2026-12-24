import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { decisions, leadAnchors, prioritizeDecision } from '../src/product-decisions.mjs';

function selectionSection(product) {
  const [title, copy, options] = product.selection ?? [];
  return product.selection && [title, copy, { anchor: 'selection-checklist', ...options }];
}

test('each decision promotes one existing section without losing its evidence or its anchor', () => {
  assert.equal(decisions.size, 85);
  const questions = new Set();
  for (const [id, decision] of decisions) {
    const product = products.find(p => p.id === id);
    assert.ok(product, id);
    const refs = productReferences.get(id) ?? [];
    const selection = selectionSection(product);
    const original = [selection, ...refs].filter(Boolean);
    const { entry, selection: remaining, references } = prioritizeDecision(id, product.entrySelection, selection, refs);
    const after = [entry, remaining, ...references].filter(Boolean);
    const anchors = sections => sections.map(s => s[2].anchor).sort();
    assert.deepEqual(anchors(after), anchors(original), id);
    const source = original.find(s => s[2].anchor === decision.anchor);
    assert.match(entry[0], /\?$/, id);
    assert.ok(!questions.has(entry[0]), id);
    questions.add(entry[0]);
    assert.ok(entry[2].answer && entry[2].decisionExample, id);
    assert.ok(entry[2].table || entry[2].sizingTool, id);
    assert.equal(entry[1], source[1], id);
    assert.equal(entry[2].referenceDetail, source[2].answer, id);
    for (const key of ['table', 'drawing', 'chart', 'sizingTool', 'selectionCase', 'tableNote']) {
      assert.equal(entry[2][key], source[2][key], id);
    }
    assert.match(JSON.stringify(after), /https:\/\//, id);
  }
});

test('a missing or duplicated source cannot silently attach a decision to the wrong table', () => {
  const id = 'flanged-thermowells';
  const refs = productReferences.get(id);
  for (const sections of [[], [...refs, ...refs]]) {
    assert.throws(() => prioritizeDecision(id, undefined, undefined, sections), /Ambiguous decision source/);
  }
});

test('check example values against the stated dimensions, reference voltages and power balances', () => {
  function contains(id, ...terms) {
    const { answer, example } = decisions.get(id);
    for (const term of terms) assert.ok((answer + ' ' + example).includes(term), id + ' ' + term);
  }
  contains('type-e', (2 * 6.319).toFixed(3) + ' mV', (13.421 - 2 * 6.319).toFixed(3) + ' mV');
  contains('type-r', (17.451 - 4.471).toFixed(3) + ' mV');
  contains('type-b', (4.834 - 1.242).toFixed(3) + ' mV', (10.099 - 4.834).toFixed(3) + ' mV');
  contains('type-k-exhaust-gas-thermocouples', (70 - 4 - 32) + ' mm', (70 - 4 - 32 - 12) + ' mm');
  contains('flanged-thermowells', (24 - 22) / 2 + ' mm nominal radial');
  contains('ds18b20-sensors', (250 - 187.5) + ' ms');
  contains('fast-response-thermocouples', (3 * Math.log(20)).toFixed(2) + ' ms');
  contains('nichrome-heating-elements', (100 / 1.04).toFixed(2) + '%');
  contains('dc-immersion-heaters', (10.8 ** 2 / (12 ** 2 / 120)).toFixed(1) + ' W', Math.round(100 * (1 - (10.8 / 12) ** 2)) + '%');
  contains('toaster-oven-heating-elements', (120 ** 2 / (2 * 48)) + ' W');
  contains('ice-maker-heating-elements', (240 * 5 * 100 / 3600).toFixed(1) + ' Wh');
  contains('pizza-oven-heating-elements', (0.4 / 6).toFixed(4) + ' kWh');
  contains('ceramic-plate-heaters', (180 / (60 - 10)) + ' W/cm²');
  contains('u-shaped-tubular-heating-elements', (0.75 - 0.315 / 2) + ' in');
});

test('promoted questions retain their original evidence, entry sections and unique anchors', () => {
  assert.equal(leadAnchors.size, 73);
  const questions = new Set();
  for (const [id, anchor] of leadAnchors) {
    const product = products.find(p => p.id === id);
    assert.ok(product && !decisions.has(id), id);
    const refs = productReferences.get(id) ?? [];
    const source = [product.entrySelection, product.selection, ...refs].filter(Boolean);
    const ordered = prioritizeDecision(id, product.entrySelection, product.selection, refs);
    const { lead, entry, selection, references } = ordered;
    const after = [lead, entry, selection, ...references].filter(Boolean);
    assert.equal(lead[2].anchor, anchor, id);
    assert.match(lead[0], /\?$/, id);
    assert.ok(!questions.has(lead[0]), id);
    questions.add(lead[0]);
    assert.ok(lead[2].answer && (lead[2].sizingTool || lead[2].table), id);
    assert.equal(after.length, source.length, id);
    for (const section of source) assert.equal(after.filter(s => s === section).length, 1, id);
    assert.equal(prioritizeDecision(id, product.entrySelection, product.selection, [...refs].reverse()).lead, lead);
    assert.throws(() => prioritizeDecision(id, product.entrySelection, selection, references), /Ambiguous decision source/);
  }
});

test('every English product opens with an answered question and an engineering check', () => {
  for (const product of products) {
    const { lead, entry } = prioritizeDecision(product.id, product.entrySelection, selectionSection(product),
      productReferences.get(product.id) ?? []);
    const first = lead ?? entry;
    assert.ok(first, product.id);
    assert.match(first[0], /\?$/, product.id);
    assert.ok(first[2].answer && (first[2].table || first[2].sizingTool), product.id);
  }
});
