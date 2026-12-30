import { guideChecks } from './guide-checks.mjs';
import { ntcChart, lineAndBranch, heatedLength } from './guide-comparisons.mjs';
import { typeKLookup, seebeckDemo } from './thermocouple-figures.mjs';

// The printed tables and worked examples remain usable without JavaScript.
export function guideTool(kind) {
  if (Object.hasOwn(guideChecks, kind)) return guideChecks[kind]();
  if (kind === 'ntcChart') return ntcChart();
  if (kind === 'lineAndBranch') return lineAndBranch();
  if (kind === 'heatedLength') return heatedLength();
  if (kind === 'typeKLookup') return typeKLookup();
  if (kind === 'seebeck') return seebeckDemo();
  if (kind === 'wireColors') return `
    <div class="guide-tool" data-wire-colors hidden>
      <div class="form-grid">
        <label class="full">Marking on the cable or drawing
          <select name="standard">
            <option value="">Unknown standard</option>
            <option value="US">US ANSI/ASTM</option>
            <option value="IEC">IEC 60584-3</option>
          </select>
        </label>
        <label>First conductor<select name="first"></select></label>
        <label>Second conductor<select name="second"></select></label>
      </div>
      <output class="calculator-result" aria-live="polite"></output>
    </div>
    <script type="module" src="/wire-colors.js"></script>`;
  if (kind === 'kjMismatch') return `
    <div class="guide-tool" data-kj-mismatch hidden>
      <div class="form-grid">
        <label class="full">Replacement probe and unchanged input
          <select name="probe">
            <option value="K">Type K probe on a Type J input</option>
            <option value="J">Type J probe on a Type K input</option>
          </select>
        </label>
        <label>Actual tip (°C)<input type="number" step="any" required name="tip" value="200"></label>
        <label>Input terminals (°C)<input type="number" step="any" required name="reference" value="25"></label>
      </div>
      <output class="calculator-result" aria-live="polite"></output>
    </div>
    <script type="module" src="/kj-mismatch.js"></script>`;
  throw new Error('Unknown guide tool: ' + kind);
}
