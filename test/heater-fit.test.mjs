import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSizing } from '../public/product-sizing.js';
import { heaterFit } from '../public/heater-fit.js';
import { dutyCases } from '../src/heater-duty.mjs';

function check(id, overrides = {}) {
  const tool = heaterFit[id];
  const defaults = Object.fromEntries(tool.fields.map(([key,,value]) => [key, String(value)]));
  return evaluateSizing(tool, {...defaults, ...overrides});
}
function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-9, actual + ' vs ' + expected);
}

test('drawing checks belong to exactly one product with a matching inquiry destination', () => {
  for (const [key, tool] of Object.entries(heaterFit)) {
    const matches = dutyCases.filter(([, section]) => section[2].sizingTool === key);
    assert.equal(matches.length, 1);
    assert.equal(matches[0][0], tool.product);
    const name = tool.fields[0][0];
    for (const invalid of ['', 'NaN', '-1', '0.0001', '2e8']) {
      assert.throws(() => check(key, {[name]:invalid}), RangeError);
    }
  }
});

test('zones conserve power and use active area, including an unpowered zone', () => {
  const z = check('padZones');
  near(z.loadA, 0.2);
  near(z.loadB, 9/26);
  near(z.mean, 18/71);
  near(z.wattsA, 810/71);
  near(z.wattsA + z.wattsB, 18);
  near(z.wattsA/45, z.wattsB/26);
  assert.equal(check('padZones',{wb:0}).loadB,0);
  assert.throws(() => check('padZones',{wa:0,wb:0}), RangeError);
});

test('tank duty includes vessel energy, accounts for loss once and guards zero net power', () => {
  const tank = check('coldTank');
  near(tank.energy, 34440);
  near(tank.required, 10 + 11/30);
  near(tank.duration, 51.25);
  near(check('coldTank',{power:9}).duration, 70);
  near(check('coldTank',{vessel:0}).energy, 33440);
  for (const power of [0,0.8]) assert.equal(check('coldTank',{power}).duration,null);
});

test('both deposit faces reduce the gap and a closed gap cannot become negative', () => {
  const gap = check('finPassage');
  near(gap.clean, 5.5);
  near(gap.gap, 3.5);
  near(gap.reduction, 400/11);
  near(check('finPassage',{pitch:4}).gap, 1.5);
  for (const layer of [2.75,3]) assert.equal(check('finPassage',{layer}).gap,0);
  assert.throws(() => check('finPassage',{width:6}), RangeError);
});

test('litres per square metre give mm of drawdown with exact minimum coverage', () => {
  const tank = check('rimDrawdown');
  near(tank.drop,25);
  near(tank.end,147.4);
  near(tank.margin,-5);
  near(check('rimDrawdown',{area:0.5}).margin,-10);
  near(check('rimDrawdown',{flow:0}).margin,20);
  assert.equal(check('rimDrawdown',{seconds:20}).margin,0);
  near(check('rimDrawdown',{seconds:20.001}).margin,-0.001);
  assert.match(check('rimDrawdown',{seconds:180}).message,/exposed/);
});

test('cold-end tolerance is counted once at the controlling wall edge', () => {
  const stack = check('coldEndStack');
  assert.equal(stack.nearest,30);
  assert.equal(stack.required,34);
  assert.equal(stack.margin,-2);
  assert.equal(check('coldEndStack',{cold:34}).margin,0);
  assert.equal(check('coldEndStack',{cold:33.999}).margin,-0.001);
  assert.throws(() => check('coldEndStack',{short:33}),RangeError);
});
