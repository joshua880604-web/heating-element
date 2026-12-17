// Compare in integer micrometers so equal limits remain equal at the boundary.
function micrometers(value, min) {
  const n = Number(value);
  if (!/^-?(?:\d+|\d*\.\d{1,3})$/.test(value) || n < min || n > 1_000_000) {
    throw new RangeError('Check the dimension limits and enter up to three decimal places in mm.');
  }
  return Math.round(n * 1000);
}

export function projection({ tip, wall, tipTol, wallTol, low, high }) {
  const i = micrometers(tip, 0.001);
  const b = micrometers(wall, 0);
  const ti = micrometers(tipTol, 0);
  const tb = micrometers(wallTol, 0);
  const lower = micrometers(low, -1_000_000);
  const upper = micrometers(high, -1_000_000);
  if (lower > upper) throw new RangeError('Minimum projection cannot exceed maximum projection.');
  if (ti > i || tb > b) throw new RangeError('A tolerance cannot exceed its reference length.');
  const center = i - b;
  const min = center - ti - tb;
  const max = center + ti + tb;
  return {
    nominal: center / 1000, minimum: min / 1000, maximum: max / 1000,
    short: Math.max(0, lower - min) / 1000, excess: Math.max(0, max - upper) / 1000,
  };
}

// Solve low ≤ I − B ≤ high at both tolerance extremes.
export function nominalTipWindow({ wall, tipTol, wallTol, low, high }) {
  const b = micrometers(wall, 0);
  const tol = micrometers(tipTol, 0) + micrometers(wallTol, 0);
  const min = micrometers(low, -1_000_000) + b + tol;
  const max = micrometers(high, -1_000_000) + b - tol;
  return min > max ? null : { min: min / 1000, max: max / 1000 };
}

function enableProjection(form) {
  const output = form.querySelector('output');
  const quote = form.querySelector('a');
  const base = quote.href;
  function clear() {
    output.textContent = '';
    quote.hidden = true;
    quote.href = base;
  }
  form.addEventListener('input', clear);
  form.addEventListener('submit', event => {
    event.preventDefault();
    clear();
    const values = Object.fromEntries(new FormData(form));
    try {
      const { nominal, minimum, maximum, short, excess } = projection(values);
      const lines = [`Nominal projection is ${nominal} mm. Worst-case range is ${minimum} to ${maximum} mm.`];
      if (short) lines.push(`The minimum falls short by ${short} mm.`);
      if (excess) lines.push(`The maximum exceeds the limit by ${excess} mm.`);
      if (!short && !excess) lines.push('The entire interval is within the stated axial limits.');
      const window = nominalTipWindow(values);
      if (!window) lines.push('The tolerance spread exceeds the window. Changing nominal length alone cannot solve this.');
      else if (window.max <= 0 || window.max < Number(values.tipTol)) lines.push('No physical probe length fits these dimensions.');
      else lines.push(`Axial bounds for nominal I at these tolerances: ${window.min} to ${window.max} mm. Verify usable probe length separately.`);
      output.textContent = lines.join(' ');
      const { tip, tipTol, wall, wallTol, low, high } = values;
      const estimate = `Please review the installed tip position. Reference to tip I = ${tip} ± ${tipTol} mm, reference to inner wall B = ${wall} ± ${wallTol} mm. Required projection is ${low} to ${high} mm. ${output.textContent} Check the mating port and probe drawing before confirming fit.`;
      quote.href = base + '#' + new URLSearchParams({ estimate });
      quote.hidden = false;
    } catch (error) {
      output.textContent = error.message;
    }
  });
  form.hidden = false;
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-projection-check]').forEach(enableProjection);
}
