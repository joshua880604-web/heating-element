import { sizingTools, evaluateSizing } from '../public/product-sizing.js';

// One changed field per comparison. Keep the examples independent of live form state.
export const alternatives = {
  radiatorGrowth: ['divider', 607],
  ntcFit: ['upper', 3690],
  lidStack: ['height', 42],
  defrostEnergy: ['on', 16],
  conduitArc: ['active', 300],
  junctionPitch: ['count', 5],
  gasVolume: ['inletPressure', 200],
  chamberSpread: ['low', 36.8],
  exhaustTrend: ['center', 505],
  drainTiming: ['last', 15],
  sealPulse: ['cycle', 2],
  gunFlow: ['flow', 400],
  vacuumTravel: ['forward', 4],
  steamRate: ['feed', 40],
  soleplateWeb: ['channel', 3],
  retortTime: ['elapsed', 10],
  curingRecovery: ['minutes', 20],
  wetLength: ['cold', 70],
  armorSweep: ['length', 420],
  vacuumRise: ['seconds', 300],
};

export function comparisonTable(key) {
  if (!Object.hasOwn(alternatives, key)) return;
  const tool = sizingTools[key];
  const [field, other] = alternatives[key];
  const input = Object.fromEntries(tool.fields.map(([name,,value]) => [name, value]));
  const label = tool.fields.find(([name]) => name === field)[1];
  const rows = [input[field], other].map(value => [
    String(value), evaluateSizing(tool, {...input, [field]: value}).message,
  ]);
  if (rows[0][1] === rows[1][1]) throw new Error('Indistinguishable examples for ' + key);
  const fixed = tool.fields.filter(([name]) => name !== field)
    .map(([,label,value]) => label + ' = ' + value);
  return { fixed: fixed.join(' · '), table: [[label, 'Calculated result'], ...rows] };
}
