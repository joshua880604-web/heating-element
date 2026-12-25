import { pt100Degrees, pt100Ohms } from './rtd-checks.js';

const milli = value => Math.round(value * 1000);
const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 7 }).format;
const degrees = value => fmt(Math.round(value * 1000) / 1000 || 0);

export const sensorChecks = {
  dsBusCycle: {
    product: 'ds18b20-sensors', title: 'DS18B20 shared conversion timing',
    button: 'Check the polling cycle',
    fields: [
      ['bits', 'Highest resolution on the bus (9, 10, 11 or 12 bits)', 10, 9, 12],
      ['count', 'Number of probes', 4, 1, 10000],
      ['read', 'Worst time per addressed read including reset (ms)', 12, 0.001, 100000],
      ['other', 'Start command and other reserved time per cycle (ms)', 4, 0, 100000],
      ['cycle', 'Required polling interval (ms)', 250, 0.001, 10000000],
    ],
    calculate({ bits, count, read, other, cycle }) {
      if (!Number.isInteger(bits) || !Number.isInteger(count)) throw new RangeError('Use whole numbers for resolution and probe count.');
      const conversion = [93.75, 187.5, 375, 750][bits - 9];
      const total = milli(conversion) + count * milli(read) + milli(other);
      const margin = (milli(cycle) - total) / 1000;
      return { conversion, total: total / 1000, margin,
        message: `Conversion up to ${conversion} ms. Cycle total = ${total / 1000} ms. ${margin < 0 ? 'Shortfall' : 'Time left'} = ${Math.abs(margin)} ms.`,
        note: 'One simultaneous conversion followed by individual reads. Include command overhead, retries and scheduling delays. Verify power delivery and probe response separately.' };
    },
  },
  ductReach: {
    product: 'duct-temperature-sensors', title: 'Duct sensing depth and tip clearance',
    button: 'Check installed position',
    fields: [
      ['reach', 'Installed seating face to tip (mm)', 203.2, 0.001, 100000],
      ['wall', 'Seating face to inner wall (mm)', 65, 0, 100000],
      ['setback', 'Sensing point behind tip (mm)', 5, 0, 100000],
      ['obstacle', 'Inner wall to nearest obstruction along probe (mm)', 140, 0, 100000],
      ['gap', 'Minimum tip clearance (mm)', 5, 0, 100000],
    ],
    calculate({ reach, wall, setback, obstacle, gap }) {
      if (setback > reach) throw new RangeError('The sensing point must lie on the installed stem.');
      const tip = milli(reach) - milli(wall);
      const depth = (tip - milli(setback)) / 1000;
      const clearance = milli(obstacle) - tip;
      const margin = (clearance - milli(gap)) / 1000;
      const location = depth > 0 ? 'in the duct' : depth < 0 ? 'behind the inner wall' : 'at the inner wall';
      return { tip: tip / 1000, depth, clearance: clearance / 1000, margin,
        message: `Sensing point = ${Math.abs(depth)} mm ${location}. Tip clearance = ${clearance / 1000} mm. Clearance margin = ${margin} mm.`,
        note: 'Straight insertion along the measurement axis. Negative clearance means interference. A negative margin misses the specified gap. Verify a representative air temperature at the sensing point.' };
    },
  },
  dialInterval: {
    product: 'bimetal-thermometers', title: 'Bimetal dial measuring interval and error allowance',
    button: 'Check the required temperature band',
    fields: [
      ['low', 'Lowest required point (°C)', 85, -273.15, 2000],
      ['high', 'Highest required point (°C)', 95, -273.15, 2000],
      ['start', 'Specified measuring minimum (°C)', 10, -273.15, 2000],
      ['end', 'Specified measuring maximum (°C)', 90, -273.15, 2000],
      ['error', 'Listed absolute error limit (°C)', 1, 0, 1000],
      ['budget', 'Allowed instrument error (°C)', 2, 0, 1000],
    ],
    calculate({ low, high, start, end, error, budget }) {
      if (high < low || end <= start) throw new RangeError('Check the order of both temperature intervals.');
      const below = Math.max(0, milli(start) - milli(low)) / 1000;
      const above = Math.max(0, milli(high) - milli(end)) / 1000;
      if (below || above) return { below, above, fits: false,
        message: `Outside measuring interval. Lower shortfall = ${below} °C. Upper shortfall = ${above} °C.`,
        note: 'The stated error limit cannot be applied to the entire required band. Check a different measuring range.' };
      const margin = (milli(budget) - milli(error)) / 1000;
      return { below, above, margin, fits: margin >= 0,
        message: `Within measuring interval. Instrument error ${margin < 0 ? 'exceeds allowance by' : 'reserve ='} ${Math.abs(margin)} °C.`,
        note: 'Use the measuring range and absolute error for the exact size and scale. Check immersion, response and reading uncertainty separately.' };
    },
  },
  fittingSweep: {
    product: 'threaded-thermocouple', title: 'Threaded probe rotation clearance',
    button: 'Check clearance for a full turn',
    fields: [
      ['space', 'Minimum distance from thread axis to obstacle (mm)', 42, 0, 10000],
      ['radius', 'Maximum rotating radius from axis (mm)', 45, 0.001, 10000],
      ['gap', 'Extra clearance required (mm)', 2, 0, 1000],
    ],
    calculate({ space, radius, gap }) {
      const required = milli(radius) + milli(gap);
      const margin = (milli(space) - required) / 1000;
      return { required: required / 1000, margin,
        message: `Required radius ${required / 1000} mm. ${margin < 0 ? 'Shortfall' : 'Remaining clearance'} ${Math.abs(margin)} mm.`,
        note: 'Full circular sweep at the obstruction. Check tool access, axial travel and the installed seal separately.' };
    },
  },
  furnaceShift: {
    product: 'high-temperature', title: 'Change in furnace probe error at one test point',
    button: 'Compare the two checks',
    fields: [
      ['initial', 'Initial indication minus reference (°C)', 1, -500, 500],
      ['latest', 'Latest indication minus reference (°C)', 4, -500, 500],
      ['firstBound', 'Absolute bound on initial error estimate (°C)', 0.8, 0, 500],
      ['lastBound', 'Absolute bound on latest error estimate (°C)', 1.2, 0, 500],
    ],
    calculate({ initial, latest, firstBound, lastBound }) {
      const delta = milli(latest) - milli(initial);
      const bound = milli(firstBound) + milli(lastBound);
      const low = (delta - bound) / 1000;
      const high = (delta + bound) / 1000;
      return { shift: delta / 1000, low, high,
        message: `Error change ${delta / 1000} °C. Bounded interval ${low} to ${high} °C. ${low <= 0 && high >= 0 ? 'Zero change is possible.' : 'Interval excludes zero.'}`,
        note: 'Same test point and setup. Assumes hard bounds on both comparisons. No prediction of probe life or statistical confidence.' };
    },
  },
  pt100Substitution: {
    product: 'rtd', title: 'Pt100 input error with a resistance simulator',
    button: 'Check the indicated temperature',
    fields: [
      ['ohms', 'Resistance presented at input (Ω)', 175.856, 18.521, 390.481],
      ['display', 'Indicated temperature (°C)', 200.3, -200, 850],
    ],
    calculate({ ohms, display }) {
      const expected = pt100Degrees(ohms);
      const error = display - expected;
      return { expected, error,
        message: `IEC 60751 input ≈ ${degrees(expected)} °C. Display minus expected ≈ ${degrees(error)} °C.`,
        note: 'Nominal Pt100 curve. Check simulator uncertainty, wiring mode and input specification independently. The disconnected probe is outside this check.' };
    },
  },
  pt1000Shunt: {
    product: 'pt1000-sensors', title: 'Pt1000 error from parallel leakage',
    button: 'Estimate the low reading',
    fields: [
      ['temperature', 'Element temperature (°C)', 100, -200, 850],
      ['leak', 'Resistance across the element (MΩ)', 1, 0.001, 100000],
    ],
    calculate({ temperature, leak }) {
      const nominal = 10 * pt100Ohms(temperature);
      const apparent = nominal / (1 + nominal / (leak * 1e6));
      if (apparent < 10 * pt100Ohms(-200)) throw new RangeError('The parallel resistance takes the reading below the nominal Pt1000 curve.');
      const indicated = pt100Degrees(apparent / 10);
      const error = indicated - temperature;
      return { nominal, apparent, indicated, error,
        message: `Apparent resistance ≈ ${fmt(apparent)} Ω. Indication ≈ ${degrees(indicated)} °C. Error ≈ ${degrees(error)} °C.`,
        note: 'Single resistive path directly across an IEC 60751 Pt1000. Excludes lead resistance and leakage to ground. This is a model, not an insulation test.' };
    },
  },
  pidBand: {
    product: 'pid-temperature-controllers', title: 'PID proportional band across two input spans',
    button: 'Compare proportional band settings',
    fields: [
      ['original', 'Original configured input span (°C)', 400, 0.001, 10000],
      ['percent', 'Original proportional band (% of span)', 5, 0.001, 1000],
      ['replacement', 'Replacement input span (°C)', 800, 0.001, 10000],
    ],
    calculate({ original, percent, replacement }) {
      const band = original * percent / 100;
      const copied = replacement * percent / 100;
      const equivalent = original * percent / replacement;
      return { band, copied, equivalent,
        message: `Original band ≈ ${fmt(band)} °C. Copied percentage ≈ ${fmt(copied)} °C. Equivalent band ≈ ${fmt(equivalent)}% of new span.`,
        note: 'Both models define proportional band as a percentage of configured span. Verify available settings, control action and tuning independently.' };
    },
  },
  receiverScale: {
    product: 'rtd-temperature-transmitters', title: 'RTD transmitter and PLC scale mismatch',
    button: 'Compare the two temperature scales',
    fields: [
      ['current', 'Common signal (mA)', 12, 4, 20],
      ['txLow', 'Transmitter at 4 mA (°C)', -50, -200, 850],
      ['txHigh', 'Transmitter at 20 mA (°C)', 150, -200, 850],
      ['plcLow', 'PLC at 4 mA (°C)', 0, -200, 850],
      ['plcHigh', 'PLC at 20 mA (°C)', 150, -200, 850],
    ],
    calculate({ current, txLow, txHigh, plcLow, plcHigh }) {
      if (txHigh <= txLow || plcHigh <= plcLow) throw new RangeError('Enter increasing temperature ranges for both devices.');
      // Retain exact endpoint differences for three-decimal inputs before dividing.
      const scale = (a, b) => milli(a) * 16000 + (milli(current) - 4000) * (milli(b) - milli(a));
      const source = scale(txLow, txHigh);
      const receiver = scale(plcLow, plcHigh);
      const tx = source / 16e6;
      const plc = receiver / 16e6;
      const error = (receiver - source) / 16e6;
      return { tx, plc, error,
        message: `Transmitter ≈ ${fmt(tx)} °C. PLC ≈ ${fmt(plc)} °C. PLC minus transmitter ≈ ${fmt(error)} °C.`,
        note: 'Linear 4–20 mA temperature scales only. Excludes fault currents, sensor error and analog input accuracy.' };
    },
  },
};
