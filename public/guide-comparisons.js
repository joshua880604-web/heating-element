// Shared by the static guide renderer and the progressively enhanced controls.
// Belimo, Resistance characteristics of passive temperature sensors, p. 1.
// Rows are [°C, NTC10k (10k2) Ω, NTC10k Precon (10k3) Ω]. Only common points.
export const ntcPairs = [
  [-40, 335670, 239800], [-30, 176680, 135200], [-20, 96970, 78910],
  [-10, 55300, 47540], [0, 32650, 29490], [10, 19900, 18790],
  [20, 12490, 12260], [25, 10000, 10000], [30, 8060, 8190],
  [40, 5320, 5590], [50, 3600, 3890], [60, 2490, 2760],
  [70, 1750, 1990], [80, 1260, 1460], [90, 920, 1080],
  [100, 680, 820], [110, 510, 620], [120, 390, 480],
  [130, 300, 380], [140, 230, 300], [150, 180, 240],
];

export const fahrenheit = c => c * 9 / 5 + 32;
export const ohms = r => r.toLocaleString('en-US');
const positive = v => Number.isFinite(v) && v > 0;

export function heaterCurrents(kw, volts, connection) {
  if (!positive(kw) || !positive(volts) || !['delta', 'wye'].includes(connection)) return null;
  const line = kw * 1000 / (Math.sqrt(3) * volts);
  const branch = connection === 'delta' ? line / Math.sqrt(3) : line;
  const branchVolts = connection === 'delta' ? volts : volts / Math.sqrt(3);
  return [line, branch, branchVolts].every(positive) ? { line, branch, branchVolts } : null;
}

// Comparison only. Both replacement tubes have the same diameter and total power.
export function activeLengthChange(original, replacement) {
  if (!positive(original) || !positive(replacement)) return null;
  const ratio = original / replacement;
  return positive(ratio) && positive(100 * ratio) ? (ratio - 1) * 100 : null;
}

function installChart(panel) {
  const temperature = panel.querySelector('[name=point]');
  const curve = panel.querySelector('[name=curve]');
  const rows = panel.querySelectorAll('tbody tr');
  const show = () => {
    const index = ntcPairs.findIndex(row => row[0] === Number(temperature.value));
    const [c, a, b] = ntcPairs[index];
    const first = curve.value === '10k2';
    const difference = Math.abs(a - b);
    const note = difference ? 'The curves differ by ' + ohms(difference) + ' Ω.'
      : 'Both curves match here. Check a second temperature.';
    panel.querySelector('output').textContent = curve.value + ' at ' + c + ' °C (' + fahrenheit(c) +
      ' °F) = ' + ohms(first ? a : b) + ' Ω. ' + note;
    rows.forEach((row, i) => {
      row.classList.toggle('is-point', i === index);
      for (const col of [2, 3]) {
        row.cells[col].classList.toggle('is-reading', i === index && col === (first ? 2 : 3));
      }
    });
  };
  panel.addEventListener('change', show);
  panel.querySelector('button').addEventListener('click', () => {
    document.body.classList.add('print-ntc');
    window.print();
  });
  window.addEventListener('afterprint', () => document.body.classList.remove('print-ntc'));
  show();
  panel.querySelector('[hidden]').hidden = false;
}

function format(v) {
  return (v !== 0 && Math.abs(v) < 0.01) || Math.abs(v) >= 1e6 ? v.toExponential(2) : v.toFixed(2);
}

function installComparison(panel) {
  const read = name => panel.querySelector('[name=' + name + ']').valueAsNumber;
  const connection = panel.querySelector('[name=connection]');
  const output = panel.querySelector('output');
  const render = () => {
    if (connection) {
      const result = heaterCurrents(read('kw'), read('volts'), connection.value);
      output.textContent = result
        ? 'Line current ' + format(result.line) + ' A · Branch current ' + format(result.branch) +
          ' A\nVoltage across each element ' + format(result.branchVolts) + ' V'
        : 'Enter positive, finite total kW and line-to-line volts.';
    } else {
      const change = activeLengthChange(read('original'), read('replacement'));
      output.textContent = change === null ? 'Enter two positive, finite heated lengths in millimeters.'
        : change === 0 ? 'Same average watt density at the same diameter and power.'
        : 'Average watt density is ' + format(Math.abs(change)) + '% ' +
          (change > 0 ? 'higher.' : 'lower.') + ' Verify local heat removal before substitution.';
    }
  };
  panel.addEventListener('input', render);
  render();
  panel.hidden = false;
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-ntc-pairs]').forEach(installChart);
  document.querySelectorAll('[data-heater-comparison]').forEach(installComparison);
}
