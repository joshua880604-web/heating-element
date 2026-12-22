const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 7 }).format;
const milli = n => Math.round(n * 1000);
const flux = (name, label, value) => [name, label + ' (kW/m²)', value, 0, 100000];

export const infraredChecks = {
  quartzMap: {
    product: 'quartz-infrared-heating-elements', title: 'Quartz emitter working distance and measured irradiance',
    button: 'Compare both target planes',
    fields: [
      ['a', 'Distance A from emitter face (mm)', 100, 0.001, 100000],
      flux('lowA', 'A · lowest measured irradiance', 7),
      flux('highA', 'A · highest measured irradiance', 12),
      ['b', 'Distance B from emitter face (mm)', 150, 0.001, 100000],
      flux('lowB', 'B · lowest measured irradiance', 6.5),
      flux('highB', 'B · highest measured irradiance', 9),
      flux('min', 'Required lower limit', 6),
      flux('max', 'Permitted upper limit', 10),
    ],
    calculate({ a, lowA, highA, b, lowB, highB, min, max }) {
      if (lowA > highA || lowB > highB || min > max || max === 0) {
        throw new RangeError('Enter each range from low to high with a positive permitted upper limit.');
      }
      const margin = (low, high) => Math.min(milli(low) - milli(min), milli(max) - milli(high)) / 1000;
      const marginA = margin(lowA, highA);
      const marginB = margin(lowB, highB);
      const result = (label, distance, value) => {
        const status = value < 0 ? 'outside range' : value === 0 ? 'at limit' : 'within range';
        return `${label} at ${fmt(distance)} mm is ${status} (tightest margin ${fmt(value)} kW/m²).`;
      };
      return { marginA, marginB,
        message: result('A', a, marginA) + ' ' + result('B', b, marginB),
        note: 'Measured grid points only. Use the same footprint, instrument and operating conditions. No prediction between planes or of product temperature.' };
    },
  },
  carbonAbsorption: {
    product: 'carbon-fiber-infrared-heating-elements', title: 'Carbon infrared exposure and absorbed energy per area',
    button: 'Calculate absorbed exposure',
    fields: [
      flux('incident', 'Mean incident irradiance along the path', 8),
      ['reflected', 'Total reflected fraction (%)', 20, 0, 100],
      ['transmitted', 'Total transmitted fraction (%)', 15, 0, 100],
      ['length', 'Exposed length along travel (mm)', 600, 0.001, 100000],
      ['speed', 'Line speed (m/min)', 3, 0.001, 100000],
    ],
    calculate({ incident, reflected, transmitted, length, speed }) {
      const remaining = 100000 - milli(reflected) - milli(transmitted);
      if (remaining < 0) throw new RangeError('Reflected and transmitted fractions together cannot exceed 100%.');
      const percent = remaining / 1000;
      const seconds = length * 0.06 / speed;
      const absorbedFlux = incident * remaining / 100000;
      const energy = absorbedFlux * seconds;
      return { percent, seconds, absorbedFlux, energy,
        message: `Absorptance ${fmt(percent)}%. Exposure ≈ ${fmt(seconds)} s. Absorbed flux ≈ ${fmt(absorbedFlux)} kW/m². Absorbed energy ≈ ${fmt(energy)} kJ/m².`,
        note: 'Constant speed and optical properties. Use total fractions weighted for the same incident spectrum and sample. Verify drying or cure independently.' };
    },
  },
  halogenStart: {
    product: 'halogen-infrared-heating-elements', title: 'Halogen lamp bank first-cycle current',
    button: 'Compare staged and simultaneous starts',
    fields: [
      ['count', 'Identical parallel lamps on one circuit', 6, 1, 10000],
      ['batch', 'Lamps starting in the last group', 2, 1, 10000],
      ['watts', 'Rated input per lamp (W)', 1000, 0.001, 100000],
      ['volts', 'Rated AC voltage per lamp (V)', 240, 0.001, 10000],
      ['cold', 'One cold lamp, first-cycle RMS current (A)', 35, 0.001, 100000],
    ],
    calculate({ count, batch, watts, volts, cold }) {
      if (!Number.isInteger(count) || !Number.isInteger(batch) || batch > count) {
        throw new RangeError('Use whole lamp counts. The starting group cannot exceed the circuit total.');
      }
      const single = watts / volts;
      const running = single * count;
      const simultaneous = cold * count;
      // Triangle inequality for RMS waveforms over the same interval.
      const staged = cold * batch + single * (count - batch);
      return { single, running, simultaneous, staged,
        message: `Running ≈ ${fmt(running)} A. First-cycle RMS upper bounds ≈ ${fmt(simultaneous)} A all cold and ${fmt(staged)} A with the last group starting and the rest hot.`,
        note: 'Full-voltage resistive operation, previous groups fully hot. Check each start, peak waveform, duration, switching limits and protection independently.' };
    },
  },
};
