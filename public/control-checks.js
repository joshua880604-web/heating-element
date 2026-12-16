const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const milli = x => Math.round(x * 1000);
const temp = (key, label, value) => [key, label + ' (°C)', value, -273.15, 3000];
const volts = ['volts', 'Full-on RMS voltage (V)', 240, 0.001, 10000];

export const controlChecks = {
  pidPeak: {
    product: 'pid-temperature-controllers', title: 'PID heating step after autotune',
    button: 'Check peak and tracking error',
    fields: [temp('start', 'Stable starting temperature', 80), temp('target', 'New setpoint', 120),
      temp('peak', 'Highest reading during the step', 126), temp('final', 'Settled reading', 119)],
    calculate({ start, target, peak, final }) {
      if (target <= start || peak < Math.max(start, final)) throw new RangeError('Use a rising setpoint step and include the starting and settled readings in the peak search.');
      const excess = Math.max(0, milli(peak) - milli(target)) / 1000;
      const percent = 100 * excess / (target - start);
      const error = (milli(final) - milli(target)) / 1000;
      return { excess, percent, error,
        message: `Peak above setpoint = ${excess} °C (${fmt(percent)}% of requested rise). Settled reading minus setpoint = ${error} °C.`,
        note: 'Recorded heating step only. Compare identical loads, sensor locations, output limits and sampling intervals.' };
    },
  },
  ssrCase: {
    product: 'solid-state-relays', title: 'SSR heat sink and case temperature',
    button: 'Estimate case temperature',
    fields: [temp('air', 'Local inlet air temperature', 40),
      ['loss', 'Relay dissipation at full load (W)', 15, 0.001, 10000],
      ['contact', 'Case-to-sink thermal resistance (K/W)', 0.2, 0, 1000],
      ['sink', 'Sink-to-air thermal resistance (K/W)', 2, 0.001, 1000],
      temp('limit', 'Specified case temperature limit', 80)],
    calculate({ air, loss, contact, sink, limit }) {
      // Integer microkelvins preserve the sign at the thermal limit.
      const rise = milli(loss) * (milli(contact) + milli(sink));
      const caseTemp = (milli(air) * 1000 + rise) / 1e6;
      const margin = ((milli(limit) - milli(air)) * 1000 - rise) / 1e6;
      return { caseTemp, margin,
        message: `Estimated case ≈ ${fmt(caseTemp)} °C. ${margin < 0 ? 'Above case limit by' : 'Remaining margin'} ≈ ${fmt(Math.abs(margin))} °C.`,
        note: 'One relay on a dedicated sink at steady state. Verify actual mounting, airflow and the manufacturer’s derating curve.' };
    },
  },
  scrBurst: {
    product: 'scr-power-controllers', title: 'Full-cycle SCR burst load',
    button: 'Compare on-cycle and window values',
    fields: [volts, ['ohms', 'Operating resistance (Ω)', 24, 0.001, 100000],
      ['on', 'Complete cycles on', 1, 0, 100000], ['total', 'Total cycles in window', 4, 1, 100000]],
    calculate({ volts, ohms, on, total }) {
      if (!Number.isInteger(on) || !Number.isInteger(total) || on > total) throw new RangeError('Use whole cycles with on count no greater than the window count.');
      const duty = on / total;
      const full = volts / ohms;
      const rms = full * Math.sqrt(duty);
      const watts = volts * full * duty;
      return { duty, full, rms, watts,
        message: `Duty ≈ ${fmt(duty * 100)}%. Full-on RMS ≈ ${fmt(full)} A. Window RMS ≈ ${fmt(rms)} A. Average power ≈ ${fmt(watts)} W.`,
        note: 'One fixed resistive path, complete AC cycles only. Excludes phase-angle firing and changing resistance.' };
    },
  },
  limitTrip: {
    product: 'temperature-limit-controllers', title: 'High-limit trip test interval',
    button: 'Compare test interval with specification',
    fields: [temp('low', 'Lowest permitted trip', 178), temp('high', 'Highest permitted trip', 182),
      temp('observed', 'Reference reading at trip', 181.5),
      ['allowance', 'Symmetric test allowance (°C)', 1, 0, 1000]],
    calculate({ low, high, observed, allowance }) {
      if (low > high) throw new RangeError('Check the order of the specified limits.');
      const lower = (milli(observed) - milli(allowance)) / 1000;
      const upper = (milli(observed) + milli(allowance)) / 1000;
      const status = lower >= low && upper <= high ? 'Entire interval within limits' :
        upper < low || lower > high ? 'Entire interval outside limits' : 'Partial overlap with limits';
      return { lower, upper, status, message: `Test interval = ${lower} to ${upper} °C. ${status}.`,
        note: 'Use the approved test procedure and decision rule. This comparison cannot verify shutdown, reset or fault behavior.' };
    },
  },
  panelDelta: {
    product: 'heater-control-panels', title: 'Three line-to-line heater branches',
    button: 'Calculate individual line currents',
    fields: [['volts', 'Balanced line-to-line RMS voltage (V)', 240, 0.001, 10000],
      ...['ab', 'bc', 'ca'].map((key, i) => [key, key.toUpperCase() + ' simultaneous full-on load (kW)', [2.4, 4.8, 0][i], 0, 100000])],
    calculate({ volts, ab, bc, ca }) {
      const [x, y, z] = [ab, bc, ca].map(kw => kw * 1000 / volts);
      // The two outgoing branch phasors at a line are 60 degrees apart.
      const line = (u, v) => Math.sqrt(u * u + v * v + u * v);
      const a = line(x, z), b = line(y, x), c = line(z, y);
      return { a, b, c,
        message: `RMS currents ≈ line A ${fmt(a)} A, line B ${fmt(b)} A, line C ${fmt(c)} A. Highest ≈ ${fmt(Math.max(a,b,c))} A.`,
        note: 'Balanced sinusoidal supply and resistive line-to-line loads only. Excludes neutral loads, phase control and feeder sizing.' };
    },
  },
};
