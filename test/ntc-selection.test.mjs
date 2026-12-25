import test from 'node:test';
import assert from 'node:assert/strict';
import { ntcExamples } from '../src/ntc-selection.mjs';
import { products, guides } from '../src/catalog.mjs';
import { sizingTools, evaluateSizing } from '../public/product-sizing.js';

const id = 'ntc-thermistor-probes';
const e = ntcExamples.get(id);
const base = { supply: 3.3, fixed: 10000, element: 10000, delta: 2 };
const divider = changes => evaluateSizing(sizingTools.ntcDivider, { ...base, ...changes });
const close = (a, b) => assert.ok(Math.abs(a-b) <= 1e-12 * Math.max(1,Math.abs(b)), a+' vs '+b);

test('NTC guide and probe calculators route to the same existing inquiry product', () => {
  assert.equal(products.filter(p => p.id === id).length,1);
  const guide = guides.find(g => g.slug === 'ntc-thermistor-guide');
  assert.equal(guide.quoteProduct,id);
  const tools = guide.sections.map(s => s[2]?.sizingTool).filter(Boolean);
  assert.deepEqual(tools.sort(),['ntcBeta','ntcDivider','ntcResistance','ntcTemperature']);
  assert.equal(e.tool,'ntcFit');
  for (const tool of [...tools,e.tool]) assert.equal(sizingTools[tool].product,id);
});

test('both harness examples include one external loop and compare the full range at 85 °C', () => {
  assert.equal(e.presets.length,2);
  e.presets.forEach(([,values],i) => {
    const maxLoop = i ? 14 : 6;
    assert.deepEqual(values,{point:85,min:1020,max:1120,lower:1030+2,upper:1110+maxLoop});
    const fit = evaluateSizing(sizingTools.ntcFit,values);
    assert.equal(fit.fits,i===0);
    assert.equal(fit.lowMargin,12);
    assert.equal(fit.highMargin,10-maxLoop);
    assert.equal(e.table[i+1][1],i ? '1,032–1,124' : '1,032–1,116');
    assert.equal(e.table[i+1][2],i ? '−4 Ω' : '+4 Ω');
  });
});

test('DC divider uses power in the NTC only and the installed dissipation factor', () => {
  const r = divider({});
  close(r.voltage,1.65);
  close(r.current,0.000165);
  close(r.power,0.27225);
  close(r.rise,0.136125);
  close(r.peak,r.power);
  close(divider({supply:5}).rise,0.3125);
  close(divider({delta:4}).rise,r.rise/2);
  for (const delta of [0,0.0001,-1,'',Infinity]) assert.throws(()=>divider({delta}),RangeError);
});

test('the highest divider power occurs at equal resistance over the permitted input range', () => {
  for (const fixed of [0.001,100,4700,10000,100000,1e10]) {
    for (const element of [0.001,100,4700,10000,100000,1e10]) {
      const r = divider({fixed,element});
      close(r.voltage,base.supply/(1+fixed/element));
      close(r.power,1000*r.voltage**2/element);
      close(r.power + 1000*r.current**2*fixed,1000*base.supply*r.current);
      if (element === fixed) close(r.peak,r.power);
      else assert.ok(r.peak > r.power);
    }
  }
});

test('10K and 100K probes at the same interval beta retain their 10:1 ratio', () => {
  for (const r25 of [10000,100000]) {
    const {ohms} = evaluateSizing(sizingTools.ntcResistance,{r25,beta:3950,temperature:50});
    close(ohms/r25,0.358818258192908829);
    const fit = evaluateSizing(sizingTools.ntcBeta,{low:25,cold:r25,high:50,warm:ohms.toFixed(3)});
    assert.ok(Math.abs(fit.value-3950)<0.001);
  }
});
