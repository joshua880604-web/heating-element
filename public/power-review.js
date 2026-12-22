const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const milli = value => Math.round(value * 1000);
const temp = (key, label, value) => [key, label + ' (°C)', value, -273.15, 3000];
const marginText = (value, unit) => value === 0 ? `No margin (0 ${unit}).`
  : `${value < 0 ? 'Shortfall' : 'Margin'} ≈ ${fmt(Math.abs(value))} ${unit}.`;

// Integrate sin² over the conducting portion of each half-cycle.
// Use the shorter interval and avoid subtracting nearly equal terms near cutoff.
function powerFraction(angle) {
  if (angle === 90) return 0.5;
  const x = Math.min(angle, (180000 - milli(angle)) / 1000) * Math.PI / 180;
  const fraction = (x < 0.01
    ? (2 / 3) * x ** 3 * (1 - x ** 2 / 5 + 2 * x ** 4 / 105)
    : x - Math.sin(2 * x) / 2) / Math.PI;
  return angle > 90 ? fraction : 1 - fraction;
}

export const powerReview = {
  relayHeadroom: {
    product: 'solid-state-relays', title: 'SSR current at high line and minimum resistance',
    button: 'Compare with the derated current',
    fields: [
      ['volts', 'Highest supply across one path (V RMS)', 252, 0.001, 10000],
      ['ohms', 'Minimum path resistance (Ω)', 10.5, 0.001, 100000],
      ['allowed', 'Allowable continuous current from curve (A)', 22, 0.001, 10000],
    ],
    calculate({ volts, ohms, allowed }) {
      const amps = volts / ohms;
      const margin = (milli(allowed) * milli(ohms) - milli(volts) * 1000) / (1000 * milli(ohms));
      return { amps, margin,
        message: `Full-on RMS ≈ ${fmt(amps)} A. ${marginText(margin, 'A')}`,
        note: 'Resistive path held at minimum resistance. Check actual cold-start duration, repetitive overload limits, mounting and heat sink separately.' };
    },
  },
  phaseDelay: {
    product: 'scr-power-controllers', title: 'Single-phase SCR firing delay and heater power',
    button: 'Calculate chopped-wave RMS and power',
    fields: [
      ['volts', 'Sinusoidal supply (V RMS)', 240, 0.001, 10000],
      ['ohms', 'Operating resistance (Ω)', 24, 0.001, 100000],
      ['angle', 'Firing delay after each zero crossing (degrees)', 60, 0, 180],
    ],
    calculate({ volts, ohms, angle }) {
      const fraction = powerFraction(angle);
      const rms = volts * Math.sqrt(fraction);
      const amps = rms / ohms;
      const watts = volts ** 2 * fraction / ohms;
      return { fraction, rms, amps, watts,
        message: `Load ≈ ${fmt(rms)} V RMS and ${fmt(amps)} A RMS. Real power ≈ ${fmt(watts)} W (${fmt(100 * fraction)}% of full power).`,
        note: 'Ideal symmetric phase control of one fixed resistor. Use firing delay in degrees, not the command percentage.' };
    },
  },
  cabinetFlow: {
    product: 'heater-control-panels', title: 'Enclosure ventilation for internal heat loss',
    button: 'Estimate delivered airflow',
    fields: [
      ['loss', 'Net heat for ventilation to remove (W)', 300, 0.001, 100000],
      temp('inlet', 'Worst inlet air', 30), temp('outlet', 'Target exhaust air', 40),
      ['density', 'Inlet air density (kg/m³)', 1.2, 0.001, 10],
      ['cp', 'Air specific heat (J/kg·K)', 1005, 1, 10000],
    ],
    calculate({ loss, inlet, outlet, density, cp }) {
      const rise = (milli(outlet) - milli(inlet)) / 1000;
      if (rise <= 0) throw new RangeError('Exhaust must be warmer than inlet to remove heat. Review another cooling method.');
      const flow = 3600 * loss / (density * cp * rise);
      return { rise, flow,
        message: `Air temperature rise ${fmt(rise)} K. Delivered flow ≈ ${fmt(flow)} m³/h.`,
        note: 'Steady sensible heat only. Confirm the operating point with filters, site air density and hot spot measurements.' };
    },
  },
  limitCoast: {
    product: 'temperature-limit-controllers', title: 'Recorded peak after a high-limit trip',
    button: 'Review the recorded temperature rise',
    fields: [
      temp('trip', 'Reference at limit demand', 180), temp('off', 'Reference when heater current ceased', 182),
      temp('peak', 'Highest subsequent reference reading', 188), temp('ceiling', 'Project peak ceiling', 190),
      ['allowance', 'Upper allowance for peak reading (K)', 3, 0, 1000],
    ],
    calculate({ trip, off, peak, ceiling, allowance }) {
      if (off < trip || peak < off) throw new RangeError('Use a rising trace with current confirmed off and peak at or after cutoff.');
      const before = (milli(off) - milli(trip)) / 1000;
      const after = (milli(peak) - milli(off)) / 1000;
      const upper = (milli(peak) + milli(allowance)) / 1000;
      const margin = (milli(ceiling) - milli(upper)) / 1000;
      return { before, after, upper, margin,
        message: `Rise to cutoff ${before} K. Further rise ${after} K. Peak with allowance ${upper} °C. ${marginText(margin, 'K')}`,
        note: 'One synchronized reference trace. Review sampling, thermal lag and the final interrupting device. This cannot establish a safe setpoint.' };
    },
  },
  capillaryRoute: {
    product: 'capillary-thermostats', title: 'Capillary route including quarter-circle bends',
    button: 'Check usable capillary length',
    fields: [
      ['straight', 'Straight runs between tangent points and ends (mm)', 850, 0, 100000],
      ['bends', 'Number of 90° bends', 4, 0, 100],
      ['radius', 'Bend centreline radius (mm)', 25, 0.001, 10000],
      ['slack', 'Additional service length (mm)', 75, 0, 100000],
      ['usable', 'Usable capillary length (mm)', 1000, 0.001, 100000],
    ],
    calculate({ straight, bends, radius, slack, usable }) {
      if (!Number.isInteger(bends)) throw new RangeError('Enter a whole number of quarter turns.');
      const arcs = bends * Math.PI * radius / 2;
      const required = (milli(straight) + milli(slack)) / 1000 + arcs;
      if (!required) throw new RangeError('Enter a nonzero route.');
      const margin = (milli(usable) - milli(straight) - milli(slack)) / 1000 - arcs;
      return { arcs, required, margin,
        message: `Bend length ≈ ${fmt(arcs)} mm. Total required ≈ ${fmt(required)} mm. ${marginText(margin, 'mm')}`,
        note: 'Equal-radius quarter turns. Confirm minimum radius, length datums and service clearance on the approved drawing.' };
    },
  },
  resetEnvelope: {
    product: 'bimetal-temperature-switches', title: 'Automatic NC switch reclosure range',
    button: 'Bound the cooling reset temperature',
    fields: [
      temp('low', 'Minimum opening temperature', 95), temp('high', 'Maximum opening temperature', 105),
      ['minGap', 'Minimum differential (K)', 15, 0.001, 1000],
      ['maxGap', 'Maximum differential (K)', 25, 0.001, 1000],
      temp('target', 'Highest permitted reclosure temperature', 85),
    ],
    calculate({ low, high, minGap, maxGap, target }) {
      if (low > high || minGap > maxGap) throw new RangeError('Each minimum must be at or below its maximum.');
      const cold = (milli(low) - milli(maxGap)) / 1000;
      const warm = (milli(high) - milli(minGap)) / 1000;
      if (cold < -273.15) throw new RangeError('Check the bounds. The calculated range extends below absolute zero.');
      const margin = (milli(target) - milli(warm)) / 1000;
      return { cold, warm, margin,
        message: `Possible reclosure from ${cold} to ${warm} °C. ${marginText(margin, 'K')}`,
        note: 'Independent worst-case bounds for an auto-reset contact that opens on heating. Require guaranteed limits or paired data before acceptance.' };
    },
  },
};
