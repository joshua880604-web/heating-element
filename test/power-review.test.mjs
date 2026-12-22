import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSizing, sizingGroups, sizingTools } from '../public/product-sizing.js';
import { powerReview } from '../public/power-review.js';
import { powerCases } from '../src/power-cases.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';

function run(key, overrides = {}) {
  const tool = sizingTools[key];
  const defaults = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...defaults, ...overrides });
}
function close(actual, expected, tolerance = 1e-10) {
  assert.ok(Math.abs(actual - expected) <= tolerance, actual + ' vs ' + expected);
}

test('each power review has one product, source, calculator and acceptance record', () => {
  assert.equal(new Set(powerCases.map(([id]) => id)).size, 6);
  assert.equal(powerCases.length, Object.keys(powerReview).length);
  for (const [key, tool] of Object.entries(powerReview)) {
    const matches = powerCases.filter(([, section]) => section[2].sizingTool === key);
    assert.equal(matches.length, 1);
    const [[id, section]] = matches;
    assert.equal(id, tool.product);
    assert.ok(section[1].some(part => Array.isArray(part) && part[1].startsWith('https://')));
    assert.ok(productReferences.get(id).includes(section) && purchaseReview.has(id));
    assert.equal(sizingGroups[key], 'powerReview');
    assert.equal(sizingTools[key], tool);
    for (const [name,,, min, max] of tool.fields) {
      for (const invalid of ['', 'NaN', '1e3', '1.0001', min - 1, max + 1]) {
        assert.throws(() => run(key, { [name]: invalid }), RangeError);
      }
    }
  }
});

test('high-line current and signed SSR margin preserve decimal equality', () => {
  assert.equal(run('relayHeadroom').amps, 24);
  assert.equal(run('relayHeadroom').margin, -2);
  assert.equal(run('relayHeadroom', { ohms: 12 }).margin, 1);
  assert.equal(run('relayHeadroom', { volts: 0.21, ohms: 0.7, allowed: 0.3 }).margin, 0);
  assert.ok(run('relayHeadroom', { volts: 0.211, ohms: 0.7, allowed: 0.3 }).margin < 0);
  assert.equal(run('ssrCase').caseTemp, 73);
  assert.equal(run('ssrCase', { air: 50 }).margin, -3);
});

test('SCR phase power agrees with independent midpoint sampling of conducting voltage', () => {
  const n = 20000;
  for (const angle of [0, 0.001, 30, 60, 89.999, 90, 120, 150, 179, 179.999, 180]) {
    const result = run('phaseDelay', { angle });
    const span = (180 - angle) * Math.PI / 180;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const v = 240 * Math.SQRT2 * Math.sin(span * (i + 0.5) / n);
      sum += v * v / 24;
    }
    const meanWatts = sum / n * span / Math.PI;
    close(result.watts, meanWatts, meanWatts * 2e-9);
    close(result.rms * result.amps, result.watts);
  }
  assert.equal(run('phaseDelay', { angle: 0 }).watts, 2400);
  assert.equal(run('phaseDelay', { angle: 180 }).watts, 0);
  assert.equal(run('phaseDelay', { angle: 90 }).watts, 1200);
  close(run('phaseDelay').watts + run('phaseDelay', { angle: 120 }).watts, 2400);
  assert.equal(run('scrBurst').watts, 600);
  assert.equal(run('scrTransfer', { power: 2.4 }).squared, 0.6);
});

test('filtered airflow satisfies the energy balance and rejects nonpositive temperature rise', () => {
  const { flow } = run('cabinetFlow');
  close(flow / 3600 * 1.2 * 1005 * 10, 300);
  close(run('cabinetFlow', { inlet: 35 }).flow, flow * 2);
  for (const inlet of [40, 41]) assert.throws(() => run('cabinetFlow', { inlet }), RangeError);
  close(run('panelDelta').b, Math.sqrt(700));
  close(run('panelDelta', { bc: 2.4, ca: 2.4 }).a, 10 * Math.sqrt(3));
});

test('peak assessment separates rise before and after current cessation', () => {
  const { before, after, upper, margin } = run('limitCoast');
  assert.deepEqual([before, after, upper, margin], [2, 6, 191, -1]);
  assert.equal(run('limitCoast', { peak: 189.9, allowance: 0.1 }).margin, 0);
  assert.equal(run('limitCoast', { peak: 189.901, allowance: 0.1 }).margin, -0.001);
  for (const off of [179, 189]) assert.throws(() => run('limitCoast', { off }), RangeError);
  assert.equal(run('limitTrip').upper, 182.5);
});

test('four equal quarter bends add one circumference with slack counted separately', () => {
  const result = run('capillaryRoute');
  close(result.required, 925 + Math.PI * 50);
  close(result.margin, -82.07963267949);
  assert.equal(run('capillaryRoute', { bends: 0, straight: 924.9, slack: 75.1 }).margin, 0);
  assert.throws(() => run('capillaryRoute', { bends: 1.5 }), RangeError);
  assert.throws(() => run('capillaryRoute', { straight: 0, slack: 0, bends: 0 }), RangeError);
});

test('reclosure bounds cover all independent opening and differential extrema', () => {
  const { cold, warm, margin } = run('resetEnvelope');
  assert.deepEqual([cold, warm, margin], [70, 90, -5]);
  for (const open of [95, 105]) for (const gap of [15, 25]) {
    assert.ok(open - gap >= cold && open - gap <= warm);
  }
  assert.equal(run('resetEnvelope', { high: 100.1, minGap: 15.1 }).margin, 0);
  for (const invalid of [{ low: 106 }, { maxGap: 14 }, { low: -260 }]) {
    assert.throws(() => run('resetEnvelope', invalid), RangeError);
  }
});
