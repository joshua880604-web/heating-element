import test from 'node:test';
import assert from 'node:assert/strict';
import { sizingTools, evaluateSizing } from '../public/product-sizing.js';

function check(key, changes = {}) {
  const tool = sizingTools[key];
  const inputs = Object.fromEntries(tool.fields.map(([field, , value]) => [field, value]));
  return evaluateSizing(tool, { ...inputs, ...changes });
}

test('the two-wire example includes both conductors and counts contacts once', () => {
  const result = check('pt1000');
  assert.equal(result.loop, 1.1);
  assert.ok(Math.abs(result.budget - 0.96982015625) < 1e-10);
  assert.ok(Math.abs(result.maxLength - 8.6982015625) < 1e-10);
  assert.match(check('pt1000', { length: 8.698 }).message, /within/);
  assert.match(check('pt1000', { length: 8.699 }).message, /exceeds/);
});

test('wiring allowance follows the nominal Pt1000 curve at both ends of the supported interval', () => {
  const resistance = t => 1000 * (1 + 0.0039083 * t - 0.0000005775 * t * t);
  for (const temperature of [0, 100, 849.75]) {
    const { budget } = check('pt1000', { temperature });
    assert.ok(Math.abs(budget - (resistance(temperature + 0.25) - resistance(temperature))) < 1e-10);
  }
  assert.throws(() => check('pt1000', { temperature: 849.751 }), /850/);
  assert.throws(() => check('pt1000', { temperature: -1 }), RangeError);
});

test('no positive length remains when connection resistance consumes the budget', () => {
  const result = check('pt1000', { contacts: 1 });
  assert.equal(result.maxLength, 0);
  assert.match(result.message, /Connections alone/);
  assert.throws(() => check('pt1000', { rate: 0 }), RangeError);
});

test('rectangular heater applies the outside border before internal exclusions', () => {
  const result = check('pad');
  assert.equal(result.area, 71);
  assert.equal(result.density, 18 / 71);
  assert.match(result.message, /1.636 W\/in²/);
  assert.equal(check('pad', { border: 0 }).density, 0.2);
  assert.equal(check('pad', { border: 0, excluded: 0 }).area, 96);
});

test('reject a collapsed rectangle or empty footprint, including decimal edges', () => {
  for (const data of [{ border: 40 }, { border: 61 }, { excluded: 7700 }, { excluded: 7701 },
    { width: 20.1, length: 10.2, border: 5, excluded: 2.02 }]) {
    assert.throws(() => check('pad', data), RangeError);
  }
});

test('both tools reject invalid values and unsupported precision', () => {
  for (const value of ['', ' ', undefined, Infinity, -2, '1.0001', '1e4', NaN]) {
    for (const key of ['pt1000', 'pad']) assert.throws(() => check(key, { length: value }), RangeError);
  }
});
