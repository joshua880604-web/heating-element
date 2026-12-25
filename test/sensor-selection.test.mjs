import test from 'node:test';
import assert from 'node:assert/strict';
import { sensorExamples } from '../src/sensor-selection.mjs';
import { products } from '../src/catalog.mjs';
import { calculatorDirectory } from '../src/calculator-directory.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

const run = (tool, overrides) => {
  const spec = sizingTools[tool];
  const defaults = Object.fromEntries(spec.fields.map(([key,,initial]) => [key,initial]));
  return evaluateSizing(spec, {...defaults,...overrides});
};

test('all four measurement decisions have paired examples linked to the right calculator and product', () => {
  const directory = calculatorDirectory().flatMap(group => group.items);
  assert.equal(sensorExamples.size,4);
  assert.equal(new Set([...sensorExamples.values()].map(e => e.title)).size,4);
  for (const [id, example] of sensorExamples) {
    const tool = sizingTools[example.tool];
    const product = products.find(p => p.id === id);
    assert.equal(tool.product, id);
    assert.ok(directory.some(x => x.name === tool.title && x.path.startsWith(product.path+'#')),id);
    assert.equal(example.presets.length,2);
    assert.match(example.source[1],/^https:\/\//);
    for (const [,values] of example.presets) {
      assert.deepEqual(Object.keys(values).sort(),tool.fields.map(([key]) => key).sort());
      assert.ok(evaluateSizing(tool,values).message);
    }
  }
});

test('published comparisons reproduce the table numbers without intermediate rounding', () => {
  const results = id => {
    const e = sensorExamples.get(id);
    return e.presets.map(([,values]) => evaluateSizing(sizingTools[e.tool],values));
  };
  const ds = results('ds18b20-sensors');
  assert.deepEqual(ds.map(r => [r.conversion,r.total,r.margin]),[[187.5,239.5,10.5],[375,427,-177]]);
  const duct = results('duct-temperature-sensors');
  assert.deepEqual(duct.map(r => [r.depth,r.clearance,r.margin]),[[133.2,1.8,-3.2],[123.2,11.8,6.8]]);
  const ir = results('infrared-thermocouple-sensors');
  assert.deepEqual(ir.map(r => r.margin),[-0.5,1.5]);
  const [narrow,wide] = results('bimetal-thermometers');
  assert.equal(narrow.above,5);
  assert.equal(narrow.fits,false);
  assert.equal(narrow.margin,undefined);
  assert.equal(wide.fits,true);
  assert.equal(wide.margin,0);
});

test('DS18B20 shared conversion is counted once, including fractional millisecond scheduling boundaries', () => {
  for (const bits of [9,10,11,12]) {
    const conversion = 750 / 2 ** (12-bits);
    for (const count of [1,4,8,128]) {
      const cycle = (conversion*1000+count*12001+4001)/1000;
      const base = {bits,count,cycle,read:12.001,other:4.001};
      assert.equal(run('dsBusCycle',base).margin,0);
      assert.equal(run('dsBusCycle',{...base,cycle:(cycle-0.001).toFixed(3)}).margin,-0.001);
    }
  }
  for (const values of [{count:1.5},{bits:9.5},{bits:13},{read:0}]) {
    assert.throws(()=>run('dsBusCycle',values),RangeError);
  }
});

test('duct tip clearance uses the physical tip even when the sensing point remains behind the wall', () => {
  const flush = run('ductReach',{reach:70.125,wall:65.125,obstacle:10});
  assert.deepEqual([flush.depth,flush.tip,flush.margin],[0,5,0]);
  const recessed = run('ductReach',{reach:65,wall:66});
  assert.equal(recessed.depth,-6);
  assert.match(recessed.message,/behind/);
  const strike = run('ductReach',{obstacle:138.199});
  assert.equal(strike.clearance,-0.001);
  assert.equal(strike.margin,-5.001);
  assert.throws(()=>run('ductReach',{setback:203.201}),RangeError);
});

test('infrared clearance uses worst same-direction offset and retains half-micron edges', () => {
  assert.equal(run('spotMargin',{width:18,spot:11,shift:2.5}).margin,1);
  assert.equal(run('spotMargin',{width:18,spot:13.001,shift:2.5}).margin,-0.0005);
});

test('dial limits are inclusive and error eligibility requires full band coverage', () => {
  const point = {low:90,high:90,error:2};
  assert.equal(run('dialInterval',point).fits,true);
  assert.equal(run('dialInterval',{...point,error:2.001}).margin,-0.001);
  assert.equal(run('dialInterval',{...point,error:2.001}).fits,false);
  const outside = run('dialInterval',{low:9.999,high:90.001});
  assert.deepEqual([outside.below,outside.above,outside.fits],[0.001,0.001,false]);
  assert.equal(run('dialInterval',{start:-20,end:50,low:-20,high:50}).fits,true);
  for (const input of [{low:96},{end:10},{error:-1}]) assert.throws(()=>run('dialInterval',input),RangeError);
});
