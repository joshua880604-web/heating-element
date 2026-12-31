import { pt100Ohms, pt100Degrees } from '../public/rtd-checks.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { sizingTools, evaluateSizing } from '../public/product-sizing.js';

function check(key, changes = {}) {
  const tool = sizingTools[key];
  const inputs = Object.fromEntries(tool.fields.map(([field, , value]) => [field, value]));
  return evaluateSizing(tool, { ...inputs, ...changes });
}

test('the two-wire example includes both conductors and counts contacts once', () => {
  const result = check('pt1000');
  assert.equal(result.loop, 1.1);
  assert.ok(Math.abs(result.budget - 0.96982015625) < 1e-10);
  assert.ok(Math.abs(result.maxLength - 8.6982015625) < 1e-10);
  assert.match(check('pt1000', { length: 8.698 }).message, /within/);
  assert.match(check('pt1000', { length: 8.699 }).message, /exceeds/);
});

test('wiring allowance follows the nominal Pt1000 curve at both ends of the supported interval', () => {
  const resistance = t => 10 * pt100Ohms(t);
  for (const temperature of [-200, -100, -1, -0.25, -0.1, 0, 100, 849.75]) {
    const { budget } = check('pt1000', { temperature });
    assert.ok(Math.abs(budget - (resistance(temperature + 0.25) - resistance(temperature))) < 1e-10);
  }
  assert.throws(() => check('pt1000', { temperature: 849.751 }), /850/);
  assert.throws(() => check('pt1000', { temperature: -200.001 }), RangeError);
});

test('no positive length remains when connection resistance consumes the budget', () => {
  const result = check('pt1000', { contacts: 1 });
  assert.equal(result.maxLength, 0);
  assert.match(result.message, /Connections alone/);
  assert.throws(() => check('pt1000', { rate: 0 }), RangeError);
});

test('rectangular heater applies the outside border before internal exclusions', () => {
  const result = check('pad');
  assert.equal(result.area, 71);
  assert.equal(result.density, 18 / 71);
  assert.match(result.message, /1.636 W\/in²/);
  assert.equal(check('pad', { border: 0 }).density, 0.2);
  assert.equal(check('pad', { border: 0, excluded: 0 }).area, 96);
});

test('reject a collapsed rectangle or empty footprint, including decimal edges', () => {
  for (const data of [{ border: 40 }, { border: 61 }, { excluded: 7700 }, { excluded: 7701 },
    { width: 20.1, length: 10.2, border: 5, excluded: 2.02 }]) {
    assert.throws(() => check('pad', data), RangeError);
  }
});

test('both tools reject invalid values and unsupported precision', () => {
  for (const value of ['', ' ', undefined, Infinity, -2, '1.0001', '1e4', NaN]) {
    for (const key of ['pt1000', 'pad']) assert.throws(() => check(key, { length: value }), RangeError);
  }
});

test('fan pressure compares the clean and loaded cases independently at the same flow', () => {
  const { start, end } = check('fanPressure');
  assert.equal(start.total, 250);
  assert.equal(start.margin, 70);
  assert.equal(end.total, 350);
  assert.equal(end.margin, -30);
  assert.match(check('fanPressure', { available: 350 }).message, /zero margin/);
  assert.equal(check('fanPressure', { heater: 0, other: 0 }).end.total, 140);
});

test('fan margin at a decimal boundary and invalid pressure data', () => {
  const result = check('fanPressure', { available: 70.3, heater: 0.1, other: 0.2, clean: 70, loaded: 70.001 });
  assert.equal(result.start.margin, 0);
  assert.equal(result.end.margin, -0.001);
  for (const data of [{ clean: 141 }, { flow: 0 }, { available: -1 }, { loaded: '' }]) {
    assert.throws(() => check('fanPressure', data), RangeError);
  }
});

test('linear conditioner signal options map the negative endpoint, midpoint and full scale', () => {
  for (const [temperature, current, voltage, indicated] of [[-50, 4, 0, 0], [150, 12, 5, 200], [350, 20, 10, 400]]) {
    const r = check('conditioner', { temperature });
    assert.equal(r.current, current);
    assert.equal(r.voltage, voltage);
    assert.equal(r.indicated, indicated);
    assert.equal(r.offset, 50);
  }
});

test('a matching midpoint cannot validate an unequal span', () => {
  const mismatch = check('conditioner', { plcLow: 0, plcHigh: 300 });
  assert.equal(mismatch.offset, 0);
  assert.match(mismatch.message, /endpoints differ/);
  assert.match(check('conditioner', { plcLow: -50, plcHigh: 350 }).message, /endpoints match/);
});

test('reject reversed, empty, impossible and out-of-span inputs', () => {
  for (const data of [{ high: -50 }, { plcHigh: -1 }, { temperature: 351 }, { low: -274 }, { low: '' }, { temperature: -51 }]) {
    assert.throws(() => check('conditioner', data), RangeError);
  }
});

test('rim dimensions allow only 10 mm of movement toward the rack', () => {
  const { margin, message } = check('tankDepth');
  assert.equal(margin, -107.4);
  assert.match(message, /No vertical fit/);
  assert.equal(check('tankDepth', { gap: 30 }).margin, -117.4);
  assert.match(check('tankDepth', { cover: 35 }).message, /245 to 255 mm/);
});

test('a single possible depth has no tolerance allowance', () => {
  assert.match(check('tankDepth', { obstruction: 527.4 }).message, /No tolerance margin/);
  assert.equal(check('tankDepth', { obstruction: 527.399 }).margin, -0.001);
  assert.equal(check('tankDepth', { obstruction: 527.401 }).margin, 0.001);
  assert.throws(() => check('tankDepth', { cover: 0 }), RangeError);
});

test('mixed inlet duty equals the sum of both stream loads', () => {
  const { inlet, power } = check('mixedWater');
  assert.equal(inlet, 48);
  assert.ok(Math.abs(power - (15 * 6 + 3 * 42) * 4.18 / 60) < 1e-10);
  assert.equal(check('mixedWater', { makeupFlow: 0 }).inlet, 54);
  assert.equal(check('mixedWater', { returnFlow: 0 }).inlet, 18);
});

test('mixed inlet distinguishes zero heat, cooling and no flow', () => {
  assert.equal(check('mixedWater', { target: 48 }).power, 0);
  assert.equal(check('mixedWater', { returnFlow: 0.1, makeupFlow: 0.2, returnTemp: 40.1, makeupTemp: 10.1, target: 20.1 }).power, 0);
  assert.throws(() => check('mixedWater', { target: 47.999 }), /cooling/);
  assert.throws(() => check('mixedWater', { returnFlow: 0, makeupFlow: 0 }), /positive/);
  assert.throws(() => check('mixedWater', { returnFlow: -0.001 }), RangeError);
});

test('gas flow uses absolute pressures and kelvin temperatures', () => {
  assert.ok(Math.abs(check('gasVolume').actual - 37.484500275) < 1e-8);
  assert.equal(check('gasVolume', { inletTemp: 0, inletPressure: 101.325 }).actual, 100);
  assert.ok(Math.abs(check('gasVolume', { refTemp: -73.15, inletTemp: 126.85, refPressure: 100, inletPressure: 400 }).actual - 50) < 1e-10);
});

test('gas conversion rejects zero flow and nonpositive absolute pressure', () => {
  for (const key of ['flow', 'inletPressure', 'refPressure']) {
    assert.throws(() => check('gasVolume', { [key]: 0 }), RangeError);
    assert.throws(() => check('gasVolume', { [key]: -1 }), RangeError);
  }
});

test('outside U-bend dimensions reproduce the published centerline and load', () => {
  const result = check('uBend');
  assert.equal(result.straight, 150);
  assert.equal(result.radius, 20);
  assert.ok(Math.abs(result.active - 312.831853) < 1e-6);
  assert.ok(Math.abs(result.density - 3.052533) < 1e-6);
  assert.equal(check('uBend', { cold: 150 }).active, 20 * Math.PI);
});

test('U-bend rejects touching legs, missing straight sections and cold ends in the arc', () => {
  assert.throws(() => check('uBend', { width: 16 }), /width/);
  assert.throws(() => check('uBend', { reach: 24 }), /Reach/);
  assert.throws(() => check('uBend', { cold: 150.001 }), /cold/);
  assert.equal(check('uBend', { width: 47.999 }).straight, 150.0005);
});

test('differential movement is relative to a common datum and reverses with support growth', () => {
  assert.equal(check('stripGrowth').relative, 0.6);
  assert.equal(check('stripGrowth', { baseRise: 0 }).relative, 0.96);
  const reverse = check('stripGrowth', { baseRise: 300 });
  assert.equal(reverse.relative, -0.12);
  assert.match(reverse.message, /toward/);
  assert.throws(() => check('stripGrowth', { stripRate: -1 }), RangeError);
});

test('equal thermal strain leaves zero nominal strip movement', () => {
  const result = check('stripGrowth', { stripRate: 12.3, stripRise: 200, baseRate: 24.6, baseRise: 100 });
  assert.equal(result.relative, 0);
  assert.match(result.message, /No differential/);
});

test('conveyor dwell excludes dark gaps and scales inversely with speed', () => {
  const { trial, proposed, needed } = check('infraredTime');
  assert.deepEqual([trial, proposed, needed], [6, 3, 1200]);
  assert.equal(check('infraredTime', { gaps: 0 }).trial, 7);
  assert.equal(check('infraredTime', { newSpeed: 3 }).needed, 300);
});

test('conveyor model requires movement and positive illuminated length', () => {
  assert.throws(() => check('infraredTime', { gaps: 700 }), /gaps/);
  assert.throws(() => check('infraredTime', { gaps: 701 }), /gaps/);
  for (const key of ['speed', 'newSpeed']) assert.throws(() => check('infraredTime', { [key]: 0 }), RangeError);
});

test('installed coil radial clearance applies axis offset after halving the diameter difference', () => {
  assert.equal(check('coilClearance').gap, 0.35);
  assert.equal(check('coilClearance').margin, -0.05);
  assert.equal(check('coilClearance', { offset: 0 }).margin, 0.2);
  assert.equal(check('coilClearance', { offset: 0.2 }).margin, 0);
});

test('coil check distinguishes contact and interference with half-micron resolution', () => {
  assert.match(check('coilClearance', { offset: 0.6, required: 0 }).message, /contact/);
  const clash = check('coilClearance', { coil: 27.501 });
  assert.equal(clash.gap, -0.0005);
  assert.match(clash.message, /interference/);
  assert.throws(() => check('coilClearance', { offset: -0.1 }), RangeError);
});

