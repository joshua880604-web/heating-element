import test from 'node:test';
import assert from 'node:assert/strict';
import { openingCheck } from '../public/finned-clearance.js';
import { sizingTools, evaluateSizing } from '../public/product-sizing.js';
import { products } from '../src/catalog.mjs';
import { orderChecks } from '../src/order-checks.mjs';

function check(key, changes = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, value]));
  return evaluateSizing(tool, { ...defaults, ...changes });
}

test('each replacement question, drawing and RFQ points to its own existing check', () => {
  const drawings = new Set();
  for (const id of ['finned-tubular-heaters', 'strip-heaters', 'tubular-heaters', 'finned-strip-heaters']) {
    const product = products.find(p => p.id === id);
    const section = product.entrySelection[2];
    assert.equal(section.quickAnswer, true);
    assert.ok(section.drawing.alt && section.answer && product.inquiryReview);
    drawings.add(section.drawing.src);
    assert.equal(section.anchor, product.quickCheck[1]);
    assert.equal(section.anchor, orderChecks.get(id).anchor);
    if (id === 'finned-tubular-heaters') assert.ok(section.finClearanceCheck);
    else assert.equal(sizingTools[section.sizingTool].product, id);
  }
  assert.equal(drawings.size, 4);
});

const fins = { spacing: 48, diameter: 36, opening: 86, offset: 0.8, clearance: 0.5 };

test('opening allowance includes offset and both side gaps even if fins clear each other', () => {
  const { gap, near, far, required, limit, margin } = openingCheck(fins);
  assert.deepEqual([gap, near, far, required, limit, margin], [12, 0.2, 1.8, 86.6, 35.4, -0.3]);
  assert.equal(openingCheck({ ...fins, diameter: limit }).margin, 0);
  assert.equal(openingCheck({ ...fins, diameter: 35.401 }).margin, -0.0005);
  assert.equal(openingCheck({ ...fins, opening: required }).margin, 0);
  assert.equal(openingCheck({ ...fins, diameter: 40 }).remaining, -2);
});

test('opening alone cannot establish inter-leg clearance or make a negative OD valid', () => {
  const overlap = openingCheck({ ...fins, spacing: 35 });
  assert.ok(overlap.margin > 0 && overlap.gap < 0);
  assert.match(overlap.message, /overlap/);
  assert.match(openingCheck({ ...fins, opening: 50.6 }).message, /No positive/);
  for (const clearance of [-0.1, '0.0001', '']) {
    assert.throws(() => openingCheck({ ...fins, clearance }), RangeError);
  }
});

test('relative movement closes the corresponding slot edge and rounds travel up only when needed', () => {
  const forward = check('stripGrowth');
  assert.equal(forward.relative, 0.6);
  assert.equal(forward.travel, 0.6);
  assert.equal(check('stripTravel', { away: forward.travel }).nearGap, -0.15);
  assert.equal(check('stripTravel', { near: 0.8, far: 1.2, away: forward.travel }).nearGap, 0.2);
  const reverse = check('stripGrowth', { baseRise: 300 });
  assert.equal(reverse.relative, -0.12);
  assert.equal(check('stripTravel', { toward: reverse.travel }).farGap, 1.43);
  assert.equal(check('stripGrowth', { span: 300.001 }).travel, 0.601);
  assert.equal(check('stripGrowth', { baseRate: 16, baseRise: 200 }).travel, 0);
});

test('both cold ends shorten the heated U without rounding before the load comparison', () => {
  const r = check('uBend');
  assert.equal(r.active, 250 + 20 * Math.PI);
  assert.equal(r.newActive, 220 + 20 * Math.PI);
  assert.equal(check('uBend', { cold: 20 }).active, 260 + 20 * Math.PI);
  assert.equal(r.density.toFixed(3), '3.053');
  assert.equal(r.newDensity.toFixed(3), '3.376');
  assert.equal(r.change.toFixed(2), '10.61');
  assert.ok(Math.abs(r.equivalent - 216.9844409087473) < 1e-10);
  assert.ok(check('sheathLength', { available: 282.831, limit: 3 }).margin < 0);
});

test('single drawing, zero and equal cold ends are distinct, bend outside model is rejected', () => {
  assert.equal(check('uBend', { proposed: '' }).newActive, undefined);
  assert.equal(check('uBend', { proposed: 25 }).change, 0);
  assert.ok(check('uBend', { proposed: 0 }).change < 0);
  assert.equal(check('uBend', { proposed: 150 }).newActive, Math.PI * 20);
  assert.throws(() => check('uBend', { proposed: 150.001 }), RangeError);
});

test('row geometry remains usable with unknown supplier area or service limit', () => {
  for (const fields of [{}, { area: 14 }, { limit: 20 }]) {
    const r = check('finBank', fields);
    assert.deepEqual([r.count, r.required, r.spare, r.ceiling, r.margin], [4, 292, 8, null, null]);
    assert.match(r.message, /Thermal check pending/);
  }
  assert.equal(check('finBank', { fin: 55 }).spare, -4);
  assert.equal(check('finBank', { units: 5 }).spare, -62);
  assert.equal(check('finBank', { units: 1 }).required, 82);
  assert.throws(() => check('finBank', { units: 2.5 }), RangeError);
  assert.throws(() => check('finBank', { area: 0 }), RangeError);
});

test('bank duty checks use the proposed count and exact per-strip rating before rounding', () => {
  const r = check('finBank', { area: 14, limit: 20 });
  assert.deepEqual([r.ceiling, r.margin], [1120, -280]);
  assert.equal(check('finBank', { watts: 0.02, area: 0.1, limit: 0.2 }).margin, 0);
  const small = check('finBank', { units: 1, watts: 0.001, area: 0.001, limit: 0.001 });
  assert.equal(small.margin, -0.000999);
  assert.match(small.message, /0\.000001 W per strip/);
});
