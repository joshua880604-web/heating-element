export const immersionUseSections = [
  [
    'Does an Immersion Heater Need to Be Fully Submerged?',
    'For a liquid-service heater, the entire energized heated section needs the liquid coverage specified for that installation. This does not mean the terminal enclosure, cable entry or whole assembly can be placed underwater. Mark the heated span, mounting boundary and permitted terminal-side exposure separately on the actual drawing.',
    { anchor: 'immersion-heater-wet-and-dry-boundary', table: [
      ['Assembly region', 'What to confirm'],
      ['Active heated section', 'Show the complete energized surface relative to the lowest operating liquid level in the installed orientation. Include level changes during filling, draining or circulation and the required flow or agitation.'],
      ['Unheated length and mounting', 'Locate the first and last heated points from the installed seating face. A cold end means an intentionally unheated length; it can still become hot by conduction. Check the nozzle, seal and permitted temperatures.'],
      ['Terminal-side enclosure', 'Identify its installed location, cable entries and specified exposure to overflow, washdown, vapor or condensation. Do not infer submersion suitability from the wetted-sheath material or a splash-protection description.'],
      ['Upper liquid level', 'Mark the highest level and any overflow or cleaning exposure as well as the minimum operating level. Review the complete assembly and seals for those conditions.'],
    ], tableNote: 'A screw-plug or flanged heater is installed through its specified mounting interface. It is not a free-standing drop-in assembly. Use the selected drawing and installation instructions to define the wetted parts, required liquid cover and terminal-side protection; there is no universal liquid-cover margin for every heater.', links: [
      ['Review the lowest level and active heated span', '#immersion-heater-submergence'],
      ['Check flanged heater installation and withdrawal', '/heating-elements/immersion-heaters/flanged/#flanged-heater-installation-drawing'],
      ['Check screw plug mounting and terminal clearance', '/heating-elements/immersion-heaters/screw-plug/#screw-plug-water-and-oil-selection'],
    ] },
  ],
  [
    'Can an Immersion Heater Be Turned On Before the Tank Is Filled?',
    'Do not energize a heater specified for liquid service without its required liquid cover and heat-transfer conditions. Dry operation is acceptable only when the exact assembly is expressly designed and approved for that duty. A brief powered trial in an empty tank is not a substitute for the specified commissioning or electrical test procedure.',
    { anchor: 'immersion-heater-empty-tank-and-level-protection', table: [
      ['Check before operation', 'Evidence to review'],
      ['Liquid-level permissive', 'Identify how the equipment confirms the required level before heat is enabled and prevents heating when the level falls. Review the sensing location, response, reset behavior and actual heater cutoff in the approved design.'],
      ['Temperature control and limit', 'Separate normal process-temperature control from any required overtemperature limit. A sensor in the bulk liquid may not detect an exposed hot sheath quickly enough.'],
      ['Operating sequence', 'Record the required fill, circulation and heating sequence, including drain-down and restart conditions. Identify any residual heating or loss-of-flow conditions that the equipment design must address.'],
      ['Existing incident or test records', 'Provide the observed level, affected zone, controller indication and documented checks. Do not bypass a protective function or run an unapproved dry test to collect inquiry data.'],
    ], tableNote: 'A thermostat lamp or a plausible tank-temperature reading does not establish that level protection is present or effective. The necessary devices, settings and verification belong to the actual equipment and service procedure; this checklist does not supply a universal wiring scheme or trip setting.', links: [
      ['Prepare a flanged heater replacement review', '/request-a-quote/?product=flanged-immersion#replacement-heater-checklist'],
      ['Prepare a screw plug heater replacement review', '/request-a-quote/?product=screw-plug-immersion#replacement-heater-checklist'],
      ['Separate power-circuit checks from the controller indication', '/guides/heating-element-resistance/#heater-continuity-but-no-heat'],
    ] },
  ],
];

export const immersionUseFaq = [
  ['Can the terminal enclosure be submerged just because the heater sheath is immersed?', 'Do not assume that. The active sheath, mounting seal, enclosure and cable entries have separate exposure requirements. Use the complete assembly specification and installed drawing to identify the permitted liquid level and terminal-side conditions.'],
  ['Does the normal tank thermostat provide low-liquid-level protection?', 'A process thermostat regulates temperature; its presence does not establish low-level protection. Check the actual level permissive, any required independent temperature limit and the verified heater cutoff in the equipment design.'],
];