test('crankcase belt diameter and axial width are independent checks', () => {
  const r = check('crankcaseBand');
  assert.ok(Math.abs(r.diameter - 178.253536) < 1e-6);
  assert.equal(r.range, 'within');
  assert.equal(r.margin, -2);
  assert.equal(check('crankcaseBand', { seat: 25 }).margin, 0);
  assert.equal(check('crankcaseBand', { seat: 25.001 }).margin, 0.001);
});

test('shell diameter classification uses the unrounded circumference result', () => {
  assert.equal(check('crankcaseBand', { circumference: 565.487 }).range, 'above');
  assert.equal(check('crankcaseBand', { circumference: 565.486 }).range, 'within');
  assert.equal(check('crankcaseBand', { circumference: 534.07 }).range, 'below');
  assert.throws(() => check('crankcaseBand', { low: 181 }), RangeError);
});

test('foil heater duty uses energized time and the full start-to-start interval', () => {
  const { energy, average } = check('foilCycle');
  assert.equal(energy, 4);
  assert.equal(average * 24, 16);
  assert.equal(check('foilCycle', { interval: 180 }).average * 24, 32);
  assert.equal(check('foilCycle', { minutes: 15 }).energy, 6);
});

test('foil input covers zero to continuous duty and rejects overlapping cycles', () => {
  assert.equal(check('foilCycle', { minutes: 0 }).average, 0);
  assert.equal(check('foilCycle', { minutes: 360 }).average, 24);
  assert.throws(() => check('foilCycle', { minutes: 360.001 }), /interval/);
  assert.throws(() => check('foilCycle', { interval: 0 }), RangeError);
});

test('film placement subtracts the entire shift on each worst-case edge', () => {
  const r = check('filmFit');
  assert.equal(r.across, 0.15);
  assert.equal(r.along, 0.65);
  assert.equal(check('filmFit', { offset: 0 }).across, 0.35);
  assert.match(check('filmFit', { landWidth: 51.2 }).message, /at requirement/);
});

test('film fit separates overhang from lack of edge clearance', () => {
  assert.equal(check('filmFit', { landWidth: 50.701 }).across, 0.0005);
  assert.equal(check('filmFit', { landWidth: 50.7 }).across, 0);
  assert.match(check('filmFit', { landWidth: 50.699 }).message, /0.0005 mm overhang/);
  assert.throws(() => check('filmFit', { offset: -0.1 }), RangeError);
});

test('silicone exit reproduces the nominal drawing and the tolerance example', () => {
  assert.equal(check('siliconeExit', { cover: 5, bond: 0.2, exit: 3.8 }).gap, 1);
  assert.equal(check('siliconeExit').gap, 0.45);
  assert.equal(check('siliconeExit').margin, -0.05);
  assert.equal(check('siliconeExit', { cover: 4.75 }).margin, 0);
  assert.equal(check('siliconeExit', { exit: 4.25, bond: 0 }).gap, 0.45);
});

test('silicone exit distinguishes contact, interference and positive clearance', () => {
  assert.match(check('siliconeExit', { cover: 4.25 }).message, /contact/);
  assert.match(check('siliconeExit', { cover: 4.249 }).message, /interference/);
  assert.equal(check('siliconeExit', { cover: 4.251 }).gap, 0.001);
  assert.throws(() => check('siliconeExit', { bond: -0.001 }), RangeError);
});

test('two zones double heater watts without doubling the load on each output', () => {
  const result = check('cartridgeZones');
  assert.equal(result.watts, 480);
  assert.equal(result.amps, 4);
  assert.match(result.message, /960 W/);
  assert.equal(check('cartridgeZones', { zones: 1 }).amps, 4);
});

test('device and memory counts must be whole numbers', () => {
  for (const field of ['count', 'zones']) assert.throws(() => check('cartridgeZones', { [field]: 1.1 }), /whole/);
  for (const field of ['channels', 'capacity']) assert.throws(() => check('loggerMemory', { [field]: 1.5 }), /whole/);
  assert.throws(() => check('cartridgeZones', { voltage: 0 }), RangeError);
});

test('a scheduled final scan adds one value per enabled channel', () => {
  const result = check('loggerMemory');
  assert.equal(result.perChannel, 5760);
  assert.equal(result.before, 23040);
  assert.equal(result.inclusive, 23044);
  assert.match(result.message, /short by 4/);
  assert.match(check('loggerMemory', { capacity: 23044 }).message, /23044 total \(0 spare\)/);
});

test('logger does not invent a reading between scheduled timestamps', () => {
  const result = check('loggerMemory', { hours: 0.001, interval: 1 });
  assert.equal(result.before, 16);
  assert.equal(result.inclusive, result.before);
  assert.equal(check('loggerMemory', { hours: 0.001, interval: 0.1 }).inclusive, 148);
  assert.equal(check('loggerMemory', { hours: 0.001, interval: 5 }).inclusive, 4);
  assert.throws(() => check('loggerMemory', { interval: 0 }), RangeError);
});

test('drum liquid cover changes with mounting height and preserves the bottom datum example', () => {
  assert.equal(check('drumCover', { lift: 0 }).cover, 14.1);
  const result = check('drumCover');
  assert.equal(result.cover, -5.9);
  assert.equal(result.minimum, 260.9);
  assert.equal(result.margin, -30.9);
});

test('liquid reaching the active point differs from meeting required cover', () => {
  assert.match(check('drumCover', { level: 235.9 }).message, /level with/);
  assert.equal(check('drumCover', { level: 260.9 }).margin, 0);
  assert.equal(check('drumCover', { level: 260.899 }).margin, -0.001);
  assert.throws(() => check('drumCover', { required: 0 }), RangeError);
});

test('loop voltage at high alarm can fall below minimum despite positive full-scale margin', () => {
  const result = check('loopDrop');
  assert.equal(result.full.margin, 0.6);
  assert.equal(result.high.margin, -0.225);
  assert.equal(check('loopDrop', { ohms: 600 }).high.margin, -1.3);
  assert.equal(check('loopDrop', { ohms: 600, supply: 24 }).high.margin, 1.1);
});

test('fixed drops are counted once and the 20 mA case is not repeated', () => {
  const result = check('loopDrop', { fixed: 0.6, peak: 20 });
  assert.equal(result.high.margin, 0);
  assert.equal(result.message, 'At 20 mA, zero margin.');
  assert.throws(() => check('loopDrop', { peak: 19.999 }), RangeError);
});

test('helix uses normal separation for tape edges and axial pitch for length', () => {
  const result = check('tapeWrap');
  assert.equal(result.pitch, 50);
  assert.ok(Math.abs(result.length - 1648.454155) < 1e-6);
  assert.ok(Math.abs(result.gap - 22.644526) < 1e-6);
  assert.match(check('tapeWrap', { width: 49 }).message, /overlap/);
  assert.throws(() => check('tapeWrap', { turns: 3.5 }), /whole/);
  assert.throws(() => check('tapeWrap', { turns: 1 }), RangeError);
});

test('a growing roll triples contact speed at fixed workpiece rpm', () => {
  const { start, finish } = check('rollSpeed');
  assert.ok(Math.abs(start - 36 * Math.PI) < 1e-10);
  assert.ok(Math.abs(finish - 3 * start) < 1e-10);
  assert.equal(check('rollSpeed', { full: 120 }).finish, start);
  assert.throws(() => check('rollSpeed', { full: 119.999 }), /diameter/);
});

test('a ring keep-out may cross either edge and can leave half-micrometre margins', () => {
  assert.equal(check('ringLand').inside, 23);
  assert.equal(check('ringLand').outside, 3);
  assert.equal(check('ringLand', { circle: 123.999 }).inside, -0.0005);
  assert.equal(check('ringLand', { circle: 176 }).outside, 0);
  assert.match(check('ringLand', { circle: 176.001 }).message, /overhang/);
  assert.throws(() => check('ringLand', { outer: 100 }), /diameter/);
});

test('DC source power equals cartridge power plus losses, counting loop resistance once', () => {
  const { amps, delivered, loss } = check('dcLoss');
  assert.equal(amps, 4.8);
  assert.ok(Math.abs(delivered - 110.592) < 1e-10);
  assert.ok(Math.abs(delivered + loss - 24 * amps) < 1e-10);
  assert.equal(check('dcLoss', { loop: 0 }).loss, 0);
  assert.match(check('dcLoss', { supply: 26 }).message, /exceeds/);
  assert.throws(() => check('dcLoss', { watts: 0 }), RangeError);
});

test('the active RTD span can straddle the wall with a fully projecting tip', () => {
  assert.equal(check('rtdSpan').near, -3);
  assert.equal(check('rtdSpan').far, 22);
  assert.match(check('rtdSpan', { reach: 183 }).message, /begins at wall/);
  assert.match(check('rtdSpan', { reach: 183.001 }).message, /Entire span/);
  assert.match(check('rtdSpan', { reach: 158 }).message, /No active length/);
  assert.throws(() => check('rtdSpan', { reach: 32.999 }), /fit/);
});

test('liquid level extremes test opposite ends of the probe', () => {
  assert.equal(check('bathLevel').depth, 45);
  assert.equal(check('bathLevel').gap, -10);
  assert.match(check('bathLevel', { high: 320 }).message, /at the surface/);
  assert.match(check('bathLevel', { low: 79.999 }).message, /0.001 mm above/);
  assert.equal(check('bathLevel', { high: 319.999 }).gap, 0.001);
  assert.throws(() => check('bathLevel', { low: 331 }), /level/);
  assert.throws(() => check('bathLevel', { transition: 80 }), /above/);
});

test('cold cartridge fit pairs opposite limits and distinguishes zero from interference', () => {
  assert.equal(check('boreFit').minimum, 0.02);
  assert.equal(check('boreFit').maximum, 0.08);
  assert.match(check('boreFit', { bodyMax: 5.99 }).message, /Zero clearance/);
  assert.match(check('boreFit', { bodyMax: 5.991 }).message, /Interference is possible/);
  assert.match(check('boreFit', { bodyMin: 6.011, bodyMax: 6.012 }).message, /All combinations have interference/);
  assert.throws(() => check('boreFit', { boreMin: 7 }), RangeError);
  assert.throws(() => check('boreFit', { bodyMax: 5 }), RangeError);
});

test('rectangular duct velocity uses gross area and actual hourly flow', () => {
  assert.equal(check('ductFace').area, 0.2);
  assert.equal(check('ductFace').normalSpeed, 2.5);
  assert.ok(Math.abs(check('ductFace').lowSpeed - 1.5) < 1e-10);
  assert.equal(check('ductFace', { height: 800 }).normalSpeed, 1.25);
  assert.throws(() => check('ductFace', { width: 0 }), RangeError);
  assert.throws(() => check('ductFace', { low: 1801 }), RangeError);
});

