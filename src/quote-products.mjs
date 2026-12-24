// RFQ navigation groups are deliberately smaller than the full SEO catalog.
// Every catalog product belongs to exactly one type; existing product IDs stay valid.
export const quoteCategories = [
  { id: 'sensors', name: 'Temperature sensors', hint: 'Thermocouples, RTDs & accessories' },
  { id: 'heaters', name: 'Heating elements', hint: 'Cartridge, immersion, band & more' },
  { id: 'controls', name: 'Temperature controls', hint: 'Controllers, relays & instruments' },
  { id: 'other', name: 'Not sure / custom', hint: 'Describe the part or application' },
];

const family = (id, category, name, prefixes, ids = []) => ({ id, category, name, prefixes, ids });
export const quoteFamilies = [
  family('thermocouples', 'sensors', 'Thermocouples', ['/thermocouples/']),
  family('rtd', 'sensors', 'RTD / Pt100 / Pt1000 sensors', ['/temperature-sensors/rtd/']),
  family('other-sensors', 'sensors', 'Thermistors, digital & duct sensors', ['/temperature-sensors/ds18b20/', '/temperature-sensors/ntc-thermistor-probes/', '/temperature-sensors/duct-temperature-sensors/', '/temperature-sensors/infrared-thermocouples/']),
  family('thermometers', 'sensors', 'Thermometers & infrared instruments', ['/temperature-sensors/bimetal-thermometers/', '/temperature-sensors/digital-thermometers/', '/temperature-sensors/handheld-infrared-pyrometers/', '/temperature-sensors/gas-actuated-thermometers/']),
  family('sensor-wire', 'sensors', 'Thermocouple wire & cable', ['/temperature-sensors/accessories/extension-wire/']),
  family('sensor-connectors', 'sensors', 'Connectors, terminals & connection heads', ['/temperature-sensors/accessories/connectors/', '/temperature-sensors/accessories/terminal-blocks/', '/temperature-sensors/accessories/connection-heads/']),
  family('thermowells', 'sensors', 'Thermowells & protection tubes', ['/temperature-sensors/accessories/thermowells/', '/temperature-sensors/accessories/ceramic-protection-tubes/']),
  family('sensor-accessories', 'sensors', 'Fittings, feedthroughs & other accessories', ['/temperature-sensors/accessories/']),
  family('cartridge', 'heaters', 'Cartridge heaters', ['/heating-elements/cartridge-heaters/']),
  family('immersion', 'heaters', 'Immersion & tank heaters', ['/heating-elements/immersion-heaters/']),
  family('tubular', 'heaters', 'Tubular heating elements', ['/heating-elements/tubular-heaters/']),
  family('band-cast', 'heaters', 'Band, nozzle & cast-in heaters', ['/heating-elements/band-heaters/', '/heating-elements/cast-in-heaters/', '/heating-elements/cast-iron-heaters/', '/heating-elements/coil-heaters/']),
  family('flexible', 'heaters', 'Flexible pads, blankets & drum heaters', ['/heating-elements/flexible-heaters/', '/heating-elements/drum-base-heaters/', '/heating-elements/metal-jacketed-drum-heaters/']),
  family('air-flow', 'heaters', 'Duct, air & circulation heaters', ['/heating-elements/duct-heaters/', '/heating-elements/circulation-heaters/', '/heating-elements/unit-heaters/', '/heating-elements/convection-heaters/', '/heating-elements/open-coil-heaters/']),
  family('strip-ptc', 'heaters', 'Strip, plate & PTC heaters', ['/heating-elements/strip-heaters/', '/heating-elements/ptc-ceramic-heaters/', '/heating-elements/hot-plate-heating-elements/']),
  family('radiant-furnace', 'heaters', 'Infrared & furnace heating elements', ['/heating-elements/infrared-heaters/', '/heating-elements/silicon-carbide-heating-elements/', '/heating-elements/mosi2-heating-elements/', '/heating-elements/ceramic-fiber-heaters/', '/heating-elements/vacuum-chamber-heaters/', '/heating-elements/pellet-stove-igniters/']),
  family('heat-trace', 'heaters', 'Heat tracing & heated hoses', ['/heating-elements/heating-cables/']),
  family('cooling-equipment', 'heaters', 'Defrost, crankcase & enclosure heaters', ['/heating-elements/defrost-heaters/', '/heating-elements/crankcase-heaters/', '/heating-elements/enclosure-heaters/']),
  family('heater-wire', 'heaters', 'High-temperature heater lead wire', ['/heating-elements/high-temperature-lead-wire/']),
  family('controllers', 'controls', 'PID, heater panels & zone controllers', [], ['pid-temperature-controllers', 'heater-control-panels', 'heat-trace-controllers', 'hot-runner-temperature-controllers']),
  family('power-switching', 'controls', 'SSRs, SCRs & power terminals', [], ['solid-state-relays', 'scr-power-controllers', 'ceramic-power-terminal-blocks']),
  family('thermostats', 'controls', 'Thermostats & overtemperature limits', [], ['capillary-thermostats', 'bimetal-temperature-switches', 'temperature-limit-controllers']),
  family('transmitters', 'controls', 'Transmitters & signal conditioners', [], ['rtd-temperature-transmitters', 'thermocouple-temperature-transmitters', 'din-rail-temperature-transmitters', 'thermocouple-signal-conditioners']),
  family('recorders', 'controls', 'Data loggers, readers & channel selectors', [], ['wireless-thermocouple-systems', 'thermocouple-data-loggers', 'handheld-thermocouple-readers', 'thermocouple-selector-switches', 'thermocouple-multiplexers']),
  family('calibrators', 'controls', 'Calibrators & calibration baths', [], ['thermocouple-calibrators', 'rtd-calibrators', 'dry-block-calibrators', 'temperature-calibration-baths']),
];

export function quoteFamilyFor(product) {
  // More specific accessory prefixes precede the catch-all accessory family.
  const match = quoteFamilies.find(type => type.ids.includes(product.id) || type.prefixes.some(prefix => product.path.startsWith(prefix)));
  if (!match) throw new Error(`RFQ product type missing: ${product.id}`);
  return match;
}

export function quoteProductCatalog(products, checklistByProduct) {
  return products.map(product => {
    const match = quoteFamilyFor(product);
    return {
      id: product.id, name: product.name, family: match.id, category: match.category,
      specs: product.specs.join(' · '), checklist: checklistByProduct.get(product.id) || '',
    };
  });
}
