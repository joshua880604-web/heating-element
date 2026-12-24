const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const milli = value => Math.round(value * 1000);
const temperature = (key, label, value) => [key, label + ' (°C)', value, 0, 100];
const heatCapacity = (key, label, value) => [key, label + ' (kJ/(kg·K))', value, 0.001, 10];

export const wellChecks = {
  partsBasket: {
    product: 'parts-washer-heating-elements',
    title: 'Heat absorbed by parts and baskets per wash cycle',
    button: 'Check the repeating load',
    fields: [
      ['parts', 'Parts per basket (kg)', 40, 0.001, 100000],
      heatCapacity('cp', 'Part specific heat', 0.5),
      ['rack', 'Basket mass (kg)', 10, 0, 10000],
      heatCapacity('rackCp', 'Basket specific heat', 0.5),
      ['rise', 'Part temperature rise (K)', 40, 0, 100],
      ['rackRise', 'Basket temperature rise (K)', 40, 0, 100],
      ['minutes', 'Minutes between basket starts', 5, 0.001, 1440],
      ['net', 'Heat available after running losses (kW)', 3, 0, 10000],
    ],
    calculate({ parts, cp, rack, rackCp, rise, rackRise, minutes, net }) {
      const partHeat = parts * cp * rise;
      const rackHeat = rack * rackCp * rackRise;
      const load = (partHeat + rackHeat) / (minutes * 60);
      const balance = net * minutes * 60 - partHeat - rackHeat;
      const status = Math.abs(balance) < 1e-8 ? 'No reserve.' :
        (balance < 0 ? 'Shortfall' : 'Reserve') + ' ≈ ' + fmt(Math.abs(balance)) + ' kJ/cycle.';
      return { partHeat, rackHeat, load, balance,
        message: `Parts ≈ ${fmt(partHeat)} kJ. Basket ≈ ${fmt(rackHeat)} kJ. Average load ≈ ${fmt(load)} kW. ${status}`,
        note: 'Use actual entry-to-exit temperature rises. Deduct losses, makeup and other loads once. Average power does not establish wash temperature or chemical compatibility.' };
    },
  },
  washerWindow: {
    product: 'washing-machine-heating-elements',
    title: 'Water heating time within a wash program',
    button: 'Compare heating time with the program',
    fields: [
      ['water', 'Water in the heated wash step (kg)', 12, 0.001, 10000],
      temperature('start', 'Mixed fill temperature', 15),
      temperature('target', 'Wash step target', 50),
      ['power', 'Average net heat to water while heating (kW)', 1.8, 0.001, 1000],
      ['minutes', 'Available heating time (min)', 15, 0.001, 1440],
    ],
    calculate({ water, start, target, power, minutes }) {
      if (target <= start) throw new RangeError('Select a heated step with a target above the mixed fill temperature.');
      const energy = water * 4.18 * (milli(target) - milli(start)) / 1000;
      const required = energy / (power * 60);
      const margin = minutes - required;
      const status = Math.abs(margin) < 1e-9 ? 'No time reserve.' :
        (margin < 0 ? 'Short by about ' : 'Time reserve ≈ ') + fmt(Math.abs(margin)) + ' min.';
      return { energy, required, margin,
        message: `Heat into water ≈ ${fmt(energy)} kJ. Heating time ≈ ${fmt(required)} min. ${status}`,
        note: 'One fixed water charge at 4.18 kJ/(kg·K). Use effective heating time and heat reaching the water after other loads. Check the actual program, sensor and fill sequence.' };
    },
  },
  bathPositions: {
    product: 'water-bath-heating-elements',
    title: 'Water bath temperature differences across a loaded rack',
    button: 'Compare three positions in two time windows',
    fields: [
      temperature('a1', 'Window 1 · Reference mean', 40),
      temperature('b1', 'Window 1 · Near side mean', 40.08),
      temperature('c1', 'Window 1 · Far side mean', 39.72),
      temperature('a2', 'Window 2 · Reference mean', 40.02),
      temperature('b2', 'Window 2 · Near side mean', 40.10),
      temperature('c2', 'Window 2 · Far side mean', 39.70),
    ],
    calculate({ a1, b1, c1, a2, b2, c2 }) {
      const diff = (x, y) => (milli(x) - milli(y)) / 1000;
      const spread = (...v) => diff(Math.max(...v), Math.min(...v));
      const first = spread(a1, b1, c1);
      const second = spread(a2, b2, c2);
      const reference = diff(a2, a1);
      const near = diff(b2, a2);
      const far = diff(c2, a2);
      return { first, second, reference, near, far,
        message: `Spatial ranges = ${first} K and ${second} K. Reference change = ${reference} K. Window 2 near-side offset = ${near} K. Far-side offset = ${far} K.`,
        note: 'Use simultaneous means over matched windows at one depth. Two windows do not establish stability, measurement uncertainty or full bath uniformity.' };
    },
  },
};
