// IEC 60751 nominal Pt100 curve. Keep full precision until display.
export function pt100Ohms(t) {
  if (!Number.isFinite(t) || t < -200 || t > 850) throw new RangeError('Temperature outside the nominal Pt100 curve.');
  const correction = t < 0 ? -4.183e-12 * (t - 100) * t ** 3 : 0;
  return 100 * (1 + 3.9083e-3 * t - 5.775e-7 * t ** 2 + correction);
}

export function pt100Degrees(r) {
  if (!Number.isFinite(r) || r < pt100Ohms(-200) || r > pt100Ohms(850)) {
    throw new RangeError('Resistance outside the nominal Pt100 curve. Check the element and lead resistance.');
  }
  let lo = -200, hi = 850;
  for (let i = 0; i < 52; i++) {
    const mid = (lo + hi) / 2;
    if (pt100Ohms(mid) < r) lo = mid;
    else hi = mid;
  }
  return (hi + lo) / 2;
}

// Remove floating point noise at half-milliohm boundaries before rounding.
const fixed = n => Math.sign(n) * Math.round(Number((Math.abs(n) * 1000).toFixed(9))) / 1000;
const curveNote = 'Nominal IEC 60751 element only. Verify the rated range of the actual assembly.';
export const rtdChecks = {
  pt100Forward: {
    product: 'rtd', title: 'Pt100 temperature to resistance', button: 'Calculate resistance',
    fields: [['temperature', 'Element temperature (°C)', 100, -200, 850]],
    calculate({ temperature }) {
      const resistance = pt100Ohms(temperature);
      return { resistance, message: `Nominal element resistance ≈ ${fixed(resistance)} Ω.`, note: curveNote };
    },
  },
  pt100Inverse: {
    product: 'rtd', title: 'Pt100 resistance to temperature', button: 'Calculate temperature',
    fields: [['reading', 'Measured resistance (Ω)', 140.51, 0, 10000],
      ['loop', 'Known uncompensated series resistance to subtract (Ω)', 2, 0, 1000]],
    calculate({ reading, loop }) {
      const element = fixed(reading - loop);
      // The printed chart rounds the lower endpoint to 18.52 Ω.
      const roundedEndpoint = element === 18.52;
      const temperature = roundedEndpoint ? -200 : pt100Degrees(element);
      return { element, temperature, message: `Element = ${element} Ω. Nominal temperature ≈ ${fixed(temperature)} °C.`, note: roundedEndpoint ? "Rounded lower endpoint of the nominal curve." : curveNote };
    },
  },
  pt100Leads: {
    product: 'rtd', title: 'Two-wire Pt100 lead error', button: 'Estimate indicated temperature',
    fields: [['temperature', 'Actual element temperature (°C)', 100, -200, 850],
      ['outbound', 'Outgoing path including contacts (Ω)', 1, 0, 100],
      ['returning', 'Return path including contacts (Ω)', 1, 0, 100]],
    calculate({ temperature, outbound, returning }) {
      const loop = fixed(outbound + returning);
      const indicated = pt100Degrees(pt100Ohms(temperature) + loop);
      const error = indicated - temperature;
      return { loop, indicated, error, message: `Added resistance = ${loop} Ω. Indication ≈ ${fixed(indicated)} °C. Lead error ≈ +${fixed(error)} °C.`,
        note: 'Uncompensated two-wire input only. Excludes sensor tolerance, self-heating and reader error.' };
    },
  },
  pt100Pairs: {
    product: 'rtd', title: 'Three-wire RTD pair readings', button: 'Compare measured paths',
    fields: [['same', 'A1 to A2 (Ω)', 1.2, 0, 1000],
      ['first', 'A1 to B (Ω)', 110.9, 0.001, 1000],
      ['second', 'A2 to B (Ω)', 110.9, 0.001, 1000]],
    calculate({ same, first, second }) {
      const difference = Math.round((first - second) * 1000);
      const sum = Math.round(same * 1000);
      if (Math.abs(difference) > sum || Math.round((first + second) * 1000) <= sum) {
        throw new RangeError('Inconsistent readings for a stable passive probe. Recheck pair labels, contacts and temperature.');
      }
      const a1 = (sum + difference) / 2000, a2 = (sum - difference) / 2000;
      const shared = Math.round((first + second - same) * 1000) / 2000;
      return { a1, a2, shared, message: `A1 path = ${a1} Ω. A2 path = ${a2} Ω. Element plus B path = ${shared} Ω.`,
        note: 'Assumes stable series paths and corrected meter leads. B resistance cannot be separated from the element by these readings alone.' };
    },
  },
  wellProjection: {
    product: 'thermowells', title: 'Thermowell insertion and pipe clearance', button: 'Check tip position',
    fields: [['reach', 'Mounting face to outside tip (mm)', 150, 0.001, 100000],
      ['wall', 'Same face to near inner wall (mm)', 40, 0, 100000],
      ['bore', 'Actual pipe inside diameter (mm)', 250, 0.001, 100000]],
    calculate({ reach, wall, bore }) {
      const projection = fixed(reach - wall);
      const clearance = fixed(bore - projection);
      const position = projection < 0 ? 'Tip recessed.' : projection === 0 ? 'Flush with near wall.' :
        clearance < 0 ? 'Interference with opposite wall.' : clearance === 0 ? 'Touches opposite wall.' : 'Tip inside pipe.';
      return { projection, clearance, message: `Projection = ${projection} mm. Signed far wall clearance = ${clearance} mm. ${position}`,
        note: 'Radial installation through the pipe centerline only. Check flow loading, pressure rating and tolerances separately.' };
    },
  },
};
