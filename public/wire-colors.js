// Use the visible chart as the single source of codes. The pair is unordered.
export function identifyPair(rows, standard, first, second) {
  if (!first || !second) return 'Choose both insulated conductor colors in either order.';
  if (first === second) return 'These pairs use two different colors. Verify the conductor insulation and markings.';
  const matches = rows.filter(([type, code, plus, minus]) =>
    (!standard || code === standard) &&
    ((first === plus && second === minus) || (second === plus && first === minus)));
  if (!matches.length) return 'No match in the selected chart. Check the standard, cable grade and connector markings before wiring.';
  if (!standard || matches.length !== 1) {
    return 'Possible chart match: ' + matches.map(([type, code]) => code + ' Type ' + type).join(' or ') +
      '. Confirm the standard and cable designation before assigning polarity.';
  }
  const [type, code, plus, minus] = matches[0];
  return `${code} Type ${type} color pattern. Positive (+) ${plus}. Negative (−) ${minus}. Verify Type ${type} on the cable and input before connecting.`;
}

function setupColors(tool) {
  const rows = [...document.querySelectorAll('#thermocouple-wire-colors tbody tr')].flatMap(row => {
    const [type, usP, usN, iecP, iecN] = [...row.cells].map(cell => cell.textContent.trim());
    return [[type, 'US', usP, usN], [type, 'IEC', iecP, iecN]];
  });
  const [standard, first, second] = tool.querySelectorAll('select');
  const colors = [...new Set(rows.flatMap(row => row.slice(2)))].sort();
  for (const select of [first, second]) {
    select.add(new Option('Choose color', ''));
    for (const color of colors) select.add(new Option(color, color));
  }
  function update() {
    tool.querySelector('output').textContent = identifyPair(rows, standard.value, first.value, second.value);
  }
  tool.addEventListener('change', update);
  update();
  tool.hidden = false;
}

if (typeof document !== 'undefined') document.querySelectorAll('[data-wire-colors]').forEach(setupColors);