test('a right angle replaces two straight radii with a quarter circle', () => {
  const result = check('miElbow');
  assert.equal(result.tip, 120);
  assert.equal(result.tail, 50);
  assert.ok(Math.abs(result.total - 217.1238898) < 1e-7);
  assert.throws(() => check('miElbow', { radius: 80 }), /straight/);
  assert.throws(() => check('miElbow', { first: 29.999 }), /straight/);
});

test('multipoint spacing includes the two end junctions', () => {
  assert.equal(check('junctionPitch').pitch, 300);
  assert.equal(check('junctionPitch', { count: 2 }).pitch, 900);
  assert.equal(check('junctionPitch', { count: 8 }).pitch, 900 / 7);
  assert.throws(() => check('junctionPitch', { count: 2.5 }), /whole/);
  assert.throws(() => check('junctionPitch', { last: 200 }), /farther/);
  assert.throws(() => check('junctionPitch', { count: 1 }), RangeError);
});

test('compressed gaskets count once in the face-to-face stack', () => {
  assert.equal(check('inlineSpace').installed, 808);
  assert.equal(check('inlineSpace').gap, -8);
  assert.match(check('inlineSpace', { seals: 0 }).message, /Exact nominal/);
  assert.equal(check('inlineSpace', { opening: 808.001 }).gap, 0.001);
  assert.throws(() => check('inlineSpace', { seals: -1 }), RangeError);
});

test('a longer recovery period lowers the added water load while holding demand remains', () => {
  const { energy, recovery, total } = check('curingRecovery');
  assert.ok(Math.abs(energy * 3600 - 2508) < 1e-9);
  assert.equal(recovery, 2 * energy);
  assert.equal(total, recovery + 0.4);
  assert.equal(check('curingRecovery', { minutes: 60 }).total, energy + 0.4);
  assert.throws(() => check('curingRecovery', { minutes: 0 }), RangeError);
});

test('casting warm-up adds the tooling capacity but allows a casting-only estimate', () => {
  const result = check('castingWarmup');
  assert.equal(result.body, 0.8);
  assert.ok(Math.abs(result.total - 1320 / 900) < 1e-10);
  assert.equal(check('castingWarmup', { tool: 0 }).total, result.body);
  assert.equal(check('castingWarmup', { minutes: 30 }).total, result.total / 2);
  assert.throws(() => check('castingWarmup', { minutes: 0 }), RangeError);
});

test('enclosure losses are offset independently in each operating state', () => {
  const result = check('cabinetLoss');
  assert.equal(result.gross, 120);
  assert.equal(result.running, 30);
  assert.equal(result.idle, 110);
  assert.equal(check('cabinetLoss', { running: 130 }).running, 0);
  assert.equal(check('cabinetLoss', { ua: 0.1, delta: 0.2, idle: 0.02 }).idle, 0);
  assert.throws(() => check('cabinetLoss', { delta: -1 }), RangeError);
});

test('platen spread and deviation from setpoint are independent', () => {
  const result = check('platenRange');
  assert.equal(result.spread, 4);
  assert.equal(result.deviation, 6);
  assert.equal(result.over, 3);
  assert.equal(check('platenRange', { low: 176.999, high: 181 }).over, 0.001);
  assert.equal(check('platenRange', { low: 177, high: 183 }).over, 0);
  assert.throws(() => check('platenRange', { high: 181 }), /Lowest/);
});

test('intermittent compressed air uses instantaneous reference flow before time averaging', () => {
  const result = check('airPulse');
  assert.ok(Math.abs(result.peak - 0.603) < 1e-10);
  assert.ok(Math.abs(result.average - 0.1005) < 1e-10);
  assert.equal(check('airPulse', { on: 60 }).average, result.peak);
  assert.throws(() => check('airPulse', { on: 61 }), /cycle/);
});

test('flange removal includes protruding housing and handling allowance once', () => {
  assert.equal(check('flangePull').margin, -50);
  assert.equal(check('flangePull', { space: 1550 }).margin, 0);
  assert.equal(check('flangePull', { space: 1550.001 }).margin, 0.001);
  assert.equal(check('flangePull', { extra: 0 }).required, 1450);
  assert.throws(() => check('flangePull', { head: -1 }), RangeError);
});

test('oil flow converts litres per minute and kg per litre to kg per second', () => {
  assert.equal(check('oilDuty').mass, 0.425);
  assert.equal(check('oilDuty').power, 17);
  assert.equal(check('oilDuty', { flow: 15 }).power, 8.5);
  assert.throws(() => check('oilDuty', { density: 0 }), RangeError);
});

test('cartridge surface loading uses active area weighting across sections', () => {
  const result = check('cartridgeSegments');
  assert.ok(Math.abs(result.a - 3 * result.b) < 1e-10);
  assert.ok(Math.abs(result.combined - 300 / (8 * Math.PI)) < 1e-10);
  assert.ok(Math.abs(result.combined - (result.a + 3 * result.b) / 4) < 1e-10);
  assert.throws(() => check('cartridgeSegments', { second: 0 }), RangeError);
});

test('developed lengths allow partial, disjoint and contained active zones', () => {
  assert.equal(check('defrostOverlap').overlap, 470);
  assert.equal(check('defrostOverlap', { active: 551 }).overlap, 0);
  assert.equal(check('defrostOverlap', { active: 0, length: 550 }).missed, 0);
  assert.equal(check('defrostOverlap', { active: 549.999 }).overlap, 0.001);
});

test('pipe heat balance distinguishes pipe and cable lengths and includes fittings once', () => {
  assert.equal(check('traceBalance').margin, -90);
  assert.equal(check('traceBalance', { run: 37.5 }).margin, 0);
  assert.equal(check('traceBalance', { length: 0.1, loss: 0.2, run: 0.1, rate: 0.3, extra: 0.01 }).margin, 0);
});

test('water heating and evaporation are sequential, using seconds and kg/h', () => {
  const { warm, boil } = check('kettleStages');
  assert.equal(warm, 16720 / 3600);
  assert.equal(boil, 11285 / 3600);
  assert.equal(check('kettleStages', { minutes: 30 }).warm, warm * 2);
  assert.throws(() => check('kettleStages', { minutes: 0 }), RangeError);
});

test('litres per square metre give mm of drawdown including drag-out', () => {
  assert.equal(check('rackLevel').cover, -5);
  assert.equal(check('rackLevel', { loss: 4, cover: 55 }).cover, 20);
  assert.equal(check('rackLevel', { area: 0.1, volume: 0.01, cover: 0.1 }).cover, 0);
  assert.throws(() => check('rackLevel', { area: 0 }), RangeError);
});

test('emitter input per metre and stabilized PTC electrical input', () => {
  assert.equal(check('lineInput').initial, 120);
  assert.equal(check('lineInput').proposed, 72);
  assert.throws(() => check('lineInput', { next: 0 }), RangeError);
  assert.ok(Math.abs(check('ptcLoad').air - 28.8) < 1e-12);
  assert.equal(check('ptcLoad').plate, 48);
});

test('finned row has one fewer gap than strips and two wall allowances', () => {
  assert.equal(check('finBank').short, 62);
  assert.equal(check('finBank', { width: 292 }).count, 4);
  assert.equal(check('finBank', { width: 291.999 }).count, 3);
  assert.equal(check('finBank', { width: 10 }).count, 0);
});

test('SCR transfer functions share endpoints and differ at partial load', () => {
  for (const [signal, a, b] of [[4, 0, 0], [12, 4, 2], [16, 6, 4.5], [20, 8, 8]]) {
    const result = check('scrTransfer', { signal });
    assert.equal(result.linear, a);
    assert.equal(result.squared, b);
  }
  assert.throws(() => check('scrTransfer', { signal: 20.001 }), RangeError);
});

test('diameter, radial, axial and optical margins retain sign and exact contact', () => {
  for (const [key, expected, contact] of [
    ['coilEntry', -8, { support: 220 }],
    ['linedBore', -1, { part: 94 }],
    ['legPair', -1, { pitch: 62 }],
    ['tubeBottom', 4, { base: 10 }],
    ['lidStack', -2, { wire: 5 }],
    ['spotMargin', -1, { shift: 3 }],
  ]) {
    assert.equal(check(key).margin, expected, key);
    assert.equal(check(key, contact).margin, 0, key);
  }
  assert.equal(check('linedBore', { part: 93.999 }).margin, 0.0005);
  assert.equal(check('legPair', { pitch: 56 }).margin, -1);
  assert.throws(() => check('linedBore', { lining: 50 }), RangeError);
  assert.throws(() => check('tubeBottom', { base: 500 }), RangeError);
  assert.throws(() => check('legPair', { pitch: 15 }), RangeError);
});

test('Pt100 local error magnitude is symmetric and zero for equal contact paths', () => {
  assert.equal(check('rtdMismatch').error, 0.1 / 0.39083);
  assert.equal(check('rtdMismatch', { a: 0.05, b: 0.15 }).difference, 0.1);
  assert.equal(check('rtdMismatch', { a: 0.05 }).error, 0);
});

test('flat strip removes inactive area once and rejects complete removal', () => {
  assert.equal(check('micaFace').area, 54);
  assert.equal(check('micaFace').load, 300 / 54);
  assert.equal(check('micaFace', { voids: 0 }).load, 5);
  assert.throws(() => check('micaFace', { voids: 6000 }), RangeError);
});

test('bore fit uses opposite tolerance extremes on diameter', () => {
  assert.equal(check('microBore').tight, 0.015);
  assert.equal(check('microBore').loose, 0.06);
  assert.equal(check('microBore', { low: 3.155 }).tight, -0.005);
  assert.equal(check('microBore', { low: 3.16 }).tight, 0);
  assert.throws(() => check('microBore', { small: 3.17 }), RangeError);
});

test('barrel footprint uses developed arc with full-width inactive ends', () => {
  assert.ok(Math.abs(check('bandArc').area - 120.063706144) < 1e-8);
  assert.equal(check('bandArc', { gap: 34 }).load.toFixed(2), '4.46');
  assert.throws(() => check('bandArc', { gap: 314.16 }), RangeError);
});

test('rack recovery and cycle average include standing losses', () => {
  assert.equal(check('rackDuty').energy, 480);
  assert.equal(check('rackDuty').recovery, 4);
  assert.equal(check('rackDuty').average, 2.8);
  assert.equal(check('rackDuty', { time: 10 }).recovery, 2.8);
  assert.throws(() => check('rackDuty', { time: 11 }), RangeError);
});

test('optical footprint flags edge crossing and exact contact at fractional D:S', () => {
  assert.equal(check('pyrometerTarget').spot, 50);
  assert.equal(check('pyrometerTarget').margin, -3);
  assert.equal(check('pyrometerTarget', { distance: 480 }).margin, 2);
  assert.equal(check('pyrometerTarget', { distance: 550, ratio: 12.5 }).margin, 0);
  assert.throws(() => check('pyrometerTarget', { ratio: 0 }), RangeError);
});

