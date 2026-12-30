import { referenceMillivolts } from './thermocouple-reference.js';

export const chartX = t => 66 + (t + 300) * 552 / 1700;
export const chartY = mv => 273 - (mv + 10) * 222 / 70;
const format = value => Number(value.toFixed(6));

export function chartPoint(value, unit) {
  const c = unit === 'f' ? (value - 32) * 5 / 9 : value;
  const mv = referenceMillivolts('K', c);
  if (!Number.isFinite(value) || !Number.isFinite(mv)) return null;
  const nearest = Math.round(c);
  const label = `Type K at ${format(c)} °C (${format(c * 9 / 5 + 32)} °F) ≈ ${mv.toFixed(3)} mV with a 0 °C reference.`;
  return { c, mv, nearest, label };
}

function installChart(panel) {
  const form = panel.querySelector('form');
  const { tip, unit } = form.elements;
  const output = form.querySelector('output');
  const status = form.querySelector('[role="status"]');
  const copy = form.querySelector('[data-copy-mv]');
  const marker = panel.querySelector('[data-chart-marker]');
  const table = document.getElementById('type-k-millivolt-chart-dataset');
  const rows = table.querySelectorAll('tbody tr');
  let highlight;
  let current;
  function update() {
    highlight?.classList.remove('tc-selected');
    status.textContent = '';
    current = chartPoint(tip.valueAsNumber, unit.value);
    marker.style.display = current ? '' : 'none';
    copy.disabled = !current;
    tip.setCustomValidity(current ? '' : unit.value === 'f'
      ? 'Enter a value from −454 to 2501.6 °F.' : 'Enter a value from −270 to 1372 °C.');
    if (!current) {
      output.textContent = tip.validationMessage;
      return;
    }
    const { c, mv, nearest, label } = current;
    marker.setAttribute('transform', `translate(${chartX(c)},${chartY(mv)})`);
    marker.querySelector('path').setAttribute('d', 'M0 0V' + (chartY(-10) - chartY(mv)));
    output.textContent = label + (Math.abs(c - nearest) > 1e-8 ? ` Nearest whole-degree row: ${nearest} °C.` : '');
  }
  tip.addEventListener('input', update);
  unit.addEventListener('change', () => {
    const value = tip.valueAsNumber;
    if (Number.isFinite(value)) tip.value = format(unit.value === 'c' ? (value - 32) * 5 / 9 : value * 9 / 5 + 32);
    update();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    update();
    if (!current) return;
    highlight = rows[current.nearest + 270];
    highlight.closest('details').open = true;
    highlight.classList.add('tc-selected');
    const scroller = highlight.closest('.reference-table');
    scroller.scrollTop += highlight.getBoundingClientRect().top - scroller.getBoundingClientRect().top - scroller.clientHeight / 2;
    scroller.focus({ preventScroll: true });
    scroller.scrollIntoView({ block: 'center' });
  });
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(current.label);
      status.textContent = 'Result copied.';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(output);
      status.textContent = 'Copy the selected result with your device’s copy command.';
    }
  });
  form.hidden = false;
  update();
}

if (typeof document !== 'undefined') installChart(document.querySelector('[data-k-chart]'));
