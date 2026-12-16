import test from 'node:test';
import assert from 'node:assert/strict';
import { calculatorDirectory } from '../src/calculator-directory.mjs';
import { products } from '../src/catalog.mjs';
import { evaluateSizing, sizingTools } from '../public/product-sizing.js';

const groups = calculatorDirectory();
const items = groups.flatMap(group => group.items);

test('each sizing tool appears once and has a distinct section destination', () => {
  assert.ok(groups.every(g => g.items.length));
  assert.equal(new Set(items.map(i => i.path)).size, items.length);
  const titles = items.map(i => i.name);
  for (const { title } of Object.values(sizingTools)) {
    assert.equal(titles.filter(name => name === title).length, 1, title);
  }
  for (const product of products.filter(p => p.quickCheck)) {
    assert.ok(items.some(i => i.path === product.path + '#' + product.quickCheck[1]), product.id);
  }
});

test('published sizing examples return finite outputs and explanatory notes', () => {
  for (const tool of Object.values(sizingTools)) {
    const defaults = Object.fromEntries(tool.fields.map(([key,, value]) => [key, value]));
    const result = evaluateSizing(tool, defaults);
    assert.ok(result.message && result.note, tool.title);
    assert.doesNotMatch(result.message, /NaN|Infinity|undefined/, tool.title);
    for (const n of Object.values(result).filter(x => typeof x === 'number')) {
      assert.ok(Number.isFinite(n), tool.title);
    }
  }
});

test('pad and bond examples agree after converting W/cm² to W/m²', () => {
  const pad = sizingTools.pad.calculate({ length: 120, width: 80, border: 5, excluded: 600, power: 18 });
  const bond = sizingTools.bondDrop.calculate({ area: pad.area, power: 18, thickness: 0.2, conductivity: 0.2 });
  assert.equal(pad.area, 71);
  assert.ok(Math.abs(pad.density * 10000 - bond.flux) < 1e-10);
  assert.ok(Math.abs(bond.drop - 18 * 0.0002 / (0.0071 * 0.2)) < 1e-10);
});

test('tank recovery and stage power agree at matching heat capacity and losses', () => {
  for (const cp of [4.18, 4.186]) {
    const tank = sizingTools.tankRecovery.calculate({ mass: 20, cp, rise: 45, power: 6, loss: 0.5, minutes: 10 });
    const stages = sizingTools.heaterStages.calculate({ energy: 20 * cp * 45, loss: 0.5, minutes: 10, production: 0 });
    assert.equal(tank.required, stages.duty);
    assert.ok(Math.abs((tank.required - 0.5) * 600 - 900 * cp) < 1e-9);
  }
});
