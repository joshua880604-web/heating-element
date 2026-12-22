import { referenceMillivolts, referenceTemperatureC } from './thermocouple-reference.js';
import { pt100Degrees, pt100Ohms } from './rtd-checks.js';

const decimal = n => Math.round(n * 1000) / 1000;
const kEmf = t => referenceMillivolts('K', t);
function kReading(mv) {
  const value = referenceTemperatureC('K', mv);
  if (!Number.isFinite(value)) throw new RangeError('The resulting signal is outside the Type K reference curve.');
  return value;
}
const temperature = ['hot', 'Type K measuring junction (°C)', 400, -270, 1372];

export const connectionChecks = {
  reversedExtension: {
    product: 'thermocouple-extension-wire', title: 'Type K extension pair reversed at both ends',
    button: 'Estimate the polarity error',
    fields: [
      temperature,
      ['head', 'Probe-to-extension junctions (°C)', 60, -25, 200],
      ['input', 'Instrument terminals (°C)', 20, -25, 200],
    ],
    calculate({ hot, head, input }) {
      // Extension contributes the opposite of the expected EMF between its two ends.
      const shift = 2 * (kEmf(input) - kEmf(head));
      const indicated = shift === 0 ? hot : kReading(kEmf(hot) + shift);
      const error = indicated - hot;
      return { shift, indicated, error,
        message: `Signal change ≈ ${decimal(shift)} mV. Indication ≈ ${decimal(indicated)} °C. Error ≈ ${decimal(error)} °C.`,
        note: 'Both ends of one ideal Type K pair crossed. Correct instrument compensation and isothermal terminals at each end. Check the actual cable limits.' };
    },
  },
  typeSContact: {
    product: 'type-s-thermocouple-compensating-wire', title: 'Type S compensating cable contact range and EMF allowance',
    button: 'Compare the two cited cable rows',
    fields: [
      ['low', 'Coldest compensating contact (°C)', 20, -273.15, 1000],
      ['high', 'Hottest compensating contact (°C)', 125, -273.15, 1000],
      ['allowance', 'Cable error allowance, absolute (µV)', 40, 0, 10000],
    ],
    calculate({ low, high, allowance }) {
      if (low > high) throw new RangeError('The coldest contact cannot be hotter than the hottest contact.');
      function compare(label, upper, limit) {
        const within = low >= 0 && high <= upper;
        const margin = (Math.round(allowance * 1000) - limit * 1000) / 1000;
        return { within, margin: within ? margin : null,
          text: !within ? `${label} outside contact range. Tolerance not applied.` :
            `${label} within contact range. ${margin < 0 ? 'Shortfall' : 'Remaining allowance'} ${Math.abs(margin)} µV.` };
      }
      const sca = compare('SCA', 100, 30);
      const scb = compare('SCB', 200, 60);
      return { sca, scb, message: sca.text + ' ' + scb.text,
        note: 'Yamari JIS C 1610-2012 Class 2 rows only. Confirm the ordered grade, lot, jacket and full route separately.' };
    },
  },
  connectorEmf: {
    product: 'thermocouple-connectors', title: 'Type K connector EMF expressed as a temperature error',
    button: 'Convert the measured EMF change',
    fields: [
      temperature,
      ['offset', 'Signal with connector minus reference (µV)', 50, -10000, 10000],
    ],
    calculate({ hot, offset }) {
      const indicated = offset === 0 ? hot : kReading(kEmf(hot) + offset / 1000);
      const error = indicated - hot;
      return { indicated, error,
        message: `Equivalent indication ≈ ${decimal(indicated)} °C. Temperature error ≈ ${decimal(error)} °C.`,
        note: 'Signed measured EMF difference with the same reference junction. Nominal Type K conversion only. No connector qualification or ASTM test result.' };
    },
  },
  jackArray: {
    product: 'thermocouple-panel-jacks', title: 'MPJ panel cutout array and available space',
    button: 'Check the cutout envelope',
    fields: [
      ['columns', 'Jacks per row', 8, 1, 1000],
      ['rows', 'Rows', 2, 1, 1000],
      ['width', 'Usable width after edge allowances (mm)', 110, 0.001, 100000],
      ['height', 'Usable height after edge allowances (mm)', 42, 0.001, 100000],
    ],
    calculate({ columns, rows, width, height }) {
      if (!Number.isInteger(columns) || !Number.isInteger(rows)) throw new RangeError('Use whole numbers of jacks and rows.');
      // Outer edges of discrete cutouts, in µm, at the published MPJ pitches.
      const x = 8100 + 14300 * (columns - 1);
      const y = 16700 + 23800 * (rows - 1);
      const dx = (Math.round(width * 1000) - x) / 1000;
      const dy = (Math.round(height * 1000) - y) / 1000;
      return { x: x / 1000, y: y / 1000, dx, dy,
        message: `Opening envelope ${x / 1000} × ${y / 1000} mm. Width margin ${dx} mm. Height margin ${dy} mm.`,
        note: 'Omega MPJ nominal 8.1 × 16.7 mm individual openings on 14.3 × 23.8 mm centers. Negative margins mean insufficient space. Check clips and plug access separately.' };
    },
  },
  pt100Contacts: {
    product: 'rtd-connectors', title: 'Two-wire Pt100 connector resistance after mating',
    button: 'Calculate connector contribution',
    fields: [
      ['temp', 'Pt100 element temperature (°C)', 100, -200, 850],
      ['outbound', 'First mated contact path (mΩ)', 50, 0, 10000],
      ['returnPath', 'Return contact path (mΩ)', 70, 0, 10000],
    ],
    calculate({ temp, outbound, returnPath }) {
      const added = (Math.round(outbound * 1000) + Math.round(returnPath * 1000)) / 1e6;
      const indicated = added === 0 ? temp : pt100Degrees(pt100Ohms(temp) + added);
      const error = indicated - temp;
      return { added, indicated, error,
        message: `Series addition ${added} Ω. Indication ≈ ${decimal(indicated)} °C. Error ≈ ${decimal(error)} °C.`,
        note: 'Uncompensated two-wire IEC 60751 Pt100 with only the stated connector resistances. Excludes cable resistance, excitation heating and sensor tolerance.' };
    },
  },
};
