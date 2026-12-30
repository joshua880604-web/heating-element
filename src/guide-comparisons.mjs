import { ntcPairs, ohms, fahrenheit } from '../public/guide-comparisons.js';
import { referenceTable } from './reference-table.mjs';

const script = '<script type="module" src="/guide-comparisons.js"></script>';

function curveDetail() {
  // A linear, enlarged view keeps the divergence visible near the operating point.
  const rows = ntcPairs.filter(([t]) => t >= 20 && t <= 60);
  const x = t => 53 + (t - 20) * 11.25;
  const y = r => 278 - (r - 2000) * .019;
  const line = col => rows.map(row => x(row[0]) + ',' + y(row[col])).join(' ');
  return `<figure class="tc-figure">
    <svg viewBox="0 0 568 325" role="img" aria-label="At 25 degrees Celsius both sensors read 10 kilohms. Above 25 degrees the Precon 10k3 curve lies above 10k2 through 60 degrees.">
      <text x="9" y="26" font-weight="700">kΩ</text>
      <path d="M209 20h42" stroke="#0e657d" stroke-width="4"/><text x="260" y="26">10k2</text>
      <path d="M343 20h42" stroke="#b23c16" stroke-width="4" stroke-dasharray="8 4"/><text x="393" y="26">Precon 10k3</text>
      ${[2,4,6,8,10,12].map(k => `<path d="M53 ${y(k*1000)}H503" stroke="#d9e2e7"/>
        <text x="40" y="${y(k*1000)+6}" text-anchor="end">${k}</text>`).join('')}
      ${rows.map(([t]) => `<text x="${x(t)}" y="306" text-anchor="middle">${t}</text>`).join('')}
      <text x="554" y="306" text-anchor="end">°C</text>
      <polyline points="${line(1)}" stroke="#0e657d" stroke-width="4" fill="none"/>
      <polyline points="${line(2)}" stroke="#b23c16" stroke-width="3" stroke-dasharray="8 4" fill="none"/>
      ${rows.map(([t,a,b]) => `<circle cx="${x(t)}" cy="${y(a)}" r="5" fill="#0e657d"/>
        <rect x="${x(t)-3}" y="${y(b)-3}" width="6" height="6" fill="white" stroke="#b23c16" stroke-width="2"/>`).join('')}
      <path d="M114 117L154 60h18M391 234v-55l-20 -22" stroke="#536575" fill="none"/>
      <text x="180" y="66">10 kΩ at 25 °C</text>
      <text x="303" y="148">290 Ω apart at 50 °C</text>
    </svg>
    <figcaption>Detail from 20 to 60 °C. Lines connect published points for comparison. Use the controller’s table for intermediate temperatures.</figcaption>
  </figure>`;
}

export function ntcChart() {
  const table = [['°C', '°F', '10k2 (Ω)', '10k3 (Ω)'],
    ...ntcPairs.map(([c,a,b]) => [c, fahrenheit(c), ohms(a), ohms(b)])];
  return `<div data-ntc-pairs>
    <div class="tc-panel" hidden>
      <div class="form-grid">
        <label>Controller curve<select name="curve"><option value="10k2">10k2</option><option value="10k3">Precon 10k3</option></select></label>
        <label>Reference temperature<select name="point">${ntcPairs.map(([c]) =>
          `<option value="${c}"${c === 50 ? ' selected' : ''}>${c} °C / ${fahrenheit(c)} °F</option>`).join('')}</select></label>
      </div>
      <output class="calculator-result" aria-live="polite"></output>
      <div class="actions"><a class="button button-secondary" href="#ntc-table">View chart</a>
        <button class="button button-secondary" type="button">Print table</button></div>
    </div>
    ${curveDetail()}
    <div id="ntc-table">
      <h3>10K thermistor resistance chart · °C and °F</h3>
      <p>From <a href="https://www.belimo.com/mam/global/technical-documentation/resistance_characteristic/belimo_resistance-characteristics_en-us.pdf">Belimo, Resistance characteristics of passive temperature sensors</a>, p. 1. Columns NTC10k (10k2) and NTC10k Precon (10k3). Nominal values only. Verify the specified curve, tolerance and probe limits before use.</p>
      ${referenceTable(table, '10K NTC resistance in ohms at shared Belimo reference temperatures')}
    </div>
  </div>${script}`;
}

const numberField = (label, name, value) => `<label>${label}<input type="number" step="any" inputmode="decimal" name="${name}" value="${value}" required></label>`;

export function lineAndBranch() {
  return `<div class="tc-panel" data-heater-comparison hidden>
    <div class="form-grid">
      ${numberField('Total three-phase power (kW)', 'kw', 18)}
      ${numberField('Line-to-line voltage (V RMS)', 'volts', 480)}
      <label class="full">Rated connection<select name="connection">
        <option value="delta">Delta (Δ)</option><option value="wye">Wye / star (Y)</option>
      </select></label>
    </div>
    <output class="calculator-result" aria-live="polite"></output>
  </div>${script}`;
}

export function heatedLength() {
  return `<div class="tc-panel" data-heater-comparison hidden>
    <div class="form-grid">
      ${numberField('Original heated length (mm)', 'original', 100)}
      ${numberField('Proposed heated length (mm)', 'replacement', 80)}
    </div>
    <output class="calculator-result" aria-live="polite"></output>
  </div>${script}`;
}
