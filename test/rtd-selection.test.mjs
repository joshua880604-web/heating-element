import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/catalog.mjs';
import { heaterOrderExamples } from '../src/heater-order-examples.mjs';
import { thermocoupleOrderExamples } from '../src/thermocouple-order-examples.mjs';
import { installationExamples } from '../src/thermocouple-installation.mjs';
import { serviceExamples } from '../src/thermocouple-service.mjs';
import { rtdExamples } from '../src/rtd-selection.mjs';
import { sizingTools, evaluateSizing } from '../public/product-sizing.js';
import { pt100Ohms } from '../public/rtd-checks.js';

const close = (a,b) => assert.ok(Math.abs(a-b) < 1e-9, a+' vs '+b);
const n = text => parseFloat(text.replace('−','-'));
const rows = id => rtdExamples.get(id).table.slice(1).map(row => row.map(n));

test('RTD selection questions stay on distinct existing products without displacing earlier examples', () => {
  const all = [...heaterOrderExamples, ...thermocoupleOrderExamples, ...installationExamples,
    ...serviceExamples, ...rtdExamples];
  assert.equal(rtdExamples.size, 15);
  assert.equal(new Map(all).size, all.length);
  assert.equal(new Set(all.map(([,e]) => e.title)).size, all.length);
  for (const [id,e] of rtdExamples) {
    assert.ok(products.some(p => p.id === id), id);
    assert.match(e.source[1], /^https:\/\//);
    assert.equal(e.table.length,3);
    assert.ok(e.table.every(row => row.length === 3 && row.every(Boolean)));
    if (!e.tool) assert.equal(e.presets,undefined);
  }
});

const expected = {
  pt100Leads: [{loop:0.3,error:0.80330187206},{loop:0.9,error:2.41050470081}],
  pt1000: [{budget:0.80342610208,maxLength:9.042826276,loop:0.8},{budget:0.7585369,maxLength:8.48171125,loop:0.8}],
  rtdMismatch: [{difference:0.01,error:0.01/0.39083},{difference:0.07,error:0.07/0.39083}],
  twoCurrentRise: [{rise:0.03,zero:25,limit:0.05/3},{rise:0.005,zero:25.025,limit:0.05/3}],
  springWindow: [{under:0,over:0},{under:0,over:0.5}],
  rtdProjection: [{tip:12,margin:2},{tip:8,margin:-2}],
  rtdSpan: [{near:3,far:33},{near:-5,far:25}],
  rtdScale: [{ideal:12,error:0.25},{ideal:12,error:1}],
};
test('eight RTD tools use paired, complete inputs and reproduce the published comparisons', () => {
  const used = [];
  for (const [id,e] of rtdExamples) {
    if (!e.tool) continue;
    used.push(e.tool);
    const tool = sizingTools[e.tool];
    assert.equal(tool.product,id);
    assert.equal(e.presets.length,2);
    e.presets.forEach(([,inputs],i) => {
      assert.deepEqual(Object.keys(inputs).sort(),tool.fields.map(([name])=>name).sort());
      const r = evaluateSizing(tool,inputs);
      for (const [key,value] of Object.entries(expected[e.tool][i])) close(r[key],value);
      const [a,b,c] = rows(id)[i];
      switch (e.tool) {
        case 'pt100Leads':
          close(a,r.loop);
          close(b,Number(r.indicated.toFixed(3)));
          close(c,b-inputs.temperature);
          break;
        case 'pt1000':
          close(a,inputs.temperature);
          close(b,Number(r.budget.toFixed(4)));
          assert.ok(r.message.includes(c+' m.'));
          assert.match(r.message,i ? /exceeds/ : /within/);
          assert.match(evaluateSizing(tool,{...inputs,length:c}).message,/within/);
          assert.match(evaluateSizing(tool,{...inputs,length:(c+0.001).toFixed(3)}).message,/exceeds/);
          break;
        case 'rtdMismatch':
          close(a,inputs.b*1000);
          close(b,r.difference*1000);
          close(c,Number(r.error.toPrecision(4)));
          break;
        case 'twoCurrentRise':
          close(a,inputs.highT);
          close(b,r.rise);
          close(c,r.zero);
          assert.equal(r.unresolved,i === 1);
          break;
        case 'springWindow':
          close(a,inputs.free);
          assert.ok(r.message.includes(e.table[i+1][1]));
          break;
        case 'rtdProjection':
          close(a,inputs.wall);
          close(b,r.tip);
          close(c,Math.abs(r.margin));
          break;
        case 'rtdSpan':
          close(a,inputs.wall);
          close(b,r.near);
          close(c,r.far);
          break;
        case 'rtdScale':
          close(b,inputs.temp);
          close(c,r.error);
          break;
      }
    });
  }
  assert.deepEqual(used.sort(),Object.keys(expected).sort());
});

test('Pt1000 wiring allowance agrees with independent curve differences across zero and near endpoints', () => {
  const base = rtdExamples.get('pt1000-sensors').presets[0][1];
  const run = data => evaluateSizing(sizingTools.pt1000,{...base,...data});
  for (let t = -200; t < 850; t++) {
    for (const delta of [0.001,0.2,1,23.456,200,850]) {
      if (t+delta > 850) continue;
      close(run({temperature:t,error:delta}).budget,10*(pt100Ohms(t+delta)-pt100Ohms(t)));
    }
  }
  assert.match(run({temperature:100,rate:37.69}).message,/within/);
  assert.match(run({temperature:100,rate:37.70}).message,/exceeds/);
  assert.match(run({error:0.001,contacts:0,rate:100000}).message,/Less than 1 mm/);
  assert.throws(() => run({temperature:849.999,error:0.002}),RangeError);
});

test('static examples agree with element limits, power, wall comparisons, travel and simulation resistance', () => {
  for (const [a,b,difference] of rows('dual-element-rtd-probes')) {
    for (const t of [a,b]) assert.ok(Math.abs(t-150) <= 0.15+0.002*150);
    close(b-a,difference);
  }
  rows('thin-film-rtd-elements').forEach(([,mv,mw],i) => {
    const ma = i ? 0.25 : 1;
    close(mv,ma*(i ? 1000 : 100));
    close(mw,ma*mv/1000);
  });
  for (const [,reading,bias] of rows('surface-mount-rtd-probes')) close(reading-80,bias);
  rows('bearing-rtd-probes').forEach(([,advance,reach],i) => {
    close(advance,1.5*(i+1)/4);
    close(reach,32+advance);
  });
  for (const [,u,insert] of rows('sanitary-rtd-probes')) close(insert,u+20.35);
  for (const [,temp,margin] of rows('miniature-rtd-probes')) close(margin,85-temp);
  for (const [,loop,reading] of rows('rtd-calibrators')) close(reading,pt100Ohms(100)+loop);
});

test('equal-looking rounded Pt1000 resistances explain opposite decisions a millimeter apart', () => {
  const cold = rtdExamples.get('pt1000-sensors').presets[0][1];
  const run = length => evaluateSizing(sizingTools.pt1000,{...cold,length}).message;
  assert.match(run(9.042), /within.*Remaining margin before rounding ≈ 66.1 µΩ/);
  assert.match(run(9.043), /exceeds.*Excess before rounding ≈ 13.9 µΩ/);
  assert.doesNotMatch(run(9), /before rounding/);
});
