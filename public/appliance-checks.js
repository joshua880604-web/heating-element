const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;

export const applianceChecks = {
  coffeeRecovery: {
    product: 'coffee-machine-heating-elements',
    title: 'Coffee boiler recovery between shots',
    button: 'Check the recovery window',
    fields: [
      ['brew', 'Brew circuit makeup per shot (g)', 60, 0.001, 10000],
      ['flush', 'Extra flush through the same boiler (g)', 40, 0, 10000],
      ['inlet', 'Water entering the boiler (°C)', 20, 0, 100],
      ['target', 'Target water temperature (°C)', 93, 0.001, 100],
      ['power', 'Net heat to makeup water while enabled (W)', 1000, 0.001, 100000],
      ['seconds', 'Heating time available per cycle (s)', 30, 0, 3600],
    ],
    calculate({ brew, flush, inlet, target, power, seconds }) {
      if (target <= inlet) throw new RangeError('Target must exceed the inlet temperature.');
      const energy = (brew + flush) * 4.18 * (target - inlet);
      const recovery = energy / power;
      const required = seconds > 0 ? energy / seconds : null;
      return {
        energy, recovery, required,
        message: `Water load ≈ ${fmt(energy)} J. Heating time ≈ ${fmt(recovery)} s. ` +
          (required === null ? 'No heating time available.' : `Required net heat ≈ ${fmt(required)} W in this window.`),
        note: 'Liquid water only. Use replenishment mass and actual heater availability on the brew circuit. Excludes startup and steam demand.',
      };
    },
  },
  spaWarmup: {
    product: 'hot-tub-heating-elements',
    title: 'Spa heat-up time and heater outlet rise',
    button: 'Compare bulk and pass temperatures',
    fields: [
      ['mass', 'Spa water mass (kg)', 1000, 0.001, 100000],
      ['rise', 'Desired bulk temperature rise (°C)', 5, 0.001, 40],
      ['power', 'Heat delivered to water when on (kW)', 4, 0, 100],
      ['minutes', 'Heater on-time per hour (min)', 45, 0, 60],
      ['loss', 'Average pool heat loss (kW)', 1, 0, 100],
      ['flow', 'Water through heater when on (L/min)', 60, 0.001, 10000],
    ],
    calculate({ mass, rise, power, minutes, loss, flow }) {
      // Use the input resolution (0.001 kW and 0.001 min) to resolve exact balance.
      const surplus = Math.round(power * 1000) * Math.round(minutes * 1000) - Math.round(loss * 1000) * 60000;
      const net = surplus / 60000000;
      const hours = net > 0 ? mass * 4.18 * rise / (3600 * net) : null;
      const pass = minutes > 0 ? power * 60 / (flow * 4.18) : null;
      if (pass !== null && pass >= 100) throw new RangeError('Check flow and power. The predicted rise is outside the liquid water model.');
      return {
        net, hours, pass,
        message: `Net pool heat ≈ ${fmt(net)} kW. ` +
          (hours === null ? 'No bulk temperature gain. ' : `Heat-up ≈ ${fmt(hours)} h. `) +
          (pass === null ? 'No heater-on interval.' : `Heater-on rise per pass ≈ ${fmt(pass)} °C.`),
        note: 'Well-mixed liquid water at about 1 kg/L, constant average losses. Use verified operating flow only. This estimate cannot set a safe flow limit.',
      };
    },
  },
};
