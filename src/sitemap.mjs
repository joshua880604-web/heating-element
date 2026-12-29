import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Only the generated main content is passed here. Shared chrome, build timestamps
// and the catalog search bundle's filename do not describe a page revision.
export function contentFingerprinter(root) {
  const assets = new Map();
  return body => {
    const main = body
      .replace(/<a class="factory-photo-link"[^>]*>[\s\S]*?<\/a>/g, '')
      .replace(/<span class="guide-answer-label">[^<]*<\/span>/g, '')
      .replace(/<details class="guide-contents[^"]*">[\s\S]*?<\/details>/g, '');
    const text = main.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const hash = createHash('sha256').update(text);
    for (const [, attr, value] of main.matchAll(/\s(href|src|alt)="([^"]*)"/g)) {
      hash.update('\0' + attr + '=' + value);
      // Check the bytes as well: a drawing or PDF can change at the same URL.
      const path = value.split(/[?#]/, 1)[0];
      if (attr === 'alt' || !/^\/assets\/[\w.-]+$/.test(path)) continue;
      if (!assets.has(path)) {
        assets.set(path, createHash('sha256').update(readFileSync(join(root, path))).digest());
      }
      hash.update(assets.get(path));
    }
    return hash.digest('hex');
  };
}

function checkDate(date) {
  const parsed = new Date(date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(+parsed)
      || parsed.toISOString().slice(0, 10) !== date || +parsed > Date.now()) {
    throw new Error(`Invalid sitemap date: ${date}`);
  }
}

// Keep dates in source control so shallow clones and clean builds agree.
export function sitemapDates(hashes, args = [], file = new URL('./page-revisions.json', import.meta.url)) {
  const records = JSON.parse(readFileSync(file, 'utf8'));
  if (args[0] === '--record-lastmod') {
    const [, date, ...paths] = args;
    checkDate(date);
    if (!paths.length) throw new Error('Specify the exact page paths to update.');
    for (const path of paths) {
      if (!hashes.has(path)) throw new Error(`Unknown page: ${path}`);
      const [previous, hash] = records[path] ?? [];
      if (hash === hashes.get(path)) continue;
      if (previous && date < previous) throw new Error(`Date precedes the previous revision for ${path}`);
      records[path] = [date, hashes.get(path)];
    }
    const entries = Object.entries(records).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
    writeFileSync(file, '{\n' + entries.map(([key, value]) => `  ${JSON.stringify(key)}: ${JSON.stringify(value)}`).join(',\n') + '\n}\n');
  }
  const dates = new Map();
  for (const [path, digest] of hashes) {
    const [date, hash] = records[path] ?? [];
    if (digest !== hash) {
      console.warn(`Omitting unverified lastmod for ${path}`);
      continue;
    }
    checkDate(date);
    dates.set(path, date);
  }
  return dates;
}
