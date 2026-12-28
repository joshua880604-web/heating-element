import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {changes, notify} from '../scripts/indexnow.mjs';

const before = {'/': ['2026-12-25', 'a'], '/de/': ['2026-12-25', 'b']};
const after = {'/': ['2026-12-26', 'a'], '/de/': ['2026-12-25', 'c'], '/uk/': ['2026-12-26', 'd']};
const urls = ['https://heatthermo.com/de/', 'https://heatthermo.com/uk/'];

test('skip date-only edits, include same-day edits and additions once', async () => {
  assert.deepEqual(changes(before, after), urls);
  const request = () => assert.fail('Unexpected network call');
  assert.deepEqual(await notify(before, after, {request}), {urlList: urls});
  assert.deepEqual(await notify(after, after, {send:true,request}), {urlList: []});
  for (const path of ['//outside.test/', '/x/?mail=1', '/x/#form', '/a/../b/', 'https://outside.test/']) {
    assert.throws(() => changes(before, {[path]: ['date', 'z']}), /Invalid page/);
  }
});

function simulate(status, mode) {
  const calls = [];
  async function request(url, options) {
    calls.push(url);
    assert.equal(options.redirect, 'error');
    if (url.endsWith('.txt')) {
      const key = readFileSync('public' + new URL(url).pathname, 'utf8');
      assert.equal(url, 'https://heatthermo.com/' + key + '.txt');
      return new Response(mode === 'wrong key' ? 'wrong' : key);
    }
    if (url.endsWith('/sitemap.xml')) {
      return new Response(mode === 'missing' ? '' : urls.map(u => '<loc>' + u + '</loc>').join(''));
    }
    assert.equal(url, 'https://api.indexnow.org/indexnow');
    assert.equal(options.method, 'POST');
    const data = JSON.parse(options.body);
    assert.equal(data.host, 'heatthermo.com');
    assert.equal(data.keyLocation, calls[0]);
    assert.equal(data.keyLocation, 'https://heatthermo.com/' + data.key + '.txt');
    assert.deepEqual(data.urlList, urls);
    return new Response('', {status});
  }
  return notify(before, after, {send:true,request});
}

test('check real key file and canonical sitemap before sending one batch', async () => {
  for (const status of [200,202]) assert.deepEqual(await simulate(status), {status,urlList:urls});
  await assert.rejects(simulate(200, 'wrong key'), /Wrong IndexNow key/);
  await assert.rejects(simulate(200, 'missing'), /Missing from production/);
  for (const status of [400,403,422,429,503]) await assert.rejects(simulate(status), new RegExp('HTTP ' + status));
});
