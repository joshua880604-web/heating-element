const csfSource = 'https://www.stego-group.com/en-us/products/csf-060';
const stoSource = 'https://www.stego-group.com/en-us/products/sto-011';
const stsSource = 'https://www.stego-group.com/en-us/products/sts-011';

export const enclosureControlEvidence = [
  ['enclosure-heaters', [
    'Does a 50 W Enclosure Heater Have the Same Output and Current in Every Installation?',
    ['The ', ['STEGO CSF 060 product data', csfSource], ' list 50 W heating capacity and 2.5 A inrush for 06001.0-00 and 06002.0-00. The family uses 120–240 V AC, and its notes separately address supply voltage, ambient temperature and mounting orientation.'],
    {
      anchor: 'enclosure-heater-power-inrush-and-mounting',
      answer: 'Check thermal output, startup load and mounting separately. The cited heater’s 50 W field does not replace its inrush specification or its power-versus-ambient curve. Match the actual supply and installed orientation before comparing available heat with the cabinet load.',
      table: [
        ['CSF 060 source field', 'How to apply it to the specified variant'],
        ['06001.0-00 and 06002.0-00: 50 W, 2.5 A inrush', 'Heating capacity and inrush current are different fields. Check the actual startup conditions and duration against the supply, protection and switching device; do not select the circuit from watts alone.'],
        ['Supply and thermal conditions', 'The listed range is 120–240 V AC. The source says operation below 140 V AC reduces heating capacity by approximately 10% and directs the user to its power/ambient-temperature diagram. A nominal 50 W label does not establish constant output at every voltage and ambient temperature.'],
        ['Mounting orientation', 'The source specifies vertical installation with the connection at the bottom. Show the heater, air path, wire ducts and neighboring equipment on the cabinet layout, and follow the selected assembly’s clearance instructions.'],
        ['Integrated thermostat', 'These CSF 060 variants already include a fixed thermostat. Retain their separate switch-on and switch-off settings. Where another heater requires an external thermostat, check the required contact action and load rating rather than assuming any temperature switch is interchangeable.'],
      ],
      tableNote: 'These are STEGO variant and family fields, not HeatThermo heater ratings or a circuit approval. The listed inrush field alone does not establish its waveform or duration. Keep the selected heater’s thermal curve, control arrangement and installation instructions with the cabinet heat-loss assessment.',
      links: [['Compare the two fixed thermostat presets', '#enclosure-heater-thermostat-catalog-examples'], ['Select an external heating or cooling contact when required', '/temperature-controls/bimetal-switches/#bimetal-heating-nc-and-cooling-no'], ['Keep the dew-point check separate from wattage sizing', '#enclosure-dew-point-check']],
    },
  ]],
  ['bimetal-temperature-switches', [
    'Can a Heater Thermostat Be Replaced by a Fan Thermostat?',
    ['The ', ['STEGO STO 011 data', stoSource], ' describe an NC contact that opens on temperature rise for heating control. The ', ['STS 011 data', stsSource], ' describe an NO contact that closes on temperature rise for cooling control. Both list a 32–140 °F setting range, equivalent to 0–60 °C; that shared range does not make their contact functions equivalent.'],
    {
      anchor: 'bimetal-heating-nc-and-cooling-no',
      answer: 'Match what the contact does as temperature rises, then check the load and reset behavior. An NC heating contact opens at its rising-temperature switch point; an NO cooling contact closes. A matching dial range or housing does not establish a functional replacement.',
      drawing: {
        src: '/assets/heatthermo-thermostat-nc-no-temperature-rise.webp', width: 2304, height: 1344,
        alt: 'Original functional diagram comparing STEGO STO 011 NC contacts opening on temperature rise with STS 011 NO contacts closing on temperature rise',
        caption: 'Functional contact states at each device’s own rising-temperature switch point. The diagram contains no terminal numbering or supply wiring. Reset on cooling follows the selected model’s switching differential, rather than an assumed identical trip and reset temperature.',
        download: ['Download the vector diagram (SVG)', '/assets/heatthermo-thermostat-nc-no-temperature-rise.svg'],
      },
      table: [
        ['Source model or field', 'Replacement check'],
        ['STO 011: NC, heating control', 'The contact opens on temperature rise. Verify the required cold-state circuit and the actual opening and return points for the heating duty.'],
        ['STS 011: NO, cooling control', 'The contact closes on temperature rise. This serves a different control function even where the setting range and enclosure dimensions match.'],
        ['Switching differential: 4 K, tolerance ±3 K', 'Both source pages list this differential and its tolerance. It is a temperature interval between switching events, not a ±3 °C accuracy claim for the dial setting or for the cabinet air.'],
        ['Load type at 250 V AC', 'Both pages list 10 A for a resistive load and 2 A for an inductive load at that voltage. A 10 A resistive rating does not approve a 10 A fan or contactor load. Check the exact circuit and switching duty.'],
      ],
      tableNote: 'These are DIN-rail air-thermostat references, not dimensions or ratings for a custom snap-disc switch. Use the exact voltage, load type, running current and startup duty. Each source separately lists a 16 A inrush field with 10 s duration; that field is not a 16 A continuous rating or approval of an unspecified heater/controller pairing.',
      links: [['Keep the WIKA switch’s reset and connector ratings separate', '#wika-tfs135-switch-reset-reference'], ['Review the enclosure heater’s own output and startup conditions', '/heating-elements/enclosure-heaters/#enclosure-heater-power-inrush-and-mounting']],
    },
  ]],
];
