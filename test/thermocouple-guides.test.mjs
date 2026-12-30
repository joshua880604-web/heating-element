import test from 'node:test';
import assert from 'node:assert/strict';
import { guides } from '../src/catalog.mjs';
import { channelBudget, iecTolerance } from '../public/measurement-checks.js';
import { referenceMillivolts as emf, referenceTemperatureC, convertReading } from '../public/thermocouple-reference.js';
import { chartPoint } from '../public/type-k-lookup.js';

const section = (slug, anchor) => guides.find(g => g.slug === slug)
  .sections.find(([, , options]) => options?.anchor === anchor)[2];

test('published IEC rows include the overlapping T boundary and stop at the J limit', () => {
  const points = section('thermocouple-accuracy', 'type-t-accuracy').table;
  assert.deepEqual(points[2], ['-80 °C', 'Outside class', 'Outside class', '±1.2 °C']);
  assert.deepEqual(points[3], ['-40 °C', '±0.5 °C', '±1 °C', '±1 °C']);
  assert.deepEqual(points[6], ['200 °C', '±0.8 °C', '±1.5 °C', 'Outside class']);
  const kj = section('thermocouple-accuracy', 'type-k-and-j-accuracy').table;
  assert.deepEqual(kj[3], ['500 °C', '±2 °C', '±3.75 °C']);
  for (const [point, cls1, cls2] of kj.slice(1)) {
    assert.deepEqual([cls1, cls2], [1, 2].map(n => '±' + iecTolerance('J', n, parseFloat(point)) + ' °C'));
  }
  assert.throws(() => iecTolerance('J', 1, 800));
});

test('channel check includes CJC once and keeps exact zero distinct from small overruns', () => {
  const k = iecTolerance('K', 1, 500);
  const oven = { total: 3.1, remaining: -0.1 };
  assert.deepEqual(channelBudget(k, 3, 0.6, 0.5), oven);
  assert.deepEqual(channelBudget(k, 3, 0.6, 0.3, 0.2), oven);
  assert.equal(channelBudget(k, 3.1, 0.6, 0.5).remaining, 0);
  assert.equal(channelBudget(k, 4, 0.6, 0.5).remaining, 0.9);
  assert.equal(channelBudget(iecTolerance('T', 3, -80), 0.5, 0, 0).remaining, -0.7);
  assert.equal(channelBudget(iecTolerance('K', 2, 500.001), 3.75, 0, 0).remaining, -0.0000075);
  for (const bad of [[2, 0, 0, 0], [2, 3, -1, 0], [2, 3, 0, NaN], [2, 3, 0, 0, -0.1], [2, 3, 0, Infinity]]) {
    assert.throws(() => channelBudget(...bad), RangeError);
  }
});

test('printed K endpoint is recognized only at a zero reference, strict inverse remains strict', () => {
  assert.deepEqual(convertReading('K', -6.458, 0), { temperature: -270, printedMinimum: true });
  assert.ok(Number.isNaN(referenceTemperatureC('K', -6.458)));
  for (const [mv, ref] of [[-6.458001, 0], [-6.459, 0], [-6.458, -1], [54.887, 0]]) {
    assert.ok(Number.isNaN(convertReading('K', mv, ref).temperature));
  }
  assert.equal(convertReading('K', -6.458, 25).printedMinimum, false);
  assert.equal(convertReading('J', -6.458, 0).printedMinimum, false);
  assert.ok(Math.abs(convertReading('K', 3.096, 25).temperature - 100) < 0.001);
});

test('K chart lookup uses the entered temperature for mV and rounds only the row locator', () => {
  assert.equal(chartPoint(500, 'f').mv.toFixed(3), '10.561');
  assert.equal(chartPoint(500, 'c').mv.toFixed(3), '20.644');
  assert.equal(chartPoint(-454, 'f').c, -270);
  assert.equal(chartPoint(2501.6, 'f').c, 1372);
  assert.equal(chartPoint(101, 'f').nearest, 38);
  assert.equal(chartPoint(101, 'f').mv, emf('K', 69 * 5 / 9));
  for (const t of [-271, 1372.1, NaN, Infinity]) assert.equal(chartPoint(t, 'c'), null);
  const chart = section('type-k-thermocouple-chart', 'type-k-millivolt-chart').chart;
  for (let t = -270; t <= 1372; t++) {
    const mv = chart.valueAt(t);
    assert.equal(chartPoint(t, 'c').mv.toFixed(3), mv);
    assert.equal(Math.round(convertReading('K', Number(mv), 0).temperature), t);
  }
});

test('temperature intervals and junction examples use unrounded NIST voltages', () => {
  for (const [start, delta, sensitivity] of [[200, '0.4001', '40.01'], [500, '0.4263', '42.63'], [800, '0.4095', '40.95']]) {
    const change = emf('K', start + 10) - emf('K', start);
    assert.equal(change.toFixed(4), delta);
    assert.equal((change * 100).toFixed(2), sensitivity);
  }
  for (const [ref, raw] of [[0, '4.096'], [25, '3.096'], [50, '2.073'], [100, '0.000']]) {
    assert.equal((emf('K', 100) - emf('K', ref)).toFixed(3), raw);
  }
});
