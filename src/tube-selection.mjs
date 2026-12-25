// Catalog values and illustrative installation inputs are separated in docs/tube-selection.md.
export const tubeExamples = new Map([
  ['ceramic-thermocouple-protection-tubes', {
    title: 'Will the insert press against the ceramic tip at the drawing limits?',
    intro: 'A legacy WRS-120-T listing gives 650 mm overall and 500 mm insertion. Neither dimension gives the usable bore depth. Suppose a replacement drawing confirms 500 ± 1 mm from the insert seat to the outside tip, an 8 ± 1 mm flat bottom and a 490 ± 1 mm insert.',
    table: [
      ['Cold fit', 'Bore depth', 'Tip gap'],
      ['Nominal', '492 mm', '+2 mm'],
      ['Tightest', '490 mm', '−1 mm'],
    ],
    caseText: 'At the tightest limits, subtract the thickest bottom (9 mm) from the shortest reach (499 mm). The longest insert is 491 mm. Forcing the fitting closed would load the ceramic end. If the design requires 2 mm of cold clearance, specify a maximum insert reach of 488 mm and recheck the junction position.',
    next: 'Ask for the minimum usable depth at the actual insert diameter, especially for a rounded end. If cracks appear only during furnace restarts, check the heat-up sequence as well as fit. KYOCERA recommends gradual, uniform heating for DEGUSSIT assemblies. Obtain the insertion procedure for the exact grade and diameter.',
    source: ['KYOCERA guidance on ceramic tube handling and thermal shock', 'https://www.kyocera-fineceramics.de/fileadmin/user_upload/Download/Sonstiges/advice-treatment-thermocouple-protection-tubes.pdf'],
    tool: 'tubeBottom',
    presets: [
      ['Nominal fit', {reach: 500, base: 8, insert: 490}],
      ['Tightest fit', {reach: 499, base: 9, insert: 491}],
    ],
  }],
  ['silicon-carbide-thermocouple-protection-tubes', {
    title: 'Will a longer SiC replacement still pass through the furnace opening?',
    intro: 'A furnace needs a 1,100 mm tube overall through a 26 mm clear port, with 1 mm free on each side. Compare two standard 3M Grade F sintered SiC sizes. Each listed maximum length belongs to one OD and bore pair.',
    table: [
      ['OD × ID (mm)', 'Max. length', 'Side reserve'],
      ['22 × 12', '1,050 mm', '+1 mm'],
      ['28 × 16', '1,200 mm', '−2 mm'],
    ],
    caseText: 'The 22 mm tube clears the port but falls 50 mm short. The 28 mm size offers 100 mm of length reserve but needs at least a 30 mm opening at nominal OD. Neither row meets both requirements. Ask whether the supplier can make the longer tube within the original diameter.',
    next: 'Send the port drawing, required overall length, supported span and atmosphere during startup and operation. For a substitute grade, ask for compatibility with the actual gas or melt and any required gas-tightness evidence for the tube and closure. A matching OD alone cannot establish either.',
    source: ['3M Grade F silicon carbide protection tubes, standard sizes', 'https://multimedia.3m.com/mws/media/993479O/3m-silicon-carbide-thermocouple-protection-tubes.pdf'],
    tool: 'sicEnvelope',
    presets: [
      ['22 mm tube', {required: 1100, limit: 1050, opening: 26, od: 22, radial: 1}],
      ['28 mm tube', {required: 1100, limit: 1200, opening: 26, od: 28, radial: 1}],
    ],
  }],
  ['silicon-nitride-thermocouple-protection-tubes', {
    title: 'What maximum joint diameter should go on the insert drawing?',
    intro: 'The International Syalons 28 mm OD sheath has a 16 mm bore with a +1/−2 mm tolerance. The smallest permitted bore is 14 mm. Assume the buyer requires 0.5 mm total diametral clearance at the widest joint, or 0.25 mm per side when centered.',
    table: [
      ['Max. joint', 'Clearance', 'Reserve'],
      ['15 mm', '−1 mm', '−1.5 mm'],
      ['13.5 mm', '+0.5 mm', '0 mm'],
    ],
    caseText: 'Subtract the full 0.5 mm allowance from 14 mm to get a 13.5 mm maximum joint. That joint uses the entire allowance. A 15 mm joint would require a guaranteed clear passage of at least 15.5 mm. Measuring only the open end can miss a restriction farther down.',
    next: 'Mark the largest weld, sleeve or crimp on the drawing. Agree on a full-depth gauge check with the supplier and confirm straightness, thermal movement and tip clearance. For a molten aluminium bath, identify the alloy and flux before approving the sheath grade.',
    source: ['International Syalons protection sheaths, bore tolerances and grades', 'https://www.syalons.com/wp-content/uploads/2018/05/Syalon-Thermocouple-Protection-Sheaths.pdf'],
    tool: 'nitridePassage',
    presets: [
      ['Existing joint', {bore: 16, minus: 2, insert: 15, gap: 0.5}],
      ['Revised joint', {bore: 16, minus: 2, insert: 13.5, gap: 0.5}],
    ],
  }],
  ['quartz-thermocouple-protection-tubes', {
    title: 'What changes when a 1,200 °C peak becomes a continuous hold?',
    intro: 'Use the Heraeus electrically fused quartz values of 1,160 °C continuous and 1,300 °C short-term. Compare two recipes with the same maximum tube temperature. Use the hottest part of the tube, which may run hotter than the controller setpoint near a radiant element.',
    table: [
      ['Hold', 'Hold margin', 'Peak margin'],
      ['1,140 °C', '+20 °C', '+100 °C'],
      ['1,200 °C', '−40 °C', '+100 °C'],
    ],
    caseText: 'The second recipe exceeds the continuous limit by 40 °C even though the peak comparison still shows 100 °C to spare. The first recipe also needs supplier review because the material table gives no permitted time at peak. Do not average the two temperatures over the cycle.',
    next: 'Send a temperature trace with dwell times, cycles per shift and hot support locations. If the tube turns cloudy near a handling point, document fingerprints, alkali deposits and cleaning history for a devitrification review. Confirm the grade and loaded tube limits before extending a hold.',
    source: ['Heraeus Covantics thermal data and surface contamination guidance', 'https://www.heraeus-covantics.com/knowlegde-base/properties'],
    tool: 'quartzDuty',
    presets: [
      ['1,140 °C hold', {hold: 1140, peak: 1200, continuous: 1160, short: 1300}],
      ['1,200 °C hold', {hold: 1200, peak: 1200, continuous: 1160, short: 1300}],
    ],
  }],
]);
