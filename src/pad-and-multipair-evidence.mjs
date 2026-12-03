// Public construction examples retain their supplier identity. They do not
// establish HeatThermo thermostat settings, cable grades or available models.
const thermostatSource = 'https://www.tempco.com/Tempco/Resources/09-Flexible-Resources/SiliRubberCatalogPages.pdf';
const xlpeSource = 'https://www.tc-inc.com/thermocouple-wire/XLPE-multipair-wire.html';
const pfaSource = 'https://www.tc-inc.com/thermocouple-wire/PFA-multipair-wire.html';

export const padAndMultipairEvidence = [
  ['thermostatic-silicone-pad-heaters', [
    'Silicone Heater Pad Thermostats: Separate Opening Point, Reclose Differential and Load Temperature',
    [
      'Pages 9-16–9-17 of the ', ['Tempco flexible-heater catalog', thermostatSource],
      ', distinguish automatic-reset control thermostats, manual-reset high limits and one-shot thermal cutoffs. The opening setting of a built-in thermostat does not by itself specify the temperature of the entire heated object.',
    ], {
      anchor: 'silicone-pad-thermostat-differential-and-sensing-location',
      table: [
        ['Tempco source condition or stated example', 'Control and replacement check'],
        ['Automatic-reset snap-action differential', 'The source says most of its thermostats reclose 20–30 °F below the opening setpoint. If an illustrative switch opens at 180 °F and has that differential, its reclose interval would be 150–160 °F: approximately 65.6–71.1 °C versus an 82.2 °C opening point. This is not a ± temperature-accuracy specification.'],
        ['Where the thermostat senses', 'The source normally mounts the thermostat over a heated section to sense heater temperature; it can instead be placed over a cold section to sense the load indirectly. Mark its actual location and thermal contact on the drawing. Neither arrangement establishes uniform object temperature or zero overshoot.'],
        ['Automatic-reset contact ratings', 'The cited option lists 15 A at 125 VAC and 10 A at 250 VAC. Use the rating for the selected thermostat and actual load; a current figure at one voltage is not a general AC/DC or three-phase switching approval.'],
        ['Integral switch versus external relay', 'For its described designs, Tempco supplies separate thermostat leads for an external relay when the heater exceeds the thermostat current rating, uses more than 250 V, has dual voltage or is three-phase. Confirm whether the thermostat switches heater power or commands another switching device.'],
        ['Control versus independent limiting', 'Page 9-17 describes a manual-reset high-limit option and a thermal cutoff that is one-shot and non-resettable. These have different purposes from normal automatic cycling. Confirm which devices the actual pad includes and the required protection arrangement; do not infer an independent limit from the words “built-in thermostat.”'],
      ],
      tableNote: 'These fields belong to the cited Tempco options, not a HeatThermo pad specification. The 180 °F case is an explicitly illustrative opening point with an assumed source-described differential; its Celsius values are rounded conversions, not measured switching precision. Obtain the selected switch’s opening tolerance, reclose characteristics, contact rating and sensing location, together with the actual heater, attachment and lead-temperature limits.',
      links: [
        ['Review the pad area and loaded-temperature conditions', '/heating-elements/flexible-heaters/silicone-rubber/#silicone-heater-pad-area-basis-and-loaded-temperature'],
        ['Keep smooth and adhesive-backed pad limits separate', '/heating-elements/flexible-heaters/silicone-rubber/#silicone-heater-stock-mounting-ratings'],
      ],
    },
  ]],
  ['multipair-thermocouple-extension-cable', [
    'Multipair Thermocouple Cable: Count Signal Pairs Separately from Strands and Screens',
    [
      ['TC Inc’s XLPE multipair construction page', xlpeSource], ' describes numbered, twisted pairs with individual screens and an overall screen. Its ',
      ['PFA multipair page', pfaSource],
      ' describes an overall-screened construction, including an optional stainless steel braid. These construction descriptions show why pair count, conductor stranding and screen arrangement must be specified separately.',
    ], {
      anchor: 'multipair-thermocouple-cable-pair-count-and-screens',
      table: [
        ['Cable field or hypothetical channel schedule', 'What to record in the specification'],
        ['Eight channels plus two spare pairs', 'For eight independent thermocouple circuits with two complete spare pairs, the hypothetical schedule needs 10 signal pairs, or 20 thermoelectric signal conductors. Screens, drain wires and any protective conductors are additional where specified. This is a counting example, not a supplier stock code or available HeatThermo configuration.'],
        ['16 × 32 AWG conductor description', 'The cited XLPE page describes stranded 16 × 32 AWG conductors. That identifies the stranding of each conductor, not 16 thermocouple pairs or 16 measuring channels. Confirm the pair count and the positive/negative conductor grade separately.'],
        ['Individual and overall screening', 'The XLPE example numbers and twists the pairs, with individual aluminium/Mylar screens and drain wires, then adds an overall screen and drain. The pair screens and common screen need separate identities and termination details on the cable schedule.'],
        ['Overall-screened PFA example', 'The PFA page describes 7 × 32 AWG conductors, twisted pairs grouped under an aluminium/Mylar screen with a drain, and an optional overall stainless steel braid. Do not assume it has the same individual-pair screening as the cited XLPE construction. A braid description alone does not establish screen coverage, termination or installed noise rejection.'],
        ['Channel breakout and acceptance', 'Keep channel number, pair number, polarity, receiving input and spare-pair allocation aligned at both ends. Record each drain/screen connection separately. Obtain the actual cable’s grade, local temperature limits, dimensions and tests; a construction list does not certify thermoelectric tolerance or a universal grounding arrangement.'],
      ],
      tableNote: 'The examples describe TC Inc constructions, not HeatThermo stock or manufacturing capacity. Stranding labels do not supply complete cable diameter, gland fit, bend radius, insulation temperature or grade conformity. The channel-count example assumes separate signal pairs; use the actual receiver and approved wiring diagram before making any common connections or screen terminations.',
      links: [
        ['Keep extension grade and transition conditions explicit', '/temperature-sensors/accessories/extension-wire/'],
        ['Review conductor gauge and complete cable construction', '/guides/thermocouple-wire-color-code/#thermocouple-wire-gauge-selection'],
        ['Compare a single-pair shielded cable envelope', '/temperature-sensors/accessories/extension-wire/shielded/#shielded-thermocouple-wire-envelope-and-drain'],
      ],
    },
  ]],
];
