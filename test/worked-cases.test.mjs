import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/catalog.mjs';
import { orderChecks } from '../src/order-checks.mjs';
import { workedCases } from '../src/worked-cases.mjs';
import { alternatives, comparisonTable } from '../src/parameter-comparison.mjs';
import { sizingTools, evaluateSizing } from '../public/product-sizing.js';
import { referenceMillivolts as emf, referenceTemperatureC as temperature } from '../public/thermocouple-reference.js';

test('comparison pairs change one named input and reproduce both live results', () => {
  const productIds = new Set(products.map(p => p.id));
  for (const [key, [changed, value]] of Object.entries(alternatives)) {
    const tool = sizingTools[key];
    assert.ok(productIds.has(tool.product), key);
    const { table, notes } = comparisonTable(key);
    const fields = Object.fromEntries(tool.fields.map(([name,, v]) => [name, v]));
    assert.equal(table[0][0], tool.fields.find(([name]) => name === changed)[1]);
    for (const [i, input] of [fields, {...fields, [changed]: value}].entries()) {
      const result = evaluateSizing(tool, input);
      assert.deepEqual(table[i + 1], [String(input[changed]), result.message]);
      assert.ok(result.note && notes.includes(result.note), key);
      for (const numeric of Object.values(result).filter(x => typeof x === 'number')) {
        assert.ok(Number.isFinite(numeric), key);
      }
    }
  }
});

test('worked decisions stay on their intended opening question', () => {
  const titles = new Set();
  for (const [id, {anchor, title, text}] of workedCases) {
    assert.equal(orderChecks.get(id).anchor, anchor);
    assert.ok(text && title && !titles.has(title), id);
    titles.add(title);
  }
});

test('check cold ends, time delay and dwell against independent expressions', () => {
  for (const [cold, message] of comparisonTable('uBend').table.slice(1)) {
    const heated = 2 * 150 + 20 * Math.PI - 2 * Number(cold);
    const density = 240 / (Math.PI * 0.8 * heated / 10);
    assert.ok(message.includes(heated.toFixed(1) + ' mm'));
    assert.ok(message.includes(density.toFixed(3) + ' W/cm²'));
  }
  for (const [seconds, message] of comparisonTable('ibcWithdrawal').table.slice(1)) {
    assert.ok(message.includes((540 - 60 * Number(seconds) / 60 - 3) + ' L'));
  }
  for (const [seconds, message] of comparisonTable('kResponse').table.slice(1)) {
    assert.ok(message.includes((100 * Math.exp(-Number(seconds) / 4)).toPrecision(4) + ' °C'));
  }
});

test('check Type K and Type N examples against the rounded ITS-90 tables', () => {
  // mV at 0 °C reference. NIST table entries are published to 0.001 mV.
  const k = t => Number(emf('K', t).toFixed(3));
  const excess = k(90) - k(25) - (2.480 - 0.659);
  const indicated = 522 + (16.748 + excess - 17.592) / (17.630 - 17.592);
  const wire = workedCases.get('type-n-thermocouple-wire').text;
  assert.ok(wire.includes(excess.toFixed(3) + ' mV'));
  assert.ok(wire.includes(indicated.toFixed(1) + ' °C'));
  const block = workedCases.get('thermocouple-terminal-blocks').text;
  assert.ok(block.includes((k(50) - k(35)).toFixed(3) + ' mV'));
  for (const t of [31, 39]) {
    const signal = k(200) - k(t) + k(30);
    const board = workedCases.get('pcb-thermocouple-connectors').text;
    assert.ok(board.includes(signal.toFixed(3) + ' mV'));
    assert.ok(board.includes('about ' + Math.round(temperature('K', signal)) + ' °C'));
  }
});
