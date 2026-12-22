const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const milli = value => Math.round(value * 1000);
const power = ['watts', 'Total heater power (W)', 900, 0.001, 1000000];

export const contactChecks = {
  hotBore: {
    product: 'cartridge-heaters', title: 'Cartridge and bore expansion at different temperatures',
    button: 'Compare cold and hot diameters',
    fields: [
      ['bore', 'Cold bore diameter (mm)', 10.04, 0.001, 100],
      ['body', 'Cold sheath diameter (mm)', 10, 0.001, 100],
      ['toolRate', 'Mean tool expansion coefficient (µm/m·K)', 12, 0, 40],
      ['bodyRate', 'Mean sheath expansion coefficient (µm/m·K)', 17, 0, 40],
      ['toolRise', 'Tool temperature rise at bore (K)', 180, 0, 1500],
      ['bodyRise', 'Sheath temperature rise (K)', 300, 0, 1500],
    ],
    calculate({ bore, body, toolRate, bodyRate, toolRise, bodyRise }) {
      const cold = milli(bore) - milli(body);
      if (cold < 0) throw new RangeError('The cold sheath exceeds the bore diameter. Review the cold fit before assessing expansion.');
      // Products fit in safe integers for the permitted field ranges. Subtract
      // growth terms before converting so a nominal zero stays zero.
      const tool = milli(bore) * milli(toolRate) * milli(toolRise);
      const sheath = milli(body) * milli(bodyRate) * milli(bodyRise);
      const hot = (cold * 1e12 + (tool - sheath)) / 1e12;
      const outcome = hot > 0 ? `Predicted hot clearance ≈ ${fmt(hot)} µm.`
        : hot < 0 ? `Free diameters overlap by ≈ ${fmt(-hot)} µm. Review possible interference.`
        : 'Predicted diameters coincide. Review possible contact.';
      return { cold, hot, toolGrowth: tool / 1e12, sheathGrowth: sheath / 1e12,
        message: `Cold diametral clearance ${cold} µm. ${outcome}`,
        note: 'First-order free expansion from the same reference temperature. Predicted overlap cannot establish contact pressure or a safe fit.' };
    },
  },
  cartridgeHighLine: {
    product: 'high-density-cartridge-heaters', title: 'High-density cartridge loading at actual voltage',
    button: 'Compare full-on surface loads',
    fields: [
      ['watts', 'Rated heater power (W)', 400, 0.001, 1000000],
      ['rated', 'Rated voltage (V)', 240, 0.001, 10000],
      ['supply', 'Full-on voltage across heater (V RMS)', 252, 0.001, 10000],
      ['diameter', 'Actual sheath diameter (mm)', 10, 0.001, 1000],
      ['length', 'Active length excluding cold ends (mm)', 80, 0.001, 100000],
    ],
    calculate({ watts, rated, supply, diameter, length }) {
      const area = Math.PI * diameter * length / 100;
      const actual = watts * (supply / rated) ** 2;
      const nominal = watts / area;
      const density = actual / area;
      return { area, actual, nominal, density,
        message: `Rated load ≈ ${fmt(nominal)} W/cm². At ${supply} V ≈ ${fmt(actual)} W and ${fmt(density)} W/cm² (${fmt(density * 6.4516)} W/in²).`,
        note: 'Constant operating resistance and uniform active length. Verify voltage limits, local loading, worst fit and tool temperature with the heater supplier.' };
    },
  },
  bandNetArea: {
    product: 'band-heaters', title: 'Band heater loading after unheated areas',
    button: 'Calculate active area and loading',
    fields: [
      power,
      ['diameter', 'Installed inside diameter (mm)', 100, 0.001, 10000],
      ['width', 'Band width (mm)', 50, 0.001, 10000],
      ['inactive', 'Base unheated area including split and terminals (mm²)', 750, 0, 1e9],
      ['extra', 'Additional unheated area around openings (mm²)', 1000, 0, 1e9],
    ],
    calculate({ watts, diameter, width, inactive, extra }) {
      const gross = Math.PI * diameter * width;
      const base = gross - inactive;
      const net = (gross - (milli(inactive) + milli(extra)) / 1000) / 100;
      if (net <= 0) throw new RangeError('The unheated areas must leave some active surface. Check units and overlapping areas.');
      const original = 100 * watts / base;
      const density = watts / net;
      return { net, original, density,
        message: `Active area ≈ ${fmt(net)} cm². Base loading ≈ ${fmt(original)} W/cm². With openings ≈ ${fmt(density)} W/cm².`,
        note: 'Use non-overlapping unheated areas from the approved layout. Average surface loading cannot predict local winding temperature.' };
    },
  },
  coilPitchPower: {
    product: 'coil-heaters', title: 'Hot runner coil power by pitch and axial zone',
    button: 'Compare gate and body heat distribution',
    fields: [
      ['watts', 'Power in both active zones combined (W)', 360, 0.001, 100000],
      ['diameter', 'Cable centerline winding diameter (mm)', 22, 0.001, 10000],
      ['gateTurns', 'Complete active turns near gate', 4, 1, 10000],
      ['gatePitch', 'Gate pitch per revolution (mm)', 3, 0.001, 1000],
      ['bodyTurns', 'Complete active turns on body', 4, 1, 10000],
      ['bodyPitch', 'Body pitch per revolution (mm)', 6, 0.001, 1000],
    ],
    calculate({ watts, diameter, gateTurns, gatePitch, bodyTurns, bodyPitch }) {
      if (!Number.isInteger(gateTurns) || !Number.isInteger(bodyTurns)) throw new RangeError('Enter whole revolutions for each zone.');
      const length = (n, pitch) => n * Math.hypot(Math.PI * diameter, pitch);
      const gateLength = length(gateTurns, gatePitch);
      const bodyLength = length(bodyTurns, bodyPitch);
      const perMm = watts / (gateLength + bodyLength);
      const gateW = gateLength * perMm;
      const bodyW = bodyLength * perMm;
      const gateRate = gateW / (gatePitch * gateTurns);
      const bodyRate = bodyW / (bodyPitch * bodyTurns);
      return { gateLength, bodyLength, gateW, bodyW, gateRate, bodyRate,
        message: `Gate ≈ ${fmt(gateW)} W (${fmt(gateRate)} W/mm axial). Body ≈ ${fmt(bodyW)} W (${fmt(bodyRate)} W/mm axial).`,
        note: 'Uniform watts per active cable length and two ideal helices. Excludes transitions, cold tails and internal resistance grading. Check the winding map.' };
    },
  },
};
