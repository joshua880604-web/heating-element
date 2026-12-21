import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/catalog.mjs';
import { productReferences } from '../src/product-references.mjs';
import { serviceReviews, servicePrompt } from '../src/service-reviews.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

function run(key, changes = {}) {
  const tool = sizingTools[key];
  const values = Object.fromEntries(tool.fields.map(([name,,value]) => [name,value]));
  return evaluateSizing(tool, {...values,...changes});
}

test('each service case is unique and uses its own product, form and blank record', () => {
  assert.equal(serviceReviews.length,37);
  for (const key of ['id','title','example','check','decision']) {
    assert.equal(new Set(serviceReviews.map(r => r[key])).size,serviceReviews.length);
  }
  for (const review of serviceReviews) {
    const product = products.find(p=>p.id===review.id);
    const matching = productReferences.get(review.id).filter(s=>s[2].anchor==='service-review');
    assert.equal(matching.length,1,review.id);
    const options = matching[0][2];
    assert.equal(options.links.at(-1)[1],'/request-a-quote/?product='+product.id+'#technical-requirements');
    if (review.tool) assert.equal(sizingTools[review.tool].product,review.id);
    if (review.source) assert.match(options.links[0][1],/^https:\/\//);
    const record = servicePrompt(review,product.name);
    assert.equal(review.fields.length,3);
    assert.ok(review.fields.every(field=>record.includes(field)));
    assert.ok(record.split('\n').slice(1).every(row=>row.endsWith(' — ')));
    assert.ok(!record.includes(review.example));
  }
});

test('SiC power shares use I²R for series and V²/R for parallel', () => {
  const example = run('sicShare');
  assert.deepEqual([example.seriesA, example.seriesB, example.parallelA, example.parallelB],[40,60,60,40]);
  for(const [a,b] of [[0.001,100000],[8,8],[1.5,3.025],[9,6]]) {
    const {seriesA, seriesB, parallelA, parallelB, message} = run('sicShare',{a,b});
    assert.ok(Math.abs(seriesA + seriesB - 100)<1e-10);
    assert.ok(Math.abs(parallelA + parallelB - 100)<1e-10);
    assert.ok(Math.abs(parallelA - (14400/a)/(14400/a+14400/b)*100)<1e-10);
    assert.ok(Math.abs(seriesB - (25*b)/(25*a+25*b)*100)<1e-10);
    assert.doesNotMatch(message,/= 100%/);
  }
  assert.throws(()=>run('sicShare',{b:0}), RangeError);
});

test('bore exchange separates stable position and probe differences including half a display count', () => {
  const nominal = run('boreExchange');
  assert.equal(nominal.probe,0.4);
  assert.equal(nominal.bore,0.2);
  for(const [probe,bore] of [[0,0],[0.321,-0.452],[-0.123,0.91]]) {
    const result = run('boreExchange',{a1:(20+probe+bore).toFixed(3),b2:20,a2:(20+probe).toFixed(3),b1:(20+bore).toFixed(3)});
    assert.equal(result.probe,probe);
    assert.equal(result.bore,bore);
  }
  assert.equal(run('boreExchange',{a1:0,b2:0,a2:0.001,b1:0}).bore,-0.0005);
});

test('transmitter endpoint errors distinguish common offset from span change', () => {
  const normal = run('loopEndpoints');
  assert.deepEqual([normal.lowError,normal.highError,normal.span,normal.spanError],[80,-80,15.84,-1]);
  assert.equal(run('loopEndpoints',{lower:4.001,upper:20.001}).spanError,0);
  assert.equal(run('loopEndpoints',{lower:4,upper:20.001}).spanError,0.00625);
  for (const upper of [3.99,4,31]) assert.throws(()=>run('loopEndpoints',{lower:4,upper}),RangeError);
});
