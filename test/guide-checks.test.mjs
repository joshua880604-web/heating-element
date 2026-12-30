import test from 'node:test';
import assert from 'node:assert/strict';
import { flow, zones, pad, units, depth, fitting } from '../public/guide-checks.js';
import { guides } from '../src/catalog.mjs';

function rows(slug, anchor) {
  const guide = guides.find(g => g.slug === slug);
  return guide.sections.find(([, , o]) => o?.anchor === anchor)[2].table.slice(1);
}

function invalid(result) {
  assert.ok(result.error);
  assert.equal(result.estimate, undefined);
}

test('Well review uses actual flow and pipe ID for velocity, tip diameter for Re', () => {
  const water = { flow: 72, pipe: 200, tip: 16, density: 998, viscosity: 1 };
  assert.match(flow(water).message, /0\.6366 m\/s\n.*10166\n.*crossflow review only/);
  // 1 m/s through a 100 mm ID pipe, 12 mm stem, 0.002 Pa·s.
  const value = flow({ flow: Math.PI * 9, pipe: 100, tip: 12, density: 900, viscosity: 2 });
  assert.match(value.message, /1 m\/s\n.*5400\n/);
  assert.match(value.estimate, /dynamic viscosity 2 mPa·s/);
  for (const key in water) invalid(flow({ ...water, [key]: 0 }));
  invalid(flow({ ...water, tip: 200 }));
});

test('Tube chart uses unrounded active area for both output units', () => {
  const chart = rows('heating-element-watt-density', 'tubular-watt-density-examples');
  assert.equal(chart.length, 5);
  for (const [span, area, metric, imperial] of chart) {
    const length = parseFloat(span);
    const cm2 = Math.PI * length / 10;
    const in2 = Math.PI * (10 / 25.4) * (length / 25.4);
    assert.deepEqual([area, metric, imperial], [cm2, 1000 / cm2, 1000 / in2].map(x => x.toFixed(2)));
  }
});

test('Combined loading weights unequal groups by active area, preserving each local load', () => {
  const group = { countA: 1, powerA: 120, diameterA: 10, lengthA: 80,
    countB: 1, powerB: 120, diameterB: 10, lengthB: 120 };
  assert.match(zones(group).message, /4\.77.*\n.*3\.18.*\n.*3\.82/);
  assert.equal(zones({ ...group, powerA: 96, powerB: 144 }).message.match(/3\.82 W\/cm²/g).length, 3);
  assert.match(zones({ ...group, countA: 3, countB: 2 }).message, /600 W \/ 150\.8 cm² = 3\.98 W\/cm²/);
  for (const countB of [0, -1, 0.5, Infinity]) invalid(zones({ ...group, countB }));
  invalid(zones({ ...group, diameterA: NaN }));
  invalid(zones({ ...group, lengthB: 0 }));
});

test('Flat heater excludes only the inactive area of one face', () => {
  const data = { width: 100, length: 200, power: 180, excluded: 20 };
  assert.match(pad(data).message, /180 cm²\nAverage 1 W\/cm²/);
  assert.match(pad({ ...data, excluded: 0 }).message, /0\.9 W\/cm²/);
  for (const excluded of [-1, 200, 201, NaN]) invalid(pad({ ...data, excluded }));
});

test('The square-inch factor is applied in both directions', () => {
  assert.match(units({ value: 1, unit: 'W/cm²' }).message, /6\.4516 W\/in²/);
  assert.match(units({ value: 10, unit: 'W/in²' }).message, /1\.550003 W\/cm²/);
  assert.match(units({ value: 6.4516, unit: 'W/in²' }).message, /≈ 1 W\/cm²/);
  invalid(units({ value: 10, unit: 'W/cm' }));
});

const installed = { reach: 150, reachTol: 1, wall: 45, wallTol: 2, offset: 8, offsetTol: 1, min: 95, max: 105 };

test('Junction tolerance interval and longest physical tip are distinct', () => {
  assert.match(depth(installed).message, /97 mm .*93 to 101 mm\nShort by up to 2 mm.*\n.*108 mm/);
  assert.match(depth({ ...installed, reach: 153 }).message, /96 to 104 mm\nFull interval.*\n.*111 mm/);
  assert.match(depth({ ...installed, reach: 155 }).message, /Beyond target by up to 1 mm/);
  assert.match(depth({ ...installed, wall: 145 }).message, /behind the wall/);
  invalid(depth({ ...installed, offsetTol: 9 }));
  invalid(depth({ ...installed, max: 94 }));
});

test('Junction band comparisons include both endpoints at 0.001 mm resolution', () => {
  const exact = { ...installed, reach: 153.001, min: 96.001, max: 104.001 };
  assert.match(depth(exact).message, /Full interval within/);
  assert.match(depth({ ...exact, max: 104 }).message, /Beyond target by up to 0\.001 mm/);
  invalid(depth({ ...exact, reach: 153.0001 }));
});

const probe = { probe: 6, tol: 0.05, grip: 0.25, unit: 'in', port: '1/4 NPT', body: '1/4 NPT',
  material: 'Unknown', adjust: 'Unknown', pressure: null, temperature: null };

test('Every nominal inch-to-metric comparison agrees with its exact fractional size', () => {
  const table = rows('thermocouple-compression-fitting-size', 'six-mm-versus-quarter-inch-probe');
  assert.equal(table.length, 6);
  for (const [fraction, mm, metric, diff] of table) {
    const [n, d] = fraction.split('/').map(Number);
    const exact = 254000 * n / d; // units of 0.0001 mm
    assert.equal(Number(mm), exact / 10000);
    assert.equal(Number(diff), Math.abs(exact - 10000 * Number(metric)) / 10000);
    assert.ok(fitting({ ...probe, probe: Number(metric), grip: n / d }).message.includes('differ by ' + diff + ' mm'));
  }
});

test('Fitting review reports thread and grip independently without inferring pressure approval', () => {
  assert.match(fitting(probe).message, /5\.95 to 6\.05 mm.*6\.35 mm\n.*0\.35 mm.*\nThread labels agree/);
  assert.match(fitting(probe).message, /Still needed: temperature, absolute pressure/);
  const altered = fitting({ ...probe, grip: 6, unit: 'mm', body: 'G 1/4', temperature: -40, pressure: 12, adjust: 'Yes' });
  assert.match(altered.message, /Nominal sizes agree.*\nThread designations differ/);
  assert.match(altered.estimate, /-40 °C.*12 bar abs/);
  assert.match(altered.message, /repositioning.*\n.*\n.*No seal or pressure approval/);
  assert.match(fitting({ ...probe, body: 'Other / unknown' }).message, /Obtain both complete/);
  for (const fields of [{ tol: 6 }, { pressure: 0 }, { temperature: -273.15 }, { grip: NaN }])
    invalid(fitting({ ...probe, ...fields }));
});
