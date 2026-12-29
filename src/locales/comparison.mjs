import { localizedResult } from '../../public/local-tools.js';
import { benchmark } from '../catalog-benchmarks.mjs';
import { escape, referenceTable, referenceText } from '../reference-table.mjs';

// Field symbol and new value. The first column always uses the calculator defaults.
const changes = {
  'cartridge-heaters':['L',100], 'tubular-heaters':['L',500],
  'immersion-heaters':['t',45], 'band-heaters':['B',60], 'mica-band-heaters':['g',20],
  'finned-tubular-heaters':['Q',600], 'duct-heaters':['ΔT',25],
  'circulation-heaters':['Q',18], 'flexible-heaters':['A₀',30], 'strip-heaters':['B',50],
  'cast-in-aluminum-heaters':['t',20], 'coil-heaters':['P',500], 'ptc-ceramic-heaters':['t',30],
  thermocouples:['T',499], 'type-k':['R',0], 'type-j':['R',0],
  'type-t':['T',-40.2], 'type-n':['T₂',801.3], 'type-s':['T',999.5],
  'threaded-thermocouple':['S',50], 'mineral-insulated':['a',10],
  rtd:['T',0], 'pt1000-sensors':['T',100], thermowells:['S',65],
  'pid-temperature-controllers':['Tₚ',183], 'solid-state-relays':['P',4500],
};

export function comparisonValues({id, values, tool}) {
  const [symbol, value] = changes[id];
  const index = tool.fields.findIndex(f => f.symbol === symbol);
  const field = tool.fields[index];
  if (!field || value < field.min || value > field.max || values[index] === value) {
    throw new Error('Invalid comparison on ' + id);
  }
  return values.with(index, value);
}

export function exampleTable(item, {i, lang}, second = comparisonValues(item)) {
  const {key, values, tool} = item;
  const nf = v => v.toLocaleString(lang, {useGrouping:false, maximumFractionDigits:3});
  const output = input => localizedResult(key,input,lang).formatted + ' ' + tool.unit;
  const table = [
    [['Parameter','Parámetro','Parâmetro','Параметр','Параметр','参数'][i], 'A', 'B'],
    ...tool.fields.map(({label,symbol,u}, j) => [label + ' · ' + symbol + ' (' + u + ')', nf(values[j]), nf(second[j])]),
    [tool.title, '≈ ' + output(values), '≈ ' + output(second)],
  ];
  const note = [
    'Beispielwerte zur Auslegung. Die Nennwerte der bestellten Ausführung dem bestätigten Datenblatt entnehmen.',
    'Ejemplos de cálculo. Verifique los valores nominales de la configuración solicitada en la ficha técnica confirmada.',
    'Exemplos de cálculo. Confira os valores nominais da configuração solicitada na ficha técnica confirmada.',
    'Значения приведены для примера. Номинальные параметры уточняйте по согласованной спецификации.',
    'Значення наведено для прикладу. Номінальні параметри уточнюйте за погодженою специфікацією.',
    '计算示例仅供选型参考，实际订购参数以双方确认的技术规格为准。',
  ][i];
  return referenceTable(table,tool.title + ' · A / B') + '<p>' + escape(note) + '</p>';
}

export function sourceTable(id, lang) {
  const source = benchmark(id,lang);
  if (!source) return '';
  const [title, copy, {anchor, table, tableNote}] = source;
  return `<section class="product-selection" id="${anchor}"><h2>${escape(title)}</h2>
    <p>${copy.map(referenceText).join('')}</p>${referenceTable(table,title)}
    <p class="reference-note">${escape(tableNote)}</p></section>`;
}
