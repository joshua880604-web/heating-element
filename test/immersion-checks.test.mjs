import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';
import { immersionChecks } from '../public/immersion-checks.js';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { prioritizeDecision } from '../src/product-decisions.mjs';
import { comparisonTable } from '../src/parameter-comparison.mjs';
import { calculatorDirectory } from '../src/calculator-directory.mjs';
import { calculationFor } from '../public/inquiry.js';

function check(key, change = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,,value]) => [name, value]));
  return evaluateSizing(tool, { ...defaults, ...change });
}

test('warm-up and steady makeup use separate masses, time bases and inlet temperatures', () => {
  const initial = check('tankMakeup');
  assert.ok(Math.abs(initial.start - 83720 / 7200) < 1e-12);
  assert.ok(Math.abs(initial.makeup - 837.2 / 60) < 1e-12);
  assert.match(initial.message, /11.63 kW needed, 0.37 kW spare.*13.95 kW needed, 1.95 kW short/);
  const cooler = check('tankMakeup', { makeupRise: 50, minutes: 60, flow: 4 });
  assert.equal(cooler.start, initial.start * 2);
  assert.equal(cooler.makeup, initial.makeup);
  assert.equal(check('tankMakeup', { flow: 0 }).makeup, 0);
  assert.equal(check('tankMakeup', { makeupRise: 0 }).makeup, 0);
  const exact = check('tankMakeup', { litres: 60, rise: 1, minutes: 1, flow: 6, makeupRise: 10, power: 4.186 });
  assert.equal(exact.message.match(/no reserve/g).length, 2);
  assert.match(check('tankMakeup', {flow: 0.001, power: 0}).message, /under 0.005 kW short/);
  for (const bad of [{ litres:0 }, { rise:0 }, { minutes:0 }, { flow:-1 }, { makeupRise:-1 }, { power:-0.001 }]) {
    assert.throws(() => check('tankMakeup', bad), RangeError);
  }
});

test('straight withdrawal distinguishes required gap from physical interference', () => {
  const result = check('rimWithdrawal');
  assert.equal(result.installed, 35);
  assert.equal(result.lift, -25);
  assert.match(result.message, /10 mm overlap/);
  assert.equal(check('rimWithdrawal', { passage:330 }).lift, 5);
  assert.equal(check('rimWithdrawal', { passage:325 }).lift, 0);
  assert.equal(check('rimWithdrawal', { passage:324.999 }).lift, -0.001);
  assert.doesNotMatch(check('rimWithdrawal', { passage:324.999 }).message, /overlap/);
  assert.match(check('rimWithdrawal', { working:310 }).message, /contact/);
});

test('a drum opening needs both radial gaps, including odd micrometre differences', () => {
  const result = check('drumPassage');
  assert.equal(result.minimum, 47);
  assert.equal(result.spare, -0.5);
  assert.equal(result.radial, 1);
  assert.equal(check('drumPassage', { bore:47 }).spare, 0);
  assert.equal(check('drumPassage', { bore:46.999 }).spare, -0.0005);
  assert.match(check('drumPassage', { bore:47.001 }).message, /0.0005 mm spare/);
  assert.match(check('drumPassage', { bore:43.999 }).message, /Cannot pass.*0.001 mm/);
  assert.match(check('drumPassage', { bore:44, gap:0 }).message, /contact/);
});

test('replacement depth deducts one end gap for each alternative, using the same datum', () => {
  const result = check('waterElementFit');
  assert.equal(result.original, 24);
  assert.equal(result.proposed, -18);
  assert.match(result.message, /8 mm overlap.*258 mm/);
  assert.equal(check('waterElementFit', { depth:258 }).proposed, 0);
  assert.equal(check('waterElementFit', { depth:258.001 }).proposed, 0.001);
  assert.equal(check('waterElementFit', { depth:0.3, gap:0.1, newLength:0.2 }).proposed, 0);
  assert.equal(check('waterElementFit', { depth:257.999 }).proposed, -0.001);
});

test('each buying question leads to its own illustration, comparison and product-specific RFQ', () => {
  const directory = calculatorDirectory().flatMap(g => g.items);
  for (const [key, tool] of Object.entries(immersionChecks)) {
    const product = products.find(p => p.id === tool.product);
    const refs = productReferences.get(product.id);
    const {lead,entry} = prioritizeDecision(product.id,product.entrySelection,product.selection,refs);
    assert.equal((lead ?? entry)[2].quickAnswer, true);
    const matches = [product.entrySelection, product.comparison, product.selection, ...refs].filter(s => s?.[2].sizingTool === key);
    assert.equal(matches.length, 1);
    const {anchor, drawing} = matches[0][2];
    assert.ok(drawing.alt && existsSync(new URL('../public' + drawing.src, import.meta.url)));
    assert.equal(directory.find(item => item.name === tool.title).path, product.path + '#' + anchor);
    assert.equal(product.quickCheck[1], anchor);
    assert.equal(comparisonTable(key).table.length, 3);
    const {message, note} = check(key);
    const estimate = message + ' ' + note;
    const lookup = calculationFor('?product=' + product.id, '#' + new URLSearchParams({estimate}),product.id);
    assert.equal(lookup(product.id), estimate);
    assert.equal(lookup('other'), '');
    for (const [field] of tool.fields) {
      for (const bad of ['', '1.0001', 'NaN', 'Infinity', -1]) {
        assert.throws(() => check(key, { [field]:bad }), RangeError);
      }
    }
  }
});
