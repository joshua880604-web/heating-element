// Work in micrometers so exact contact stays distinct from a small gap. The upper bound is an input guard,
// independent of manufacturing limits.
function micrometers(value, allowZero = false) {
  if (!/^(?:\d+|\d*\.\d{1,3})$/.test(value) || Number(value) < (allowZero ? 0 : 0.001) || Number(value) > 1_000_000) {
    throw new RangeError('Enter positive dimensions and nonnegative offset and side allowance up to 1,000,000 mm with at most three decimal places.');
  }
  return Math.round(Number(value) * 1000);
}

export function finClearance(spacing, diameter, opening) {
  const [c, d, w] = [spacing, diameter, opening].map(value => micrometers(value));
  return { gap: (c - d) / 1000, span: (c + d) / 1000, remaining: (w - c - d) / 1000 };
}

export function edgeGaps(remaining, offset) {
  const half = Math.round(remaining * 1000) / 2000;
  const shift = micrometers(offset, true) / 1000;
  return { near: Math.round((half - shift) * 2000) / 2000, far: Math.round((half + shift) * 2000) / 2000 };
}

function describe({ gap, span, remaining }) {
  const between = gap < 0 ? `Fin envelopes overlap by ${-gap} mm.`
    : gap === 0 ? 'Fin envelopes touch.' : `Gap between fins is ${gap} mm.`;
  const width = remaining < 0 ? `Span exceeds the opening by ${-remaining} mm.`
    : remaining === 0 ? 'No width remains for clearance.' : `Total spare width is ${remaining} mm across both sides.`;
  return `${between} Outside span is ${span} mm. ${width}`;
}

// Check the opening and inter-leg dimensions separately. A large opening
// does not make a fin OD greater than the leg spacing feasible.
export function openingCheck({ spacing, diameter, opening, offset = 0, clearance = 0 }) {
  const geometry = finClearance(spacing, diameter, opening);
  const { near, far } = edgeGaps(geometry.remaining, offset);
  const allowance = 2 * (micrometers(offset, true) + micrometers(clearance, true));
  const requiredMicrons = micrometers(spacing) + micrometers(diameter) + allowance;
  const required = requiredMicrons / 1000;
  const limit = (micrometers(opening) - micrometers(spacing) - allowance) / 1000;
  const margin = (micrometers(opening) - requiredMicrons) / 2000;
  const fit = margin < 0 ? `Near side short by ${-margin} mm.`
    : margin === 0 ? 'Exactly at the side allowance.' : `Near side has ${margin} mm extra.`;
  const upper = limit <= 0 ? 'No positive fin diameter meets this opening allowance.'
    : `Opening alone allows up to ${limit} mm fin OD. Check leg spacing separately.`;
  const message = describe(geometry) + ` Side gaps = ${near} and ${far} mm.` +
    (near < 0 ? ' Negative gap indicates interference.' : near === 0 ? ' Contact at the opening.' : '') +
    ` ${fit} Minimum opening = ${required} mm. ${upper}`;
  return { ...geometry, near, far, margin, required, limit, message };
}

function enableCalculator(form) {
  const output = form.querySelector('output');
  const quote = form.querySelector('a');
  const base = quote.href;
  const guidance = form.querySelector('.sizing-note');
  function clear() {
    quote.hidden = true;
    quote.href = base;
    output.textContent = '';
    if (guidance) guidance.hidden = true;
  }
  form.addEventListener('input', clear);
  form.addEventListener('reset', clear);
  form.addEventListener('submit', event => {
    event.preventDefault();
    clear();
    const values = Object.fromEntries(new FormData(form));
    try {
      const { spacing, diameter, opening, offset = 0, clearance = 0 } = values;
      const { message } = openingCheck(values);
      const example = [...form.querySelectorAll('input')].every(el => el.valueAsNumber === Number(el.defaultValue));
      const note = (example ? 'Example inputs unchanged. Confirm before ordering. ' : '') +
        'Verify the full withdrawal path, including bends and brackets. Send the end view, pitch, minimum airflow, inlet temperature and electrical ratings.';
      output.textContent = message;
      if (guidance) {
        guidance.textContent = note;
        guidance.hidden = false;
      }
      const estimate = `Two-leg fin check. Centers ${spacing} mm, fin OD ${diameter} mm, opening ${opening} mm, offset ${offset} mm, required gap per side ${clearance} mm. ${message} ${note}`;
      quote.href = base + '#' + new URLSearchParams({ estimate });
      quote.hidden = false;
    } catch (error) {
      output.textContent = error.message;
    }
  });
  form.hidden = false;
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-fin-clearance]').forEach(enableCalculator);
}
