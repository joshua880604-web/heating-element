const fmt = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;
const milli = n => Math.round(n * 1000);

export const bathChecks = {
  titaniumLoad: {
    product: 'titanium-immersion-heaters',
    title: 'Titanium tube surface watt density',
    button: 'Compare active area and surface load',
    fields: [
      ['watts', 'Power over the active tubes (W)', 3000, 0.001, 1000000],
      ['diameter', 'Sheath outside diameter (mm)', 20, 0.001, 1000],
      ['length', 'Total developed heated length (mm)', 2400, 0.001, 1000000],
    ],
    calculate({ watts, diameter, length }) {
      const area = Math.PI * diameter * length / 100;
      const density = watts / area;
      const imperial = density * 6.4516;
      return { area, density, imperial,
        message: `Active area ≈ ${fmt(area)} cm². Average load ≈ ${fmt(density)} W/cm² or ${fmt(imperial)} W/in².`,
        note: 'Fully submerged round tubes of one diameter and uniform loading. Exclude cold ends. Verify the alloy, chemistry and permitted loading separately.' };
    },
  },
  ibcWithdrawal: {
    product: 'ibc-immersion-heaters',
    title: 'IBC liquid reserve during pump shutdown',
    button: 'Check volume after withdrawal stops',
    fields: [
      ['atStop', 'Liquid at stop command (L)', 540, 0.001, 100000],
      ['minimum', 'Volume at required minimum level (L)', 520, 0.001, 100000],
      ['flow', 'Withdrawal during delay (L/min)', 60, 0, 100000],
      ['delay', 'Delay at that flow (s)', 12, 0, 3600],
      ['extra', 'Additional loss after delay (L)', 3, 0, 100000],
    ],
    calculate({ atStop, minimum, flow, delay, extra }) {
      // Compare volumes before rounding. One litre is 60 million (mL/min × ms) units.
      const removedUnits = milli(flow) * milli(delay) + milli(extra) * 60000;
      const finalUnits = milli(atStop) * 60000 - removedUnits;
      if (finalUnits < 0) throw new RangeError('Withdrawal exceeds the available liquid. Check the rate, delay and additional loss.');
      const removed = removedUnits / 6e7;
      const remaining = finalUnits / 6e7;
      const margin = (finalUnits - milli(minimum) * 60000) / 6e7;
      const status = margin === 0 ? 'At minimum with no reserve.' : margin < 0
        ? `Below minimum by ${fmt(-margin)} L.` : `Reserve above minimum ≈ ${fmt(margin)} L.`;
      return { removed, remaining, margin,
        message: `Withdrawn ≈ ${fmt(removed)} L. Remaining ≈ ${fmt(remaining)} L. ${status}`,
        note: 'Constant withdrawal during delay, no refill. Use a calibrated volume at the specified minimum level. Confirm independent low-level cutoff and container suitability.' };
    },
  },
};
