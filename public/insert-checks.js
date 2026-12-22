const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 8 }).format;
const milli = value => Math.round(value * 1000);
const temperature = (key, label, value) => [key, label + ' (°C)', value, -273.15, 3000];
const length = (key, label, value, min = 0) => [key, label + ' (mm)', value, min, 10000];

export const insertChecks = {
  terminationPeaks: {
    product: 'high-temperature-cartridge-heaters', title: 'Cartridge temperature margins through shutdown',
    button: 'Check all three peaks',
    fields: [
      temperature('sheath', 'Peak sheath temperature', 655),
      temperature('sheathLimit', 'Sheath limit', 700),
      temperature('splice', 'Peak splice sleeve temperature', 208),
      temperature('spliceLimit', 'Splice sleeve limit', 200),
      temperature('lead', 'Peak lead insulation temperature', 219),
      temperature('leadLimit', 'Lead insulation limit', 250),
    ],
    calculate({ sheath, sheathLimit, splice, spliceLimit, lead, leadLimit }) {
      const sheathMargin = (milli(sheathLimit) - milli(sheath)) / 1000;
      const spliceMargin = (milli(spliceLimit) - milli(splice)) / 1000;
      const leadMargin = (milli(leadLimit) - milli(lead)) / 1000;
      const smallest = Math.min(sheathMargin, spliceMargin, leadMargin);
      const status = smallest < 0 ? 'Limit exceeded.' : smallest === 0 ? 'At limit.' : 'Below entered limits.';
      return { sheathMargin, spliceMargin, leadMargin, smallest,
        message: `${status} Sheath margin ${fmt(sheathMargin)} K, splice sleeve ${fmt(spliceMargin)} K, lead insulation ${fmt(leadMargin)} K.`,
        note: 'Each margin uses its own peak and approved limit. Include measurement uncertainty and required reserves in the review.' };
    },
  },
  activeLengthNeeded: {
    product: 'low-density-cartridge-heaters', title: 'Minimum active length for a low-density cartridge',
    button: 'Check the available span',
    fields: [
      ['watts', 'Maximum full-on power (W)', 150, 0.001, 100000],
      ['diameter', 'Minimum actual sheath OD (mm)', 10, 0.001, 500],
      ['ceiling', 'Approved average surface load (W/cm²)', 5, 0.001, 1000],
      length('body', 'Minimum sheath length', 100, 0.001),
      length('inactive', 'Maximum total inactive length', 20),
    ],
    calculate({ watts, diameter, ceiling, body, inactive }) {
      const available = (milli(body) - milli(inactive)) / 1000;
      if (available <= 0) throw new RangeError('Inactive length must be less than sheath length.');
      const perMm = Math.PI * diameter * ceiling / 100;
      const required = watts / perMm;
      const capacity = available * perMm;
      const status = watts > capacity ? 'Exceeds entered load.' : 'Within entered load.';
      return { required, available, capacity,
        message: `${status} Need ≈ ${fmt(required)} mm active (${fmt(Math.ceil(required))} mm rounded up). Available ${fmt(available)} mm, equivalent to ≈ ${fmt(capacity)} W at the limit.`,
        note: 'Uniform cylindrical active surface with full support. Confirm actual winding distribution, bore fit and allowable load at operating temperature.' };
    },
  },
  withdrawalSpace: {
    product: 'split-sheath-cartridge-heaters', title: 'Straight withdrawal space for a split-sheath cartridge',
    button: 'Check axial access',
    fields: [
      length('space', 'Tool face to obstruction', 160),
      length('depth', 'Installed face-to-tip depth', 120, 0.001),
      length('projection', 'Rigid projection beyond face', 15),
      length('grip', 'Extra grip or tool reach beyond projection', 30),
      length('release', 'Required tip clearance past face', 5),
    ],
    calculate({ space, depth, projection, grip, release }) {
      const required = [depth, projection, grip, release].reduce((sum, n) => sum + milli(n), 0);
      const margin = (milli(space) - required) / 1000;
      const status = margin < 0 ? `Shortfall ${fmt(-margin)} mm.` : margin === 0 ? 'No spare clearance.' : `Spare clearance ${fmt(margin)} mm.`;
      return { required: required / 1000, margin,
        message: `Straight withdrawal needs ${fmt(required / 1000)} mm. ${status}`,
        note: 'Assumes a fixed assembly moving axially. Also check service tool stroke, side access, wiring and the approved removal method.' };
    },
  },
  junctionWindow: {
    product: 'cartridge-heaters-with-thermocouple', title: 'Installed thermocouple junction depth range',
    button: 'Compare the sensing zone',
    fields: [
      length('depthMin', 'Minimum installed end disc depth', 99.5, 0.001),
      length('depthMax', 'Maximum installed end disc depth', 100.5, 0.001),
      length('backMin', 'Minimum junction setback', 3),
      length('backMax', 'Maximum junction setback', 3.35),
      length('start', 'Target zone start from tool face', 96.5),
      length('end', 'Target zone end from tool face', 98),
    ],
    calculate({ depthMin, depthMax, backMin, backMax, start, end }) {
      if (depthMin > depthMax || backMin > backMax || start > end) throw new RangeError('Enter each range from low to high.');
      if (backMax > depthMin) throw new RangeError('Junction may lie outside the tool. Check the setback and installed depth.');
      const near = milli(depthMin) - milli(backMax);
      const far = milli(depthMax) - milli(backMin);
      const shallow = Math.max(0, milli(start) - near);
      const deep = Math.max(0, far - milli(end));
      const status = far < milli(start) || near > milli(end) ? 'Outside target.' : shallow || deep ? 'Partial overlap.' : 'Inside target.';
      return { near: near / 1000, far: far / 1000, shallow: shallow / 1000, deep: deep / 1000,
        message: `${status} Junction depth ${fmt(near / 1000)}–${fmt(far / 1000)} mm.${shallow ? ` Up to ${fmt(shallow / 1000)} mm too shallow.` : ''}${deep ? ` Up to ${fmt(deep / 1000)} mm too deep.` : ''}`,
        note: 'Worst-case independent limits, measured inward from the same tool face. Position alone cannot establish temperature accuracy or response time.' };
    },
  },
};
