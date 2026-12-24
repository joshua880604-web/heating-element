const milli = n => Math.round(n * 1000);
const diameter = (name, label, value) => [name, label + ' (mm)', value, 0.001, 100000];
const temperature = (name, label, value) => [name, label + ' (°C)', value, -273.15, 2000];

export const mountChecks = {
  clampPassage: {
    product: 'tri-clamp-immersion-heaters',
    title: 'Clamp ferrule and gasket clearance',
    button: 'Check the limiting opening',
    fields: [
      diameter('ferrule', 'Smallest ferrule bore', 35),
      diameter('seal', 'Minimum installed gasket opening', 33),
      diameter('nozzle', 'Smallest nozzle bore', 36),
      diameter('bundle', 'Maximum heater envelope through joint', 32),
      ['required', 'Required radial gap (mm)', 1, 0, 100000],
    ],
    calculate({ ferrule, seal, nozzle, bundle, required }) {
      const bore = Math.min(ferrule, seal, nozzle);
      const limiting = Object.entries({ ferrule, gasket: seal, nozzle })
        .filter(([, value]) => value === bore).map(([name]) => name).join(', ');
      const gap = milli(bore) - milli(bundle);
      const margin = (gap - 2 * milli(required)) / 2000;
      const fit = gap < 0 ? `Radial interference = ${-gap / 2000} mm.`
        : gap === 0 ? 'Contact at nominal alignment.' : `Radial gap = ${gap / 2000} mm.`;
      return { bore, gap: gap / 2000, margin,
        message: `Limiting opening = ${bore} mm (${limiting}). ${fit} Margin against required gap = ${margin} mm.`,
        note: 'Concentric round openings with a common heater envelope. Negative margin misses the drawing requirement. Verify sealing, cleanability and assembly ratings separately.' };
    },
  },
  thermostatCycle: {
    product: 'thermostatic-immersion-heaters',
    title: 'Immersion thermostat switching and liquid temperature swing',
    button: 'Review a measured heating cycle',
    fields: [
      temperature('off', 'Heat switches off at', 62),
      temperature('on', 'Heat switches back on at', 58),
      temperature('peak', 'Peak after switch-off', 64.5),
      temperature('trough', 'Lowest temperature after restart', 57.5),
      temperature('low', 'Process minimum', 57),
      temperature('high', 'Process maximum', 64),
    ],
    calculate({ off, on, peak, trough, low, high }) {
      if (on >= off) throw new RangeError('For heating, enter a restart temperature below the switch-off temperature.');
      if (peak < off || trough > on) throw new RangeError('Include the switching instants when reading the peak and minimum from the same trace.');
      if (high <= low) throw new RangeError('The process maximum must be above the minimum.');
      const diff = (a, b) => (milli(a) - milli(b)) / 1000;
      const differential = diff(off, on);
      const overshoot = diff(peak, off);
      const undershoot = diff(on, trough);
      const span = diff(peak, trough);
      const lowMargin = diff(trough, low);
      const highMargin = diff(high, peak);
      return { differential, overshoot, undershoot, span, lowMargin, highMargin,
        message: `Observed switching differential = ${differential} K. Rise after switch-off = ${overshoot} K. Drop after restart = ${undershoot} K. Liquid swing = ${span} K. Lower margin = ${lowMargin} K. Upper margin = ${highMargin} K.`,
        note: 'One measured cycle at one location. Negative margins are outside the process band. Check uncertainty and independent overtemperature protection separately.' };
    },
  },
};
