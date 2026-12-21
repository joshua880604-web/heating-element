import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';
import { calculatorDirectory, productTools } from '../src/calculator-directory.mjs';
import { products } from '../src/catalog.mjs';

function run(name, changes = {}) {
  const tool = sizingTools[name];
  const defaults = Object.fromEntries(tool.fields.map(([key,,value]) => [key,value]));
  return evaluateSizing(tool, {...defaults,...changes});
}

test('Type J bench comparison uses the difference of the unrounded EMFs', () => {
  for (const [tip,terminal,reading] of [
    [100,25,3.992], [100,40,3.210], [25,100,-3.992],
    [760,0,42.919], [1200,0,69.553], [-210,0,-8.095], [0,0,0],
  ]) {
    const result = run('jBench',{tip,terminal,reading});
    assert.ok(Math.abs(result.expected-reading)<0.0005);
    assert.equal(result.residual,0);
    assert.doesNotMatch(result.message,/-0 µV/);
  }
  assert.equal(run('jBench').residual,20);
  assert.equal(run('jBench',{reading:3.990}).residual,-2);
  assert.throws(()=>run('jBench',{terminal:-210.001}),RangeError);
  assert.throws(()=>run('jBench',{tip:1200.001}),RangeError);
});

test('T5R lookup respects inclusive endpoints and leaves the unlisted interval open', () => {
  const at = first => run('typeCPoints',{first}).a;
  assert.match(at(0),/±4.5 °C/);
  assert.match(at(425),/±4.5 °C/);
  assert.match(at(425.5),/between published/);
  for (const [point,sizeCount] of [[426,5],[1750,5],[1750.001,4],[1975,4],[1975.001,3],[2325,3],[2325.001,0],[2760,0]]) {
    assert.equal((at(point).match(/0\.\d{3}/g) ?? []).length,sizeCount);
  }
  assert.equal(run('typeCPoints').b,at(2000));
  assert.throws(()=>run('typeCPoints',{second:-1}),RangeError);
});

test('connector margins compare the two local housing peaks and allow exact contact with the limit', () => {
  const normal = run('connectorHeat');
  assert.equal(normal.plug,30);
  assert.equal(normal.socket,-3);
  assert.match(normal.message,/Socket has the smaller margin/);
  const same = run('connectorHeat',{plugPeak:199.9,socketPeak:199.9,allowance:0.1});
  assert.equal(same.plug,0);
  assert.equal(same.socket,0);
  assert.match(same.message,/No extra margin/);
  assert.equal(run('connectorHeat',{plugLimit:170.001}).plug,0.001);
  assert.equal(run('connectorHeat',{plugLimit:169.999}).plug,-0.001);
  assert.throws(()=>run('connectorHeat',{allowance:-1}),RangeError);
});

test('all product calculator destinations are reachable in the product introduction', () => {
  const groups = calculatorDirectory();
  const nav = productTools(groups);
  for (const {path,quickCheck} of products) {
    const links = nav.get(path);
    const paths = groups.flatMap(group=>group.items).filter(item=>item.path.startsWith(path+'#'));
    assert.deepEqual(links.map(link=>path+'#'+link.anchor).sort(),paths.map(item=>item.path).sort());
    if (quickCheck) assert.deepEqual(links[0],{name:quickCheck[0],anchor:quickCheck[1]});
  }
});
