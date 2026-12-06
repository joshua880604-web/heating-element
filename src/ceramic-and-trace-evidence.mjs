// Manufacturer conditions stay with their cited product families. Numerical
// examples illustrate a check and do not establish HeatThermo assembly ratings.
const ceramicSource = 'https://www.tempco.com/Tempco/Resources/01-Band-Resources/CeramicBandsCatalogPages.pdf';
const cableSource = 'https://content.thermon.com/pdf/us_pdf_files/TEP0016-FP-Spec.pdf';
const controlSource = 'https://cdn.chemelex.com/Product%20Documents/Data%20Sheets/RAYCHEM-DS-H60447-Elexant4010i-EN.pdf';

export const ceramicAndTraceEvidence = [
  ['ceramic-band-heaters', [
    'Ceramic Band Heater Termination: Check Current per Circuit Before Choosing Leads',
    [
      'The ', ['Tempco ceramic band catalog, p. 1-62, Rev. 2 (10-2020)', ceramicSource],
      ', gives different maximum currents for lead-wire and screw terminations. Confirm the electrical circuit as well as the band’s mechanical fit when replacing a heater or changing its termination.',
    ], {
      anchor: 'ceramic-band-heater-terminal-current-per-circuit',
      answer: 'Compare the current of the actual electrical circuit with the selected termination’s limit. Tempco lists 12.5 A per circuit for lead-wire termination and 25 A for screw termination in the cited ceramic-band family. The existing hypothetical single 4,800 W circuit at 240 V gives 20 A nominally: above the lead-wire field and below the screw-terminal field. That comparison alone does not approve either the heater or its wiring. Verify the circuit diagram, voltage and tolerances, terminal temperature, conductor and enclosure requirements; mechanical halves or extra terminals do not establish how the load is connected.',
      table: [
        ['Tempco source field or nominal example', 'Termination and circuit check'],
        ['Lead-wire termination', 'The cited family lists 12.5 A maximum per circuit for lead-wire termination. This is not a statement that any fitted lead, connector or junction box can carry that current at every temperature.'],
        ['Screw termination', 'The same source lists 25 A maximum per circuit for screw terminations. The higher current field does not settle the required enclosure, conductor size, torque, terminal temperature or access for the actual assembly.'],
        ['Hypothetical single circuit: 4,800 W at 240 V', 'For the stated nominal resistive circuit, I = P/V = 20 A. That exceeds the source’s 12.5 A lead-wire field but is below its 25 A screw-terminal field. Passing this current comparison alone is not an approval of the screw-terminal construction or installed circuit.'],
        ['Voltage and number of circuits', 'The source lists 480 VAC maximum per termination, with dual voltage depending on heater configuration. Identify voltage, power and terminals for each actual circuit. Do not treat two mechanical sections or multiple terminals as proof of a particular series, parallel or three-phase connection.'],
        ['Actual replacement documentation', 'Send the complete and per-circuit ratings, terminal diagram, supply, switching/protection arrangement and terminal-space drawing. Account for voltage and resistance tolerances and operating temperature when establishing the real maximum current; the simple nominal 20 A example does not include them.'],
      ],
      tableNote: 'The 12.5 A, 25 A and 480 VAC fields belong to Tempco’s cited family, not HeatThermo terminations. The 4,800 W example is hypothetical and supplies no actual terminal pinout or reconnection instructions. Verify the selected construction, temperature, insulation, circuit protection and approved wiring before confirming a replacement.',
      links: [
        ['Retain the radial build and guard-clearance check', '#tempco-ceramic-band-radial-build'],
        ['Identify the circuit across the rated terminals', '/guides/heating-element-resistance/#calculate-resistance-for-the-circuit-across-the-terminals'],
      ],
    },
  ]],
  ['constant-wattage-heating-cables', [
    'Constant Wattage Heat Tracing: The Output Still Depends on the Stated Supply Voltage',
    [
      'The ', ['Thermon FP specification TEP0016-0217, pp. 1–2', cableSource],
      ', describes parallel resistance cable with consistent output regardless of circuit length, while listing different output at different service voltages for the same cable code. Constant wattage does not mean voltage-independent output.',
    ], {
      anchor: 'constant-wattage-cable-voltage-and-power-off-exposure',
      table: [
        ['Thermon FP source condition', 'Published field and selection implication'],
        ['FP 10-2 at 208 V', 'The power-output table lists 7.5 W/ft with a 30 in heating zone. Use the output corresponding to the actual service voltage in the heat-loss comparison.'],
        ['FP 10-2 at 240 V', 'The same code is listed at 10 W/ft with the same 30 in zone. A part name containing “10” does not establish 10 W/ft at every supply voltage.'],
        ['Length, zones and delivered heat', 'The zone is the distance between bus connections and is the source’s minimum circuit length. Check permitted cut/termination positions and the active cable actually serving the pipe. The complete run must also satisfy the applicable voltage-specific maximum circuit length and protection requirements.'],
        ['Maintain temperature versus power-off exposure', 'Page 1 lists 150 °F (65 °C) maximum maintenance temperature, separately from 400 °F (204 °C) maximum continuous exposure with power off. The 204 °C field is not a powered maintain rating or permission to energize the cable at that temperature.'],
        ['Conditions outside the published table', 'The source calls for manufacturer review before connecting to voltages not shown in its chart. Confirm the exact cable, voltage, heat-loss conditions, controls, accessories and approved installation method rather than extrapolating from a generic constant-wattage description.'],
      ],
      tableNote: 'These codes, output and exposure limits belong to Thermon FP, not HeatThermo cable. The source’s rounded temperature equivalents are retained. A listed W/ft value is neither the complete pipe heat load nor a system approval, and a power-off exposure limit must not be substituted for a powered operating condition. Maintain the actual assembly and protection documentation.',
      links: [
        ['Retain the zone and maximum circuit-length comparison', '#thermon-fp-circuit-length-reference'],
        ['Compare self-regulating output and exposure conditions separately', '/heating-elements/heating-cables/self-regulating/#self-regulating-heat-trace-voltage-output-and-exposure'],
      ],
    },
  ]],
  ['heat-trace-controllers', [
    'Heat Trace Controller Inputs: Three Sensors Do Not Establish Three Heater Outputs',
    [
      'The ', ['RAYCHEM Elexant 4010i data sheet H60447, EN-2504', controlSource],
      ', describes a single-point heat-tracing controller with up to three temperature sensors. Its input, heater-switching and alarm-contact fields have different roles. Use the actual circuit and input configuration when specifying a replacement.',
    ], {
      anchor: 'heat-trace-controller-sensor-input-and-alarm-contact',
      table: [
        ['Elexant 4010i source field', 'What it establishes for the installation'],
        ['Three temperature-sensor inputs', 'The source lists three inputs, each individually configurable to a supported type. Its single-point controller and single-circuit ordering descriptions do not turn that input count into three independent heater power channels. Define how each sensor is used in the selected control scheme.'],
        ['Direct platinum RTD input', 'Page 4 lists a 100 Ω platinum RTD, three-wire, α = 0.00385 Ω/Ω/°C, with a −200 to +700 °C input range. It allows a three-conductor shielded extension with a maximum 20 Ω per conductor. This is a resistance limit, not one universal cable length or a complete installed accuracy allowance.'],
        ['Thermocouple input path', 'The source requires an external 4–20 mA converter for a thermocouple and lists 24 VDC loop power. A sensor-type selection does not establish a direct millivolt input. Match the converter’s thermocouple type, reference-junction treatment and scaling with the controller configuration.'],
        ['Alarm relay versus heater output', 'The alarm relay is listed as a Form-C dry contact, 3 A at 100–277 VAC, 50/60 Hz. This is distinct from the main heater-switching rating. Confirm the intended contact, voltage and load rather than using the alarm-contact field to size the heating circuit.'],
        ['Process input range versus enclosure conditions', 'A temperature-input range is not the controller’s allowable ambient temperature, the probe assembly’s rating or the cable’s maintain limit. Check the selected input, operating ambient, output variant and switching load separately on the project drawing.'],
      ],
      tableNote: 'These are RAYCHEM 4010i interface fields, not HeatThermo controller specifications or a wiring approval for another device. The 20 Ω value applies per conductor in the specified input construction; it does not remove lead imbalance or other measurement errors. Follow the exact model’s manual, terminal diagram and configured sensor roles. System protection and load switching require their own review.',
      links: [
        ['Check the main-output current at the actual controller ambient', '#heat-trace-controller-raychem-catalog-ratings'],
        ['Identify RTD element ends and wire groups', '/guides/pt100-wiring-diagram/'],
        ['Verify transmitter scaling and the receiving input separately', '/guides/temperature-sensor-calibration/#verify-a-transmitter-or-controller-input'],
      ],
    },
  ]],
];