test('active cover can fail with a submerged tip', () => {
  assert.equal(check('wetLength').submerged, 125);
  assert.equal(check('wetLength').margin, -25);
  assert.equal(check('wetLength', { cold: 65 }).margin, 0);
  assert.throws(() => check('wetLength', { cold: 180 }), RangeError);
});

test('sensitive length includes the compressed gasket in the stack', () => {
  assert.equal(check('rtdProjection').tip, 13);
  assert.equal(check('rtdProjection').margin, -2);
  assert.equal(check('rtdProjection', { reach: 87 }).margin, 5);
  assert.throws(() => check('rtdProjection', { zone: 81 }), RangeError);
});

test('panel input is distributed over product area', () => {
  assert.equal(check('panelCoverage').density, 2500);
  assert.equal(check('panelCoverage', { width: 1.5 }).density, 2000);
  assert.throws(() => check('panelCoverage', { count: 1.5 }), RangeError);
});

test('zone rating is independent of simultaneous feed load', () => {
  assert.equal(check('runnerZones').total.toFixed(2), '20.87');
  assert.equal(check('runnerZones', { power: 920 }).margin, 0);
  assert.ok(check('runnerZones', { power: 920.001 }).margin < 0);
  assert.throws(() => check('runnerZones', { count: 2.5 }), RangeError);
});

test('SiC equal-power voltage reproduces original load at changed resistance', () => {
  const { original, later, equivalent } = check('sicAging');
  assert.equal(original, 2400);
  assert.equal(later, 1600);
  assert.ok(Math.abs(equivalent ** 2 / 9 - original) < 1e-9);
  assert.throws(() => check('sicAging', { aged: 0 }), RangeError);
});

test('sample recovery requires positive net heat', () => {
  assert.equal(check('bathSamples').seconds, 501.6);
  assert.equal(check('bathSamples', { power: 250.001 }).net, 0.001);
  assert.throws(() => check('bathSamples', { power: 250 }), RangeError);
});

test('oil volume converted at initial density with a separate steel load', () => {
  const { mass, total } = check('oilBatch');
  assert.equal(mass, 170);
  assert.ok(Math.abs(total * 3600 - 18500) < 1e-9);
  assert.equal(check('oilBatch', { steel: 0 }).tank, 0);
  assert.throws(() => check('oilBatch', { minutes: 0 }), RangeError);
});

test('spring window can fail at both ends', () => {
  assert.equal(check('springWindow').over, 1);
  assert.equal(check('springWindow', { free: 204 }).over, 0);
  const pair = check('springWindow', { long: 206 });
  assert.equal(pair.under, 3);
  assert.equal(pair.over, 1);
  assert.throws(() => check('springWindow', { high: 1 }), RangeError);
});

test('RTD span includes negative endpoints and rejects fault currents', () => {
  assert.equal(check('rtdScale').ideal, 14);
  assert.equal(check('rtdScale').error, -1);
  assert.equal(check('rtdScale', { temp: -50, reading: 4 }).error, 0);
  assert.equal(check('rtdScale', { temp: 150, reading: 20 }).error, 0);
  assert.throws(() => check('rtdScale', { reading: 20.001 }), RangeError);
  assert.throws(() => check('rtdScale', { temp: -50.001 }), RangeError);
});

test('Type K dwell check solves the exponential step response in both directions', () => {
  const sample = check('kResponse');
  assert.ok(Math.abs(sample.required - 15.6480920217) < 1e-9);
  assert.ok(Math.abs(sample.residual - 8.2084998624) < 1e-9);
  assert.ok(Math.abs(100 * Math.exp(-10 / sample.limit) - 2) < 1e-10);
  assert.equal(check('kResponse', { time: 0 }).residual, 100);
  assert.equal(check('kResponse', { band: 100 }).required, 0);
  assert.equal(check('kResponse', { band: 120 }).limit, null);
  assert.throws(() => check('kResponse', { tau: 0 }), RangeError);
  assert.throws(() => check('kResponse', { band: 0 }), RangeError);
});

test('Type T compares local references at negative temperatures with signed change', () => {
  const sample = check('tChamber');
  assert.equal(sample.a, 1.6);
  assert.equal(sample.b, 0.3);
  assert.equal(sample.change, -1.3);
  assert.equal(check('tChamber', { probeA: -79.7 }).change, 0);
  assert.equal(check('tChamber', { probeA: -79.701 }).change, 0.001);
  assert.throws(() => check('tChamber', { refA: -271 }), RangeError);
});

test('Type S setback and tolerances are applied to both limits of the mapped zone', () => {
  const sample = check('sJunction');
  assert.equal(sample.low, 578);
  assert.equal(sample.high, 586);
  assert.equal(sample.margin, -2);
  assert.equal(check('sJunction', { reach: 618 }).margin, 16);
  assert.equal(check('sJunction', { reach: 634 }).margin, 0);
  assert.equal(check('sJunction', { reach: 634.001 }).margin, -0.001);
  assert.throws(() => check('sJunction', { near: 620 }), RangeError);
  assert.throws(() => check('sJunction', { offset: 599 }), RangeError);
});

test('screw plug shifts affect opposite clearance limits independently', () => {
  const sample = check('plugSeat');
  assert.equal(sample.wallMargin, 2);
  assert.equal(sample.tipMargin, -1);
  assert.equal(check('plugSeat', { out: 5 }).wallMargin, 0);
  assert.equal(check('plugSeat', { into: 4.999 }).tipMargin, 0.001);
  assert.equal(check('plugSeat', { into: 30 }).wallMargin, 2);
  assert.throws(() => check('plugSeat', { out: -1 }), RangeError);
});

test('TX cable limits use intersection of grade and jacket temperature intervals', () => {
  const sample = check('txRange');
  assert.equal(sample.lower, -45);
  assert.equal(sample.upper, 65);
  assert.equal(check('txRange', { cold: 5 }).lower, 30);
  assert.equal(check('txRange', { cold: -25, jacketHigh: 35 }).upper, 0);
  assert.equal(check('txRange', { jacketHigh: 34.999 }).upper, -0.001);
  assert.throws(() => check('txRange', { cold: 50 }), RangeError);
  assert.throws(() => check('txRange', { jacketLow: 101 }), RangeError);
});

test('extension loop counts both legs once and compares against the remaining input budget', () => {
  const result = check('extensionLoop');
  assert.equal(result.total, 12.4);
  assert.equal(result.margin, -2.4);
  assert.equal(result.maxLength, 16);
  assert.equal(check('extensionLoop', { pair: 0.48 }).margin, 0);
  assert.equal(check('extensionLoop', { length: 0.1, pair: 0.2, other: 0.01, limit: 0.03 }).margin, 0);
  assert.equal(check('extensionLoop', { other: 11 }).maxLength, 0);
  assert.throws(() => check('extensionLoop', { pair: 0 }), RangeError);
});

test('cartridge opening intersects only the common axial interval', () => {
  assert.equal(check('cartridgeOpening').overlap, 7);
  assert.equal(check('cartridgeOpening', { length: 70 }).gap, 3);
  assert.equal(check('cartridgeOpening', { edge: 0, width: 120 }).overlap, 80);
  assert.equal(check('cartridgeOpening', { edge: 0, width: 14.999 }).gap, 0.001);
  assert.match(check('cartridgeOpening', { edge: 95 }).message, /coincide/);
});

test('band spacing wraps at zero and measures arc length', () => {
  const layout = check('bandLayout');
  assert.equal(layout.degrees, 30);
  assert.ok(Math.abs(layout.margin + 1.820061220085) < 1e-10);
  assert.equal(check('bandLayout', { clamp: 20, hole: 350 }).gap, layout.gap);
  assert.equal(check('bandLayout', { clamp: 0, hole: 360 }).gap, -20);
  assert.equal(check('bandLayout', { hole: 25 }).margin.toFixed(2), '2.54');
  assert.throws(() => check('bandLayout', { diameter: 5 }), RangeError);
});

test('guard calculation halves diametral clearance only', () => {
  assert.equal(check('ceramicGuard').gap, 1);
  assert.equal(check('ceramicGuard').margin, -2);
  assert.equal(check('ceramicGuard', { body: 17 }).gap, -2);
  assert.equal(check('ceramicGuard', { guard: 178 }).margin, 0);
  assert.equal(check('ceramicGuard', { guard: 177.999 }).margin, -0.0005);
});

test('bond layer converts square centimetres and millimetres independently', () => {
  assert.ok(Math.abs(check('bondDrop').drop - 18 / 7.1) < 1e-12);
  assert.equal(check('bondDrop', { thickness: 0.4 }).drop.toFixed(2), '5.07');
  assert.equal(check('bondDrop', { power: 0 }).drop, 0);
  assert.equal(check('bondDrop', { area: 100 }).flux, 1800);
  for (const field of ['conductivity', 'area']) assert.throws(() => check('bondDrop', { [field]: 0 }), RangeError);
});

test('silicone pad uses measured peak plus one allowance', () => {
  assert.equal(check('siliconePeak').rise, 11);
  assert.equal(check('siliconePeak').margin, -3);
  const second = { off: 85, peak: 96, allowance: 2, limit: 95 };
  assert.equal(check('siliconePeak', second).margin, -3);
  assert.equal(check('siliconePeak', { ...second, off: 82, peak: 92 }).margin, 1);
  assert.equal(check('siliconePeak', { ...second, off: 93, peak: 93 }).margin, 0);
  assert.throws(() => check('siliconePeak', { ...second, peak: 84 }), RangeError);
});

test('strip travel accounts for cold position and reverse movement separately', () => {
  const result = check('stripTravel');
  assert.equal(result.nearGap, -0.15);
  assert.equal(result.farGap, 1.3);
  assert.equal(result.reserve, 1.15);
  const centered = check('stripTravel', { near: 1, far: 1 });
  assert.equal(centered.nearGap, 0.4);
  assert.equal(centered.farGap, 0.75);
  assert.match(check('stripTravel', { toward: 2 }).message, /insufficient/);
  assert.match(check('stripTravel', { near: 0.6 }).message, /contact/);
});

test('IEC Pt100 points and inverse across both polynomial regions', () => {
  for (const [t, r] of [[-200, 18.52008], [-100, 60.25584], [0, 100], [100, 138.5055], [850, 390.481125]]) {
    assert.ok(Math.abs(pt100Ohms(t) - r) < 1e-10);
  }
  for (let t = -200; t <= 850; t += 0.25) {
    assert.ok(Math.abs(pt100Degrees(pt100Ohms(t)) - t) < 1e-9);
  }
  assert.match(check('pt100Forward').message, /138\.506 Ω/);
  assert.throws(() => check('pt100Forward', { temperature: -200.001 }), RangeError);
});

