// Public part specifications and dew-point definitions support selection checks;
// they do not establish HeatThermo terminal ratings or an air-drying guarantee.
const terminalSource = 'https://assets.dwyeromega.com/spec/DRTB.pdf';
const dewPointSource = 'https://www.weather.gov/arx/why_dewpoint_vs_humidity';
const pressureDewPointSource = 'https://www.atlascopco.com/en-us/compressors/wiki/compressed-air-articles/drying-compressed-air';

export const terminalAndAirQualityEvidence = [
  ['thermocouple-terminal-blocks', [
    'Type K Terminal Block Selection: Contact Alloy and Block Temperature Are Separate Checks',
    [
      'A shared housing does not establish the same thermoelectric contact path. The ordering table on page 2 of the ',
      ['Omega DRTB data sheet', terminalSource],
      ' identifies different positive and negative materials for K, T and U options. Page 1 separately lists the block temperature rating. Check those fields alongside the actual mounting and reference-junction arrangement.',
    ], {
      anchor: 'thermocouple-terminal-block-contact-alloy-and-temperature',
      table: [
        ['Omega source option or field', 'Replacement and wiring check'],
        ['DRTB-K', 'The source lists CHROMEGA positive and ALOMEGA negative contacts. Retain the selected thermocouple designation, plus/minus paths and compatible extension wiring through the intended circuit. Do not identify contact alloy from housing shape alone.'],
        ['DRTB-T', 'The ordering table lists copper positive and Constantan negative. The copper leg in this Type T option does not make the complete contact pair the same as DRTB-K. Match both sides of the sensing pair.'],
        ['DRTB-U', 'The U ordering option lists copper on both paths. It is a different material configuration from the K option. Any copper transition needs the correct reference-junction and temperature arrangement for the measurement system; a common housing is not evidence of thermoelectric equivalence.'],
        ['DRTB temperature rating: −40 to 85 °C', 'This is the cited block rating, separate from the thermocouple hot-junction capability. Record the temperature and gradients at the installed block, wire entries and mating test connector. A high-temperature measuring tip does not qualify this polymer-housed block for the same exposure.'],
        ['Connection-head insert versus DIN-rail block', 'The DRTB reference is a rail-mounted construction. For a head insert, use its own mounting, contact materials, insulation, clearance and temperature specification. Include the terminal map, conductor entry and reference-junction location; an example rail block does not specify the supplied head insert.'],
      ],
      tableNote: 'The names and −40 to 85 °C range belong to Omega’s DRTB family, not a HeatThermo terminal specification. These options identify contact materials; they do not replace a review of the complete thermocouple, extension cable, temperature gradients and instrument cold-junction compensation. Obtain the actual terminal drawing, material identity, conductor limits and installed-temperature acceptance for the selected assembly.',
      links: [
        ['Check rail-dependent installed height separately', '#omega-drtb-din-rail-height-reference'],
        ['Keep polarity and extension-grade transitions explicit', '/guides/thermocouple-wire-color-code/#extension-wire-and-compensating-cable'],
        ['Compare the separate heater-power terminal application', '/temperature-controls/ceramic-terminal-blocks/'],
      ],
    },
  ]],
  ['compressed-air-heaters', [
    'Does a Compressed Air Heater Dry the Air? Specify Outlet Temperature and Pressure Dew Point Separately',
    [
      'A process air heater alone does not remove water vapor. With pressure and water-vapor content unchanged, sensible heating can reduce relative humidity without lowering the pressure dew point. The ',
      ['National Weather Service dew-point explanation', dewPointSource],
      ' defines dew point by cooling at constant pressure to reach 100% relative humidity. ',
      ['Atlas Copco’s compressed-air drying guide', pressureDewPointSource],
      ' separately identifies pressure dew point and the need to retain its pressure reference. These definitions distinguish a temperature target from a moisture-removal requirement.',
    ], {
      anchor: 'compressed-air-heater-temperature-versus-pressure-dew-point',
      table: [
        ['Process quantity or function', 'What to specify and verify'],
        ['Outlet air temperature', 'This is the heater’s bulk-air temperature target. Specify it with inlet temperature, mass flow or a defined volume-flow basis, losses and the operating pressure. Meeting a temperature target alone does not establish the water-vapor content.'],
        ['Relative humidity', 'RH depends on air temperature as well as moisture content. A lower RH after heating does not by itself demonstrate that water was removed. Keep the pressure and water-vapor-content assumptions explicit; evaporation of entrained liquid or added moisture changes the comparison.'],
        ['Pressure dew point (PDP)', 'Give the required PDP, its measurement location and the actual pressure at that point. A reading taken after expansion to atmospheric pressure cannot be compared directly with a line-pressure dew-point requirement. Record pressure basis and sampling conditions.'],
        ['Cooling after the heater', 'When air is cooled to its dew point at the relevant pressure, it reaches saturation; further cooling causes condensation. Heating the air upstream does not by itself prevent later condensation in a colder line, fitting or tool. Assess the downstream temperature and pressure conditions.'],
        ['Moisture-removal equipment', 'A dryer or another approved moisture-removal process has a different function from a process heater. Some drying systems use heaters as part of regeneration, but a standalone air-heating assembly does not establish dryer performance or an air-quality class. Specify the air-treatment function separately.'],
        ['Air quality and heater acceptance', 'Provide inlet PDP or moisture information, any liquid carryover or contamination, the target outlet temperature, required downstream dryness and the minimum flow. Check the selected heater’s permitted inlet condition, temperature and pressure limits, controls and air-quality requirements against the actual assembly.'],
      ],
      tableNote: 'The constant-pressure dew-point definition is a physical reference, not a HeatThermo drying specification. The heating comparison assumes no change in water-vapor content; phase changes, leaks, moisture addition and pressure changes require separate evaluation. Confirm the supplied equipment, moisture-removal process and test conditions before specifying a dryness guarantee. Heating power, outlet temperature and PDP are separate acceptance quantities.',
      links: [
        ['Define reference flow and inlet pressure for heat-duty calculations', '#compressed-air-heater-reference-and-line-flow'],
        ['Check flow-dependent element loading separately', '#compressed-air-heater-flow-and-heated-length'],
        ['Review flow permissive and temperature shutdown functions', '/heating-elements/circulation-heaters/#circulation-heater-flow-permissive-and-shutdown'],
      ],
    },
  ]],
];
