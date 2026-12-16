const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const diameter = ['diameter', 'Bare round wire diameter (mm)', 0.8, 0.001, 100];
const resistivity = ['rho', 'Resistivity at 20 °C (Ω·mm²/m)', 1.09, 0.001, 100];
const factor = ['factor', 'Resistivity factor Ct at assumed wire temperature', 1.04, 0.001, 10];
const voltage = ['voltage', 'Voltage across one resistive path (V RMS or DC)', 48, 0.001, 10000];
const perMetre = (rho, d) => 4 * rho / (Math.PI * d ** 2);
const note = 'Uniform wire temperature and fixed geometry. Excludes connections and controls. Verify cooling, supports and allowable surface load separately.';

export const wireChecks = {
  nichromeWire: {
    product: 'nichrome-heating-elements', title: 'Nichrome wire resistance and power',
    button: 'Calculate resistance and power',
    fields: [diameter, ['length', 'Developed wire length (m)', 5, 0.001, 100000], resistivity, factor, voltage],
    calculate({ diameter, length, rho, factor, voltage }) {
      const rate = perMetre(rho, diameter);
      const cold = length * rate;
      const hot = cold * factor;
      const current = voltage / hot;
      const watts = current * voltage;
      return { rate, cold, hot, current, watts, note,
        message: `At 20 °C ≈ ${fmt(rate)} Ω/m or ${fmt(rate * 0.3048)} Ω/ft, total ≈ ${fmt(cold)} Ω. At the entered factor ≈ ${fmt(hot)} Ω, ${fmt(current)} A and ${fmt(watts)} W.` };
    },
  },
  coilPath: {
    product: 'open-coil-heaters', title: 'Developed length of a helical coil',
    button: 'Calculate wire path',
    fields: [['outer', 'Coil outside diameter (mm)', 10, 0.001, 10000],
      ['wire', 'Round wire diameter (mm)', 1, 0.001, 100],
      ['pitch', 'Axial advance per turn (mm)', 2, 0.001, 10000],
      ['turns', 'Number of revolutions including partial turns', 50, 0.001, 100000],
      ['tails', 'Combined straight tails (mm)', 60, 0, 100000]],
    calculate({ outer, wire, pitch, turns, tails }) {
      if (outer <= 2 * wire) throw new RangeError('Use an outside diameter greater than twice the wire diameter for a hollow coil.');
      if (turns >= 1 && pitch < wire) throw new RangeError('Adjacent turns overlap. Check the axial advance per turn.');
      const mean = outer - wire;
      const helix = turns * Math.hypot(Math.PI * mean, pitch) / 1000;
      const length = helix + tails / 1000;
      return { mean, helix, length,
        message: `Mean diameter ≈ ${fmt(mean)} mm. Helix ≈ ${fmt(helix)} m. Including tails ≈ ${fmt(length)} m.`,
        note: 'Ideal constant-pitch centerline. Check turn clearance, end transitions and tail materials separately.' };
    },
  },
  furnaceWire: {
    product: 'heat-treatment-furnace-elements', title: 'Wire length for a furnace branch load',
    button: 'Estimate required length',
    fields: [voltage, ['watts', 'Target full-on branch power (W)', 200, 0.001, 10000000], diameter, resistivity, factor],
    calculate({ voltage, watts, diameter, rho, factor }) {
      const hot = voltage ** 2 / watts;
      const cold = hot / factor;
      const length = cold / perMetre(rho, diameter);
      // Wire diameter in mm times length in m converts to cm² with a factor of ten.
      const load = watts / (10 * Math.PI * diameter * length);
      return { cold, hot, length, load, note,
        message: `Target operating resistance ≈ ${fmt(hot)} Ω. At 20 °C ≈ ${fmt(cold)} Ω. Wire length ≈ ${fmt(length)} m. Lateral surface load ≈ ${fmt(load)} W/cm².` };
    },
  },
  kilnSeries: {
    product: 'kiln-heating-elements', title: 'Two kiln elements in series',
    button: 'Compare element power',
    fields: [['supply', 'Voltage across the series pair (V RMS or DC)', 240, 0.001, 10000],
      ['first', 'First element operating resistance (Ω)', 12, 0.001, 100000],
      ['second', 'Second element operating resistance (Ω)', 18, 0.001, 100000]],
    calculate({ supply, first, second }) {
      const current = supply / (first + second);
      const powerA = current ** 2 * first;
      const powerB = current ** 2 * second;
      return { current, powerA, powerB,
        message: `Series current ≈ ${fmt(current)} A. First ≈ ${fmt(current * first)} V and ${fmt(powerA)} W. Second ≈ ${fmt(current * second)} V and ${fmt(powerB)} W.`,
        note: 'Two resistive elements in one uninterrupted series path at full power. Confirm the circuit and position-specific part numbers.' };
    },
  },
};