test('inverse accepts rounded chart endpoint and subtracts the loop once', () => {
  assert.equal(check('pt100Inverse').element, 138.51);
  assert.equal(check('pt100Inverse').temperature.toFixed(3), '100.012');
  assert.equal(check('pt100Inverse', { reading: 18.52, loop: 0 }).temperature, -200);
  for (const reading of [18.519, 390.482]) assert.throws(() => check('pt100Inverse', { reading, loop: 0 }), RangeError);
});

test('two-wire Pt100 inverts the full resistance including both paths', () => {
  assert.equal(check('pt100Leads').error.toFixed(3), '5.277');
  assert.ok(Math.abs(check('pt100Leads', { outbound: 0, returning: 0 }).error) < 1e-9);
  assert.throws(() => check('pt100Leads', { temperature: 850 }), RangeError);
});

test('three pair readings isolate only the two same-end paths', () => {
  const r = check('pt100Pairs', { same: 1.6, first: 111.3 });
  assert.equal(r.a1, 1);
  assert.equal(r.a2, 0.6);
  assert.equal(r.shared, 110.3);
  assert.equal(check('pt100Pairs', { same: 0.001 }).a1, 0.0005);
  assert.throws(() => check('pt100Pairs', { first: 120 }), RangeError);
  assert.throws(() => check('pt100Pairs', { same: 0.3, first: 0.1, second: 0.2 }), RangeError);
});

test('thermowell radial projection tracks both inner walls', () => {
  assert.equal(check('wellProjection').projection, 110);
  assert.equal(check('wellProjection').clearance, 140);
  assert.equal(check('wellProjection', { wall: 65 }).projection, 85);
  for (const [reach, pattern] of [[39.999, /recessed/], [40, /Flush/], [290, /Touches/], [290.001, /Interference/]]) {
    assert.match(check('wellProjection', { reach }).message, pattern);
  }
});

test('round nichrome wire uses cross section and applies Ct once', () => {
  const wire = check('nichromeWire');
  assert.equal(wire.cold.toFixed(5), '10.84243');
  assert.equal(wire.hot.toFixed(5), '11.27613');
  assert.equal(wire.watts.toFixed(3), '204.325');
  assert.match(wire.message, /0\.660955 Ω\/ft/);
  assert.equal(check('nichromeWire', { factor: 1 }).hot, wire.cold);
  assert.equal(check('nichromeWire', { diameter: 0.4 }).rate, 4 * wire.rate);
});

test('furnace branch lengths reproduce full-on watts for both wire grades', () => {
  const ni = check('furnaceWire');
  const fe = check('furnaceWire', { rho: 1.45, factor: 1.03 });
  assert.equal(ni.length.toFixed(3), '5.108');
  assert.equal(fe.length.toFixed(3), '3.877');
  assert.equal(ni.load.toFixed(4), '1.5579');
  assert.equal(Math.round(100 * (fe.load / ni.load - 1)), 32);
  for (const rho of [1.09, 1.45]) {
    const factor = rho === 1.09 ? 1.04 : 1.03;
    for (const diameter of [0.5, 0.8, 1, 2]) {
      const length = check('furnaceWire', { diameter, rho, factor }).length;
      const result = sizingTools.nichromeWire.calculate({ diameter, rho, factor, length, voltage: 48 });
      assert.ok(Math.abs(result.watts - 200) < 1e-10);
    }
  }
});

test('helix uses mean diameter and adds combined tail length once', () => {
  const coil = check('coilPath');
  assert.equal(coil.mean, 9);
  assert.equal(coil.length.toFixed(5), '1.47725');
  assert.equal(check('coilPath', { turns: 25, tails: 0 }).length, coil.helix / 2);
  assert.throws(() => check('coilPath', { outer: 2 }), RangeError);
  assert.throws(() => check('coilPath', { pitch: 0.999 }), RangeError);
});

test('kiln series power balance can change at constant current', () => {
  const pair = check('kilnSeries');
  assert.equal(pair.powerA, 768);
  assert.equal(pair.powerB, 1152);
  assert.equal(pair.powerA + pair.powerB, pair.current * 240);
  assert.equal(check('kilnSeries', { first: 15, second: 15 }).powerA, 960);
});

test('invalid wire inputs cannot produce estimates', () => {
  for (const [tool, key] of [['nichromeWire', 'diameter'], ['nichromeWire', 'factor'], ['furnaceWire', 'watts'], ['kilnSeries', 'second'], ['coilPath', 'turns']]) {
    for (const v of [0, -1, '', '0.0001']) assert.throws(() => check(tool, { [key]: v }), RangeError);
  }
});

test('NTC estimates use kelvin and preserve R25 for different nominal resistances', () => {
  assert.equal(check('ntcResistance').ohms.toFixed(3), '3588.183');
  assert.equal(check('ntcResistance', { beta: 3977 }).ohms.toFixed(2), '3563.13');
  assert.equal(check('ntcResistance', { r25: 5000, temperature: 25 }).ohms, 5000);
  assert.equal(check('ntcTemperature').temperature.toFixed(2), '46.51');
  assert.equal(check('ntcTemperature', { reading: 10000 }).temperature, 25);
});

test('NTC beta model round trips across zero and at both endpoints', () => {
  for (const beta of [3435, 3950, 3977]) {
    for (let temperature = -100; temperature <= 300; temperature += 0.5) {
      const reading = check('ntcResistance', { beta, temperature }).ohms;
      const actual = sizingTools.ntcTemperature.calculate({ reading, beta, r25: 10000 });
      assert.ok(Math.abs(actual.temperature - temperature) < 1e-9);
    }
  }
});

test('NTC interval fit uses increasing temperatures and decreasing resistance', () => {
  assert.equal(check('ntcBeta').value.toFixed(3), '3948.048');
  for (const input of [{ high: 25 }, { low: 51 }, { warm: 10000 }, { cold: 3000 }]) {
    assert.throws(() => check('ntcBeta', input), RangeError);
  }
});

test('NTC invalid domains cannot generate a quote estimate', () => {
  for (const input of [{ reading: 0 }, { beta: 0 }, { r25: 0 }, { reading: 0.001 }, { reading: 10000000000 }]) {
    assert.throws(() => check('ntcTemperature', input), RangeError);
  }
  assert.throws(() => check('ntcResistance', { temperature: -100, beta: 10000 }), RangeError);
});

test('NTC replacement must fit both ends of the specified window', () => {
  assert.equal(check('ntcFit').highMargin, -30);
  assert.equal(check('ntcFit').fits, false);
  assert.equal(check('ntcFit', { lower: 3500, upper: 3700 }).fits, true);
  assert.equal(check('ntcFit', { lower: 3499.999, upper: 3700 }).fits, false);
  assert.equal(check('ntcFit', { lower: 3540, upper: 3660 }).highMargin, 40);
  assert.throws(() => check('ntcFit', { min: 3800 }), RangeError);
  assert.throws(() => check('ntcFit', { upper: 3450 }), RangeError);
});

test('PID peak uses requested rise and separates signed settled error', () => {
  const r = check('pidPeak');
  assert.equal(r.excess, 6);
  assert.equal(r.percent, 15);
  assert.equal(r.error, -1);
  assert.equal(check('pidPeak', { peak: 119 }).percent, 0);
  assert.equal(check('pidPeak', { start: -20, target: 0, peak: 2, final: 1 }).percent, 10);
  assert.throws(() => check('pidPeak', { start: 120 }), RangeError);
  assert.throws(() => check('pidPeak', { peak: 118 }), RangeError);
});

test('dedicated SSR thermal path sums interface and sink resistances once', () => {
  assert.equal(check('ssrCase').caseTemp, 73);
  assert.equal(check('ssrCase', { air: 50 }).margin, -3);
  assert.equal(check('ssrCase', { loss: 0.1, sink: 0.1, limit: 40.03 }).margin, 0);
  assert.equal(check('ssrCase', { loss: 0.1, sink: 0.101, limit: 40.03 }).margin, -0.0001);
  assert.throws(() => check('ssrCase', { contact: -1 }), RangeError);
});

test('SCR complete-cycle RMS current and mean heating power conserve energy', () => {
  const r = check('scrBurst');
  assert.equal(r.full, 10);
  assert.equal(r.rms, 5);
  assert.equal(r.watts, 600);
  assert.deepEqual(check('scrBurst', { on: 2, total: 8 }), r);
  for (let on = 0; on <= 100; on++) {
    const { rms, watts } = check('scrBurst', { on, total: 100 });
    assert.ok(Math.abs(rms ** 2 * 24 - watts) < 1e-9);
  }
  for (const change of [{ on: 5 }, { on: 0.5 }, { total: 1.5 }, { total: 0 }, { ohms: 0 }]) {
    assert.throws(() => check('scrBurst', change), RangeError);
  }
});

test('trip test keeps endpoints inclusive and distinguishes partial overlap', () => {
  assert.equal(check('limitTrip').upper, 182.5);
  assert.match(check('limitTrip').status, /Partial/);
  assert.match(check('limitTrip', { observed: 180, allowance: 2 }).status, /within/);
  assert.match(check('limitTrip', { observed: 177 }).status, /Partial/);
  assert.match(check('limitTrip', { observed: 176.999 }).status, /outside/);
  assert.match(check('limitTrip', { observed: 183.001 }).status, /outside/);
  assert.throws(() => check('limitTrip', { low: 183 }), RangeError);
});

test('panel line currents handle balanced, unequal, single and idle branches', () => {
  const r = check('panelDelta');
  assert.equal(r.a, 10);
  assert.equal(r.c, 20);
  assert.equal(r.b.toFixed(2), '26.46');
  const balanced = check('panelDelta', { bc: 2.4, ca: 2.4 });
  for (const line of [balanced.a, balanced.b, balanced.c]) {
    assert.ok(Math.abs(line - 7200 / (Math.sqrt(3) * 240)) < 1e-10);
  }
  const one = check('panelDelta', { ab: 0 });
  assert.deepEqual([one.a, one.b, one.c], [0, 20, 20]);
  assert.equal(check('panelDelta', { ab: 0, bc: 0 }).b, 0);
  assert.throws(() => check('panelDelta', { volts: 0 }), RangeError);
});

test('separate production and warm-up loads use the larger stage average', () => {
  assert.equal(check('heaterStages').startup, 5);
  assert.equal(check('heaterStages').duty, 6);
  assert.equal(check('heaterStages', { minutes: 15 }).duty, 6.5);
  assert.throws(() => check('heaterStages', { minutes: 0 }), RangeError);
});

test('tank recovery uses only net heating and reports insufficient transfer', () => {
  const r = check('tankRecovery');
  assert.ok(Math.abs(r.energy - 3762) < 1e-10);
  assert.ok(Math.abs(r.required - 6.77) < 1e-10);
  assert.ok(Math.abs(r.recovery - 11.4) < 1e-10);
  assert.ok(Math.abs(check('tankRecovery', { mass: 15 }).recovery - 8.55) < 1e-10);
  for (const loss of [6, 7]) assert.equal(check('tankRecovery', { loss }).recovery, null);
  assert.ok(Math.abs(check('tankRecovery', { power: 6.77 }).recovery - 10) < 1e-10);
});

