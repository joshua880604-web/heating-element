// The sizing form accepts three decimal places. Compare dimensions in micrometres.
const milli = n => Math.round(1000 * n);
const mm = (id, label, value, min = 0) => [id, label + ' (mm)', value, min, 100000];
const deg = (id, label, value) => [id, label + ' (°C)', value, -270, 2300];
const signed = n => (n > 0 ? '+' : '') + n;
const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 7 }).format;

function zoneCheck(end, length, top, bottom) {
  const start = end - length;
  if (start < 0) throw new RangeError('A sensing section starts above the insert. Check length and depth.');
  const overlap = Math.max(0, Math.min(bottom, end) - Math.max(top, start));
  return { start: start / 1000, end: end / 1000, outside: (length - overlap) / 1000 };
}

export const fieldChecks = {
  finnedStripProfile: {
    product: 'finned-ceramic-strip-heaters', title: 'Air velocity across three sections of a finned ceramic strip',
    button: 'Check local velocity and total flow',
    fields: [
      ['leftArea', 'Left area (cm²)', 120, 0.001, 1000000],
      ['left', 'Left mean velocity (m/s)', 2.1, 0, 500],
      ['middleArea', 'Center area (cm²)', 360, 0.001, 1000000],
      ['middle', 'Center mean velocity (m/s)', 3.6, 0, 500],
      ['rightArea', 'Right area (cm²)', 120, 0.001, 1000000],
      ['right', 'Right mean velocity (m/s)', 3.3, 0, 500],
      ['limit', 'Required minimum section mean (m/s)', 3, 0.001, 500],
    ],
    calculate({ leftArea, left, middleArea, middle, rightArea, right, limit }) {
      const weighted = leftArea * left + middleArea * middle + rightArea * right;
      const mean = weighted / (leftArea + middleArea + rightArea);
      const flow = weighted * 0.36; // cm² to m² and seconds to hours
      const lowest = Math.min(left, middle, right);
      const margin = (milli(lowest) - milli(limit)) / 1000;
      const sections = [['left', left], ['center', middle], ['right', right]];
      const below = sections.filter(([, speed]) => speed < limit).map(([name]) => name);
      const status = below.length ? `Below minimum in ${below.join(', ')}.`
        : margin === 0 ? 'At minimum with no reserve.' : 'Section means exceed the entered minimum.';
      return { flow, mean, lowest, margin,
        message: `${status} Area-weighted mean ≈ ${fmt(mean)} m/s. Flow ≈ ${fmt(flow)} m³/h. Lowest section ${fmt(lowest)} m/s, margin ${signed(margin)} m/s.`,
        note: 'Three non-overlapping areas in one plane with forward flow. Section means can hide local low points. Verify the heater rating, airflow protection and thermal limit separately.' };
    },
  },
  dualChannel: {
    product: 'dual-element-thermocouples', title: 'Dual thermocouple channel comparison',
    button: 'Compare channel differences',
    fields: [
      deg('probeA', 'Circuit A on channel A', 201.2),
      deg('probeB', 'Circuit B on channel B', 199.8),
      deg('simA', 'Channel A with common test signal', 200.3),
      deg('simB', 'Channel B with common test signal', 199.9),
    ],
    calculate({ probeA, probeB, simA, simB }) {
      const pair = milli(probeA) - milli(probeB);
      const channels = milli(simA) - milli(simB);
      const residual = (pair - channels) / 1000;
      return { pair: pair / 1000, channels: channels / 1000, residual,
        message: `A minus B on probes = ${signed(pair / 1000)} °C. On simulation = ${signed(channels / 1000)} °C. Remaining difference = ${signed(residual)} °C.`,
        note: 'Assumes stable additive channel errors at the same operating point. Check wiring, junction location and repeatability before assigning a cause.' };
    },
  },
  twoCurrentRise: {
    product: 'wire-wound-rtd-elements', title: 'Wire-wound RTD self-heating from two currents',
    button: 'Estimate self-heating',
    fields: [
      ['low', 'Lower excitation (mA)', 1, 0.001, 20],
      ['lowT', 'Settled reading at lower current (°C)', 0.05, -200, 850],
      ['high', 'Higher excitation (mA)', 2, 0.001, 20],
      ['highT', 'Settled reading at higher current (°C)', 0.2, -200, 850],
      ['bound', 'Assumed reading error limit per point (K)', 0.01, 0, 100],
    ],
    calculate({ low, lowT, high, highT, bound }) {
      if (high <= low) throw new RangeError('Use two distinct currents with the higher current second.');
      const diff = milli(highT) - milli(lowT);
      if (diff < 0) throw new RangeError('The reading fell at higher current. Check drift and settling before estimating self-heating.');
      const a = milli(low) ** 2, b = milli(high) ** 2;
      const rise = diff * a / (b - a) / 1000;
      const zero = (milli(lowT) * b - milli(highT) * a) / (b - a) / 1000;
      if (zero < -200) throw new RangeError('Extrapolation falls below the supported RTD range. Check current spacing, readings and thermal stability.');
      const limit = bound * (b + a) / (b - a);
      const unresolved = diff <= 2 * milli(bound);
      return { rise, zero, limit, unresolved,
        message: `Estimated rise at lower current ≈ ${fmt(rise)} K. Zero-current estimate ≈ ${fmt(zero)} °C. Reading error contribution up to ±${fmt(limit)} K.${unresolved ? ' The reading difference is within the combined error limits.' : ''}`,
        note: 'Assumes a stable bath, nearly constant resistance and a rise proportional to current squared. Error limits cover readings only. Observe the assembled probe current rating.' };
    },
  },
  dryBlockZone: {
    product: 'dry-block-calibrators', title: 'Dry-block sensing lengths inside the uniform zone',
    button: 'Check both sensing sections',
    fields: [
      mm('top', 'Shallow boundary of verified zone', 110),
      mm('bottom', 'Deep boundary of verified zone', 150, 0.001),
      mm('refEnd', 'Deep end of reference sensing section', 135),
      mm('refLength', 'Reference sensing length', 10, 0.001),
      mm('testEnd', 'Deep end of test sensing section', 135),
      mm('testLength', 'Test sensing length', 30, 0.001),
    ],
    calculate({ top, bottom, refEnd, refLength, testEnd, testLength }) {
      if (top >= bottom) throw new RangeError('Deep boundary must be below the shallow boundary.');
      const check = (end, length) => zoneCheck(milli(end), milli(length), milli(top), milli(bottom));
      const ref = check(refEnd, refLength), test = check(testEnd, testLength);
      const span = p => `${p.start}–${p.end} mm, ${p.outside} mm outside`;
      return { ref, test,
        message: `Reference ${span(ref)}. Test ${span(test)}. ${ref.outside || test.outside ? 'Review immersion before comparison.' : 'Both sections lie within the stated zone.'}`,
        note: 'Depths start at the insert top and refer to active sensing sections. Confirm usable bore depth, radial uniformity and loading separately.' };
    },
  },
  cableBlanks: {
    product: 'mineral-insulated-thermocouple-cables', title: 'MI thermocouple cable yield and order length',
    button: 'Calculate complete leads',
    fields: [
      ['stock', 'Usable continuous stock (m)', 25, 0.001, 100000],
      mm('finished', 'Finished MI length per lead', 2450, 0.001),
      mm('first', 'First end trim', 40), mm('second', 'Second end trim', 40),
      mm('loss', 'Additional stock lost per lead', 2),
      ['count', 'Required leads', 10, 1, 1000000],
    ],
    calculate({ stock, finished, first, second, loss, count }) {
      if (!Number.isInteger(count)) throw new RangeError('Enter a whole number of leads.');
      const usable = milli(stock) * 1000;
      const unit = milli(finished) + milli(first) + milli(second) + milli(loss);
      const yieldCount = Math.floor(usable / unit);
      const remnant = (usable % unit) / 1000;
      const required = unit * count / 1e6;
      const shortage = Math.max(0, unit * count - usable) / 1e6;
      return { yieldCount, remnant, required, shortage,
        message: `${unit / 1000} mm per lead. ${yieldCount} complete leads with ${remnant} mm left at maximum yield. Order needs ${required} m. ${shortage ? 'Short by ' + shortage + ' m.' : 'Stock covers the order.'}`,
        note: 'One continuous coil with a fixed allowance per piece. Exclude damaged ends from stock and count each trim or cutting loss once.' };
    },
  },
  tubeArc: {
    product: 'flexible-tubular-heaters', title: 'Flexible tubular heater bend and tangent lengths',
    button: 'Calculate developed length',
    fields: [
      mm('runA', 'First straight to tangent', 180), mm('runB', 'Second straight from tangent', 120),
      mm('radius', 'Inside bend radius', 36, 0.001), mm('od', 'Tube outside diameter', 8, 0.001),
      ['angle', 'Change in direction (degrees)', 90, 0.001, 180],
    ],
    calculate({ runA, runB, radius, od, angle }) {
      const center = (2 * milli(radius) + milli(od)) / 2000;
      const arc = center * angle * Math.PI / 180;
      const developed = (milli(runA) + milli(runB)) / 1000 + arc;
      return { center, arc, developed,
        message: `Centerline radius = ${center} mm. Bend arc ≈ ${fmt(arc)} mm. Developed length ≈ ${fmt(developed)} mm.`,
        note: 'One circular bend between tangent points. This is a geometric path. Confirm minimum radius, springback and cold sections with the manufacturer.' };
    },
  },
  stripSlot: {
    product: 'ceramic-strip-heaters', title: 'Ceramic strip heater travel at the sliding end',
    button: 'Check directional travel',
    fields: [
      mm('slot', 'Minimum clear slot length', 11, 0.001),
      mm('shank', 'Maximum fastener shank diameter', 7, 0.001),
      mm('offset', 'Initial offset toward movement (+) or away (−)', 0, -100000),
      mm('travel', 'Expected shank movement from cold to hot', 2.5),
    ],
    calculate({ slot, shank, offset, travel }) {
      const free = milli(slot) - milli(shank);
      if (free < 0) throw new RangeError('The shank is larger than the slot length.');
      if (2 * Math.abs(milli(offset)) > free) throw new RangeError('The initial shank position lies outside the slot.');
      const available = (free - 2 * milli(offset)) / 2000;
      const margin = (free - 2 * (milli(offset) + milli(travel))) / 2000;
      return { available, margin,
        message: `Available travel = ${available} mm. ${margin === 0 ? 'At the stop with no reserve.' : (margin < 0 ? 'Shortfall' : 'Remaining clearance') + ' = ' + Math.abs(margin) + ' mm.'}`,
        note: 'Assumes axial motion and free sliding. Confirm slot width, washer overlap, clamp force and return travel separately.' };
    },
  },
};
