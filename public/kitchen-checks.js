const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const milli = n => Math.round(n * 1000);
const seconds = (name, label, value, min = 0) => [name, label + ' (s)', value, min, 86400];
const level = (name, label, value) => [name, label + ' (mm)', value, 0, 2000];
const cp = 4.18; // kJ/(kg K), liquid water
const net = value => ['power', 'Net heat delivered to water (kW)', value, 0.001, 1000];

export const kitchenChecks = {
  fryerTrace: {
    product: 'deep-fryer-heating-elements',
    title: 'Oil recovery against the next basket time',
    button: 'Check the measured recovery',
    fields: [
      ['start', 'Oil just before loading (°C)', 175, 0, 300],
      ['low', 'Lowest oil temperature (°C)', 146, 0, 300],
      ['ready', 'Agreed return temperature (°C)', 170, 0, 300],
      seconds('bottom', 'Time from loading to lowest reading', 40),
      seconds('returned', 'Time from loading to measured return', 190, 0.001),
      seconds('next', 'Planned spacing between loads', 180, 0.001),
    ],
    calculate({ start, low, ready, bottom, returned, next }) {
      if (low >= ready || ready > start) throw new RangeError('Use a return temperature above the low reading and at or below the starting temperature.');
      if (returned <= bottom) throw new RangeError('The return reading must follow the low reading. Time both from loading.');
      const drop = (milli(start) - milli(low)) / 1000;
      const reheating = (milli(returned) - milli(bottom)) / 1000;
      const rate = (milli(ready) - milli(low)) * 0.06 / reheating;
      const margin = (milli(next) - milli(returned)) / 1000;
      return { drop, reheating, rate, margin,
        message: `Oil drop = ${drop} K. Rise from minimum took ${reheating} s at an average of ${fmt(rate)} K/min. Time margin = ${margin} s. ${margin < 0 ? 'Return was late.' : margin === 0 ? 'No reserve.' : 'Return preceded the next planned load.'}`,
        note: 'One recorded batch at one probe location. Use the actual return time. The average slope cannot predict another load or validate cooking safety.' };
    },
  },
  wetWellLevel: {
    product: 'steam-table-heating-elements',
    title: 'Wet well level loss between checks',
    button: 'Compare the next check with the refill mark',
    fields: [
      level('first', 'First water height above floor', 50),
      level('last', 'Latest height above same floor', 44),
      level('mark', 'Specified refill height above floor', 35),
      ['elapsed', 'Minutes between readings', 30, 0.001, 1440],
      ['next', 'Minutes from latest reading to next check', 50, 0, 1440],
    ],
    calculate({ first, last, mark, elapsed, next }) {
      if (last >= first) throw new RangeError('Use a falling level without refilling or changing pans. A flat or rising pair cannot establish a loss rate.');
      const rate = (milli(first) - milli(last)) / milli(elapsed);
      const head = (milli(last) - milli(mark)) / 1000;
      if (head <= 0) return { rate, head,
        message: 'Already at or below the refill mark. Follow the equipment instructions now.',
        note: 'No time projection applies. Keep low-water protection active.' };
      const remaining = head / rate;
      const margin = remaining - next;
      const status = Math.abs(margin) < 1e-9 ? 'Next check coincides with the mark.'
        : margin < 0 ? `Next check is about ${fmt(-margin)} min late.` : `Next check precedes the mark by about ${fmt(margin)} min.`;
      return { rate, head, remaining, margin,
        message: `Observed loss ≈ ${fmt(rate)} mm/min. Height above refill mark = ${head} mm. Estimated time to mark ≈ ${fmt(remaining)} min. ${status} Keep monitoring.`,
        note: 'Linear trend from the latest reading under unchanged wet operation. Never use this estimate as a safe unattended interval or a dry-run limit.' };
    },
  },
  rinseWindow: {
    product: 'commercial-dishwasher-heating-elements',
    title: 'Rinse booster demand during back-to-back racks',
    button: 'Check usable recovery time',
    fields: [
      ['mass', 'Fresh rinse water per rack (kg)', 3, 0.001, 500],
      ['rise', 'Required booster temperature rise (K)', 25, 0.001, 100],
      seconds('cycle', 'Time between rinse starts', 60, 0.001),
      seconds('blocked', 'Time unavailable for heating per cycle', 15),
      net(6),
    ],
    calculate({ mass, rise, cycle, blocked, power }) {
      if (blocked >= cycle) throw new RangeError('No heating window remains. Review the measured cycle and unavailable time.');
      const available = (milli(cycle) - milli(blocked)) / 1000;
      const energy = mass * cp * rise;
      const average = energy / cycle;
      const required = energy / available;
      const balance = power * available - energy;
      const status = Math.abs(balance) < 1e-9 ? 'No energy reserve.'
        : balance < 0 ? `Deficit ≈ ${fmt(-balance)} kJ/rack.` : `Reserve ≈ ${fmt(balance)} kJ/rack.`;
      return { available, energy, average, required, balance,
        message: `Cycle average ≈ ${fmt(average)} kW. Required during ${available} s of heating ≈ ${fmt(required)} kW. ${status}`,
        note: 'Fresh water at 4.18 kJ/(kg·K). Net power during the usable window. Check storage, final rinse delivery and sanitation separately.' };
    },
  },
  steamerMakeup: {
    product: 'food-steamer-heating-elements',
    title: 'Steam output with cold makeup and hot water loss',
    button: 'Estimate sustained steam production',
    fields: [
      net(3),
      ['inlet', 'Makeup water temperature (°C)', 20, 0, 100],
      ['drain', 'Additional liquid lost at 100 °C (kg/h)', 1, 0, 5000],
    ],
    calculate({ power, inlet, drain }) {
      const latent = 2256.4; // NISTIR 5078, Table 1 at 100 °C
      const preheat = cp * (100 - inlet);
      const boiling = power * 3600 / latent;
      // In 1/100,000,000 kJ/h each product is a safe integer within the field bounds.
      const available = (milli(power) * 360000000 - milli(drain) * 418 * (100000 - milli(inlet))) / 1e8;
      const steam = Math.max(0, available) / (latent + preheat);
      const message = available <= 0
        ? 'Heating the replacement for lost liquid consumes all available heat or more. No sustained steam at this duty.'
        : `At boiling without makeup ≈ ${fmt(boiling)} kg/h. With makeup ≈ ${fmt(steam)} kg/h of steam. Total feed ≈ ${fmt(steam + drain)} kg/h.`;
      return { boiling, preheat, available, steam, message,
        note: 'Steady open well at 100 °C, no condensate return. Net heat after losses. Excludes startup and discrete refill or shutdown delays.' };
    },
  },
};
