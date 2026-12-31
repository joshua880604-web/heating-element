import { pt100Degrees, pt100Ohms } from './rtd-checks.js';

const milli = value => Math.round(value * 1000);
const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 7 }).format;
const degrees = value => fmt(Math.round(value * 1000) / 1000 || 0);

export const sensorChecks = {
  sicEnvelope: {
    product: 'silicon-carbide-thermocouple-protection-tubes',
    title: 'SiC tube length and furnace opening',
    button: 'Check the tube envelope',
    fields: [
      ['required', 'Required overall tube length (mm)', 1100, 0.001, 100000],
      ['limit', 'Maximum length for this size (mm)', 1050, 0.001, 100000],
      ['opening', 'Minimum clear opening (mm)', 26, 0.001, 100000],
      ['od', 'Tube outside diameter (mm)', 22, 0.001, 100000],
      ['radial', 'Required gap per side (mm)', 1, 0, 10000],
    ],
    calculate({required, limit, opening, od, radial}) {
      const lengthMargin = (milli(limit) - milli(required)) / 1000;
      const sideMargin = (milli(opening) - milli(od) - 2 * milli(radial)) / 2000;
      return { lengthMargin, sideMargin,
        message: `Length reserve = ${lengthMargin} mm. Reserve per side after required gap = ${sideMargin} mm.`,
        note: 'A negative reserve rules out that size. Use the maximum OD for final review. Check alignment, expansion, usable bore and grade separately.' };
    },
  },
  nitridePassage: {
    product: 'silicon-nitride-thermocouple-protection-tubes',
    title: 'Silicon nitride minimum bore and insert fit',
    button: 'Check worst-case passage',
    fields: [
      ['bore', 'Nominal bore (mm)', 16, 0.001, 10000],
      ['minus', 'Lower tolerance magnitude (mm)', 2, 0, 10000],
      ['insert', 'Largest insert diameter including joints (mm)', 15, 0.001, 10000],
      ['gap', 'Required diametral clearance (mm)', 0.5, 0, 10000],
    ],
    calculate({bore, minus, insert, gap}) {
      const minimum = milli(bore) - milli(minus);
      if (minimum <= 0) throw new RangeError('Lower tolerance must leave a positive bore.');
      const space = minimum - milli(insert);
      const margin = (space - milli(gap)) / 1000;
      return { minimum: minimum / 1000, clearance: space / 1000, margin,
        message: `Minimum bore = ${minimum / 1000} mm. Diametral clearance = ${space / 1000} mm. Reserve after required clearance = ${margin} mm.`,
        note: 'Negative clearance means interference at the size limits. A negative reserve misses the specified gap. Verify straightness and passage along the full working depth.' };
    },
  },
  quartzDuty: {
    product: 'quartz-thermocouple-protection-tubes',
    title: 'Quartz continuous and peak temperature limits',
    button: 'Compare both temperatures',
    fields: [
      ['hold', 'Highest sustained tube temperature (°C)', 1140, -273.15, 3000],
      ['peak', 'Maximum tube temperature including peaks (°C)', 1200, -273.15, 3000],
      ['continuous', 'Continuous material limit (°C)', 1160, 0, 3000],
      ['short', 'Short-term material limit (°C)', 1300, 0, 3000],
    ],
    calculate({hold, peak, continuous, short}) {
      if (peak < hold) throw new RangeError('Maximum temperature must include the sustained temperature.');
      if (short < continuous) throw new RangeError('Check the two limits for the same material grade.');
      const steadyMargin = (milli(continuous) - milli(hold)) / 1000;
      const peakMargin = (milli(short) - milli(peak)) / 1000;
      return { steadyMargin, peakMargin,
        message: `Continuous margin = ${steadyMargin} °C. Short-term margin = ${peakMargin} °C.`,
        note: 'A negative margin exceeds that limit. Positive margins cannot establish allowable peak duration. Confirm cycle frequency, contamination, load and the finished assembly rating.' };
    },
  },
  dtBand: {
    product: 'industrial-digital-thermometers', title: 'Reotemp DT error across a Celsius band',
    button: 'Check the instrument allowance',
    fields: [
      ['low', 'Lowest required temperature (°C)', -40, -200, 600],
      ['high', 'Highest required temperature (°C)', 50, -200, 600],
      ['budget', 'Allowed instrument error (°C)', 0.5, 0, 1000],
    ],
    calculate({ low, high, budget }) {
      if (high < low) throw new RangeError('Enter the required temperatures in increasing order.');
      // The largest absolute endpoint sets the error. Compare in millionths of a degree.
      const point = Math.abs(low) > Math.abs(high) ? low : high;
      const limit = 400000 + 2 * milli(Math.abs(point));
      const margin = (milli(budget) * 1000 - limit) / 1e6;
      const codes = low >= -50 && high <= 200 ? '2 or 4' : '4 only';
      return { point, error: limit / 1e6, margin,
        message: `Largest listed error = ±${limit / 1e6} °C at ${point} °C. Error reserve = ${margin} °C. Range coverage by code = ${codes}.`,
        note: 'Reotemp DT standard formula only. A negative reserve exceeds the allowance. Check display resolution, housing ambient and installed uncertainty separately.' };
    },
  },
  referenceDecision: {
    product: 'reference-thermometers', title: 'Reference correction and guarded acceptance',
    button: 'Apply the agreed inclusive rule',
    fields: [
      ['reference', 'Reference indication (°C)', 100, -273.15, 3000],
      ['correction', 'Signed correction to add (°C)', 0, -1000, 1000],
      ['reading', 'Test instrument indication (°C)', 100.24, -273.15, 3000],
      ['uncertainty', 'Expanded uncertainty of comparison (°C)', 0.04, 0, 1000],
      ['tolerance', 'Symmetric tolerance half-width (°C)', 0.3, 0, 1000],
    ],
    calculate({ reference, correction, reading, uncertainty, tolerance }) {
      const corrected = milli(reference) + milli(correction);
      if (corrected < -273150) throw new RangeError('Corrected temperature is below absolute zero.');
      const error = milli(reading) - corrected;
      const margin = milli(tolerance) - Math.abs(error) - milli(uncertainty);
      return { corrected: corrected / 1000, error: error / 1000, margin: margin / 1000, accepted: margin >= 0,
        message: `Corrected reference = ${corrected / 1000} °C. Signed error = ${error / 1000} °C. Acceptance margin = ${margin / 1000} °C. ${margin >= 0 ? 'Meets' : 'Outside'} the agreed acceptance band.`,
        note: 'This check requires absolute error + expanded uncertainty ≤ tolerance half-width. Non-acceptance alone does not establish nonconformity. Do not apply a correction twice.' };
    },
  },
  remoteFit: {
    product: 'remote-reading-digital-thermometers', title: 'Remote lead and minimum stem reach',
    button: 'Check both lengths',
    fields: [
      ['lead', 'Available connection length (ft)', 10, 0.001, 10000],
      ['route', 'Measured cable path (mm)', 3200, 0, 10000000],
      ['loop', 'Extra service length (mm)', 0, 0, 10000000],
      ['stem', 'Usable stem length (in)', 24, 0.001, 10000],
      ['required', 'Minimum stem reach from same face (mm)', 600, 0, 1000000],
    ],
    calculate({ lead, route, loop, stem, required }) {
      // Exact 304.8 mm/ft and 25.4 mm/in conversions in tenths of a micrometre.
      const leadMargin = (milli(lead) * 3048 - (milli(route) + milli(loop)) * 10) / 10000;
      const stemMargin = (milli(stem) * 254 - milli(required) * 10) / 10000;
      return { leadMargin, stemMargin, fits: leadMargin >= 0 && stemMargin >= 0,
        message: `Connection margin = ${leadMargin} mm. Stem margin = ${stemMargin} mm.`,
        note: 'Each negative margin is a shortfall. Verify maximum insertion, fitting datum, bend clearance and the approved sensor connection separately.' };
    },
  },
  gasCapillaryFit: {
    product: 'gas-actuated-thermometers', title: 'Gas thermometer capillary length and bend limits',
    button: 'Check the capillary route',
    fields: [
      ['run', 'Routed length including bends (m)', 19.6, 0.001, 10000],
      ['extra', 'Additional length for service (m)', 0.6, 0, 10000],
      ['radius', 'Tightest installed bend radius (mm)', 28, 0.001, 100000],
      ['maximum', 'Maximum length for this construction (m)', 20, 0.001, 10000],
      ['minimum', 'Minimum radius for this construction (mm)', 30, 0.001, 100000],
    ],
    calculate({ run, extra, radius, maximum, minimum }) {
      const total = milli(run) + milli(extra);
      const lengthMargin = (milli(maximum) - total) / 1000;
      const radiusMargin = (milli(radius) - milli(minimum)) / 1000;
      return { total: total / 1000, lengthMargin, radiusMargin, fits: lengthMargin >= 0 && radiusMargin >= 0,
        message: `Length needed = ${total / 1000} m. Length margin = ${lengthMargin} m. Bend margin = ${radiusMargin} mm.`,
        note: 'Use limits from one construction. Both margins must be nonnegative. Verify bulb immersion and the supplied capillary length before ordering.' };
    },
  },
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
  furnaceCycle: {
    product: 'high-temperature',
    title: 'Furnace thermocouple peak hold and continuous duty',
    button: 'Check the quoted duty',
    fields: [
      ['normal', 'Process continuous temperature (°C)', 1150, 0, 3000],
      ['peak', 'Process peak (°C)', 1250, 0, 3000],
      ['hold', 'Required peak hold (min)', 15, 0.001, 100000],
      ['continuous', 'Assembly continuous rating (°C)', 1200, 0, 3000],
      ['ratedPeak', 'Quoted peak temperature (°C)', 1250, 0, 3000],
      ['allowed', 'Allowed hold at quoted peak (min, blank if unknown)', 10, 0.001, 100000],
    ],
    optional: ['allowed'],
    calculate({normal, peak, hold, continuous, ratedPeak, allowed}) {
      if (normal > peak || continuous > ratedPeak) {
        throw new RangeError('Each peak must be at least the corresponding continuous temperature.');
      }
      const dutyMargin = (milli(continuous) - milli(normal)) / 1000;
      const peakMargin = (milli(ratedPeak) - milli(peak)) / 1000;
      // A second temperature point does not define a time-temperature curve.
      const timeMargin = peakMargin === 0 && allowed !== undefined ? (milli(allowed) - milli(hold)) / 1000 : null;
      const checks = [`Continuous margin = ${dutyMargin} °C. Peak margin = ${peakMargin} °C.`];
      if (dutyMargin < 0 || peakMargin < 0) checks.push('Temperature limit exceeded.');
      if (timeMargin === null) checks.push(`Hold unverified. Request a duration at ${peak} °C.`);
      else if (timeMargin < 0) checks.push(`Peak hold is short by ${-timeMargin} min.`);
      else if (timeMargin === 0) checks.push('At the hold limit with no time reserve.');
      else checks.push(`Time margin = ${timeMargin} min.`);
      return {dutyMargin, peakMargin, timeMargin, message: checks.join(' '),
        note: 'Use ratings for the same assembly and atmosphere. Verify ramps, recovery, cycle count, support and temperature uncertainty separately.'};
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
