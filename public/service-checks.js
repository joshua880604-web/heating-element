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
      ['scale', 'Radial deposit thickness (mm)', 0.5, 0, 20],
      ['conductivity', 'Assumed deposit conductivity (W/(m·K))', 1, 0.01, 100],
    ],
    calculate({ loading, diameter, scale, conductivity }) {
      const radius = diameter / 2000;
      const drop = loading * 10000 * radius * Math.log1p(scale / 1000 / radius) / conductivity;
      return { drop,
        message: `Sheath to outer deposit surface ≈ ${fmt(drop)} °C difference.`,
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
};
