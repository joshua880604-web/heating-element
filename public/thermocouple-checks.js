import { referenceMillivolts, thermocoupleRangesC } from './thermocouple-reference.js';

// OMEGA T5R/T3R, p. A-20. Inch designations and the upper end of each
// published ±1% interval in °C. No interpolation between wire sizes.
export const t5rRows = [
  ['T5R-003-12', '0.003', 1750],
  ['T5R-005-12', '0.005', 1975],
  ['T5R-010-12', '0.010', 2325],
  ['T5R-015-12', '0.015', 2325],
  ['T5R-020-12', '0.020', 2325],
];

function errorBand(point) {
  if (point <= 425) return '±4.5 °C for all five listed T5R sizes';
  if (point < 426) return 'between published intervals. Confirm with OMEGA';
  const rows = t5rRows.filter(([,,upper]) => point <= upper);
  if (!rows.length) return 'above all five listed error intervals';
  return '±1% for ' + rows.map(([,diameter]) => diameter).join(', ') + ' in wire';
}

const ticks = value => Math.round(value * 1000);
const microvolts = mv => {
  const magnitude = Math.round(Math.abs(mv) * 1000);
  return magnitude && mv < 0 ? -magnitude : magnitude;
};

export const thermocoupleChecks = {
  jBench: {
    product: 'type-j', title: 'Type J bench signal deviation', button: 'Compare raw millivolts',
    fields: [
      ['tip', 'Independent tip reference (°C)', 100, ...thermocoupleRangesC.J],
      ['terminal', 'Temperature at copper transitions (°C)', 25, ...thermocoupleRangesC.J],
      ['reading', 'Measured raw signal (mV)', 4.012, -100, 100],
    ],
    calculate({tip, terminal, reading}) {
      const expected = referenceMillivolts('J', tip) - referenceMillivolts('J', terminal);
      const residual = microvolts(reading - expected);
      return { expected, residual,
        message: `Expected raw signal ≈ ${(microvolts(expected) / 1000).toFixed(3)} mV. Measured minus expected ≈ ${residual > 0 ? '+' : ''}${residual} µV.`,
        note: 'NIST Type J reference curve with both copper transitions at the same temperature. Compare raw signals before electronic compensation. Include reference and meter uncertainty when assessing the deviation.' };
    },
  },
  typeCPoints: {
    product: 'type-c', title: 'Type C wire error bands at two check points', button: 'Look up both points',
    fields: [
      ['first', 'First check point (°C)', 1600, 0, 3000],
      ['second', 'Second check point (°C)', 2000, 0, 3000],
    ],
    calculate({first,second}) {
      const a = errorBand(first), b = errorBand(second);
      return { a, b,
        message: `OMEGA T5R wire at ${first} °C — ${a}. At ${second} °C — ${b}.`,
        note: 'OMEGA T5R/T3R sheet A-20, wire error intervals only. Verify assembly limits and atmosphere separately. The cited bare elements exclude air and oxygen-containing atmospheres.' };
    },
  },
  connectorHeat: {
    product: 'thermocouple-connectors', title: 'Plug and socket temperature margins', button: 'Compare both housings',
    fields: [
      ['plugLimit', 'Plug body upper limit (°C)', 200, -273.15, 3000],
      ['plugPeak', 'Local plug peak (°C)', 165, -273.15, 3000],
      ['socketLimit', 'Socket body upper limit (°C)', 200, -273.15, 3000],
      ['socketPeak', 'Local socket peak (°C)', 198, -273.15, 3000],
      ['allowance', 'Additional allowance per housing (K)', 5, 0, 1000],
    ],
    calculate({plugLimit,plugPeak,socketLimit,socketPeak,allowance}) {
      const plug = (ticks(plugLimit) - ticks(plugPeak) - ticks(allowance)) / 1000;
      const socket = (ticks(socketLimit) - ticks(socketPeak) - ticks(allowance)) / 1000;
      const lower = Math.min(plug, socket);
      const which = plug === socket ? 'Both margins are equal.' :
        (plug < socket ? 'Plug' : 'Socket') + ' has the smaller margin.';
      const verdict = lower < 0 ? 'Shortfall after allowance.' : lower === 0 ? 'No extra margin remains.' : 'Both have positive upper margins.';
      return { plug, socket,
        message: `Plug margin = ${plug} K. Socket margin = ${socket} K. ${which} ${verdict}`,
        note: 'Upper limit minus local peak and allowance for each body. Check the cable, strain relief, lower temperature limits and contact alloys independently.' };
    },
  },
};
