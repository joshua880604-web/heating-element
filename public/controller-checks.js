const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const milli = n => Math.round(n * 1000);

export const controllerChecks = {
  pidPulse: {
    product: 'pid-temperature-controllers', title: 'PID output pulse and switching cycle check',
    button: 'Check both timing limits',
    fields: [
      ['period', 'Control period (s)', 10, 0.001, 86400],
      ['demand', 'Heating demand (%)', 3, 0, 100],
      ['minOn', 'Minimum reproducible on-time (s)', 0.5, 0, 86400],
      ['minOff', 'Minimum reproducible off-time (s)', 0.5, 0, 86400],
    ],
    calculate({ period, demand, minOn, minOff }) {
      // Compare the integer products before rounding either duration for display.
      const onTicks = milli(period) * milli(demand);
      const offTicks = milli(period) * (100000 - milli(demand));
      const on = onTicks / 1e8;
      const off = offTicks / 1e8;
      const pulsed = demand > 0 && demand < 100;
      const cycles = pulsed ? 3600 / period : 0;
      const shortOn = pulsed && onTicks < milli(minOn) * 100000;
      const shortOff = pulsed && offTicks < milli(minOff) * 100000;
      const status = !pulsed ? (demand ? 'Continuous on.' : 'Continuous off.')
        : shortOn || shortOff ? [shortOn && 'On-time too short.', shortOff && 'Off-time too short.'].filter(Boolean).join(' ')
        : 'Both nominal pulse widths meet the entered minima.';
      return { on, off, cycles, shortOn, shortOff,
        message: `On ${on} s, off ${off} s per period. Requested cycles/h ≈ ${fmt(cycles)}. ${status}`,
        note: 'One pulse per period at steady partial demand. Actual switching depends on pulse suppression, output timing and controller mode.' };
    },
  },
  runnerCurrent: {
    product: 'hot-runner-temperature-controllers', title: 'Hot runner current change at a different supply voltage',
    button: 'Compare full-on zone currents',
    fields: [
      ['baseV', 'Healthy zone voltage (V RMS)', 240, 0.001, 1000],
      ['baseA', 'Healthy zone current (A RMS)', 12, 0.001, 1000],
      ['actualV', 'Present zone voltage (V RMS)', 228, 0.001, 1000],
      ['actualA', 'Present zone current (A RMS)', 8.55, 0, 1000],
    ],
    calculate({ baseV, baseA, actualV, actualA }) {
      const scaled = milli(baseA) * milli(actualV);
      const difference = milli(actualA) * milli(baseV) - scaled;
      const expected = scaled / (milli(baseV) * 1000);
      const delta = difference / (milli(baseV) * 1000);
      const percent = difference / scaled * 100;
      return { expected, delta, percent,
        message: `Expected ≈ ${fmt(expected)} A at ${actualV} V. Measured minus expected ≈ ${fmt(delta)} A (${fmt(percent)}%).`,
        note: 'Full conduction at comparable element temperature. A current deviation alone cannot identify a failed heater or set an alarm threshold.' };
    },
  },
  traceLength: {
    product: 'heat-trace-controllers', title: 'Heat tracing length on one protected circuit',
    button: 'Compare total cable with the selected table row',
    fields: [
      ['main', 'Main heating cable run (ft)', 220, 0.001, 100000],
      ['branches', 'Additional branch cable on this breaker (ft)', 105, 0, 100000],
      ['extras', 'Extra heating cable for fittings and loops (ft)', 25, 0, 100000],
      ['limit', 'Published maximum at minimum startup temperature (ft)', 330, 0.001, 100000],
    ],
    calculate({ main, branches, extras, limit }) {
      const sum = milli(main) + milli(branches) + milli(extras);
      const total = sum / 1000;
      const margin = (milli(limit) - sum) / 1000;
      const comparison = margin < 0 ? `Over the table limit by ${-margin} ft.`
        : margin > 0 ? `Length remaining ${margin} ft.` : 'Exactly at the table limit.';
      return { total, margin,
        message: `Connected cable ${total} ft (≈ ${fmt(total * 0.3048)} m). ${comparison}`,
        note: 'One cable type and one applicable manufacturer table row. Check cold-start current, switching ratings, protective devices and individual run limits separately.' };
    },
  },
  terminalLoss: {
    product: 'ceramic-power-terminal-blocks', title: 'Terminal path resistance and local heating',
    button: 'Estimate loss in the measured path',
    fields: [
      ['test', 'DC test current in the record (A)', 10, 0.001, 10000],
      ['drop', 'Measured voltage drop magnitude (mV)', 4, 0, 10000],
      ['load', 'Operating current through this path (A RMS)', 40, 0, 10000],
    ],
    calculate({ test, drop, load }) {
      const milliohms = drop / test;
      const watts = load ** 2 * milliohms / 1000;
      const caveat = drop === 0 ? ' Zero indicated drop may reflect meter resolution.' : '';
      return { milliohms, watts,
        message: `Path resistance ≈ ${fmt(milliohms)} mΩ. Estimated loss ≈ ${fmt(watts)} W at ${load} A RMS.${caveat}`,
        note: 'Assumes unchanged resistive path between the same sense points. This does not establish terminal temperature or allowable current.' };
    },
  },
};