test('required active length reverses the tubular watt density model', () => {
  const r = check('sheathLength');
  assert.equal(r.needed.toFixed(2), '318.31');
  assert.equal(r.margin.toFixed(2), '-5.48');
  assert.equal((check('uBend', { reach: 177 }).active - r.needed).toFixed(2), '0.52');
  assert.ok(check('uBend').density > 3 && check('uBend', { reach: 177 }).density < 3);
  assert.throws(() => check('sheathLength', { limit: 0 }), RangeError);
});

test('mica edge gap tracks signed change in circumference', () => {
  assert.equal(check('micaTaper').other.toFixed(2), '3.74');
  assert.equal(check('micaTaper', { second: 100 }).other, 5);
  assert.equal(check('micaTaper', { second: 100.4 }).change, -check('micaTaper').change);
  assert.match(check('micaTaper', { gap: 1 }).message, /overlap/);
  assert.throws(() => check('micaTaper', { gap: 315 }), RangeError);
});

test('bypass conserves mixed air energy across the full range of inlet splits', () => {
  const r = check('finBypass');
  assert.equal(r.through, 750);
  assert.equal(r.bank.toFixed(2), '23.88');
  assert.equal(r.mixed.toFixed(2), '17.91');
  assert.equal(check('finBypass', { bypass: 50 }).bank.toFixed(2), '35.82');
  for (let bypass = 0; bypass < 100; bypass++) {
    const { bank, through, mixed } = check('finBypass', { bypass });
    assert.ok(Math.abs(bank * through * 1.2 * 1.005 / 3600 - 6) < 1e-10);
    assert.equal(mixed, r.mixed);
  }
  for (const values of [{ bypass: 100 }, { flow: 0 }, { density: 0 }]) assert.throws(() => check('finBypass', values), RangeError);
});

test('refill capacity reverses the recovery calculation and accounts for colder water', () => {
  assert.equal(check('tankRecovery').capacity.toFixed(2), '17.54');
  assert.equal(check('tankRecovery', { rise: 55 }).capacity.toFixed(2), '14.35');
  assert.equal(check('tankRecovery', { power: 0.4 }).capacity, 0);
  assert.equal(check('tankRecovery', { minutes: 11.4 }).capacity.toFixed(6), '20.000000');
});

test('pad exclusion includes clearance once and tracks active fraction', () => {
  assert.equal(check('pad').activePercent.toFixed(2), '73.96');
  assert.equal(check('pad', { excluded: 816 }).area, 68.84);
  assert.equal(check('pad', { excluded: 816 }).density.toFixed(3), '0.261');
  assert.equal(check('pad', { excluded: 1000 }).density.toFixed(3), '0.269');
});

test('mold pocket threshold counts the radial requirement on both sides', () => {
  assert.equal(check('coilClearance').minimumPocket, 28.1);
  assert.equal(check('coilClearance', { pocket: 28.1 }).margin, 0);
  assert.equal(check('coilClearance', { coil: 26.7 }).margin, 0);
  assert.equal(check('coilClearance', { pocket: 28.099 }).margin, -0.0005);
});

test('defrost energy uses energized minutes and distinct circuits', () => {
  const bank = check('defrostEnergy');
  assert.equal(bank.scheduled, 0.4);
  assert.equal(bank.energy, 0.24);
  assert.equal(bank.daily, 0.96);
  assert.equal(bank.daily + check('defrostEnergy', { watts: 100, on: 18 }).daily, 1.08);
  assert.equal(check('defrostEnergy', { on: 0 }).daily, 0);
  assert.equal(check('defrostEnergy', { timer: 20, on: 20, cycles: 72 }).energy, 0.4);
  for (const change of [{ on: 20.001 }, { cycles: 2.1 }, { cycles: 73 }, { timer: 0 }]) {
    assert.throws(() => check('defrostEnergy', change), RangeError);
  }
});

test('panel depth includes mated projection once and keeps zero clearance distinct', () => {
  assert.equal(check('panelDepth').depth, 94);
  assert.equal(check('panelDepth').margin, -4);
  assert.equal(check('panelDepth', { plug: 10, route: 12 }).margin, 10);
  assert.equal(check('panelDepth', { space: 94 }).margin, 0);
  assert.equal(check('panelDepth', { space: 93.999 }).margin, -0.001);
  assert.throws(() => check('panelDepth', { plug: -1 }), RangeError);
});

test('exhaust probe comparison retains neighbor spread and signed offsets', () => {
  const a = check('exhaustTrend');
  const b = check('exhaustTrend', { left: 520, right: 480 });
  assert.deepEqual([a.mean, a.delta, a.spread], [500, 15, 4]);
  assert.deepEqual([b.mean, b.delta, b.spread], [500, 15, 40]);
  assert.equal(check('exhaustTrend', { center: 500, right: 502.001 }).delta, -0.0005);
});

test('shorter seal cycles change average power without changing pulse energy', () => {
  const original = check('sealPulse');
  assert.deepEqual([original.joules, original.linear, original.duty, original.average], [240, 0.8, 10, 60]);
  const fast = check('sealPulse', { cycle: 2 });
  assert.equal(fast.joules, original.joules);
  assert.equal(fast.average, 120);
  assert.equal(check('sealPulse', { cycle: 0.4 }).duty, 100);
  assert.throws(() => check('sealPulse', { cycle: 0.399 }), RangeError);
});

test('heat gun inlet flow converts liters per minute and kJ per kilogram', () => {
  assert.equal(check('gunFlow').mass, 0.01);
  assert.equal(check('gunFlow').outlet.toFixed(3), '120.000');
  assert.equal(check('gunFlow', { flow: 400 }).outlet.toFixed(3), '145.000');
  for (const flow of [200, 400, 500, 650]) {
    const gun = check('gunFlow', { flow });
    const bank = check('finBypass', { flow: flow * 0.06, bypass: 0, cp: 1.02, power: 1.02 });
    assert.ok(Math.abs(gun.rise - bank.bank) < 1e-10);
  }
  for (const key of ['density', 'cp', 'flow']) assert.throws(() => check('gunFlow', { [key]: 0 }), RangeError);
});

test('vacuum furnace movement uses the applicable side of the support', () => {
  const hot = check('vacuumTravel');
  assert.deepEqual([hot.growth, hot.shift, hot.margin], [4.8, 3.6, -0.6]);
  const cool = check('vacuumTravel', { strain: 0.1, support: 1.8 });
  assert.deepEqual([cool.growth, cool.shift, cool.margin], [0.6, -1.2, -0.2]);
  assert.equal(check('vacuumTravel', { support: -1.2 }).shift, 6);
  assert.equal(check('vacuumTravel', { forward: 3.6 }).margin, 0);
  assert.equal(check('vacuumTravel', { span: 0.001, strain: 0.001 }).growth, 1e-8);
});

test('soleplate web includes worst shift and half the sheath diameter', () => {
  assert.equal(check('soleplateWeb').web, 1.1);
  assert.equal(check('soleplateWeb').margin, -0.4);
  assert.equal(check('soleplateWeb', { depth: 9.4 }).margin, 0);
  assert.equal(check('soleplateWeb', { depth: 9.4, od: 8.001 }).margin, -0.0005);
  assert.match(check('soleplateWeb', { channel: 4.6 }).message, /No separating/);
  assert.throws(() => check('soleplateWeb', { shift: 9 }), RangeError);
});

test('dryer branches share voltage and their currents add', () => {
  const r = check('dryerBranches');
  assert.deepEqual([r.first, r.second, r.total], [2400, 1600, 4000]);
  assert.ok(Math.abs(r.current - (240 / 24 + 240 / 36)) < 1e-10);
  assert.equal(check('dryerBranches', { volts: 120 }).total, 1000);
  assert.throws(() => check('dryerBranches', { b: 0 }), RangeError);
});

test('continuous steam heat balance includes feedwater and latent heat', () => {
  const r = check('steamRate');
  assert.equal(r.rate.toFixed(2), '34.73');
  assert.equal(r.needed, 1511.65);
  assert.equal(check('steamRate', { feed: 60 }).rate.toFixed(2), '37.13');
  assert.equal(check('steamRate', { net: 0 }).rate, 0);
  assert.equal(check('steamRate', { feed: 100 }).perGram, 2257);
  const batch = check('kettleStages', { mass: 2.1, rise: 80, minutes: 60, rate: 2.1 });
  assert.ok(Math.abs((batch.warm + batch.boil) * 1000 - r.needed) < 1e-9);
  assert.throws(() => check('steamRate', { feed: 100.001 }), RangeError);
});

test('conduit coverage applies both tangent allowances beyond the arc', () => {
  const r = check('conduitArc');
  assert.equal(r.arc.toFixed(2), '235.62');
  assert.equal(r.margin.toFixed(2), '-15.62');
  assert.equal(check('conduitArc', { angle: 45 }).required.toFixed(2), '177.81');
  assert.equal(check('conduitArc', { angle: 180, allowance: 0 }).required, 150 * Math.PI);
  assert.throws(() => check('conduitArc', { angle: 0 }), RangeError);
});

test('isolated pressure rise converts micropascals and liters consistently', () => {
  const r = check('vacuumRise');
  assert.ok(Math.abs(r.throughput - 1e-9) < 1e-20);
  assert.ok(Math.abs(r.throughput / 10 - 0.020 * 3e-6 / 600) < 1e-20);
  assert.equal(check('vacuumRise', { end: 2 }).throughput, 0);
  assert.equal(check('vacuumRise', { end: 2.001 }).change, 0.001);
  for (const change of [{ end: 1 }, { seconds: 0 }, { volume: 0 }]) assert.throws(() => check('vacuumRise', change), RangeError);
});

test('probe shift uses both corrected references and preserves the direction of change', () => {
  const example = check('probeShift');
  assert.deepEqual([example.initialError, example.laterError, example.change], [0.8, 2.8, 2]);
  assert.equal(check('probeShift', { initial: -50.1, refInitial: -50, later: -50.2, refLater: -50.1 }).change, 0);
  assert.equal(check('probeShift', { later: 801.299 }).change, -0.001);
  assert.equal(check('probeShift', { later: 799.7 }).change, -1.6);
});

