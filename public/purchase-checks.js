import { iecTolerance } from './measurement-checks.js';

const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const positive = 0.001;

export const purchaseChecks = {
  ovenBatch: {
    product: 'industrial-oven-heating-elements', title: 'Oven batch and rack recovery time',
    button: 'Compare recovery times',
    fields: [
      ['load', 'Part mass per batch (kg)', 40, positive, 1e6],
      ['cp', 'Mean part specific heat (kJ/kg·K)', 0.5, positive, 100],
      ['rack', 'Rack heat capacity (kJ/K)', 10, 0, 1e6],
      ['rise', 'Required temperature rise (°C)', 180, positive, 3000],
      ['net', 'Net heat reaching parts and rack (kW)', 6, positive, 1e6],
    ],
    calculate({ load, cp, rack, rise, net }) {
      const parts = load * cp * rise;
      const extra = rack * rise;
      const hot = parts / (60 * net);
      const cold = (parts + extra) / (60 * net);
      return { parts, extra, hot, cold,
        message: `Parts ≈ ${fmt(parts)} kJ. Cold rack adds ≈ ${fmt(extra)} kJ. Hot rack ≈ ${fmt(hot)} min. Cold rack ≈ ${fmt(cold)} min.`,
        note: 'Preheated oven. Same net transfer rate in both cases. Allow separately for soak time and verify part temperatures under load.' };
    },
  },
  kLoopAllowance: {
    product: 'type-k', title: 'Type K Class 1 measurement allowance',
    button: 'Check remaining allowance',
    fields: [
      ['temperature', 'Operating temperature (°C)', 600, -40, 1000],
      ['limit', 'Allowed absolute loop error (°C)', 3, positive, 1000],
      ['reader', 'Reader limit including reference junction (°C)', 0.5, 0, 1000],
      ['cable', 'Additional extension circuit limit (°C)', 0.3, 0, 1000],
    ],
    calculate({ temperature, limit, reader, cable }) {
      const probe = iecTolerance('K', 1, temperature);
      // The IEC proportional term can carry six decimal places at 0.001 °C input.
      const micro = value => Math.round(value * 1e6);
      const sum = micro(probe) + micro(reader) + micro(cable);
      const margin = (micro(limit) - sum) / 1e6;
      return { probe, total: sum / 1e6, margin,
        message: `New probe limit ±${fmt(probe)} °C. Sum of absolute limits ≈ ${fmt(sum / 1e6)} °C. ${margin < 0 ? 'Shortfall' : 'Remaining allowance'} ≈ ${fmt(Math.abs(margin))} °C.`,
        note: 'Worst-case sum at one temperature. Excludes drift, installation effects and other unlisted errors. No calibration or conformity decision.' };
    },
  },
  fanFlowReserve: {
    product: 'fan-assisted-inline-duct-heaters', title: 'Airflow margin with a loaded filter',
    button: 'Check measured airflow',
    fields: [
      ['clean', 'Clean filter airflow (actual CFM)', 600, positive, 1e7],
      ['loaded', 'Loaded filter airflow (actual CFM)', 510, 0, 1e7],
      ['error', 'Absolute measurement allowance (CFM)', 20, 0, 1e7],
      ['minimum', 'Specified minimum airflow (actual CFM)', 500, positive, 1e7],
    ],
    calculate({ clean, loaded, error, minimum }) {
      const milli = x => Math.round(x * 1000);
      const lower = Math.max(0, milli(loaded) - milli(error));
      const margin = (lower - milli(minimum)) / 1000;
      const change = (loaded - clean) * 100 / clean;
      return { lower: lower / 1000, margin, change,
        message: `Flow change ≈ ${fmt(change)}%. Lower estimate ${fmt(lower / 1000)} CFM. ${margin < 0 ? 'Shortfall' : 'Margin'} ${fmt(Math.abs(margin))} CFM.`,
        note: 'Compare the same measurement plane, air conditions and fan setting. Total flow alone cannot verify local velocity or the safety interlock.' };
    },
  },
  ductPowerStep: {
    product: 'duct-heaters', title: 'Air temperature rise per heater stage',
    button: 'Compare one stage with the target',
    fields: [
      ['flow', 'Actual inlet airflow (m³/h)', 600, positive, 1e7],
      ['rho', 'Inlet density (kg/m³)', 1.2, positive, 100],
      ['cp', 'Mean specific heat (kJ/kg·K)', 1.005, positive, 100],
      ['stage', 'One stage transferred to air (kW)', 3, positive, 1e6],
      ['rise', 'Desired air temperature rise (°C)', 8, positive, 3000],
    ],
    calculate({ flow, rho, cp, stage, rise }) {
      const capacity = flow * rho * cp / 3600;
      const step = stage / capacity;
      const target = capacity * rise;
      return { step, target,
        message: `One steady stage ≈ ${fmt(step)} °C rise. Target needs ≈ ${fmt(target)} kW transferred to air.`,
        note: 'Steady, mixed air at constant properties. Check minimum velocity, control response and independent high limits separately.' };
    },
  },
  irExposure: {
    product: 'infrared-heaters', title: 'Incident radiant energy at the workpiece',
    button: 'Compare edge and center exposure',
    fields: [
      ['center', 'Mean center irradiance (kW/m²)', 8, positive, 1e5],
      ['edge', 'Mean edge irradiance (kW/m²)', 5, 0, 1e5],
      ['time', 'Illuminated time per pass (s)', 6, positive, 86400],
    ],
    calculate({ center, edge, time }) {
      const middle = center * time;
      const side = edge * time;
      const ratio = edge * 100 / center;
      return { middle, side, ratio,
        message: `Center ≈ ${fmt(middle)} kJ/m². Edge ≈ ${fmt(side)} kJ/m². Edge receives ≈ ${fmt(ratio)}% of center exposure.`,
        note: 'Same illuminated time on both paths. Use time-averaged incident irradiance at the target. Absorption, part temperature and cure need separate verification.' };
    },
  },
};
