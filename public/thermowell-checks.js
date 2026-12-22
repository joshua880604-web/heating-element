// All fits are compared in integer micrometres, including equality at a limit.
const um = mm => Math.round(mm * 1000);
const length = (name, label, value, min = 0.001) => [name, label + ' (mm)', value, min, 100000];
const format = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 6 }).format;

function bulkVelocity(flow, id) {
  const area = Math.PI * (id / 2000) ** 2;
  return flow / 3600 / area;
}

function headroom(value) {
  if (value === 0) return 'at the limit';
  return value < 0 ? `short by ${-value} mm` : `${value} mm remaining`;
}

export const thermowellChecks = {
  wellFlowCases: {
    product: 'thermowells', title: 'Thermowell flow review for two pipe conditions',
    button: 'Compare bulk velocities',
    fields: [
      ['flowA', 'Original actual flow (m³/h)', 60, 0, 1e7],
      length('idA', 'Original pipe inside diameter', 100),
      ['flowB', 'Revised actual flow (m³/h)', 60, 0, 1e7],
      length('idB', 'Revised pipe inside diameter', 80),
    ],
    calculate({flowA, idA, flowB, idB}) {
      const original = bulkVelocity(flowA, idA);
      const revised = bulkVelocity(flowB, idB);
      const change = original === 0 ? null : (revised / original - 1) * 100;
      const comparison = change === null ? 'No percentage change from zero flow.' :
        `Velocity change ≈ ${format(change)}%.`;
      return { original, revised, change,
        message: `Original ≈ ${format(original)} m/s. Revised ≈ ${format(revised)} m/s. ${comparison}`,
        note: 'Full circular pipe, actual flow at each line condition. Bulk velocity only. A separate mechanical review is required for the installed well.' };
    },
  },
  threadedBoreFit: {
    product: 'threaded-thermowells', title: 'Threaded thermowell bore and probe clearance limits',
    button: 'Check both fit limits',
    fields: [
      length('minBore', 'Minimum finished bore diameter', 6.55),
      length('maxBore', 'Maximum finished bore diameter', 6.65),
      length('minProbe', 'Minimum probe diameter', 5.95),
      length('maxProbe', 'Maximum probe diameter', 6.05),
    ],
    calculate({minBore, maxBore, minProbe, maxProbe}) {
      if (minBore > maxBore || minProbe > maxProbe) throw new RangeError('Check the lower and upper limits of each diameter.');
      const min = (um(minBore) - um(maxProbe)) / 1000;
      const max = (um(maxBore) - um(minProbe)) / 1000;
      const fit = max < 0 ? 'Interference throughout the range.' :
        min < 0 ? 'Interference is possible.' :
        min === 0 ? 'Zero clearance is possible.' : 'Positive diametral clearance throughout.';
      return { min, max,
        message: `Diametral clearance = ${min} to ${max} mm. ${fit}`,
        note: 'Independent dimensional extremes at one temperature. Check straightness, usable depth, tip contact and the specified fit separately.' };
    },
  },
  sanitaryBranch: {
    product: 'sanitary-thermowells', title: 'Sanitary branch length and annular space',
    button: 'Compare branch dimensions',
    fields: [
      length('branch', 'Branch inside diameter Dt', 22),
      length('stem', 'Stem outside diameter dt in branch', 10),
      length('depth', 'Branch length Lt in the cited drawing', 15, 0),
    ],
    calculate({branch, stem, depth}) {
      const difference = um(branch) - um(stem);
      if (difference <= 0) throw new RangeError('Branch inside diameter must exceed stem outside diameter.');
      const first = (difference - um(depth)) / 1000;
      const second = (2 * difference - um(depth)) / 1000;
      return { difference: difference / 1000, first, second,
        message: `Dt − dt = ${difference / 1000} mm. EHEDG example: ${headroom(first)}. 3-A example: ${headroom(second)}.`,
        note: 'Geometry comparison from Endress+Hauser SD03119T, p. 5, Fig. 1 only. Confirm the applicable installation requirements and validate cleaning separately.' };
    },
  },
};
