import assert from 'node:assert/strict';
import test from 'node:test';
import { glossary } from '../src/glossary.mjs';
import { pt100Ohms } from '../public/rtd-checks.js';
import { referenceMillivolts } from '../public/thermocouple-reference.js';

const terms = new Map(glossary.map(term => [term.id, term.definition]));

test('glossary terms have unique targets, distinct definitions and a related site reference', () => {
  assert.equal(terms.size, glossary.length);
  assert.equal(new Set(terms.values()).size, glossary.length);
  for (const {id, name, definition, related: [label, href]} of glossary) {
    assert.match(id, /^[a-z0-9-]+$/);
    assert.ok(name.trim() && definition.trim() && label.trim(), id);
    assert.match(href, /^\/(?:heating-elements|thermocouples|temperature-sensors|temperature-controls|guides)\//);
  }
});

function example(id, value, unit, places = 0) {
  const result = value.toLocaleString('en-US', {minimumFractionDigits:places, maximumFractionDigits:places});
  assert.ok(terms.get(id).includes(result + ' ' + unit), id + ' should include ' + result + ' ' + unit);
}

test('glossary examples use active dimensions and the stated SI units', () => {
  const gap = 12.05 - 12;
  example('cartridge-heater-bore-clearance', gap, 'mm', 2);
  example('cartridge-heater-bore-clearance', gap / 2, 'mm', 3);
  example('heated-length', 120 - 2 * 15, 'mm');
  example('watt-density', 500 / (Math.PI * 1.2 * 8), 'W/cm²', 2);
  example('minimum-submergence', 180 + 50, 'mm');
  example('thermowell-insertion-length', 180 - 45, 'mm');
  example('industrial-inline-water-heater', 10 / 60 * 4.18 * 20, 'kW', 2);
  example('constant-wattage-heating-cable', 20 * 15, 'W');
  example('dc-cartridge-heater', 120 / 24, 'A');
  example('solid-state-relay', 3000 / 230, 'A', 2);
  example('thermostat-switching-differential', 90 - 85, 'K');
});

test('glossary sensor examples agree with reference curves and signal scaling', () => {
  const hot = referenceMillivolts('K', 500);
  const ref = referenceMillivolts('K', 25);
  example('type-k-thermocouple', hot, 'mV', 3);
  example('cold-junction-compensation', ref, 'mV', 3);
  example('cold-junction-compensation', hot - ref, 'mV', 3);
  example('pt100', pt100Ohms(100), 'Ω', 2);
  example('pt1000-sensor', 10 * pt100Ohms(25), 'Ω', 2);
  example('pt100-tolerance-class', 0.15 + 0.002 * 100, '°C', 2);
  example('rtd-self-heating', 1000 * 100 * 0.001 ** 2, 'mW', 1);
  example('rtd-self-heating', 1000 * 100 * 0.0005 ** 2, 'mW', 3);
  example('rtd-temperature-transmitter', 4 + 16 * 100 / 200, 'mA');
  example('thermocouple-multiplexer', 16 * 100 / 1000, 'seconds', 1);
  example('thermocouple-response-time', 20 + (120 - 20) * 0.63, '°C');
});
