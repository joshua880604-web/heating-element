import test from 'node:test';
import assert from 'node:assert/strict';
import { sizingTools, evaluateSizing } from '../public/product-sizing.js';
import { products } from '../src/catalog.mjs';
import { prioritizeDecision } from '../src/product-decisions.mjs';
import { productReferences } from '../src/product-references.mjs';
import { orderChecks } from '../src/order-checks.mjs';

function check(key, changes = {}) {
  const tool = sizingTools[key];
  const inputs = Object.fromEntries(tool.fields.map(([name,, value]) => [name, value]));
  return evaluateSizing(tool, { ...inputs, ...changes });
}

test('each flexible heater question retains its calculator and order destination', () => {
  const targets = [
    ['controlled-heating-tapes', 'heating-tape-wrap-length', 'tapeWrap'],
    ['flexible-heaters', 'flexible-heater-material-selection', 'pad'],
    ['polyimide-heaters', 'polyimide-heater-catalog-same-size-ratings', 'filmRatings'],
    ['silicone-rubber-heaters', 'silicone-switch-off-peak', 'siliconePeak'],
  ];
  for (const [id, anchor, key] of targets) {
    const p = products.find(item => item.id === id);
    const { lead, entry, references } = prioritizeDecision(id, p.entrySelection, p.selection, productReferences.get(id));
    const opening = (lead ?? entry)[2];
    assert.equal(opening.anchor, anchor);
    assert.equal(opening.quickAnswer, true);
    assert.equal(orderChecks.get(id).anchor, anchor);
    const sections = [lead, entry, p.comparison, ...references].filter(Boolean);
    assert.equal(sections.filter(s => s[2]?.quickAnswer).length, 1);
    assert.equal(sections.find(s => s[2]?.sizingTool === key)[2].anchor, p.quickCheck[1]);
    assert.equal(sizingTools[key].product, id);
    assert.ok(p.inquiryReview);
  }
});

test('fixed tape length and normal turn spacing are independent constraints', () => {
  for (const turns of [2, 10, 20, 100]) {
    const result = check('tapeWrap', { turns });
    const length = Math.sqrt((turns * Math.PI * 50) ** 2 + 500 ** 2);
    assert.ok(Math.abs(length - result.length) < 1e-10);
    assert.ok(Math.abs(500 * Math.PI * 50 / length - 25 - result.gap) < 1e-11);
    assert.ok(Math.abs(1600 - length - result.balance) < 1e-10);
  }
  assert.match(check('tapeWrap').message, /48.45 mm short/);
  assert.match(check('tapeWrap', { turns: 20 }).message, /0.3107 mm overlap/);
  assert.match(check('tapeWrap', { available: 1648.454 }).message, /short/);
  assert.match(check('tapeWrap', { available: 1648.455 }).message, /excess/);
  assert.equal(check('tapeWrap', { available: 0 }).balance, null);
  assert.throws(() => check('tapeWrap', { available: -1 }), RangeError);
});

test('both borders use the same internal hole and full precision for the power comparison', () => {
  const r = check('pad');
  assert.deepEqual([r.area, r.revisedArea], [71, 54]);
  assert.equal(r.change.toFixed(2), '31.48');
  assert.equal(r.equalLoadWatts.toFixed(2), '13.69');
  assert.ok(Math.abs(r.equalLoadWatts / r.revisedArea - 18 / 71) < 1e-12);
  assert.equal(check('pad', { revised: 5 }).change, 0);
  assert.equal(check('pad', { revised: 0 }).revisedDensity, 0.2);
  assert.throws(() => check('pad', { revised: 40 }), RangeError);
  assert.throws(() => check('pad', { excluded: 6000 }), RangeError);
  assert.equal(check('pad', { excluded: 5999.999 }).revisedArea, 0.00001);
});

test('two film nameplates can have either equal power or equal resistance and still differ', () => {
  const { original, proposed, message } = check('filmRatings');
  assert.deepEqual([original, proposed], [360, 1440]);
  assert.match(message, /Voltage mismatch/);
  const sameOhms = check('filmRatings', { watts: 160 });
  assert.equal(sameOhms.original, sameOhms.proposed);
  assert.match(sameOhms.message, /Voltage mismatch/);
  assert.match(check('filmRatings', { volts: 120, watts: 40.001 }).message, /Power mismatch/);
  assert.match(check('filmRatings', { volts: 120 }).message, /Ratings match.*adhesive/);
  for (const key of ['oldVolts', 'oldWatts', 'volts', 'watts']) {
    for (const bad of [0, '', 'NaN', '1.2345']) assert.throws(() => check('filmRatings', { [key]: bad }), RangeError);
  }
});

test('minimum film bonding dimensions include shift and clearance at both edges', () => {
  const { minWidth, minLength } = check('filmFit');
  assert.deepEqual([minWidth, minLength], [51.2, 101.2]);
  const at = check('filmFit', { landWidth: minWidth, landLength: minLength });
  assert.deepEqual([at.across, at.along], [0.25, 0.25]);
  assert.equal(check('filmFit', { landWidth: 51.199 }).across, 0.2495);
});

test('a local temperature allowance reduces the permitted peak exactly once', () => {
  const r = check('siliconePeak');
  assert.deepEqual([r.rise, r.upper, r.maxReading, r.margin], [11, 83, 78, -3]);
  assert.equal(check('siliconePeak', { peak: 76 }).margin, 2);
  assert.match(check('siliconePeak', { peak: 78 }).message, /At the limit/);
  assert.equal(check('siliconePeak', { peak: 78.001 }).margin, -0.001);
  assert.equal(check('siliconePeak', { peak: 77.999 }).margin, 0.001);
  assert.throws(() => check('siliconePeak', { peak: 69.999 }), RangeError);
});
