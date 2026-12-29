import assert from 'node:assert/strict';
import test from 'node:test';
import { calculationFor, draft, engineeringMode, filesValid } from '../public/inquiry.js';
import { inquiryFields } from '../src/inquiry.mjs';

test('Mode selection handles direct links, calculator estimates and existing checklists', () => {
  for (const hash of ['', '#quick-inquiry', '#estimate=', '#estimate=%20', '#main']) {
    assert.equal(engineeringMode(hash), false, hash);
  }
  for (const hash of ['#engineering-rfq','#estimate=1%2C5%20kW','#replacement-heater-checklist',
    '#replacement-checklists','#sensor-rfq-checklist']) {
    assert.equal(engineeringMode(hash), true, hash);
  }
});

test('All languages use the same two anchors and a single set of engineering inputs', () => {
  const prompts = new Set();
  for (const lang of ['en','de','es','pt-BR','ru','uk','zh-CN']) {
    const { choices, message, engineering, files } = inquiryFields(lang);
    prompts.add(message);
    for (const mode of ['quick-inquiry','engineering-rfq']) {
      assert.ok(choices.includes(`id="${mode}" href="#${mode}"`));
    }
    assert.doesNotMatch(choices+message+engineering+files,/undefined/);
    for (const name of ['operating','size','power']) assert.ok(engineering.includes('name="'+name+'"'));
    assert.match(files,/type="file" name="drawings" multiple/);
  }
  assert.equal(prompts.size,7);
});

test('The attachment limit applies to the entire draft, and file types are checked', () => {
  const pdf = {name:'PUMP.PDF', size:9*1024*1024};
  const cad = {name:'probe.step',size:1024*1024};
  assert.ok(filesValid([pdf,cad]));
  assert.ok(!filesValid([pdf,cad,{name:'another.png',size:1}]));
  assert.ok(!filesValid([{name:'part.pdf.exe',size:2}]));
});

test('The unsent email preserves Unicode in subjects, text and attachment names', async () => {
  const body = 'Dimensões 10 × 15 mm';
  const title = 'Technische Angebotsanfrage - Flexible Heizfolien und Heizmatten 120 °C';
  const email = await draft('test@example.invalid', [new File(['part'], 'peça.pdf')],title,body);
  assert.match(email,/^X-Unsent: 1\r\n/);
  assert.match(email,/To: test@example.invalid/);
  const words = [...email.matchAll(/=\?UTF-8\?B\?([^?]+)\?=/g)];
  assert.ok(words.every(([word]) => word.length<=75));
  assert.equal(words.map(([,b])=>Buffer.from(b,'base64').toString()).join(''),title);
  assert.ok(email.includes(Buffer.from(body).toString('base64')));
  assert.ok(email.includes(encodeURIComponent('peça.pdf')));
  assert.ok(email.includes(Buffer.from('part').toString('base64')));
});

test('RFQ estimates follow only the original catalog item, independently of notes and mode', () => {
  const query = '?product=flexible-heaters';
  const hash = '#estimate=18+W%0A71+cm%C2%B2&mode=quick-inquiry';
  const value = calculationFor(query, hash, 'flexible-heaters');
  assert.equal(engineeringMode(hash), false);
  assert.equal(value('flexible-heaters'), '18 W\n71 cm²');
  for (const product of ['', 'type-k', 'family:thermocouples', 'other']) assert.equal(value(product), '');
  assert.equal(value('flexible-heaters', false), '');
  assert.equal(value('flexible-heaters', true), '18 W\n71 cm²');
  assert.equal(calculationFor(query, hash, '')('flexible-heaters'), '');
  assert.equal(calculationFor('?product=other', hash, 'other')('other'), '');
  assert.equal(calculationFor(query, '#estimate='+'x'.repeat(6001), 'flexible-heaters')('flexible-heaters'), '');
});
