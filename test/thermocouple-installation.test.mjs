import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/catalog.mjs';
import { installationExamples as examples } from '../src/thermocouple-installation.mjs';
import { heaterOrderExamples } from '../src/heater-order-examples.mjs';
import { thermocoupleOrderExamples } from '../src/thermocouple-order-examples.mjs';
import { sizingTools, evaluateSizing } from '../public/product-sizing.js';
import { referenceMillivolts as emf } from '../public/thermocouple-reference.js';

const tools = new Map();
for (const [id, e] of examples) if (e.tool) tools.set(e.tool, id);

test('installation questions stay on distinct existing products and use only matching tools', () => {
  assert.equal(examples.size, 31);
  assert.equal(tools.size, 15);
  const combined = [...heaterOrderExamples, ...thermocoupleOrderExamples, ...examples];
  assert.equal(new Map(combined).size, combined.length);
  assert.equal(new Set(combined.map(([, e]) => e.title)).size, combined.length);
  for (const [id, e] of examples) {
    assert.ok(products.some(p => p.id === id), id);
    assert.match(e.source[1], /^https:\/\//);
    assert.equal(e.table.length, 3);
    assert.ok(e.table.every(row => row.length === e.table[0].length));
    if (!e.tool) {
      assert.equal(e.presets, undefined);
      continue;
    }
    const t = sizingTools[e.tool];
    assert.equal(t.product, id);
    assert.equal(e.presets.length, 2);
    const messages = e.presets.map(([, input]) => {
      assert.deepEqual(Object.keys(input).sort(), t.fields.map(([name]) => name).sort());
      const result = evaluateSizing(t, input);
      assert.ok(result.message && !/undefined|NaN|Infinity/.test(result.message));
      return result.message;
    });
    assert.notEqual(...messages);
  }
});

// Independently calculate the design quantities that change the purchase decision.
const checks = {
  fittingSweep: v => ({required:v.radius+3, margin:35-v.radius}),
  miElbow: v => ({tail:60-v.radius, total:180-(2-Math.PI/2)*v.radius}),
  armorSweep: v => ({entry:75-v.start, exit:v.start+360-435}),
  rollSpeed: v => ({start:Math.PI*v.rpm/10, finish:Math.PI*v.rpm/4}),
  lugEngagement: v => ({engagement:17-v.stack, clearance:v.stack-5}),
  clampRange: v => ({low:100-2*22, high:100-2*18, covered:v.min<=56 && v.max>=64}),
  magneticGap: v => ({edge:40-Math.sqrt(1600-64), junction:40-Math.sqrt(1600-v.offset**2)}),
  furnaceShift: v => ({low:(3-v.lastBound)-(-1+v.firstBound), high:(3+v.lastBound)-(-1-v.firstBound)}),
  furnaceLining: v => ({after:228-v.newFace, required:v.newFace+60, reserve:190-v.newFace}),
  extensionLoop: v => ({total:25*v.pair+1, maxLength:11/v.pair}),
  compensationRange: v => ({lower:6, upper:96-v.hot}),
  connectorHeat: v => ({plug:34, socket:144-v.socketPeak}),
  plugPitch: v => ({gap:11-v.right/2, required:11+v.right/2}),
  spliceCover: v => ({needed:30+v.offset, overlap:Math.max(0,18-v.offset)}),
  jackArray: v => ({x:8.1+(v.columns-1)*14.3, y:16.7+(v.rows-1)*23.8}),
};

for (const [key, compute] of Object.entries(checks)) {
  test(key + ' reproduces both selection rows including units and rounding', () => {
    const e = examples.get(tools.get(key));
    for (const [i,[,input]] of e.presets.entries()) {
      const output = evaluateSizing(sizingTools[key], input);
      for (const [name, expected] of Object.entries(compute(input))) {
        if (typeof expected === 'boolean') assert.equal(output[name], expected);
        else assert.ok(Math.abs(output[name] - expected) < 1e-8, name);
      }
      const display = {
        fittingSweep: output.required + ' mm',
        miElbow: output.total?.toFixed(1) + ' mm',
        armorSweep: input.start + input.length + ' mm',
        rollSpeed: output.finish?.toFixed(1) + ' m/min',
        lugEngagement: output.engagement + ' mm',
        clampRange: output.covered ? 'Full estimate' : 'Partial',
        magneticGap: output.junction?.toFixed(3) + ' mm',
        furnaceShift: '+' + output.high + ' °C',
        furnaceLining: output.required + ' mm',
        extensionLoop: output.total + ' Ω',
        compensationRange: input.hot + input.error + ' °C',
        connectorHeat: (output.socket>0 ? '+' : '') + output.socket + ' K',
        plugPitch: output.required + ' mm',
        spliceCover: output.needed + ' mm',
        jackArray: output.x + ' × ' + output.y + ' mm',
      }[key];
      assert.ok(e.table[i+1].join(' ').includes(display.replace('-', '−')), display);
    }
  });
}

test('fixed comparisons use a common datum, diametral clearance and metric conversions', () => {
  const rows = id => examples.get(id).table.slice(1);
  const values = (id,col) => rows(id).map(row => parseFloat(row[col].replace('−','-')));
  assert.deepEqual(values('high-pressure-thermocouples',1),[25.4/4,6]);
  assert.deepEqual(values('spring-loaded-thermocouple',1),[60,63].map(d=>64-d));
  assert.deepEqual(values('thermocouple-bayonet-adapters',1),[14,19].map(h=>44+h));
  assert.deepEqual(values('micro-thermocouples',2),[0.04,0.06].map(l=>+(0.36-2*l-0.01*25.4).toFixed(3)));
  assert.ok(examples.get('flexible-sheathed-thermocouples').caseText.includes((160+Math.PI*10).toFixed(2)));
  assert.deepEqual(values('compression-fitting-thermocouples',1),[45,56].map(h=>145-h));
  assert.deepEqual(values('surface-mount-thermocouple',2),[146-150,149-150]);
  assert.deepEqual(values('self-adhesive-thermocouples',1),[3+4,9+4]);
  assert.ok(examples.get('tube-skin-thermocouples').caseText.includes((90*Math.PI/3).toFixed(1)));
  assert.deepEqual(values('washer-thermocouples',2),[5-6,8-6]);
  assert.deepEqual(values('flanged-thermocouple',1),[512-506,512-511]);
  assert.deepEqual(values('ceramic-sheathed-thermocouples',1),[420-430,450-430]);
  assert.deepEqual(values('kiln-thermocouples',2),[2.5,3].map(inches=>+(25.4*inches+65-115).toFixed(1)));
  assert.deepEqual(values('high-temperature-thermocouple-connectors',2),[200-215,200-185]);
});

test('PCB readings bracket the compensated Type K voltage within half a display count', () => {
  for (const row of examples.get('pcb-thermocouple-connectors').table.slice(1)) {
    const [pin,display,error] = row.map(s=>parseFloat(s.replace('−','-')));
    const mv = emf('K',200) + emf('K',25) - emf('K',pin);
    assert.ok(emf('K',display-0.005) <= mv && emf('K',display+0.005) >= mv);
    assert.equal(+(display-200).toFixed(2),error);
  }
});
