const cartridgeCatalog = 'https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityCartridgeCatalogPages.pdf';

export const cartridgeInstallationEvidence = [
  ['immersion-cartridge-heaters', [
    'Can a Moisture-Resistant Cartridge Lead End Be Submerged?',
    ['Pages 2-6 and 2-7 of the ', ['Tempco Hi-Density cartridge heater catalog', cartridgeCatalog], ' distinguish the immersed sheath from the lead end. The instructions require the sheath length to be fully immersed for that application and the lead end to stay out of the liquid because most of the described end seals are moisture resistant rather than moisture proof.'],
    {
      anchor: 'immersion-cartridge-heater-wet-sheath-and-dry-lead-end',
      answer: 'Keep the lead termination on the specified dry side. A closed metal sheath or moisture-resistant end seal does not establish that the complete cartridge can be submerged. Check the wetted sheath, tank joint and lead-end sealing as separate interfaces, and use a construction documented for the liquid and installed conditions.',
      drawing: {
        src: '/assets/heatthermo-immersion-cartridge-wet-dry-boundary.webp', width: 2304, height: 1344,
        alt: 'Original immersion cartridge heater section showing a dry lead end outside the vessel, a specified seal at the tank wall and the wetted heated sheath below the lowest operating liquid level',
        caption: 'Conceptual tank-wall installation, not to scale. The lead end stays on the dry side, the joint at the wall is specified separately, and the required immersed sheath remains below the lowest operating level. The drawing does not specify a thread, seal material, pressure rating or manufacturing dimensions.',
        download: ['Download the vector diagram (SVG)', '/assets/heatthermo-immersion-cartridge-wet-dry-boundary.svg'],
      },
      table: [
        ['Interface or condition', 'What to verify before replacement'],
        ['Sheath and lowest liquid level', 'Use the selected heater’s required immersion and active-span drawing. The cited Hi-Density instructions call for full sheath immersion while keeping the lead end dry. Check this at the lowest level during heating, including draining or falling fill.'],
        ['Joint at the tank wall', 'Match the complete mounting and seal drawing to the liquid, pressure and temperature. An adapter fitting by itself does not qualify the cartridge’s lead seal or the assembled joint.'],
        ['Lead end and cleaning exposure', 'The source describes moisture and oil wicking along lead insulation into the heater. Locate the termination and cable route outside the liquid and account for washdown or spills using the selected termination specification.'],
        ['Deposits and local cooling', 'Page 2-7 describes overheating from scale or sludge on an immersed sheath. Check liquid movement and the approved cleaning method as well as the bulk temperature and electrical rating.'],
      ],
      tableNote: 'The diagram explains the installation boundaries; it is not a drawing of a specific Tempco model or evidence that an ordinary dry-fit cartridge is suitable for liquid service. Select and verify the complete heater, mounting and seal configuration.',
      links: [['Mark installed projection from the mounting face', '#immersion-cartridge-heater-seal-and-depth'], ['Check liquid level and the active span', '/guides/immersion-heater-sizing/#immersion-heater-submergence']],
    },
  ]],
  ['high-temperature-cartridge-heaters', [
    'Why Can a Cartridge Heater Overheat While the Tool Reads Normally?',
    ['Pages 2-6 and 2-7 of the ', ['Tempco Hi-Density cartridge heater catalog', cartridgeCatalog], ' describe thermal lag between a heater and a more distant sensor, loss of heat transfer where a heated section projects from the tool, and the separate limits at the lead end. For operation near the recommended maximum watt density, the source recommends a sensing probe no more than ½ in (12.7 mm) from the heater sheath.'],
    {
      anchor: 'high-temperature-cartridge-sensor-location-and-active-span',
      answer: 'Compare the heater’s local conditions with the point measured by the controller. During warm-up or heavy cycling, a distant sensor can lag while the heater runs hotter. Poor bore contact or an active section exposed outside the tool can also raise local temperature. The tool reading alone does not establish the sheath or lead-end temperature.',
      drawing: {
        src: '/assets/heatthermo-cartridge-sensor-distance-from-sheath.webp', width: 2304, height: 1344,
        alt: 'Original cartridge heater section defining sensor distance s from the outside sheath surface to the sensing location, with the actual process measurement point checked separately',
        caption: 'Sensor proximity is referenced to the sheath surface in this schematic, not the heater centerline. The cited ½ in guidance applies near Tempco’s recommended maximum watt density; it is not a universal bore spacing or a guarantee of installed temperature accuracy.',
        download: ['Download the vector diagram (SVG)', '/assets/heatthermo-cartridge-sensor-distance-from-sheath.svg'],
      },
      table: [
        ['Local overheating check', 'Installation or control implication'],
        ['Sensor lag during warm-up', 'Identify the actual sensing location, heater power and control cycle. Review heater temperature separately from the required process measurement; relocating a process sensor changes the point being controlled.'],
        ['Source proximity guidance', 'Near the cited recommended maximum watt density, the source recommends a sensing probe within ½ in of the sheath. The exact conversion is 12.7 mm. Apply the actual tool and sensor design; this is not a minimum clearance or a dimension from the heater centerline.'],
        ['Heated section outside the bore', 'Page 2-6 identifies exposed heated sections as a cause of overheating from lack of a heat sink. Keep the approved active span inside the heat-transfer region; any projecting cold section must be identified on the actual heater drawing.'],
        ['Bore contact and termination temperature', 'Review finished bore tolerance, contact and duty together. Check the lead connection and connector at their local temperatures using the separate component limits, rather than the tool setpoint.'],
      ],
      tableNote: 'The proximity value is manufacturer installation guidance under the stated loading condition. This schematic does not define a production bore layout, an actual temperature profile or an approved control scheme. Confirm process measurement, local limits and the selected heater’s active and cold spans together.',
      links: [['Retain the separate sheath and lead-end temperature checks', '#tempco-high-temp-cartridge-lead-limits'], ['Check bore fit and heater placement', '/guides/choose-a-heating-element/#cartridge-heater-installation']],
    },
  ]],
];
