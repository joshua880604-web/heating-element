import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSizing, sizingGroups, sizingTools } from '../public/product-sizing.js';
import { bandChecks } from '../public/band-checks.js';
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

test('each band check is published once with sources and its own inquiry product', () => {
  assert.equal(new Set(Object.values(bandChecks).map(t => t.product)).size, 6);
  for (const [key, tool] of Object.entries(bandChecks)) {
    const p = products.find(p => p.id === tool.product);
    const hits = [p.entrySelection, ...productReferences.get(p.id)].filter(s => s?.[2]?.sizingTool === key);
    assert.equal(hits.length, 1);
    assert.ok(hits[0][1].some(link => Array.isArray(link) && link[1].startsWith('https://')));
    assert.ok(purchaseReview.has(p.id));
    assert.equal(sizingGroups[key], 'bandChecks');
    assert.equal(sizingTools[key], tool);
    for (const [name,,, min, max] of tool.fields) {
      if (!tool.optional?.includes(name)) assert.throws(() => run(key, { [name]: '' }), RangeError);
      for (const invalid of ['1e3', 'NaN', '0.0001', min - 1, max + 1]) {
        assert.throws(() => run(key, { [name]: invalid }), RangeError);
      }
    }
  }
});

test('resistance imbalance reverses the power split between circuit models', () => {
  const { parallelA, parallelB, seriesA, seriesB } = run('micaHalfPower');
  close(parallelA, 500);
  close(parallelB, 450);
  close(seriesA + seriesB, 240 ** 2 / 243.2);
  close(seriesA / seriesB, parallelB / parallelA);
  const matched = run('micaHalfPower', { b: 115.2 });
  close(matched.parallelA + matched.parallelB, 1000);
  close(matched.seriesA + matched.seriesB, 250);
  close(run('micaTaper').change, -0.4 * Math.PI);
  close(run('bandArc').area, (Math.PI * 100 - 14) * 0.4);
});

test('the ceramic trial includes blower energy and normalizes by accepted product', () => {
  const { rateA, rateB, change } = run('ceramicEnergy');
  close(rateA, 0.062);
  close(rateB, 0.070);
  close(change, 400 / 31);
  assert.equal(run('ceramicEnergy', { heatA: 0.1, fanA: 0.2, massA: 1, heatB: 0.6, fanB: 0, massB: 2 }).change, 0);
  assert.equal(run('ceramicEnergy', { heatB: 0, fanB: 0 }).change, -100);
  assert.throws(() => run('ceramicEnergy', { heatA: 0, fanA: 0 }), RangeError);
  assert.equal(run('ceramicGuard').margin, -2);
});

test('ceramic energy comparison detects a one-unit cross-product difference at high meter readings', () => {
  const result = run('ceramicEnergy', {
    heatA: 999999.999, fanA: 0, massA: 1000000,
    heatB: 999999.998, fanB: 0, massB: 999999.999,
  });
  assert.ok(result.change < 0);
  assert.ok(Math.abs(result.change + 100 / (999999999 ** 2)) < 1e-29);
});

test('nozzle seat reserves placement error at both ends with exact decimal contact', () => {
  const { usable, margin } = run('nozzleSeat');
  assert.equal(usable, 25.6);
  assert.equal(margin, -0.3);
  const wide = run('nozzleSeat', { land: 28 });
  assert.deepEqual([wide.first, wide.last, wide.margin], [0.8, 1.5, 0.7]);
  const exact = run('nozzleSeat', { land: 27.3 });
  assert.deepEqual([exact.first, exact.last, exact.margin], [0.8, 0.8, 0]);
  assert.equal(run('nozzleSeat', { land: 27.299 }).margin, -0.001);
  assert.equal(run('nozzleSeat', { shift: 0 }).margin, 0.1);
  assert.throws(() => run('nozzleSeat', { land: 1.4 }), RangeError);
});

test('common offset is possible exactly when the two permitted subtraction intervals overlap', () => {
  const { a, b, best, possible } = run('bandOffset');
  assert.deepEqual([a, b, best, possible], [30, 7, 11.5, false]);
  assert.ok(run('bandOffset', { limit: 11.5 }).possible);
  assert.ok(!run('bandOffset', { limit: 11.499 }).possible);
  const reversed = run('bandOffset', { bandA: 150, barrelA: 180, bandB: 173, barrelB: 180 });
  assert.deepEqual([reversed.a, reversed.b, reversed.best], [-30, -7, 11.5]);
  assert.equal(run('bandOffset', { barrelA: 173.001 }).best, 0.0005);
  assert.ok(run('bandOffset', { barrelA: 173, limit: 0 }).possible);
});

test('fixed port requires rounding clamp separation up, even across zero degrees', () => {
  const initial = run('bandLayout');
  close(initial.minimumAngle, 28 * 360 / (100 * Math.PI));
  assert.equal(initial.move, 2.086);
  assert.ok(run('bandLayout', { clamp: 347.915 }).margin < 0);
  assert.ok(run('bandLayout', { clamp: 347.914 }).margin > 0);
  const moved = run('bandLayout', { clamp: 347 });
  close(moved.gap, 100 * Math.PI * 33 / 360 - 20);
  assert.equal(moved.move, 0);
  const impossible = run('bandLayout', { required: 138 });
  assert.equal(impossible.feasible, false);
  assert.equal(impossible.move, null);
  assert.match(impossible.message, /Even 180°/);
  close(run('bandNetArea', { extra: 1435 }).density, 90000 / (5000 * Math.PI - 750 - 1435));
});

