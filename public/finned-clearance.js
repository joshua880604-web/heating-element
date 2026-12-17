// Work in micrometers so exact contact stays distinct from a small gap. The upper bound is an input guard,
// independent of manufacturing limits.
function micrometers(value, allowZero = false) {
  if (!/^(?:\d+|\d*\.\d{1,3})$/.test(value) || Number(value) < (allowZero ? 0 : 0.001) || Number(value) > 1_000_000) {
    throw new RangeError('Enter positive dimensions and a nonnegative offset up to 1,000,000 mm with at most three decimal places.');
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

function enableCalculator(form) {
  const output = form.querySelector('output');
  const quote = form.querySelector('a');
  const base = quote.href;
  function clear() {
    quote.hidden = true;
    quote.href = base;
    output.textContent = '';
  }
  form.addEventListener('input', clear);
  form.addEventListener('submit', event => {
    event.preventDefault();
    clear();
    const { spacing, diameter, opening, offset } = Object.fromEntries(new FormData(form));
    try {
      const geometry = finClearance(spacing, diameter, opening);
      const { near, far } = edgeGaps(geometry.remaining, offset ?? 0);
      const result = describe(geometry) + ` Side gaps = ${near} and ${far} mm.` +
        (near < 0 ? ' Negative gap indicates interference.' : near === 0 ? ' Contact at the opening.' : '');
      output.textContent = result;
      const estimate = `Please review this nominal two-leg fin clearance check. Center spacing ${spacing} mm, fin OD ${diameter} mm, opening width ${opening} mm, offset ${offset ?? 0} mm. ${result} Full installation and removal clearance still needs verification.`;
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
