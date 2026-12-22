import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSizing, sizingGroups, sizingTools } from '../public/product-sizing.js';
import { cartridgeChecks } from '../public/cartridge-checks.js';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';

function run(key, values = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...values });
}

function close(a, b) {
  assert.ok(Math.abs(a - b) < 1e-10, a + ' vs ' + b);
}

test('each cartridge geometry or harness check is published once with sources and its own inquiry product', () => {
  assert.equal(new Set(Object.values(cartridgeChecks).map(t => t.product)).size, 4);
  for (const [key, tool] of Object.entries(cartridgeChecks)) {
    const p = products.find(p => p.id === tool.product);
    const hits = [p.entrySelection, ...productReferences.get(p.id)].filter(s => s?.[2]?.sizingTool === key);
    assert.equal(hits.length, 1);
    assert.ok(hits[0][1].some(link => Array.isArray(link) && link[1].startsWith('https://')));
    assert.ok(purchaseReview.has(p.id));
    assert.equal(sizingGroups[key], 'cartridgeChecks');
    assert.equal(sizingTools[key], tool);
    for (const [name,,, min, max] of tool.fields) {
      for (const invalid of ['', '1e3', 'NaN', '0.0001', min - 1, max + 1]) {
        assert.throws(() => run(key, { [name]: invalid }), RangeError);
      }
    }
  }
});

test('square flats can clear while corners interfere', () => {
  const sample = run('squareCorner');
  close(sample.face, 0.05);
  close(sample.margin, -0.0949747468305833);
  close(run('squareCorner', { inside: 0.3 }).diagonal, 0.0292893218813452);
  assert.equal(run('squareCorner', { inside: 0.2, slot: 9.9 }).margin, 0);
  assert.equal(run('squareCorner', { inside: 0, outside: 0 }).margin, 0.05);
  assert.equal(run('squareCorner', { slot: 9.899, inside: 0 }).margin, -0.0005);
  for (const invalid of [{ inside: 5.001 }, { outside: 4.951 }]) {
    assert.throws(() => run('squareCorner', invalid), /corner radius/);
  }
});

test('discrete stack uses N-1 intervals and the opposite pitch limit for deposits', () => {
  const { span, margin, capacity, gap } = run('cartridgeFinStack');
  assert.deepEqual([span, margin, capacity, gap], [104.8, -2.8, 20, 2.2]);
  assert.equal(run('cartridgeFinStack', { count: 20 }).span, 99.6);
  assert.equal(run('cartridgeFinStack', { high: 5.06 }).margin, 0);
  assert.equal(run('cartridgeFinStack', { high: 5.06 }).capacity, 21);
  assert.equal(run('cartridgeFinStack', { high: 5.061 }).capacity, 20);
  assert.equal(run('cartridgeFinStack', { window: 0.799 }).capacity, 0);
  assert.equal(run('cartridgeFinStack', { layer: 2.1 }).gap, 0);
  assert.match(run('cartridgeFinStack', { layer: 3 }).message, /bridge/);
  for (const invalid of [{ count: 2.01 }, { low: 5.201 }, { thick: 5 }]) {
    assert.throws(() => run('cartridgeFinStack', invalid), RangeError);
  }
});

test('cover clearance cannot compensate for a lead turn beyond the side wall', () => {
  const { axial, reach, side } = run('elbowRoute');
  assert.deepEqual([axial, reach, side], [4, 42, -2]);
  assert.equal(run('elbowRoute', { wall: 42, diameter: 6.001 }).side, -0.0005);
  assert.match(run('elbowRoute', { wall: 42 }).message, /Zero reserve/);
  assert.match(run('elbowRoute', { wall: 45, cover: 30.999 }).message, /Interference/);
  assert.throws(() => run('elbowRoute', { radius: 2.999 }), /centerline/);
});

test('hotend divides supply power between the cartridge and the complete loop', () => {
  const { current, terminal, power, loss } = run('hotendLoop');
  close(current, 3.2);
  close(terminal, 11.52);
  close(power, 36.864);
  close(loss, 1.536);
  close(power + loss, 12 * current);
  const other = run('hotendLoop', { volts: 24, heater: 14.4 });
  close(other.power + other.loss, 24 * other.current);
  close(other.loss, 0.40811988521628);
  close(run('hotendLoop', { loop: 0 }).power, 40);
  assert.equal(run('hotendLoop', { loop: 0 }).loss, 0);
});