test('restart is an optional complete pair and both extremes determine feasibility', () => {
  const restart = { bandC: 190, barrelC: 155 };
  assert.equal(run('bandOffset').c, null);
  assert.throws(() => run('bandOffset', { bandC: 0 }), /both restart readings/);
  assert.throws(() => run('bandOffset', { barrelC: 0 }), /both restart readings/);
  assert.equal(run('bandOffset', restart).best, 14);
  assert.ok(run('bandOffset', { ...restart, limit: 14 }).possible);
  assert.ok(!run('bandOffset', { ...restart, limit: 13.999 }).possible);
  assert.equal(run('bandOffset', { bandC: 0, barrelC: 1.001 }).best, 15.5005);
  assert.equal(run('bandOffset', { bandC: 12, barrelC: 0 }).best, 11.5);
});

test('fitted coil OD and minimum pocket are inverse checks at the same offset', () => {
  const { maxOD, minimumPocket } = run('coilClearance');
  assert.equal(maxOD, 26.7);
  assert.equal(minimumPocket, 28.1);
  assert.equal(run('coilClearance', { coil: maxOD }).margin, 0);
  assert.equal(run('coilClearance', { coil: 26.75 }).gap, 0.375);
  assert.equal(run('coilClearance', { coil: 26.701 }).margin, -0.0005);
  assert.equal(run('coilClearance', { pocket: minimumPocket }).maxOD, 26.8);
  assert.match(run('coilClearance', { offset: 14 }).message, /No positive coil OD/);
  const pitch = run('coilPitchPower');
  close(pitch.gateRate * 12 + pitch.bodyRate * 24, 360);
});

test('nozzle straight land reserves both shifts, including the single-position limit', () => {
  const { maxWidth, minLand } = run('nozzleSeat');
  assert.equal(maxWidth, 25.2);
  assert.equal(minLand, 27.3);
  assert.equal(run('nozzleSeat', { width: 25.4 }).margin, -0.2);
  const exact = run('nozzleSeat', { width: maxWidth });
  assert.deepEqual([exact.first, exact.last, exact.margin], [0.8, 0.8, 0]);
  assert.equal(run('nozzleSeat', { width: 25.201 }).margin, -0.001);
  assert.equal(run('nozzleSeat', { width: 25 }).last, 1);
  assert.match(run('nozzleSeat', { shift: 12.8 }).message, /No positive band width/);
});

test('mica band compares the two full-width arcs without rounding at the circumference', () => {
  const r = run('bandArc');
  close(r.revisedArea, 112.06370614359173);
  close(r.area - r.revisedArea, 8);
  close(r.load, 4.164455821495453);
  close(r.revisedLoad, 4.461747850453294);
  close(r.change, 100 * (r.revisedLoad / r.load - 1));
  close(r.equalLoadWatts, 466.6843534280364);
  close(r.equalLoadWatts / r.revisedArea, r.load);
  const reverse = run('bandArc', { gap: 34, replacement: 14 });
  assert.ok(reverse.change < 0 && reverse.equalLoadWatts > 500);
  assert.equal(run('bandArc', { gap: 0, replacement: 0 }).change, 0);
  assert.throws(() => run('bandArc', { replacement: 314.16 }), RangeError);
  assert.ok(run('bandArc', { replacement: 314.159 }).revisedArc > 0);
});

test('ceramic break-even output holds the second run energy fixed', () => {
  const r = run('ceramicEnergy');
  close(r.breakEvenKg, 8400 / 31);
  close(16.8 / r.breakEvenKg, r.rateA);
  const matched = run('ceramicEnergy', { massB: 300 });
  close(matched.rateB, 0.056);
  close(matched.change, -300 / 31);
  assert.equal(run('ceramicEnergy', { heatB: 0, fanB: 0 }).breakEvenKg, null);
});

test('extruder zone reserves both sides and distinguishes 1 micrometre from exact fit', () => {
  const r = run('barrelZone');
  assert.equal(r.maxWidth, 45.3);
  assert.equal(r.minZone, 51.5);
  assert.equal(r.margin, -0.7);
  for (const [width, margin] of [[45, 0.3], [45.299, 0.001], [45.3, 0], [45.301, -0.001]]) {
    assert.equal(run('barrelZone', { width }).margin, margin);
  }
  assert.throws(() => run('barrelZone', { zone: 5.5 }), RangeError);
  assert.throws(() => run('barrelZone', { left: 51 }), RangeError);
});

test('cast pocket uses the specified offset even for an asymmetric casting', () => {
  const r = run('castPocket');
  assert.deepEqual([r.center, r.low, r.high, r.delta, r.excess], [65, 58, 62, 5, 3]);
  assert.equal(run('castPocket', { offset: 40, width: 95 }).delta, 0);
  assert.equal(run('castPocket', { edge: 15 }).center, 60);
  for (const [offset, excess] of [[37.999, 0.001], [38, 0], [42, 0], [42.001, 0.001]]) {
    const result = run('castPocket', { offset });
    assert.equal(result.excess, excess);
    assert.equal(result.message.includes('On the limit'), excess === 0);
  }
  assert.equal(run('castPocket', { tolerance: 0, offset: 39.999 }).delta, -0.001);
  for (const offset of [0, 90, 91]) assert.throws(() => run('castPocket', { offset }), RangeError);
});

test('each barrel replacement shortcut points to the illustrated answer and its own calculator', () => {
  for (const key of ['bandArc', 'ceramicEnergy', 'barrelZone', 'castPocket']) {
    const p = products.find(p => p.id === sizingTools[key].product);
    const matches = [p.entrySelection, ...productReferences.get(p.id)]
      .filter(section => section?.[2]?.anchor === p.quickCheck[1]);
    assert.equal(matches.length, 1, key);
    const options = matches[0][2];
    assert.equal(options.quickAnswer, true, key);
    assert.equal(options.sizingTool, key);
    assert.ok(options.drawing.alt && options.drawing.caption && p.inquiryReview, key);
  }
});
