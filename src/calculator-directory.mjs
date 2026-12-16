import { sizingTools } from '../public/product-sizing.js';
import { products, guides } from './catalog.mjs';
import { productReferences } from './product-references.mjs';
import { stageSelection } from './heater-duty.mjs';

const topics = [
  ['Sensor curves and calibration', /^\/guides\//],
  ['Thermocouple installation', /^\/thermocouples\//],
  ['RTDs and temperature sensors', /^\/temperature-sensors\//],
  ['Temperature controls and panels', /^\/temperature-controls\//],
  ['Tank and circulation heaters', /\/(immersion|circulation)-heaters\//],
  ['Band, cartridge and strip heaters', /\/(band|cartridge|strip)-heaters\//],
  ['Flexible heaters and heat tracing', /\/(flexible-heaters|heating-cables)\//],
  ['Tubular, duct and open-coil heaters', /\/(tubular|duct|open-coil)-heaters\//],
  ['Other heating applications', /^\/heating-elements\//],
];

export function calculatorDirectory() {
  const groups = topics.map(([name]) => ({ name, items: [] }));
  const seen = new Set();
  function add(path, name) {
    const index = topics.findIndex(([, pattern]) => pattern.test(path));
    if (index < 0 || seen.has(path) || !path.split('#')[1]) throw new Error('Invalid calculator destination ' + path);
    seen.add(path);
    groups[index].items.push({ path, name });
  }
  function collect(path, sections) {
    for (const section of sections) {
      const options = section?.[2];
      if (!options) continue;
      const { anchor, sizingTool, projectionCheck, finClearanceCheck } = options;
      if (sizingTool || projectionCheck || finClearanceCheck) {
        if (!anchor) throw new Error('Missing calculator anchor on ' + path);
        const name = projectionCheck ? 'Threaded thermocouple projection and tolerances'
          : finClearanceCheck ? 'Two-leg fin clearance' : sizingTools[sizingTool].title;
        add(path + '#' + anchor, name);
      }
    }
  }
  collect('/heating-elements/', [stageSelection]);
  for (const product of products) {
    collect(product.path, [product.entrySelection, product.comparison, product.selection, ...(productReferences.get(product.id) ?? [])]);
    if (product.dewPointCheck) add(product.path + '#enclosure-dew-point-check', 'Cabinet dew point');
  }
  for (const guide of guides) collect('/guides/' + guide.slug + '/', guide.sections);
  for (const group of groups) group.items.sort((a, b) => a.name.localeCompare(b.name, 'en'));
  return groups;
}