test('cycle exposure includes final off time without assuming acceleration', () => {
  const pulse = check('cycleExposure', { cycles: 1000, on: 0.9, off: 3.4 });
  assert.equal(pulse.energized, 0.25);
  assert.equal(pulse.elapsed, 4300 / 3600);
  assert.ok(Math.abs(pulse.duty - 900 / 43) < 1e-12);
  const slower = check('cycleExposure', { on: 60, off: 240 });
  assert.equal(slower.energized, 20);
  assert.equal(slower.elapsed, check('cycleExposure').elapsed);
  assert.equal(check('cycleExposure', { off: 0 }).duty, 100);
  assert.match(check('cycleExposure', { on: 86400, off: 0.001 }).message, /> 99.9999%/);
  assert.throws(() => check('cycleExposure', { cycles: 10.1 }), /whole/);
  assert.throws(() => check('cycleExposure', { on: 0 }), RangeError);
});

test('water heat gain uses kWh and flags inconsistent input before rounding', () => {
  const batch = check('bathEnergy');
  assert.ok(Math.abs(batch.gain - 2508 / 3600) < 1e-12);
  assert.ok(Math.abs(batch.share - 100 * 2508 / 3060) < 1e-12);
  const balanced = { mass: 6, start: 10, end: 40, meter: 0.209 };
  assert.equal(check('bathEnergy', balanced).share, 100);
  assert.doesNotMatch(check('bathEnergy', balanced).message, /Above/);
  assert.match(check('bathEnergy', { ...balanced, end: 40.001 }).message, /Above/);
  assert.throws(() => check('bathEnergy', { end: 20 }), RangeError);
  assert.throws(() => check('bathEnergy', { meter: 0 }), RangeError);
});

test('uniform cylindrical scale uses bare surface area and radial thickness', () => {
  const perMetre = 5 * 10000 * Math.PI * 0.01;
  const resistance = Math.log(11 / 10) / (2 * Math.PI);
  const { drop } = check('scaleDrop');
  assert.ok(Math.abs(drop - perMetre * resistance) < 1e-12);
  assert.equal(check('scaleDrop', { scale: 0 }).drop, 0);
  assert.equal(check('scaleDrop', { conductivity: 0.5 }).drop, 2 * drop);
  assert.ok(Math.abs(check('scaleDrop', { loading: 4 }).drop - 0.8 * drop) < 1e-12);
  assert.throws(() => check('scaleDrop', { conductivity: 0 }), RangeError);
});

test('batch comparisons use average power, full time and the tubular energy baseline', () => {
  const example = check('ptcBatch');
  assert.equal(example.ptc, 0.12);
  assert.equal(example.tube, 0.1);
  assert.ok(Math.abs(example.delta - 20) < 1e-12);
  assert.equal(check('ptcBatch', { ptcTime: 20 }).delta, 0);
  assert.match(check('ptcBatch', { ptcTime: 10 }).message, /50% less/);
  assert.throws(() => check('ptcBatch', { tubeTime: 0 }), RangeError);
});

test('dual channel differences preserve sign and cancel equal offsets', () => {
  assert.equal(check('dualChannel').residual, 1);
  assert.equal(check('dualChannel', { simA: 199.9, simB: 200.3 }).residual, 1.8);
  assert.equal(check('dualChannel', { simA: -20, simB: -21.4 }).residual, 0);
  assert.equal(check('dualChannel', { probeA: 199.799, simA: 199.9 }).residual, -0.001);
});

test('two-current extrapolation estimates intercept and absolute worst-case reading error', () => {
  const { rise, zero, limit, unresolved } = check('twoCurrentRise');
  assert.equal(rise, 0.05);
  assert.equal(zero, 0);
  assert.equal(limit, 0.05 / 3);
  assert.equal(unresolved, false);
  const subzero = check('twoCurrentRise', { low: 0.5, high: 1.5, lowT: -19.99, highT: -19.91 });
  assert.equal(subzero.zero, -20);
  assert.equal(subzero.rise, 0.01);
  assert.equal(check('twoCurrentRise', { highT: 0.07 }).unresolved, true);
  assert.equal(check('twoCurrentRise', { highT: 0.071 }).unresolved, false);
  assert.throws(() => check('twoCurrentRise', { high: 1.001, highT: 1 }), /Extrapolation/);
  assert.ok(check('twoCurrentRise', { high: 1.001, highT: 0.051 }).limit > 10);
  assert.throws(() => check('twoCurrentRise', { high: 1 }), /distinct/);
  assert.throws(() => check('twoCurrentRise', { highT: 0.049 }), /settling/);
});

test('dry block compares both active intervals and clamps each overlap independently', () => {
  const { ref, test: probe } = check('dryBlockZone');
  assert.deepEqual(ref, { start: 125, end: 135, outside: 0 });
  assert.deepEqual(probe, { start: 105, end: 135, outside: 5 });
  assert.equal(check('dryBlockZone', { testEnd: 140 }).test.outside, 0);
  assert.equal(check('dryBlockZone', { testEnd: 150.001 }).test.outside, 0.001);
  assert.equal(check('dryBlockZone', { testEnd: 160, testLength: 70 }).test.outside, 30);
  assert.equal(check('dryBlockZone', { refEnd: 100 }).ref.outside, 10);
  assert.equal(check('dryBlockZone', { refEnd: 170 }).ref.outside, 10);
  assert.throws(() => check('dryBlockZone', { bottom: 110 }), /boundary/);
  assert.throws(() => check('dryBlockZone', { refEnd: 5 }), /starts above/);
});

test('MI stock yield counts complete pieces, asymmetric trim and loss on every lead', () => {
  const { yieldCount, remnant, required, shortage } = check('cableBlanks');
  assert.deepEqual([yieldCount, remnant, required, shortage], [9, 2212, 25.32, 0.32]);
  const exact = check('cableBlanks', { stock: 25.32, first: 70, second: 10 });
  assert.deepEqual([exact.yieldCount, exact.remnant, exact.shortage], [10, 0, 0]);
  assert.equal(check('cableBlanks', { stock: 25.32, loss: 2.001 }).yieldCount, 9);
  assert.equal(check('cableBlanks', { stock: 13.5 }).yieldCount + check('cableBlanks', { stock: 11.82 }).yieldCount, 9);
  assert.equal(check('cableBlanks', { stock: 0.001 }).yieldCount, 0);
  assert.throws(() => check('cableBlanks', { count: 1.5 }), /whole/);
});

test('bend arc adds a single tube radius and both tangent lengths', () => {
  const q = check('tubeArc');
  assert.equal(q.center, 40);
  assert.ok(Math.abs(q.developed - 300 - 20 * Math.PI) < 1e-12);
  assert.equal(check('tubeArc', { angle: 180, runA: 0, runB: 0 }).developed, 2 * q.arc);
  assert.ok(Math.abs(check('tubeArc', { radius: 46 }).developed - q.developed - 5 * Math.PI) < 1e-12);
  assert.throws(() => check('tubeArc', { angle: 180.001 }), RangeError);
});

test('slot direction and half-micron clearance stay exact at contact', () => {
  assert.equal(check('stripSlot').margin, -0.5);
  assert.equal(check('stripSlot', { offset: -0.5 }).margin, 0);
  assert.equal(check('stripSlot', { offset: 0.5 }).margin, -1);
  assert.equal(check('stripSlot', { offset: -2 }).available, 4);
  assert.equal(check('stripSlot', { slot: 11.001, offset: 2 }).available, 0.0005);
  assert.throws(() => check('stripSlot', { shank: 11.001 }), /larger/);
  assert.throws(() => check('stripSlot', { offset: -2.001 }), /outside/);
});

test('bolt window separates missing full threads from bottom interference', () => {
  const fit = check('lugEngagement');
  assert.deepEqual([fit.min, fit.max, fit.engagement, fit.clearance], [17.5, 20, 8.5, 5]);
  assert.equal(check('lugEngagement', { bolt: 17.5 }).engagement, 10);
  assert.equal(check('lugEngagement', { bolt: 20 }).clearance, 1);
  assert.match(check('lugEngagement', { bolt: 20.001 }).message, /below requirement/);
  assert.match(check('lugEngagement', { bolt: 21.001 }).message, /bottoms/);
  assert.match(check('lugEngagement', { depth: 11 }).message, /No feasible/);
  assert.throws(() => check('lugEngagement', { stack: 16 }), /reach/);
});

test('pipe OD interval uses radial build twice and detects partial coverage', () => {
  const { low, high, covered } = check('clampRange');
  assert.deepEqual([low, high, covered], [56, 62, false]);
  assert.equal(check('clampRange', { min: 56, max: 62 }).covered, true);
  assert.match(check('clampRange', { min: 62.001 }).message, /No overlap/);
  assert.throws(() => check('clampRange', { thick: 55 }), RangeError);
  assert.throws(() => check('clampRange', { thin: 28 }), RangeError);
});

test('shoe curvature uses lateral junction offset and retains tiny gaps', () => {
  const { edge, junction } = check('magneticGap');
  assert.ok(Math.abs(edge - (50 - Math.sqrt(2400))) < 1e-12);
  assert.ok(Math.abs(junction - (50 - Math.sqrt(2436))) < 1e-12);
  assert.equal(check('magneticGap', { offset: 0 }).junction, 0);
  assert.equal(check('magneticGap', { width: 100, offset: 50 }).junction, 50);
  assert.ok(check('magneticGap', { od: 100000, offset: 0.001 }).junction > 0);
  assert.throws(() => check('magneticGap', { offset: 10.001 }), RangeError);
  assert.throws(() => check('magneticGap', { width: 100.001 }), RangeError);
});

test('sanitary projection uses the thickest seal at minimum reach', () => {
  const { low, high, reserve } = check('sanitaryReach');
  assert.deepEqual([low, high, reserve], [22, 23, -1]);
  assert.equal(check('sanitaryReach', { reach: 76 }).reserve, 0);
  assert.match(check('sanitaryReach', { reach: 52.999 }).message, /recessed/);
  assert.throws(() => check('sanitaryReach', { thin: 3.001 }), RangeError);
});

test('plug clearance uses both grip half-widths and separate extraction space', () => {
  assert.equal(check('plugPitch').gap, 0.5);
  assert.equal(check('plugPitch', { right: 16 }).reserve, 0);
  assert.equal(check('plugPitch', { left: 19 }).gap, -1);
  assert.equal(check('plugPitch', { right: 19.001 }).required, 19.5005);
});

test('splice cover includes end allowances for nested, overlapping and separated sleeves', () => {
  const { span, overlap, needed, reserve } = check('spliceCover');
  assert.deepEqual([span, overlap, needed, reserve], [38, 6, 48, -3]);
  assert.equal(check('spliceCover', { offset: 13 }).reserve, 0);
  assert.equal(check('spliceCover', { offset: 22 }).needed, 54);
  assert.equal(check('spliceCover', { offset: 23 }).overlap, 0);
  const nested = check('spliceCover', { offset: 1, second: 4 });
  assert.deepEqual([nested.span, nested.overlap], [22, 4]);
});

