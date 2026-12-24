const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
// Keep a nonzero off-time visible even for a 1 ms gap in a day-long cycle.
const percent = x => {
  if (x < 100 && x > 99.99995) return '> 99.9999% and < 100%';
  if (x > 100 && x < 100.0005) return '> 100% and < 100.001%';
  return '= ' + fmt(x) + '%';
};
const milli = value => Math.round(value * 1000);
const signed = value => (value > 0 ? '+' : '') + value;
const temperature = (name, label, value) => [name, label + ' (°C)', value, -270, 1400];

export const serviceChecks = {
  probeShift: {
    product: 'type-n', title: 'Thermocouple change in error at one check point',
    button: 'Compare signed errors',
    fields: [
      temperature('initial', 'Initial probe reading', 800.8),
      temperature('refInitial', 'Initial corrected reference', 800),
      temperature('later', 'As-found probe reading', 803.3),
      temperature('refLater', 'As-found corrected reference', 800.5),
    ],
    calculate({ initial, refInitial, later, refLater }) {
      const start = milli(initial) - milli(refInitial);
      const end = milli(later) - milli(refLater);
      const change = (end - start) / 1000;
      return { initialError: start / 1000, laterError: end / 1000, change,
        message: `Initial error = ${signed(start / 1000)} °C. As-found error = ${signed(end / 1000)} °C. Change = ${signed(change)} °C.`,
        note: 'Use the same nominal point, immersion and measurement chain. Check repeatability and reference uncertainty before attributing a change to the probe.' };
    },
  },
  cycleExposure: {
    product: 'tubular-heaters', title: 'Tubular heater test cycles and energized hours',
    button: 'Calculate test exposure',
    fields: [
      ['cycles', 'Completed cycles', 1200, 1, 100000000],
      ['on', 'Power on per cycle (s)', 180, 0.001, 86400],
      ['off', 'Power off per cycle (s)', 120, 0, 86400],
    ],
    calculate({ cycles, on, off }) {
      if (!Number.isInteger(cycles)) throw new RangeError('Enter a whole number of completed cycles.');
      const period = milli(on) + milli(off);
      const energized = cycles * milli(on) / 3600000;
      const elapsed = cycles * period / 3600000;
      const duty = 100 * milli(on) / period;
      return { energized, elapsed, duty,
        message: `Energized = ${fmt(energized)} h. Total cycle time = ${fmt(elapsed)} h. Duty ${percent(duty)}.`,
        note: 'Includes the off interval of each completed cycle. Excludes pauses and partial cycles. No service-life acceleration factor is assumed.' };
    },
  },
  bathEnergy: {
    product: 'water-bath-heating-elements', title: 'Water bath heat gain vs metered electricity',
    button: 'Check batch energy',
    fields: [
      ['mass', 'Water mass (kg)', 20, 0.001, 100000],
      ['start', 'Initial bulk water temperature (°C)', 20, 0, 100],
      ['end', 'Final bulk water temperature (°C)', 50, 0, 100],
      ['meter', 'Electricity used during warm-up (kWh)', 0.85, 0.001, 100000],
    ],
    calculate({ mass, start, end, meter }) {
      if (end <= start) throw new RangeError('Final water temperature must exceed the initial temperature.');
      // Compare before rounding. 4.18 kJ/(kg K) = 4180 J/(kg K).
      const waterJ = milli(mass) * (milli(end) - milli(start)) * 4180 / 1e6;
      const inputJ = milli(meter) * 3600;
      const gain = waterJ / 3.6e6;
      const share = 100 * waterJ / inputJ;
      return { gain, share,
        message: `Water heat gain ≈ ${fmt(gain)} kWh. Share of metered input ${percent(share)}.${waterJ > inputJ ? ' Above 100%. Check stored heat, other heat sources and the metering interval.' : ''}`,
        note: 'Liquid water only, constant specific heat of 4.18 kJ/(kg·K), no phase change or flow. The balance includes equipment heat storage and losses.' };
    },
  },
  scaleDrop: {
    product: 'low-watt-density-water-heating-elements', title: 'Temperature drop across a uniform scale layer',
    button: 'Estimate scale temperature drop',
    fields: [
      ['loading', 'Power per bare heated area (W/cm²)', 5, 0.001, 100],
      ['diameter', 'Bare sheath outside diameter (mm)', 10, 1, 100],
      ['scale', 'Initial radial deposit thickness (mm)', 0.5, 0, 20],
      ['later', 'Comparison thickness at same point (mm)', 1, 0, 20],
      ['conductivity', 'Assumed deposit conductivity (W/(m·K))', 1, 0.01, 100],
    ],
    calculate({ loading, diameter, scale, later, conductivity }) {
      const radius = diameter / 2000;
      const factor = loading * 10000 * radius / conductivity;
      const drop = factor * Math.log1p(scale / 1000 / radius);
      const comparison = factor * Math.log1p(later / 1000 / radius);
      const change = factor * Math.log1p((later - scale) / (diameter / 2 + scale));
      return { drop, comparison, change,
        message: `Initial scale drop ≈ ${fmt(drop)} K. Comparison ≈ ${fmt(comparison)} K. Change ≈ ${(change > 0 ? '+' : '') + fmt(change)} K.`,
        note: 'Steady radial conduction through a uniform layer only. Excludes contact and liquid film resistance, patchy deposits and boiling.' };
    },
  },
  ptcBatch: {
    product: 'ptc-ceramic-heaters', title: 'PTC vs tubular heater energy per completed batch',
    button: 'Compare batch energy',
    fields: [
      ['ptcPower', 'PTC run average real power (W)', 300, 0.001, 1000000],
      ['ptcTime', 'PTC time to target (min)', 24, 0.001, 1440],
      ['tubePower', 'Tubular run average real power (W)', 400, 0.001, 1000000],
      ['tubeTime', 'Tubular time to target (min)', 15, 0.001, 1440],
    ],
    calculate({ ptcPower, ptcTime, tubePower, tubeTime }) {
      const ptc = milli(ptcPower) * milli(ptcTime) / 6e10;
      const tube = milli(tubePower) * milli(tubeTime) / 6e10;
      const delta = (ptc - tube) * 100 / tube;
      return { ptc, tube, delta,
        message: `PTC = ${fmt(ptc)} kWh. Tubular = ${fmt(tube)} kWh. ${delta === 0 ? 'Equal energy per batch.' : 'PTC uses ' + fmt(Math.abs(delta)) + '% ' + (delta > 0 ? 'more' : 'less') + ' energy per batch.'}`,
        note: 'Compare the same load and temperature endpoints. Average measured real power over the full run, including off periods.' };
    },
  },
  sicShare: {
    product: 'silicon-carbide-heating-elements', title: 'SiC rod power split in a two-element group',
    button: 'Compare power shares',
    fields: [
      ['a', 'Rod A hot resistance (Ω)', 6, 0.001, 100000],
      ['b', 'Rod B hot resistance (Ω)', 9, 0.001, 100000],
    ],
    calculate({a,b}) {
      const total = milli(a) + milli(b);
      const seriesA = 100 * milli(a) / total;
      const seriesB = 100 * milli(b) / total;
      // With equal voltage, power is proportional to conductance.
      return { seriesA, seriesB, parallelA: seriesB, parallelB: seriesA,
        message: `Series share of pair power — A ${percent(seriesA)}, B ${percent(seriesB)}. Parallel share — A ${percent(seriesB)}, B ${percent(seriesA)}.`,
        note: 'Two resistive rods at comparable operating temperature. Shares refer to each circuit’s own total power. Verify the installed circuit and manufacturer matching rules before replacement.' };
    },
  },
  boreExchange: {
    product: 'dry-block-calibrators', title: 'Dry-block bore exchange comparison',
    button: 'Separate the two differences',
    fields: [
      temperature('a1','First run · A in bore 1',100.5),
      temperature('b2','First run · B in bore 2',99.9),
      temperature('a2','Second run · A in bore 2',100.3),
      temperature('b1','Second run · B in bore 1',100.1),
    ],
    calculate({a1,b2,a2,b1}) {
      const first = milli(a1) - milli(b2);
      const second = milli(a2) - milli(b1);
      const probe = (first + second) / 2000;
      const bore = (first - second) / 2000;
      return { probe, bore,
        message: `Estimated probe and channel difference (A − B) = ${signed(probe)} K. Estimated position effect (bore 1 − bore 2) = ${signed(bore)} K.`,
        note: 'Assumes stable, additive effects at one nominal temperature with the same channels, immersion and loading in both runs. Repeat the original arrangement to check stability.' };
    },
  },
  loopEndpoints: {
    product: 'rtd-temperature-transmitters', title: '4–20 mA transmitter endpoint errors',
    button: 'Compare endpoint errors',
    fields: [
      ['lower','Measured at the 4 mA input point (mA)',4.08,0,30],
      ['upper','Measured at the 20 mA input point (mA)',19.92,0,30],
    ],
    calculate({lower,upper}) {
      if (upper <= lower) throw new RangeError('Expected an increasing 4–20 mA output. Check endpoint order, configuration and fault status.');
      const lowError = milli(lower) - 4000;
      const highError = milli(upper) - 20000;
      const span = (milli(upper) - milli(lower)) / 1000;
      const spanError = (highError - lowError) / 160;
      return { lowError, highError, span, spanError,
        message: `Lower error = ${signed(lowError)} µA. Upper error = ${signed(highError)} µA. Span = ${span} mA. Span error = ${signed(spanError)}% of 16 mA.`,
        note: 'Use actual endpoint readings with an increasing 4–20 mA configuration. Exclude alarms and output limiting. Two readings cannot establish linearity.' };
    },
  },
};
