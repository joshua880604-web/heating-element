import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const origin = 'https://heatthermo.com';
const key = '292984ad62da0bd6ea79c178ffb1c50c';
const keyLocation = origin + '/' + key + '.txt';
const endpoint = 'https://api.indexnow.org/indexnow';

export function changes(before, after) {
  const paths = Object.keys(after).filter(path => before[path]?.[1] !== after[path][1]);
  if (paths.some(path => !/^\/(?:[a-z0-9-]+\/)*$/.test(path))) throw Error('Invalid page path');
  if (paths.length > 10000) throw Error('IndexNow batch limit exceeded');
  return paths.map(path => origin + path);
}

export async function notify(before, after, {send = false, request = fetch} = {}) {
  const urlList = changes(before, after);
  if (!urlList.length || !send) return {urlList};
  async function read(url) {
    const response = await request(url, {redirect: 'error', signal: AbortSignal.timeout(20000)});
    if (response.status !== 200) throw Error(url + ' returned ' + response.status);
    return response.text();
  }
  if ((await read(keyLocation)).trim() !== key) throw Error('Wrong IndexNow key on production');
  const sitemap = await read(origin + '/sitemap.xml');
  const urls = new Set(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]));
  for (const url of urlList) {
    if (!urls.has(url)) throw Error('Missing from production sitemap: ' + url);
  }
  const response = await request(endpoint, {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(30000),
    headers: {'Content-Type': 'application/json; charset=utf-8'},
    body: JSON.stringify({host: new URL(origin).hostname, key, keyLocation, urlList}),
  });
  if (![200, 202].includes(response.status)) throw Error('IndexNow HTTP ' + response.status);
  return {urlList, status: response.status};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [base, flag, ...rest] = process.argv.slice(2);
  if (!/^[a-f0-9]{40}$/.test(base) || (flag && flag !== '--send') || rest.length) {
    throw Error('Usage: node scripts/indexnow.mjs PREVIOUS_COMMIT_SHA [--send]');
  }
  const file = 'src/page-revisions.json';
  const before = JSON.parse(execFileSync('git', ['show', base + ':' + file], {encoding: 'utf8'}));
  const after = JSON.parse(readFileSync(file, 'utf8'));
  const {urlList, status} = await notify(before, after, {send: flag === '--send'});
  console.log(urlList.join('\n'));
  console.log(urlList.length, 'URLs.', status ? 'IndexNow HTTP ' + status : 'No submission.');
}
