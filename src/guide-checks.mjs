import { escape } from './reference-table.mjs';

const num = (name, label, value, step = 'any') =>
  `<label>${label}<input type="number" inputmode="decimal" name="${name}" value="${value}" step="${step}" required></label>`;
const select = (name, label, items) =>
  `<label>${label}<select name="${name}">${items.map(item => `<option>${escape(item)}</option>`).join('')}</select></label>`;

function panel(kind, title, fields, product, action) {
  return `<form class="tc-panel guide-check" data-guide-check="${kind}" aria-label="${title}" hidden novalidate>
    <p class="form-hint">Example inputs. Edit any value to recalculate.</p>
    <div class="form-grid">${fields}</div>
    <output class="calculator-result" aria-live="polite" aria-atomic="true"></output>
    <div class="actions">
      ${product ? `<a class="button button-primary calculator-quote" href="/request-a-quote/?product=${product}#engineering-rfq" hidden>${action}</a>` : ''}
      <button type="reset" class="button button-secondary">Reset example</button>
    </div>
  </form>`;
}

const thread = ['1/4 NPT', 'G 1/4', '1/8 NPT', 'G 1/8', '1/2 NPT', 'G 1/2', 'Other / unknown'];

export const guideChecks = {
  wellCrossflow: () => panel('flow', 'Thermowell crossflow inputs',
    num('flow', 'Actual volume flow (m³/h)', 72) +
    num('pipe', 'Pipe inside diameter (mm)', 200) +
    num('tip', 'Well tip diameter (mm)', 16) +
    num('density', 'Fluid density (kg/m³)', 998) +
    num('viscosity', 'Dynamic viscosity (mPa·s)', 1),
    'thermowells', 'Request a flow review'),

  heatZones: () => panel('zones', 'Compare two round heater zones',
    ['A', 'B'].map(id => `<fieldset>
      <legend>Group ${id}</legend>
      ${num('count' + id, 'Identical tubes', 1, 1)}
      ${num('power' + id, 'Power per tube (W)', 120)}
      ${num('diameter' + id, 'Sheath OD (mm)', 10)}
      ${num('length' + id, 'Active length per tube (mm)', id === 'A' ? 80 : 120)}
    </fieldset>`).join(''), 'tubular-heaters', 'Review the two groups'),

  padArea: () => panel('pad', 'One active face of a flat heater',
    num('power', 'Pad power (W)', 180) + num('excluded', 'Unheated area (cm²)', 20) +
    num('width', 'Overall width (mm)', 100) + num('length', 'Overall length (mm)', 200),
    'flexible-heaters', 'Review a flexible heater'),

  loadingUnits: () => panel('units', 'Convert surface watt density',
    num('value', 'Surface loading', 10) + select('unit', 'From', ['W/in²', 'W/cm²'])),

  installedDepth: () => panel('depth', 'Installed thermocouple junction and tolerances',
    num('reach', 'Seat to tip (mm)', 150) + num('reachTol', 'Reach tolerance (± mm)', 1) +
    num('wall', 'Seat to inner wall (mm)', 45) + num('wallTol', 'Wall distance tolerance (± mm)', 2) +
    num('offset', 'Junction setback (mm)', 8) + num('offsetTol', 'Setback tolerance (± mm)', 1) +
    num('min', 'Target minimum (mm)', 95) + num('max', 'Target maximum (mm)', 105),
    'thermocouples', 'Review the installed depth'),

  fittingCheck: () => panel('fitting', 'Probe, ferrule and port comparison',
    num('probe', 'Probe OD (mm)', 6) + num('tol', 'Probe tolerance (± mm)', 0.05) +
    num('grip', 'Nominal ferrule size', 0.25) + select('unit', 'Ferrule size unit', ['in', 'mm']) +
    select('port', 'Equipment port', thread) + select('body', 'Fitting thread', thread) +
    select('material', 'Ferrule material', ['Unknown', 'Stainless steel', 'PTFE', 'Other']) +
    select('adjust', 'Move after tightening?', ['Unknown', 'Yes', 'No']) +
    '<label>Peak connection temperature (°C)<input type="number" step="any" name="temperature" placeholder="If known"></label>' +
    '<label>Peak absolute pressure (bar)<input type="number" step="any" name="pressure" placeholder="If known"></label>',
    'compression-fitting-thermocouples', 'Review a matched assembly'),
};
