import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSizing, sizingGroups, sizingTools } from '../public/product-sizing.js';
import { contactChecks } from '../public/contact-checks.js';
import { contactCases } from '../src/contact-cases.mjs';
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

test('heater fit cases link distinct sourced checks to their own product and RFQ', () => {
  assert.equal(new Set(contactCases.map(([id]) => id)).size, 4);
  assert.equal(contactCases.length, Object.keys(contactChecks).length);
  for (const [key, tool] of Object.entries(contactChecks)) {
    const matches = contactCases.filter(([, section]) => section[2].sizingTool === key);
    assert.equal(matches.length, 1);
    const [[id, section]] = matches;
    assert.equal(id, tool.product);
    assert.ok(productReferences.get(id).includes(section) && purchaseReview.has(id));
    assert.ok(section[1].some(link => Array.isArray(link) && link[1].startsWith('https://')));
    assert.equal(sizingGroups[key], 'contactChecks');
    assert.equal(sizingTools[key], tool);
    for (const [name,,, min, max] of tool.fields) {
      for (const invalid of ['', '1e3', 'NaN', '0.0001', min - 1, max + 1]) {
        assert.throws(() => run(key, { [name]: invalid }), RangeError);
      }
    }
  }
});

test('hot diametral clearance uses separate temperature rises and returns signed micrometres', () => {
  const { cold, hot, toolGrowth, sheathGrowth } = run('hotBore');
  assert.deepEqual([cold, hot, toolGrowth, sheathGrowth], [40, 10.6864, 21.6864, 51]);
  assert.equal(run('hotBore', { bodyRise: 400 }).hot, -6.3136);
  assert.equal(run('hotBore', { toolRise: 0, bodyRise: 0 }).hot, cold);
  assert.equal(run('hotBore', { toolRate: 17, toolRise: 300 }).hot, 40.204);
  assert.throws(() => run('hotBore', { bore: 9.999 }), RangeError);
  assert.equal(run('boreFit').minimum, 0.02);
});

test('free expansion preserves zero contact and very small deviations either side', () => {
  const values = { bore: 10.02, toolRise: 0, bodyRate: 10, bodyRise: 200 };
  assert.equal(run('hotBore', values).hot, 0);
  assert.equal(run('hotBore', { ...values, bodyRise: 199.999 }).hot, 0.0001);
  assert.equal(run('hotBore', { ...values, bodyRise: 200.001 }).hot, -0.0001);
  assert.equal(run('hotBore', { bore: 100, body: 100, toolRate: 40, bodyRate: 40, toolRise: 1500, bodyRise: 1500 }).hot, 0);
});

test('cartridge full-on power follows V²/R and lateral area, with exact inch conversion', () => {
  const { area, actual, nominal, density, message } = run('cartridgeHighLine');
  close(actual, 252 ** 2 / 144);
  close(area, Math.PI * 8);
  close(density / nominal, 1.1025);
  close(density * 6.4516, 441 / (Math.PI * (10 / 25.4) * (80 / 25.4)));
  assert.match(message, /113\.205 W\/in²/);
  close(run('cartridgeHighLine', { supply: 120 }).actual, 100);
  close(run('cartridgeHighLine', { length: 40 }).density, 2 * density);
  close(run('cartridgeSegments').a, 2 * run('cartridgeSegments').combined);
});

test('band active area accounts for both exclusions and rejects a nonpositive remainder', () => {
  const { net, original, density } = run('bandNetArea');
  close(net, (Math.PI * 10 - 3.5) * 5);
  close(original, 900 / (net + 10));
  close(density, 900 / net);
  close(run('bandNetArea', { extra: 0 }).density, original);
  close(run('bandNetArea', { extra: 0, inactive: 1750 }).density, density);
  assert.throws(() => run('bandNetArea', { inactive: 15708, extra: 0 }), RangeError);
  assert.throws(() => run('bandNetArea', { extra: 14958 }), RangeError);
  close(run('bandLayout').gap, 100 * Math.PI / 12 - 20);
});

test('two complete helical regions conserve power and use axial advance, not the turn count minus one', () => {
  const a = run('coilPitchPower');
  close(a.gateLength, Math.hypot(88 * Math.PI, 12));
  close(a.bodyLength, Math.hypot(88 * Math.PI, 24));
  close(a.gateRate * 12 + a.bodyRate * 24, 360);
  close(a.gateW + a.bodyW, 360);
  close(a.gateW / a.bodyW, a.gateLength / a.bodyLength);
  const reversed = run('coilPitchPower', { gatePitch: 6, bodyPitch: 3 });
  close(reversed.gateRate, a.bodyRate);
  const even = run('coilPitchPower', { gatePitch: 6, gateTurns: 2 });
  close(even.gateRate, even.bodyRate);
  close(even.gateW, 120);
  for (const key of ['gateTurns', 'bodyTurns']) assert.throws(() => run('coilPitchPower', { [key]: 1.5 }), RangeError);
  assert.equal(run('coilClearance').margin, -0.05);
});
