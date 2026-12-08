export const probeFitSections = [
  [
    'Can You Bend a Thermocouple Probe to Fit the Installation?',
    'Only when the specified probe construction permits bending in the proposed region. A metal outer tube does not identify a bendable mineral-insulated assembly. Check the selected drawing and forming instructions before changing a straight probe to clear a wall, door or machine part.',
    { anchor: 'can-you-bend-a-thermocouple-probe', table: [
      ['Part of the assembly', 'Decision before changing the route'],
      ['Approved MI sheath', 'Obtain the permitted bend zone, minimum radius and its dimensional reference, angle, forming conditions and any limit on repeat movement.'],
      ['Rigid tube, ceramic insulation or an unidentified insert', 'Do not infer bendability from the outside diameter or thermocouple type. Identify the complete construction first.'],
      ['Measuring tip, transition, seal or connector', 'Locate these on the drawing. Approval to bend an MI sheath does not establish that these other regions can be formed.'],
      ['Threaded or compression-mounted assembly', 'Check the seated tip position, gripping region and complete insertion or rotation path after the proposed bend.'],
    ], tableNote: 'Inside radius and centerline radius are different dimensions. Keep the reference with the specified minimum. A radius multiplier from a different probe is not an approval for this assembly; a one-time installation bend also does not establish continuous-flex service.', links: [
      ['Review MI probe radius definitions and transition locations', '/thermocouples/mineral-insulated/#mi-probe-route'],
      ['Review a flexible sheath route and developed length', '/thermocouples/mineral-insulated/flexible/#specifications'],
      ['Send the proposed probe route and installed dimensions', '/request-a-quote/?product=mineral-insulated#sensor-rfq-checklist'],
    ] },
  ],
  [
    'Can You Cut a Thermocouple Probe to Make It Shorter?',
    'Do not shorten a finished sheathed probe unless its particular design permits the modification or an approved rebuild is specified. Cutting the measuring end can remove the junction; cutting elsewhere can disturb insulation, seals or terminations. A purpose-designed field-trimmable probe is a separate construction, not permission to cut any probe with the same thermocouple type or outside diameter.',
    { anchor: 'can-you-cut-a-thermocouple-probe', table: [
      ['What you want to shorten', 'What must remain defined'],
      ['Finished sheathed probe', 'Junction location and type, insulation, end seal, transition and terminal arrangement. Obtain a probe at the required length if the existing design does not permit trimming.'],
      ['Probe expressly designed for field trimming', 'The exact model instructions, permitted cut location, minimum remaining length, reassembly method and required checks. A product description alone is insufficient to approve the work.'],
      ['MI cable stock for fabrication', 'Cut stock still needs the specified junction, end preparation, moisture protection, termination and finished-assembly verification. It is not yet a completed sensing probe.'],
      ['Loose conductors or external extension leads', 'Identify conductor type, grade, polarity and termination method. Changing lead length is different from cutting the sheath or moving the measuring junction.'],
    ], tableNote: 'First establish which length is wrong: overall sheath length, installed reference-to-tip length, nozzle projection or external lead length. Adjustable mounting may change insertion only where its approved range and the equipment clearance allow. It does not change the physical probe length. Continuity alone does not establish insulation integrity, calibration or suitability after modification.', links: [
      ['Distinguish MI cable stock from a finished probe', '/temperature-sensors/accessories/extension-wire/mineral-insulated/#mi-thermocouple-cable-stock-selection'],
      ['Review adjustable mounting without assuming a different probe length', '/guides/thermocouple-compression-fitting-size/#fitting-seat-and-probe-depth'],
      ['Request a probe at the required installed length', '/request-a-quote/?product=mineral-insulated#sensor-rfq-checklist'],
    ] },
  ],
];

export const probeFitFaq = [
  ['Can every metal-sheathed thermocouple be bent?', 'No. Identify the construction and the permitted bend region on the selected drawing. The sheath, tip, transition, seal and connector can have different restrictions. Keep the radius definition and forming conditions with the actual assembly.'],
  ['Does a cut-to-length thermocouple mean any finished probe can be shortened?', 'No. Field-trimmable designs have their own permitted cut location, remaining length, preparation and inspection requirements. A conventional finished probe or raw MI cable is a different case.'],
];
