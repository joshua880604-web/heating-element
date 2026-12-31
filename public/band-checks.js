const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const milli = value => Math.round(value * 1000);
const reading = (key, label, value) => [key, label + ' (°C)', value, -273.15, 3000];

export const bandChecks = {
  micaHalfPower: {
    product: 'mica-band-heaters', title: 'Two-piece mica band power split',
    button: 'Compare the two circuit models',
    fields: [
      ['volts', 'Full-on RMS voltage across the pair (V)', 240, 0.001, 1000],
      ['a', 'Half A operating resistance (Ω)', 115.2, 0.001, 100000],
      ['b', 'Half B operating resistance (Ω)', 128, 0.001, 100000],
    ],
    calculate({ volts, a, b }) {
      const parallelA = volts ** 2 / a;
      const parallelB = volts ** 2 / b;
      const current = volts / (a + b);
      const seriesA = current ** 2 * a;
      const seriesB = current ** 2 * b;
      return { parallelA, parallelB, seriesA, seriesB,
        message: `Parallel model ≈ ${fmt(parallelA)} W on A and ${fmt(parallelB)} W on B. Series model ≈ ${fmt(seriesA)} W on A and ${fmt(seriesB)} W on B.`,
        note: 'Two fixed resistances at operating temperature. Apply only the model on the approved drawing. These results do not authorize rewiring.' };
    },
  },
  ceramicEnergy: {
    product: 'ceramic-band-heaters', title: 'Ceramic band and blower energy per kg of good product',
    button: 'Compare metered runs',
    fields: [
      ['heatA', 'Run A heater energy (kWh)', 18, 0, 1000000],
      ['fanA', 'Run A blower energy (kWh)', 0.6, 0, 1000000],
      ['massA', 'Run A accepted output (kg)', 300, 0.001, 1000000],
      ['heatB', 'Run B heater energy (kWh)', 15, 0, 1000000],
      ['fanB', 'Run B blower energy (kWh)', 1.8, 0, 1000000],
      ['massB', 'Run B accepted output (kg)', 240, 0.001, 1000000],
    ],
    calculate({ heatA, fanA, massA, heatB, fanB, massB }) {
      const a = milli(heatA) + milli(fanA);
      const b = milli(heatB) + milli(fanB);
      if (!a) throw new RangeError('Run A needs positive metered energy for a percentage comparison.');
      const rateA = a / milli(massA);
      const rateB = b / milli(massB);
      // Exact cross-products keep equal rates equal even for large meter readings.
      const baseline = BigInt(a) * BigInt(milli(massB));
      const delta = BigInt(b) * BigInt(milli(massA)) - baseline;
      const change = 100 * Number(delta) / Number(baseline);
      return { rateA, rateB, change,
        message: `Run A ≈ ${fmt(rateA)} kWh/kg. Run B ≈ ${fmt(rateB)} kWh/kg. Change from A ≈ ${fmt(change)}%.`,
        note: 'Heater and blower only, per kg of accepted product. Compare equivalent operating conditions and separate startup from production.' };
    },
  },
  nozzleSeat: {
    product: 'nozzle-band-heaters', title: 'Nozzle band width and seating window',
    button: 'Find width limit and installation position',
    fields: [
      ['land', 'Minimum straight cylindrical land (mm)', 27, 0.001, 10000],
      ['rear', 'Required clearance at rear (mm)', 0.6, 0, 10000],
      ['front', 'Required clearance at tip end (mm)', 0.8, 0, 10000],
      ['width', 'Maximum band body width (mm)', 25.5, 0.001, 10000],
      ['shift', 'Placement tolerance each way (±mm)', 0.2, 0, 10000],
    ],
    calculate({ land, rear, front, width, shift }) {
      const usableTicks = milli(land) - milli(rear) - milli(front);
      if (usableTicks <= 0) throw new RangeError('The two end clearances leave no cylindrical seat. Check the drawing.');
      const usable = usableTicks / 1000;
      const first = (milli(rear) + milli(shift)) / 1000;
      const last = (milli(land) - milli(front) - milli(width) - milli(shift)) / 1000;
      const placementTicks = 2 * milli(shift);
      const maxWidth = (usableTicks - placementTicks) / 1000;
      const minLand = (milli(width) + milli(rear) + milli(front) + placementTicks) / 1000;
      const margin = (usableTicks - placementTicks - milli(width)) / 1000;
      const widthCheck = maxWidth > 0 ? `Maximum actual band width = ${maxWidth} mm.` : 'No positive band width fits this placement tolerance.';
      const result = margin < 0 ? `No feasible nominal position. Shortfall ${-margin} mm.`
        : margin === 0 ? `One nominal rear-edge position at ${first} mm with no spare travel.`
        : `Nominal rear-edge position ${first} to ${last} mm from the rear datum.`;
      return { usable, first, last, margin, maxWidth, minLand,
        message: `Usable seat ${usable} mm. ${widthCheck} Minimum straight land for this band = ${minLand} mm. ${result}`,
        note: 'Measure the rear edge from the start of the straight land. Send the side view and maximum actual width. Confirm hot movement, full contact, clamp access and lead space.' };
    },
  },
  bandOffset: {
    product: 'band-heaters-with-thermocouples', title: 'Band and barrel offset across operating stages',
    button: 'Check one offset across all pairs',
    optional: ['bandC', 'barrelC'],
    fields: [
      reading('bandA', 'Warm-up · band', 180), reading('barrelA', 'Warm-up · barrel', 150),
      reading('bandB', 'Production · band', 180), reading('barrelB', 'Production · barrel', 173),
      reading('bandC', 'Restart · band, optional', ''), reading('barrelC', 'Restart · barrel, optional', ''),
      ['limit', 'Allowed absolute residual at each stage (K)', 5, 0, 1000],
    ],
    calculate({ bandA, barrelA, bandB, barrelB, bandC, barrelC, limit }) {
      if ((bandC == null) !== (barrelC == null)) throw new RangeError('Enter both restart readings or leave both blank.');
      const a = milli(bandA) - milli(barrelA);
      const b = milli(bandB) - milli(barrelB);
      const c = bandC == null ? null : milli(bandC) - milli(barrelC);
      const values = c == null ? [a, b] : [a, b, c];
      // A common subtraction is within the limit iff the extreme observations are at most 2 limits apart.
      const gap = Math.max(...values) - Math.min(...values);
      const best = gap / 2000;
      const possible = gap <= 2 * milli(limit);
      const status = possible ? 'One offset fits the observed pairs only.' : 'No single offset meets the limit at every stage.';
      const restart = c == null ? '' : `, restart ${c / 1000} K`;
      return { a: a / 1000, b: b / 1000, c: c == null ? null : c / 1000, best, possible,
        message: `Band minus barrel at warm-up ${a / 1000} K, production ${b / 1000} K${restart}. Smallest possible worst residual = ${best} K. ${status}`,
        note: 'Compare simultaneous pairs only. Send the junction drawing, contact depth and full cycle log. Check lag and uncertainty separately. This result is neither a calibration nor a controller setting.' };
    },
  },
};
