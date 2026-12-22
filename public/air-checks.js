const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 7 }).format;
const milli = n => Math.round(n * 1000);

export const airChecks = {
  ahuMix: {
    product: 'air-handler-heating-elements',
    title: 'AHU mixed air and discharge temperature',
    button: 'Check enabled heat against target',
    fields: [
      ['outdoor', 'Outdoor air (kg/s)', 0.3, 0, 1000],
      ['outsideTemp', 'Outdoor temperature (°C)', -5, -100, 150],
      ['recirc', 'Recirculated air after relief (kg/s)', 0.7, 0, 1000],
      ['returnTemp', 'Recirculated temperature (°C)', 25, -100, 150],
      ['cp', 'Common specific heat (kJ/kg·K)', 1.005, 0.9, 1.2],
      ['target', 'Discharge target (°C)', 30, -100, 150],
      ['enabled', 'Heat delivered to air (kW)', 12.06, 0, 100000],
    ],
    calculate({ outdoor, outsideTemp, recirc, returnTemp, cp, target, enabled }) {
      const fresh = milli(outdoor);
      const returned = milli(recirc);
      const flow = fresh + returned;
      if (!flow) throw new RangeError('Enter at least one positive air mass flow.');
      const weighted = fresh * milli(outsideTemp) + returned * milli(returnTemp);
      const mixed = weighted / flow / 1000;
      const demand = Math.max(0, flow * milli(target) - weighted) * milli(cp) / 1e9;
      const discharge = mixed + enabled * 1000 / (flow * cp);
      return { mixed, demand, discharge,
        message: `Mixed inlet ≈ ${fmt(mixed)} °C. Heat required ≈ ${fmt(demand)} kW. Discharge with enabled heat ≈ ${fmt(discharge)} °C.`,
        note: 'Steady, fully mixed sensible air only. No cooling, condensation, fan heat or losses. Check local velocity and temperature limits separately.' };
    },
  },
  ptcStart: {
    product: 'ptc-air-heating-elements',
    title: 'DC PTC heater and fan supply margins',
    button: 'Compare startup and running current',
    fields: [
      ['cold', 'Cold core peak (A)', 12, 0.001, 10000],
      ['fanPeak', 'Fan peak at startup (A)', 3.5, 0, 10000],
      ['pulse', 'Available over startup interval (A)', 14, 0, 10000],
      ['steady', 'Running core (A)', 6, 0.001, 10000],
      ['fan', 'Running fan (A)', 1, 0, 10000],
      ['continuous', 'Available continuously (A)', 10, 0, 10000],
    ],
    calculate({ cold, fanPeak, pulse, steady, fan, continuous }) {
      const start = milli(cold) + milli(fanPeak);
      const run = milli(steady) + milli(fan);
      const startMargin = (milli(pulse) - start) / 1000;
      const runMargin = (milli(continuous) - run) / 1000;
      return { start: start / 1000, run: run / 1000, startMargin, runMargin,
        message: `Startup ${fmt(start / 1000)} A, margin ${fmt(startMargin)} A. Running ${fmt(run / 1000)} A, margin ${fmt(runMargin)} A.`,
        note: 'Shared DC supply, coincident peaks, capacity after other loads. Negative margin means a shortfall. Verify the full current trace, voltage sag and protection.' };
    },
  },
};
