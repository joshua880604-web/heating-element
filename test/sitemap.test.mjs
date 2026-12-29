import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { contentFingerprinter, sitemapDates } from '../src/sitemap.mjs';

function workspace(t) {
  const dir = mkdtempSync(join(tmpdir(), 'sitemap-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('technical edits count, navigation and factory shortcuts do not', t => {
  const dir = workspace(t);
  const hash = contentFingerprinter(dir);
  const spec = '<p>36 mm</p>';
  assert.equal(hash(spec), hash('<details class="guide-contents product-contents">Contents</details>' +
    '<a class="factory-photo-link" href="/about-us/">Factory photos</a>' + spec));
  assert.notEqual(hash(spec), hash('<p>38 mm</p>'));
  assert.notEqual(hash('<a href="/a/">Guide</a>'), hash('<a href="/b/">Guide</a>'));
  assert.notEqual(hash('<img alt="Probe">'), hash('<img alt="Probe tip">'));
});

test('guide revisions track the question and answer, independent of the shared label', t => {
  const hash = contentFingerprinter(workspace(t));
  const original = '<section class="use-case guide-answer"><h2>Pt100 at 0 °C?</h2><p>100 Ω</p></section>';
  const labeled = original.replace('<h2>', '<span class="guide-answer-label">Quick Answer</span><h2>');
  assert.equal(hash(labeled), hash(original));
  assert.notEqual(hash(labeled.replace('0 °C', '25 °C')), hash(original));
  assert.notEqual(hash(labeled.replace('100 Ω', '109.73 Ω')), hash(original));
});

test('same URL can carry a revised drawing', t => {
  const dir = workspace(t);
  const page = '<img src="/assets/probe.svg" alt="Probe drawing">';
  mkdirSync(join(dir, 'assets'));
  const file = join(dir, 'assets/probe.svg');
  writeFileSync(file, '<svg><text>36 mm</text></svg>');
  const before = contentFingerprinter(dir)(page);
  writeFileSync(file, '<svg><text>38 mm</text></svg>');
  assert.notEqual(contentFingerprinter(dir)(page), before);
});

test('rebuilds preserve dates and only verified page revisions receive dates', t => {
  const file = join(workspace(t), 'dates.json');
  writeFileSync(file, '{}');
  const hashes = new Map([['/a/', 'one'], ['/b/', 'two']]);
  const record = (date, ...paths) => sitemapDates(hashes, ['--record-lastmod', date, ...paths], file);
  const first = record('2025-03-01', '/a/', '/b/');
  assert.deepEqual(record('2025-03-02', '/a/'), first);
  assert.deepEqual(sitemapDates(hashes, [], file), first);
  hashes.set('/a/', 'new');
  const warn = t.mock.method(console, 'warn', () => {});
  assert.deepEqual([...sitemapDates(hashes, [], file)], [['/b/', '2025-03-01']]);
  assert.equal(warn.mock.callCount(), 1);
  const before = readFileSync(file, 'utf8');
  assert.throws(() => record('2025-02-29', '/a/'), /Invalid/);
  assert.throws(() => record('2999-01-01', '/a/'), /Invalid/);
  assert.throws(() => record('2025-02-01', '/a/'), /precedes/);
  assert.throws(() => record('2025-03-02', '/a/', '/unknown/'), /Unknown/);
  assert.equal(readFileSync(file, 'utf8'), before);
  assert.deepEqual([...record('2025-03-02', '/a/')], [['/a/', '2025-03-02'], ['/b/', '2025-03-01']]);
});
