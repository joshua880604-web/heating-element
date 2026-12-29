import test from 'node:test';
import assert from 'node:assert/strict';
import { guides } from '../src/catalog.mjs';
import { identifyPair } from '../public/wire-colors.js';
import { mismatch } from '../public/kj-mismatch.js';
import { pt100Degrees, pt100Ohms } from '../public/rtd-checks.js';
import { iecTolerance } from '../public/measurement-checks.js';

function chart(slug, anchor) {
  return guides.find(g => g.slug === slug).sections.find(([, , o]) => o?.anchor === anchor)[2].table.slice(1);
}

test('US and IEC lookup uses the visible chart in either order and withholds uncertain polarity', () => {
  const rows = chart('thermocouple-wire-color-code', 'thermocouple-wire-colors')
    .flatMap(([[type], a, b, c, d]) => [[type, 'US', a, b], [type, 'IEC', c, d]]);
  assert.equal(rows.length, 10);
  for (const [type, code, plus, minus] of rows) {
    const result = identifyPair(rows, code, plus, minus);
    assert.ok(result.includes('Type ' + type) && result.includes('(+) ' + plus) && result.includes('(−) ' + minus));
    assert.equal(identifyPair(rows, code, minus, plus), result);
    assert.doesNotMatch(identifyPair(rows, '', plus, minus), /Positive/);
  }
  assert.match(identifyPair(rows, 'US', 'Red', 'White'), /Type J.*Positive.*White/);
  assert.match(identifyPair(rows, 'IEC', 'Red', 'Yellow'), /No match/);
  assert.match(identifyPair(rows, 'US', 'Red', 'Red'), /different/);
});

test('K and J mismatch examples account for the actual terminal temperature', () => {
  for (const [tip, onJ, onK] of chart('type-k-vs-type-j-thermocouple', 'kj-input-error')) {
    assert.equal(mismatch('K', parseFloat(tip), 25).indicated.toFixed(2) + ' °C', onJ);
    assert.equal(mismatch('J', parseFloat(tip), 25).indicated.toFixed(2) + ' °C', onK);
  }
  assert.equal(mismatch('J', 100, 0).raw.toFixed(3), '5.269');
  assert.equal(mismatch('K', 200, 25).raw.toFixed(3), '7.138');
  assert.equal(mismatch('K', 200, 40).raw.toFixed(3), '6.527');
  for (const args of [['N', 200, 25], ['K', NaN, 25], ['K', 200, -250], ['J', 1200, 25]]) {
    assert.throws(() => mismatch(...args), RangeError);
  }
});

test('guide cases distinguish Pt100 curves and respect IEC class intervals', () => {
  assert.equal(pt100Ohms(100).toFixed(2), '138.51');
  assert.equal(pt100Degrees(139.20).toFixed(2), '101.83');
  assert.equal(iecTolerance('K', 2, 1100), 8.25);
  assert.equal(iecTolerance('T', 3, -80), 1.2);
  for (const type of ['R', 'S']) assert.equal(iecTolerance(type, 2, 1300), 3.25);
  for (const args of [['T', 2, 375], ['K', 1, 1100], ['K', 2, 1300], ['B', 2, 200]]) {
    assert.throws(() => iecTolerance(...args), RangeError);
  }
});
