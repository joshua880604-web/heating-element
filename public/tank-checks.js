const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 7 }).format;
const milli = n => Math.round(n * 1000);

export const tankChecks = {
  hydraulicDraw: {
    product: 'hydraulic-tank-immersion-heaters',
    title: 'Hydraulic reservoir drawdown during cylinder extension',
    button: 'Check oil cover at extension',
    fields: [
      ['rod', 'Rod diameter (mm)', 50, 0.001, 2000],
      ['stroke', 'Combined extension of equal rods (mm)', 2000, 0, 1000000],
      ['area', 'Reservoir free surface area (m²)', 0.25, 0.001, 10000],
      ['cover', 'Initial oil above highest active point (mm)', 40, 0, 100000],
      ['required', 'Specified minimum cover (mm)', 25, 0.001, 100000],
    ],
    calculate({ rod, stroke, area, cover, required }) {
      const litres = Math.PI * (rod / 2) ** 2 * stroke / 1e6;
      const drop = litres / area;
      const remaining = cover - drop;
      const margin = (milli(cover) - milli(required)) / 1000 - drop;
      return { litres, drop, remaining, margin,
        message: `Net withdrawal ≈ ${fmt(litres)} L. Level drop ≈ ${fmt(drop)} mm. ${remaining < 0 ? 'Exposed height' : 'Remaining cover'} ≈ ${fmt(Math.abs(remaining))} mm. Cover margin ≈ ${fmt(margin)} mm.`,
        note: 'Double-acting single-rod cylinders returning to the same tank. Constant area and no other volume changes. Negative margin means insufficient cover. Verify actual level and interlocks.' };
    },
  },
  bayonetGap: {
    product: 'bayonet-tank-heaters',
    title: 'Bayonet insert and closed sleeve tip clearance',
    button: 'Check worst-case tip clearance',
    fields: [
      ['depth', 'Nominal usable sleeve depth (mm)', 900, 0.001, 100000],
      ['minus', 'Maximum reduction in depth (mm)', 2, 0, 100000],
      ['reach', 'Nominal seated insert reach (mm)', 895, 0.001, 100000],
      ['plus', 'Maximum increase in reach (mm)', 2, 0, 100000],
      ['growth', 'Insert growth minus sleeve growth (mm)', 3, -10000, 10000],
      ['required', 'Required hot tip gap (mm)', 1, 0, 100000],
    ],
    calculate({ depth, minus, reach, plus, growth, required }) {
      if (minus >= depth) throw new RangeError('Depth reduction must leave a positive usable sleeve depth.');
      const cold = milli(depth) - milli(minus) - milli(reach) - milli(plus);
      const hot = cold - milli(growth);
      const margin = (hot - milli(required)) / 1000;
      const gap = n => n < 0 ? `${-n / 1000} mm interference` : n === 0 ? 'tip contact' : `${n / 1000} mm gap`;
      return { cold: cold / 1000, hot: hot / 1000, margin,
        message: `Cold limit — ${gap(cold)}. Hot limit — ${gap(hot)}. Margin against required hot gap = ${margin} mm.`,
        note: 'Use one seating datum and signed differential growth. Check the full thermal cycle, cold fit, radial clearance and withdrawal space separately.' };
    },
  },
};
