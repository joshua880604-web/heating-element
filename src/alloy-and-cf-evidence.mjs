// Material properties and supplier interface limits are not delivered HeatThermo
// probe ratings, material certificates or feedthrough acceptance results.
const alloySource = 'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-600.pdf';
const cfSource = 'https://www.accuglassproducts.com/thermocouple/cf-feedthroughs';

export const alloyAndCfEvidence = [
  ['inconel-thermocouples', [
    'Alloy 600 Sheath Data: Material Identity and Melting Range Do Not Rate the Probe',
    [
      'Specify the sheath grade separately from the thermocouple conductors and complete assembly limits. Page 1 of ',
      ['Special Metals publication SMC-027, September 2008', alloySource],
      ', identifies INCONEL alloy 600 as UNS N06600 / W.Nr. 2.4816. Its chemistry table and typical physical constants describe the material; they do not qualify a finished temperature probe for a process.',
    ], {
      anchor: 'inconel-600-material-identity-and-probe-temperature', quickAnswer: true,
      table: [
        ['Alloy source field or probe check', 'How to use it in a replacement specification'],
        ['Specific sheath alloy', 'The source identifies alloy 600 as UNS N06600 / W.Nr. 2.4816. Request the actual sheath material designation, applicable purchase specification and traceable material documentation. A trade-family name alone does not identify every alloy grade or the delivered tube condition.'],
        ['Selected limiting composition fields', 'Table 1 lists nickel plus cobalt at 72.0% minimum, chromium at 14.0–17.0% and iron at 6.00–10.00%. These are selected fields from the source’s limiting composition table, not a complete composition list or a chemical test result for a HeatThermo sheath.'],
        ['Typical melting range, not probe service temperature', 'Table 2 lists 1,354–1,413 °C (2,470–2,575 °F). The publication identifies physical constants as typical values unsuitable for specification use. A material’s melting interval is not a continuous-duty, peak-temperature or pressure rating for a thermocouple assembly.'],
        ['Thermocouple conductor and junction', 'Record the actual thermocouple designation, such as Type K or N, its required input curve, junction construction and acceptance criteria. The outside sheath’s alloy designation does not identify the internal measuring pair, calibration class or installed response.'],
        ['Conditions along the complete probe', 'Provide sheath diameter and wall or construction requirements, tip and exposed-length temperatures, atmosphere, hold time and cycling. Identify the mounting, insulation, transition, cable and connector limits at their own locations. Obtain an assembly-specific service limit instead of using the material property table as the probe rating.'],
      ],
      tableNote: 'The cited 2008 material bulletin is a source for alloy identity and the stated material fields, not a HeatThermo material certificate or proof of performance in a particular gas, liquid or cleaning exposure. Confirm the actual tube grade and condition, conductor pair, insulation, junction and each termination against the process and drawing. Do not infer service life, pressure acceptance or a temperature limit from melting range or alloy name.',
      links: [
        ['Review the sheath, junction and lead transition separately', '#inconel-probe-sheath-selection'],
        ['Locate bends and excluded transition sections in an MI probe', '/thermocouples/mineral-insulated/#mi-thermocouple-bend-and-transition-reference'],
        ['Keep measuring-junction grounding separate from sheath material', '/guides/grounded-vs-ungrounded-thermocouples/#thermocouple-junction-comparison'],
      ],
    },
  ]],
  ['cf-thermocouple-feedthroughs', [
    'CF Thermocouple Feedthrough Bakeout: Separate Flange, Seal and Connector Limits',
    [
      'A CF flange temperature limit does not rate the complete thermocouple feedthrough. The ',
      ['Accu-Glass Type-K CF feedthrough family specifications', cfSource],
      ', list different temperature fields for the feedthrough, CF flange and attached connectors, with overall ratings adjusted to the lowest-rated component. Confirm the selected model, supplied accessories and actual temperature at each component.',
    ], {
      anchor: 'cf-feedthrough-flange-seal-and-connector-temperature',
      table: [
        ['Accu-Glass family field', 'What it does and does not establish'],
        ['CF flange only: 450 °C', 'The source assigns this field to the CF flange. It does not authorize a 450 °C bake of the complete feedthrough, its hermetic seal, attached connector or cable. Check the complete assembly’s approved bakeout configuration and cycle.'],
        ['Feedthrough: 250 °C', 'This is a separate family specification for the feedthrough. Use the exact part drawing and instructions to confirm operating versus bakeout conditions, exposure duration and any restrictions; do not replace this field with the higher flange value.'],
        ['Connector on each side', 'The source lists an air-side Delrin connector at 80 °C and a vacuum-side PEEK connector at 250 °C. Identify the connector actually fitted on each side and its local exposure. A cooler external connector and a hot vacuum flange require a documented temperature arrangement; do not assume all components have the same temperature or limit.'],
        ['Supplied parts and bakeout configuration', 'The page states connectors and cable assemblies are supplied separately unless the item is designated a kit. Record the selected feedthrough, mating connectors, leads and installed accessories. Removing one accessory does not by itself establish a new approved bakeout temperature.'],
        ['Vacuum range versus leak-test acceptance', 'The family page lists 1 × 10⁻¹⁰ Torr in its UHV vacuum-range field. Torr describes pressure, not a helium leak rate. Specify the required leak-rate limit with units, test method, test conditions and report for the actual assembly; the pressure-range field is not a delivered leak-test result.'],
      ],
      tableNote: 'These are attributed family-level Accu-Glass fields, not HeatThermo feedthrough specifications or a model-specific bakeout schedule. Check flange and gasket geometry, hermetic assembly, thermocouple alloys, both mating connectors and cables as installed. Agree the temperature map, cycle and vacuum acceptance for the delivered configuration; a flange style alone does not certify UHV performance.',
      links: [
        ['Count thermocouple pairs separately from power contacts', '/temperature-sensors/accessories/vacuum-feedthroughs/#thermocouple-feedthrough-pairs-and-power-contacts'],
        ['Specify loop terminals and their vacuum boundary', '/temperature-sensors/accessories/vacuum-feedthroughs/uhv-loop/#uhv-loop-feedthrough-flange-and-termination'],
        ['Identify each thermocouple pair and its polarity', '/guides/thermocouple-wire-color-code/#identify-thermocouple-wire-polarity'],
      ],
    },
  ]],
];
