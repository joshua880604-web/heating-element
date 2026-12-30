import { referenceMillivolts } from '../public/thermocouple-reference.js';
import { chartX as x, chartY as y } from '../public/type-k-lookup.js';

// The curve and text remain available with scripting disabled. The marker is
// positioned in the same axis bounds by the interactive lookup.
function typeKCurve() {
  const point = t => [x(t), y(referenceMillivolts('K', t))].map(n => n.toFixed(2)).join(',');
  const points = [];
  for (let t = -270; t < 1372; t += 2) points.push(point(t));
  points.push(point(1372));
  return `<figure class="tc-figure">
    <svg viewBox="0 0 660 333" role="img" aria-label="Type K reference curve from minus 270 to 1372 degrees Celsius. The slope is shallow at the cold end.">
      <text x="18" y="29" font-weight="700">Output (mV)</text>
      <text x="638" y="29" text-anchor="end" fill="#536575">Reference 0 °C</text>
      <rect x="66" y="51" width="${x(0)-66}" height="222" fill="#e1eff8"/>
      ${[-10, 0, 20, 40, 60].map(mv => `<path d="M66 ${y(mv)}H618" stroke="${mv === 0 ? '#718697' : '#d4dfe7'}"/>
        <text x="55" y="${y(mv)+6}" text-anchor="end">${mv}</text>`).join('')}
      ${[-270, 0, 400, 800, 1200, 1372].map(t => `<path d="M${x(t)} 51V277" stroke="${t === 0 ? '#718697' : '#d4dfe7'}"/>
        <text x="${x(t)}" y="298" text-anchor="middle"${t === 1200 ? ' class="tc-intermediate-tick"' : ''}>${t}</text>`).join('')}
      <polyline fill="none" stroke="#12637b" stroke-width="4" stroke-linejoin="round" points="${points.join(' ')}"/>
      <g data-chart-marker transform="translate(${point(260)})">
        <path data-chart-line d="M0 0V${273-y(referenceMillivolts('K',260))}" stroke="#b4411b" stroke-dasharray="5 4" stroke-width="2"/>
        <circle r="8" fill="#c9481e" stroke="white" stroke-width="3"/>
      </g>
      <text x="342" y="325" text-anchor="middle" font-weight="700">Tip temperature (°C)</text>
    </svg>
    <figcaption>Type K temperature vs. voltage, NIST ITS-90. Blue shading marks temperatures below 0 °C.</figcaption>
  </figure>`;
}

export function seebeckDemo() {
  return `<div class="tc-panel" data-seebeck>
    <figure class="tc-figure">
      <svg viewBox="0 0 652 265" role="img" aria-label="Type K measuring junction connected by two different alloys to a pair of isothermal copper terminals and a millivoltmeter.">
        <rect x="4" y="8" width="154" height="239" rx="14" fill="#ffe7d6"/>
        <rect x="323" y="8" width="156" height="239" rx="14" fill="#dceef4"/>
        <g text-anchor="middle" font-weight="700" font-size="20">
          <text x="81" y="42">Sensing tip</text>
          <text x="401" y="42">Reference</text>
          <text x="81" y="74" fill="#a93917" data-hot-label>100 °C</text>
          <text x="401" y="74" fill="#165d71" data-ref-label>25 °C</text>
        </g>
        <g fill="none" stroke-width="5" stroke-linejoin="round">
          <path d="M81 145L121 105H401" stroke="#ac3918"/>
          <path d="M81 145L121 185H401" stroke="#195e78"/>
          <path d="M401 105H562V119M401 185H562V173" stroke="#96612e"/>
        </g>
        <circle cx="81" cy="145" r="10" fill="#132b3c" stroke="white" stroke-width="3"/>
        <g stroke="#80501e" stroke-width="2" fill="#ffcf8a">
          <rect x="391" y="95" width="20" height="20" rx="4"/>
          <rect x="391" y="175" width="20" height="20" rx="4"/>
        </g>
        <rect x="489" y="116" width="157" height="60" rx="8" fill="#172e40"/>
        <g text-anchor="middle" font-size="20">
          <text x="240" y="90" fill="#a93917">KP (+)</text>
          <text x="240" y="171" fill="#165d71">KN (−)</text>
          <text x="81" y="226">Weld</text>
          <text x="401" y="226">Copper</text>
          <text x="568" y="226">Raw signal</text>
          <text x="568" y="153" font-weight="700" fill="white" data-voltage>3.096 mV</text>
        </g>
      </svg>
      <figcaption>Type K circuit. KP and KN are the positive and negative alloys. Both copper transitions share one temperature. Line colors distinguish the paths only.</figcaption>
    </figure>
    <div data-tc-demo hidden>
      <div class="form-grid">
        <label>Sensing tip (°C)<input type="range" name="hot" min="-100" max="500" value="100"></label>
        <label>Reference terminals (°C)<input type="range" name="ref" min="0" max="100" value="25"></label>
      </div>
      <div class="actions">
        <button type="button" class="button button-secondary" data-equal>Match tip to terminals</button>
        <button type="button" class="button button-secondary" data-reset>Reset example</button>
      </div>
      <output class="calculator-result" aria-live="polite"></output>
    </div>
    <script type="module" src="/seebeck.js"></script>
  </div>`;
}

export function typeKLookup() {
  return `<div class="tc-panel" data-k-chart>
    <form hidden data-k-lookup aria-label="Type K chart lookup">
      <div class="form-grid">
        <label>Tip temperature<input name="tip" type="number" step="any" value="500" required></label>
        <label>Unit<select name="unit"><option value="f">Fahrenheit (°F)</option><option value="c">Celsius (°C)</option></select></label>
      </div>
      <output class="calculator-result" aria-live="polite"></output>
      <div class="actions">
        <button class="button button-primary" type="submit">Find table row</button>
        <button class="button button-secondary" type="button" data-copy-mv>Copy result</button>
      </div>
      <span role="status" class="form-hint"></span>
    </form>
    ${typeKCurve()}
    <script type="module" src="/type-k-lookup.js"></script>
  </div>`;
}