test('Type S allowances change only the corresponding alloy total', () => {
  assert.equal(check('alloyOrder').rh, 9.9);
  assert.equal(check('alloyOrder').pt, 9.6);
  assert.equal(check('alloyOrder', { positive: 50 }).rh, 9.6);
  assert.equal(check('alloyOrder', { negative: 110 }).rh, 9.9);
  assert.throws(() => check('alloyOrder', { pairs: 1.1 }), /whole/);
});

test('compensating cable range expands each measured extreme by the allowance once', () => {
  const { lower, upper } = check('compensationRange');
  assert.deepEqual([lower, upper], [18, -27]);
  assert.equal(check('compensationRange', { hot: 70 }).upper, 28);
  assert.equal(check('compensationRange', { cold: -5 }).lower, -7);
  assert.equal(check('compensationRange', { hot: 98 }).upper, 0);
  assert.throws(() => check('compensationRange', { cold: 130 }), RangeError);
});

test('a fixed gland can leave one side short with the correct total length', () => {
  const { total, internal, external } = check('autoclaveRoute');
  assert.deepEqual([total, internal, external], [3.4, -0.1, 0.1]);
  assert.equal(check('autoclaveRoute', { fixed: 1.2 }).external, 0);
  assert.equal(check('autoclaveRoute', { fixed: 1.201 }).external, -0.001);
  assert.throws(() => check('autoclaveRoute', { fixed: 3.251 }), RangeError);
});

test('wall bay minimum and installed right-side shortage use distinct left offsets', () => {
  const { minimum, right, l, r } = check('cabinetAccess');
  assert.deepEqual([minimum, right, l, r], [1440, 90, 20, -60]);
  assert.equal(check('cabinetAccess', { left: 0 }).r, -40);
  assert.equal(check('cabinetAccess', { body: 1140 }).r, 0);
  assert.equal(check('cabinetAccess', { body: 1290, box: 0 }).r, -60);
});

test('lowest center ray switches edges for rising and descending sightlines', () => {
  const { level, edge, gap } = check('radiantSightline');
  assert.deepEqual([level, edge, gap], [2.5, 3, -0.3]);
  const up = check('radiantSightline', { source: 1, target: 4 });
  assert.deepEqual([up.edge, up.level], [2.5, 2.25]);
  assert.equal(check('radiantSightline', { height: 2.5 }).gap, 0);
  assert.equal(check('radiantSightline', { source: 2, target: 2, height: 2 }).gap, 0);
  assert.throws(() => check('radiantSightline', { near: 3.001 }), RangeError);
  assert.throws(() => check('radiantSightline', { far: 6.001 }), RangeError);
});

test('lead exit and bend centerline are checked independently', () => {
  const { exit, minimum, reserve } = check('leadTransition');
  assert.deepEqual([exit, minimum, reserve], [6, 60, -5]);
  const early = check('leadTransition', { transition: 30 });
  assert.deepEqual([early.exit, early.reserve], [-2, 3]);
  assert.equal(check('leadTransition', { route: 60 }).reserve, 0);
  assert.throws(() => check('leadTransition', { radius: 0 }), RangeError);
});

test('fan gap includes both travel allowances and only one tube radius', () => {
  const { gap, reserve } = check('fanEnvelope');
  assert.deepEqual([gap, reserve], [2.7, -0.3]);
  assert.equal(check('fanEnvelope', { center: 19.3 }).reserve, 0);
  assert.equal(check('fanEnvelope', { diameter: 8.001 }).reserve, -0.3005);
  assert.match(check('fanEnvelope', { center: 16.3 }).message, /Contact/);
});

test('relining preserves the difference between physical tip and junction', () => {
  const { before, after, required, reserve } = check('furnaceLining');
  assert.deepEqual([before, after, required, reserve], [42, 27, 195, -5]);
  assert.equal(check('furnaceLining', { newFace: 125 }).required, 175);
  assert.equal(check('furnaceLining', { newFace: 172 }).after, 0);
  assert.throws(() => check('furnaceLining', { setback: 181 }), RangeError);
  assert.throws(() => check('furnaceLining', { oldFace: 400 }), RangeError);
});

test('radiator expansion uses micrometres per metre and an independent divider shift', () => {
  const { extension, gap, reserve } = check('radiatorGrowth');
  assert.deepEqual([extension, gap, reserve], [1.02, 4.48, -0.52]);
  assert.equal(check('radiatorGrowth', { rod: 599 }).gap, 5.4817);
  assert.equal(check('radiatorGrowth', { divider: 606.52 }).reserve, 0);
  assert.equal(check('radiatorGrowth', { rise: 0 }).gap, 5.5);
  assert.match(check('radiatorGrowth', { divider: 601.52 }).message, /contact/);
});

test('drain timing partitions runoff including adjacent and disjoint intervals', () => {
  for (const [start, stop, a, b, c] of [[2,16,0,11,3], [6,10,1,4,9], [0,5,0,0,14], [20,21,14,0,0], [5,19,0,14,0]]) {
    const { early, overlap, late } = check('drainTiming', { start, stop });
    assert.deepEqual([early, overlap, late], [a,b,c]);
  }
  assert.throws(() => check('drainTiming', { stop: 2 }), RangeError);
  assert.throws(() => check('drainTiming', { last: 4 }), RangeError);
});

test('incubator spread reserves a separate allowance at each extreme', () => {
  assert.equal(check('chamberSpread').excess, 0.4);
  const { min, max } = check('chamberSpread', { low: 36.5, high: 37.1 });
  assert.deepEqual([min, max], [0.1, 0.3]);
  assert.equal(check('chamberSpread', { high: 37.1 }).excess, 0);
  assert.equal(check('chamberSpread', { low: 38, high: 38.1 }).max, -0.7);
  assert.throws(() => check('chamberSpread', { high: 36 }), RangeError);
});

test('distiller mass balance excludes dry batches and impossible fill levels', () => {
  const { remaining, factor, reserve } = check('stillResidue');
  assert.deepEqual([remaining, factor, reserve], [0.8, 5, -0.2]);
  assert.equal(check('stillResidue', { removed: 3 }).reserve, 0);
  assert.equal(check('stillResidue', { removed: 0 }).factor, 1);
  assert.throws(() => check('stillResidue', { removed: 4 }), RangeError);
  assert.throws(() => check('stillResidue', { minimum: 5 }), RangeError);
});

test('moving the armor transfers the shortfall to the other end', () => {
  const { entry, exit, span } = check('armorSweep');
  assert.deepEqual([entry, exit, span], [0, -10, 410]);
  assert.equal(check('armorSweep', { start: 90 }).entry, -10);
  assert.equal(check('armorSweep', { length: 410 }).exit, 0);
  assert.throws(() => check('armorSweep', { buffer: 101 }), RangeError);
});

test('time alignment interpolates cooling and heating records without extrapolation', () => {
  const { reference, residual } = check('retortTime');
  assert.deepEqual([reference, residual], [113, -0.2]);
  assert.equal(check('retortTime', { elapsed: 0 }).reference, 110);
  assert.equal(check('retortTime', { elapsed: 20 }).residual, -1.2);
  assert.equal(check('retortTime', { first: 114, last: 110, probe: 111 }).residual, 0);
  assert.throws(() => check('retortTime', { elapsed: 20.001 }), RangeError);
});

test('peak hold allowance applies only at the specified furnace temperature', () => {
  const {dutyMargin, peakMargin, timeMargin} = check('furnaceCycle');
  assert.deepEqual([dutyMargin, peakMargin, timeMargin], [50, 0, -5]);
  assert.equal(check('furnaceCycle', {allowed:20}).timeMargin, 5);
  assert.equal(check('furnaceCycle', {hold:10.001}).timeMargin, -0.001);
  assert.equal(check('furnaceCycle', {normal:1200.001}).dutyMargin, -0.001);
  assert.match(check('furnaceCycle', {allowed:15}).message, /no time reserve/);
  for (const ratedPeak of [1249.999, 1250.001]) {
    const result = check('furnaceCycle', {ratedPeak});
    assert.equal(result.timeMargin, null);
    assert.match(result.message, /Hold unverified/);
  }
  assert.throws(() => check('furnaceCycle', {peak:1100}), RangeError);
  assert.throws(() => check('furnaceCycle', {continuous:1300}), RangeError);
});

test('muffle replacement offsets both the new hot face and change in junction setback', () => {
  const v = check('furnaceLining', {newSetback:12});
  assert.deepEqual([v.before, v.after, v.required, v.reserve], [42,23,199,-9]);
  for (const d of [7.999, 8, 8.001]) {
    const r = check('furnaceLining', {newSetback:d, limit:195});
    assert.equal(Math.round((r.required - 145 - d) * 1000), 42000);
    assert.equal(r.reserve, (8000 - Math.round(d * 1000))/1000);
  }
  assert.match(check('furnaceLining', {limit:195}).message, /no reserve/);
  assert.throws(() => check('furnaceLining', {limit:144.999}), RangeError);
  assert.throws(() => check('furnaceLining', {newSetback:181}), RangeError);
});

test('MI drawing checks retain both exclusion zones, including missing and impossible limits', () => {
  const v = check('miElbow', {first:120, second:60, radius:40});
  assert.deepEqual([v.tip, v.tail, v.maxRadius, v.tailMargin], [80,20,35,-5]);
  assert.match(v.message, /Transition straight short by 5 mm/);
  assert.equal(check('miElbow', {first:49.999}).tipMargin, -0.001);
  assert.equal(check('miElbow', {radius:19.999}).bendMargin, -0.001);
  assert.match(check('miElbow', {minRadius:55.001}).message, /No radius/);
  assert.match(check('miElbow', {radius:55}).message, /at minimum/);
  for (const k of ['minRadius','tipMin','tailMin']) {
    const result = check('miElbow', {[k]:''});
    assert.equal(result.total, check('miElbow').total);
    assert.match(result.message, /Limits incomplete/);
    assert.doesNotMatch(result.message, /Nominal radius range/);
  }
});

test('the Type K replacement is compared against the unrounded time to band', () => {
  const v = check('kResponse');
  assert.equal(v.within, false);
  assert.equal(v.candidate.within, true);
  assert.ok(Math.abs(v.candidate.required - 9.780057513570365) < 1e-12);
  assert.ok(Math.abs(v.candidate.residual - 1.831563888873418) < 1e-12);
  assert.equal(check('kResponse', {candidate:2.556}).candidate.within, true);
  assert.equal(check('kResponse', {candidate:2.557}).candidate.within, false);
  assert.equal(check('kResponse', {candidate:''}).candidate, null);
  assert.equal(check('kResponse', {time:0, band:100}).candidate.within, true);
  assert.equal(check('kResponse', {time:0}).candidate.within, false);
  assert.throws(() => check('kResponse', {candidate:0}), RangeError);
});
