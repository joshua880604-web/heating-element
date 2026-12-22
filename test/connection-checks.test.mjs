import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSizing, sizingGroups, sizingTools } from '../public/product-sizing.js';
import { connectionChecks } from '../public/connection-checks.js';
import { connectionCases } from '../src/connection-cases.mjs';
import { calculatorDirectory } from '../src/calculator-directory.mjs';
import { productReferences } from '../src/product-references.mjs';
import { purchaseReview } from '../src/purchase-review.mjs';
import { products } from '../src/catalog.mjs';

function run(key, changes = {}) {
  const tool = connectionChecks[key];
  const base = Object.fromEntries(tool.fields.map(([name,, value]) => [name, String(value)]));
  return evaluateSizing(tool, { ...base, ...changes });
}
function near(x, y, tolerance = 1e-6) {
  assert.ok(Math.abs(x - y) < tolerance, x + ' vs ' + y);
}

test('all wire and connector cases keep their product, evidence, calculator and RFQ destination together', () => {
  const entries = calculatorDirectory().flatMap(group => group.items);
  const keys = [];
  for (const [id, section] of connectionCases) {
    assert.ok(productReferences.get(id).includes(section));
    assert.ok(purchaseReview.has(id));
    const {anchor, sizingTool: key} = section[2];
    if (!key) continue;
    keys.push(key);
    const tool = connectionChecks[key];
    assert.equal(tool.product, id);
    assert.equal(sizingGroups[key], 'connectionChecks');
    assert.equal(sizingTools[key], tool);
    const path = products.find(product => product.id === id).path + '#' + anchor;
    assert.deepEqual(entries.filter(item => item.path === path), [{path, name:tool.title}]);
    for (const [name,,, low, high] of tool.fields) {
      for (const invalid of ['', '1e1', 'NaN', '1.0001', low-1, high+1]) {
        assert.throws(() => run(key, {[name]:invalid}), RangeError);
      }
    }
  }
  assert.deepEqual(keys.sort(), Object.keys(connectionChecks).sort());
});

test('two cable reversals are invisible at equal temperatures and reverse the extension EMF otherwise', () => {
  const result = run('reversedExtension');
  // Type K table rounded to 1 µV at 20 and 60 °C.
  near(result.shift, 2 * (0.798 - 2.436), 0.002);
  near(result.indicated, 321.94, 0.0005);
  assert.equal(run('reversedExtension', {head:20}).error, 0);
  assert.equal(run('reversedExtension', {head:20,input:60}).shift, -result.shift);
  assert.throws(() => run('reversedExtension', {hot:-270}), RangeError);
});

test('Type S margins apply only within both contact bounds of the corresponding row', () => {
  const check = changes => run('typeSContact', changes);
  assert.equal(check().sca.margin, null);
  assert.equal(check().scb.margin, -20);
  assert.equal(check({high:90}).sca.margin, 10);
  assert.equal(check({low:0, high:100, allowance:30}).sca.margin, 0);
  assert.equal(check({high:100.001}).sca.margin, null);
  assert.equal(check({high:200, allowance:59.999}).scb.margin, -0.001);
  assert.equal(check({high:200.001}).scb.margin, null);
  assert.equal(check({low:-0.001}).scb.margin, null);
  assert.throws(() => check({low:30,high:29.999}), RangeError);
});

test('microvolt offset uses the Type K curve at the operating point and checks both boundaries', () => {
  near(run('connectorEmf').error, 1.184, 0.0005);
  near(run('connectorEmf', {hot:0}).error, 1.266, 0.0005);
  near(run('connectorEmf', {hot:0,offset:4096}).indicated, 100, 0.02);
  assert.ok(run('connectorEmf', {offset:-50}).error < 0);
  assert.equal(run('connectorEmf', {hot:1372,offset:0}).error, 0);
  assert.throws(() => run('connectorEmf', {hot:1372}), RangeError);
  assert.throws(() => run('connectorEmf', {hot:-270,offset:-1}), RangeError);
});

test('MPJ envelope counts intervals between discrete holes, down to a single opening', () => {
  const {x, y, dx, dy} = run('jackArray');
  assert.deepEqual([x,y,dx,dy], [108.2,40.5,1.8,1.5]);
  const one = run('jackArray', {columns:1,rows:1,width:8.1,height:16.699});
  assert.deepEqual([one.dx,one.dy], [0,-0.001]);
  assert.equal(run('jackArray', {columns:9}).dx, -12.5);
  for (const changes of [{columns:1.5},{rows:1.001}]) {
    assert.throws(() => run('jackArray', changes), RangeError);
  }
});

test('two-wire contact resistances add even when matched, with no intermediate rounding', () => {
  const {added, error} = run('pt100Contacts');
  assert.equal(added, 0.12);
  near(error, 0.31640419);
  assert.equal(run('pt100Contacts', {outbound:60,returnPath:60}).error, error);
  assert.equal(run('pt100Contacts', {outbound:0,returnPath:0,temp:-200}).error, 0);
  assert.equal(run('pt100Contacts', {outbound:0.001,returnPath:0}).added, 0.000001);
  assert.throws(() => run('pt100Contacts', {temp:850}), RangeError);
});
