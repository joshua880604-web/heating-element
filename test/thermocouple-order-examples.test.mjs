import test from 'node:test';
import assert from 'node:assert/strict';
import { thermocoupleOrderExamples as examples } from '../src/thermocouple-order-examples.mjs';
import { referenceMillivolts as emf } from '../public/thermocouple-reference.js';
import { sizingTools, evaluateSizing } from '../public/product-sizing.js';

function cases(type) {
  const {tool, presets} = examples.get('type-' + type);
  return presets.map(([, values]) => evaluateSizing(sizingTools[tool], values));
}

test('each selection question is unique and examples use the matching product calculator', () => {
  assert.equal(examples.size, 9);
  assert.equal(new Set([...examples.values()].map(x => x.title)).size, 9);
  for (const [id, {table, tool, presets}] of examples) {
    assert.equal(table.length, 3);
    assert.ok(table.every(row => row.length === table[0].length));
    if (!tool) {
      assert.ok(['thermocouples', 'type-e', 'type-r', 'type-b'].includes(id));
      assert.equal(presets, undefined);
      continue;
    }
    const {product, fields} = sizingTools[tool];
    assert.equal(product, id);
    assert.equal(presets.length, 2);
    for (const [, values] of presets) {
      assert.deepEqual(Object.keys(values).sort(), fields.map(([k]) => k).sort());
    }
  }
});

test('J and K bayonet outputs agree with ITS-90 at both points and the terminal correction is applied once', () => {
  const {table, caseText} = examples.get('thermocouples');
  for (const [index, type] of ['K', 'J'].entries()) {
    assert.deepEqual(table[index+1].slice(1), [100,200].map(t => emf(type,t).toFixed(3) + ' mV'));
  }
  assert.ok(caseText.includes((10.779 - 8.138).toFixed(3) + ' mV'));
  const rows = examples.get('type-j').table;
  for (const [i, r] of cases('j').entries()) {
    const expected = 10.779 - [1.019,2.059][i];
    assert.ok(Math.abs(r.expected - expected) < 0.0005);
    assert.equal(rows[i+1][1], expected.toFixed(3) + ' mV');
    assert.equal(r.residual, Math.round((9.760 - expected) * 1000));
  }
});

test('K response times and remaining errors on opposite sides of the dwell limit', () => {
  for (const [i, r] of cases('k').entries()) {
    const tau = [5,3][i];
    const time = tau * Math.log(40);
    const remaining = 80 * Math.exp(-12 / tau);
    assert.ok(Math.abs(r.required - time) < 1e-10);
    assert.ok(Math.abs(r.residual - remaining) < 1e-10);
    assert.deepEqual(examples.get('type-k').table[i+1], [tau + ' s',time.toFixed(2) + ' s',remaining.toFixed(2) + ' °C']);
    assert.equal(r.required <= 12, i === 1);
  }
});

test('T removes the chamber gradient and N removes reference movement from the change', () => {
  assert.deepEqual(cases('t').map(({a,b,change}) => [a,b,change]), [[1.4,0.2,-1.2],[0.2,0.2,0]]);
  assert.deepEqual(cases('n').map(({initialError,laterError,change}) => [initialError,laterError,change]), [[1.2,3.5,2.3],[1.2,1.5,0.3]]);
});

test('S uses insertion rather than assembly length and checks both ends of the interval', () => {
  for (const [i,r] of cases('s').entries()) {
    const center = 500 - [12,22][i];
    assert.deepEqual([r.low,r.high,r.margin],[center-3,center+3, Math.min(center-3-480,510-center-3)]);
    assert.equal(examples.get('type-s').table[i+1][1], r.low + '–' + r.high + ' mm');
  }
});

test('NIST tabulated mV for E, R, S and B use a zero reference and preserve signs at 1 µV resolution', () => {
  const e = examples.get('type-e');
  const mid = 6.319 / 13.421 * 200;
  assert.deepEqual(e.table[1], ['100 °C','6.319 mV',mid.toFixed(2) + ' °C']);
  assert.ok(e.caseText.includes((100-mid).toFixed(2) + ' °C'));
  for (const [i,[t,r,s]] of [[100,647,646],[1200,13228,11951]].entries()) {
    assert.deepEqual(examples.get('type-r').table[i+1], [t+' °C',(r/1000).toFixed(3)+' mV',(s/1000).toFixed(3)+' mV',(r-s)+' µV']);
  }
  const b = examples.get('type-b');
  assert.deepEqual(b.table.slice(1).map(row => row.slice(0,2)), [['20 °C','−0.003 mV'],['40 °C','0.000 mV']]);
  assert.ok(b.caseText.includes('6.786 mV'));
});
