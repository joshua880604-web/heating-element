import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/catalog.mjs';
import { heaterOrderExamples } from '../src/heater-order-examples.mjs';
import { thermocoupleOrderExamples } from '../src/thermocouple-order-examples.mjs';
import { installationExamples } from '../src/thermocouple-installation.mjs';
import { serviceExamples as cases } from '../src/thermocouple-service.mjs';
import { sizingTools, evaluateSizing } from '../public/product-sizing.js';
import { referenceMillivolts } from '../public/thermocouple-reference.js';

const rows = id => cases.get(id).table.slice(1);
const number = text => parseFloat(text.replace('−','-'));
const column = (id,col) => rows(id).map(row => number(row[col]));
const fixed = (value, places) => Number(value.toFixed(places));

test('each service case belongs to a distinct existing page and preserves the earlier selections', () => {
  const all = [...heaterOrderExamples, ...thermocoupleOrderExamples, ...installationExamples, ...cases];
  assert.equal(cases.size, 39);
  assert.equal(new Map(all).size, all.length);
  assert.equal(new Set(all.map(([,e]) => e.title)).size, all.length);
  for (const [id, e] of cases) {
    assert.ok(products.some(p => p.id === id), id);
    assert.match(e.source[1], /^https:\/\//);
    assert.equal(e.table.length, 3);
    assert.ok(e.table.every(row => row.length === e.table[0].length && row.every(Boolean)));
    if (!e.tool) assert.equal(e.presets, undefined);
  }
});

// Fixed engineering checkpoints independent of the live result formatter.
const results = {
  alloyOrder: [{rh:8.24,pt:8.48},{rh:8.64,pt:8.48}],
  noiseSpan: [{span:28,variation:28/41},{span:8,variation:8/41}],
  txRange: [{lower:-20,upper:60},{lower:10,upper:60}],
  cableBlanks: [{yieldCount:11,required:30.036,shortage:0.036},{yieldCount:12,required:29.796,remnant:204}],
  dualChannel: [{pair:2.4,channels:2.1,residual:0.3},{pair:2.4,channels:0.1,residual:2.3}],
  junctionPitch: [{span:900,pitch:180},{span:900,pitch:150}],
  autoclaveRoute: [{total:4,internal:-0.1,external:0.3},{total:4,internal:0.1,external:0.1}],
  retortTime: [{reference:109,residual:0.4},{reference:109.5,residual:-0.1}],
  bathLevel: [{depth:55,gap:-15},{depth:30,gap:10}],
  exhaustTrend: [{mean:492,delta:9,spread:4},{mean:506,delta:12,spread:2}],
  probeStep: [{target:88.2,seconds:6.8},{target:88.2,seconds:8.8}],
  typeCPoints: [{firstSize:'0.003',nextSize:'0.005'},{firstSize:'0.005',nextSize:'0.010'}],
};
const tools = [...cases.values()].filter(e => e.tool);
test('twelve different product calculators have loadable service comparisons', () => {
  assert.equal(tools.length,12);
  assert.deepEqual(tools.map(e => e.tool).sort(), Object.keys(results).sort());
});

for (const [id, e] of cases) {
  if (!e.tool) continue;
  test(e.tool + ' loads both service records into its own product with the correct result', () => {
    const tool = sizingTools[e.tool];
    assert.equal(tool.product,id);
    assert.equal(e.presets.length,2);
    const messages = e.presets.map(([, data], i) => {
      assert.deepEqual(Object.keys(data).sort(),tool.fields.map(([name])=>name).sort());
      const r = evaluateSizing(tool,data);
      const expected = results[e.tool][i];
      const row = e.table[i+1];
      if (e.tool === 'typeCPoints') {
        assert.equal(row[0], expected.firstSize+' in');
        assert.equal(number(row[1]),data.first);
        assert.equal(number(row[2]),data.second);
        assert.ok(r.a.startsWith('±1% for '+expected.firstSize));
        assert.ok(r.b.startsWith('±1% for '+expected.nextSize));
      } else {
        for (const [key,value] of Object.entries(expected)) assert.ok(Math.abs(r[key]-value)<1e-9,key);
        const visible = {
          alloyOrder: [1,r.rh], noiseSpan:[2,r.variation], txRange:[1,r.lower],
          cableBlanks:[2,r.yieldCount], dualChannel:[2,r.residual], junctionPitch:[1,r.pitch],
          autoclaveRoute:[1,r.internal], retortTime:[2,r.residual], bathLevel:[2,r.gap],
          exhaustTrend:[2,r.delta], probeStep:[2,r.seconds],
        };
        const [index,value] = visible[e.tool];
        assert.equal(number(row[index]),fixed(value,3));
      }
      return r.message;
    });
    assert.notEqual(messages[0],messages[1]);
  });
}

test('stranded conductor area, KX roll yield and resistance use the correct units', () => {
  assert.deepEqual(column('stranded-thermocouple-wire',1), [0.20,0.25].map(d=>fixed(7*Math.PI*d*d/4,3)));
  assert.equal(number(rows('stranded-thermocouple-wire')[1][2]),(1.25**2-1)*100);
  for (const [loop,stock,resistance] of rows('type-k-thermocouple-wire').map(row=>row.map(number))) {
    assert.equal(stock,4*(24+loop));
    assert.equal(resistance,fixed(1+0.36*(24+loop),2));
  }
});

test('NIST reference table comparisons are differences of EMFs at the stated endpoints', () => {
  const k = t => fixed(referenceMillivolts('K',t),3);
  const nRise = fixed(2.774-0.525,3);
  const kRise = fixed(k(100)-k(20),3);
  assert.deepEqual(column('type-n-thermocouple-wire',2),[nRise,kRise]);
  assert.ok(cases.get('type-n-thermocouple-wire').caseText.includes((kRise-nRise).toFixed(3)+' mV'));
  assert.deepEqual(column('handheld-thermocouple-probes',1),[k(0),k(100)]);
  assert.deepEqual(column('handheld-thermocouple-probes',2),[0,4.279]);
  assert.ok(cases.get('handheld-thermocouple-probes').caseText.includes(Math.round((4.279-k(100))*1000)+' µV'));
});

test('scan budget, remaining step error and response deadline use distinct time bases', () => {
  assert.deepEqual(column('fine-wire-thermocouples',1),[1,4].map(n=>(n+1)*100));
  for (const [tau,rise,missed] of rows('bare-wire-thermocouples').map(row=>row.map(number))) {
    const error = 60*Math.exp(-0.30/tau);
    assert.equal(rise,fixed(60-error,2));
    assert.equal(missed,fixed(error,2));
  }
  assert.deepEqual(column('fast-response-thermocouples',2),[0.95,0.99].map(x=>fixed(-10/Math.log(1-x),3)));
  assert.ok(cases.get('fast-response-thermocouples').caseText.includes((100*(1-Math.exp(-10/3))).toFixed(2)+'%'));
});

test('mechanical examples retain signed margins, shoulder and internal junction offsets', () => {
  for (const [id,col,expected] of [
    ['waterproof-thermocouples',1,[410-360,410-430]],
    ['needle-thermocouples',2,[50-28-18,50-35-18]],
    ['food-thermocouple-probes',2,[40/2+4,56/2+4]],
    ['melt-bolt-thermocouples',1,[38-1,38-1.5]],
    ['retractable-melt-bolt-thermocouples',1,[12-3,12-5]],
    ['type-k-exhaust-gas-thermocouples',2,[80-26-4,80-41-4]],
    ['molten-metal-thermocouples',2,[500-25-385,500-65-385]],
    ['bearing-metal-thermocouples',1,[52-49.5,52-51]],
    ['quick-disconnect-thermocouples',2,[19-22,28-22]],
    ['pizza-oven-thermocouples',1,[20-12+2,28-12+2]],
    ['vacuum-chamber-thermocouples',1,[640+70,845+70]],
  ]) assert.deepEqual(column(id,col),expected,id);
  for (const [reach,interval] of rows('industrial-oven-thermocouples')) {
    const center=number(reach)-8;
    assert.equal(interval,(center-6)+'–'+(center+6)+' mm');
  }
});
