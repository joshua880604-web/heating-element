// Material data and supplier examples explain selection boundaries. They do not
// establish the dimensions or operating limits of a Lichengda finished probe.
const sicSource = 'https://www.syalons.com/materials/silicon-carbide/';
const sic10 = 'https://www.syalons.com/wp-content/uploads/2018/03/sycarb-10-datasheet.pdf';
const sic20 = 'https://www.syalons.com/wp-content/uploads/2018/03/sycarb-20-datasheet.pdf';
const nitrideSource = 'https://www.syalons.com/wp-content/uploads/2018/05/Syalon-Thermocouple-Protection-Sheaths.pdf';
const nitrideUse = 'https://www.syalons.com/wp-content/uploads/2018/03/user-guide-001.pdf';
const quartzSource = 'https://www.heraeus-covantics.com/knowlegde-base/properties';
const wireSource = 'https://www.tempco.com/wp-content/uploads/2025/12/TCWire_ExtWireCatalogPages.pdf';

export const protectionAndNobleWireEvidence = [
  ['silicon-carbide-thermocouple-protection-tubes', [
    'SiC Protection Tube: Identify the Grade Before Comparing Material Properties',
    [
      'The ',
      ['International Syalons silicon carbide material references', sicSource],
      ', distinguish sintered SiC from silicon reaction-bonded SiC. The two published material examples below have different properties even though both are described as silicon carbide. Identify the actual tube grade before using a material table in a replacement inquiry.',
    ], {
      anchor: 'sic-protection-tube-grade-and-test-conditions', sizingTool: 'sicEnvelope',
      table: [
        ['Published material property', 'Sycarb 10', 'Sycarb 20'],
        ['Material designation', 'Sintered SiC (SSiC)', 'Silicon reaction-bonded SiC (SiSiC)'],
        ['Typical density', '3.15 g/cm³', '3.10 g/cm³'],
        ['Room-temperature thermal conductivity', '150 W/(m·K)', '110 W/(m·K)'],
      ],
      tableNote: 'The supplier identifies these as typical test-body data, not guaranteed properties of an arbitrary tube. Thermal conductivity alone does not establish a protected thermocouple’s response time: wall geometry, probe fit, contact and process heat transfer also matter. Specify the tube’s grade, bore and outside dimensions, closed tip, support and atmosphere through the operating cycle. Material porosity or density is not a pressure rating or a leak-test result for the finished tube and its seal. No universal SiC working temperature or HeatThermo material grade is inferred here.',
      links: [
        ['Check the Sycarb 10 property sheet and test-data limitation', sic10],
        ['Check the Sycarb 20 property sheet and test-data limitation', sic20],
        ['Locate the supported tube and exposed hot span', '/thermocouples/high-temperature/#furnace-thermocouple-installation'],
      ],
    },
  ]],
  ['silicon-nitride-thermocouple-protection-tubes', [
    'Silicon Nitride Protection Tube: Check Minimum Bore, Not Only Nominal Size',
    [
      'The ',
      ['International Syalons thermocouple protection sheath guide, p. 1', nitrideSource],
      ', includes asymmetric bore tolerances. The nominal size pairs below also appear on the supplier’s current sheath page. They show why a replacement probe must be checked against the minimum bore and its own maximum diameter.',
    ], {
      anchor: 'silicon-nitride-tube-minimum-bore-fit', sizingTool: 'nitridePassage',
      table: [
        ['Supplier guide example', 'Dimensions and interpretation'],
        ['Nominal 28 mm OD × 16 mm ID', 'The guide gives OD 28 ± 1 mm, ID 16 +1/−2 mm and maximum length 2,000 ± 3 mm. The stated bore interval is 14–17 mm; 16 mm is not a guaranteed minimum.'],
        ['Nominal 22 mm OD × 12 mm ID', 'The guide gives OD 22 ± 1 mm, ID 12 +1/−2 mm and maximum length 2,000 ± 3 mm. The stated bore interval is 10–13 mm. Confirm the ordered length and actual usable depth.'],
        ['Hypothetical probe-fit check', 'For the first example, an independently assumed maximum probe diameter of 15.0 mm exceeds the 14 mm minimum bore by 1.0 mm. It therefore fails a worst-case dimensional fit check even though it is smaller than the nominal 16 mm bore.'],
        ['Closed end and mounting', 'Specify usable internal depth, tip-wall geometry, straightness and any locating groove separately. Overall length and nominal OD/ID do not locate the internal probe tip or establish minimum wall thickness.'],
        ['Material and handling', 'The source describes silicon-nitride-based Sialon grades for specified non-ferrous molten-metal duties. Match the grade to the actual alloy, flux and cycle. Follow the selected tube’s handling procedure; thermal-shock behaviour depends on the component geometry as well as the material.'],
      ],
      tableNote: 'These dimensions are supplier examples, not HeatThermo stock sizes or recommended probe clearances. The supplier’s web page and older guide differ on the maximum lengths of some other sizes; those disputed length entries are not reproduced here. Confirm the current drawing revision, grade, tolerances, usable bore and support before ordering. The 15.0 mm probe is a teaching assumption, not a specified companion probe.',
      links: [
        ['Cross-check the supplier’s current sheath size list', 'https://www.syalons.com/products/thermocouple-sheaths/'],
        ['Read the supplier’s component-handling guide', nitrideUse],
        ['Compare the grade requirements for a SiC tube', '/temperature-sensors/accessories/ceramic-protection-tubes/silicon-carbide/#sic-protection-tube-grade-and-test-conditions'],
      ],
    },
  ]],
  ['quartz-thermocouple-protection-tubes', [
    'Quartz Protection Tube: Separate Softening Temperature From Working Conditions',
    [
      'The thermal-data table on ',
      ['Heraeus Covantics’ properties page', quartzSource],
      ', gives separate softening, continuous-working and short-term-working temperatures for its material categories. A softening temperature is not a continuous service rating for a finished protection tube.',
    ], {
      anchor: 'quartz-tube-softening-and-service-conditions', sizingTool: 'quartzDuty',
      table: [
        ['Source material category', 'Published thermal fields'],
        ['Electrically fused quartz', 'Softening: 1,710 °C; maximum working temperature continuous: 1,160 °C; short-term: 1,300 °C.'],
        ['Flame fused quartz', 'Softening: 1,660 °C; maximum working temperature continuous: 1,110 °C; short-term: 1,250 °C.'],
        ['Fused silica', 'Softening: 1,600 °C; maximum working temperature continuous: 950 °C; short-term: 1,200 °C.'],
        ['Identify the actual tube', 'These are the source’s material categories. Obtain the specified grade and manufacturing route, tube dimensions, surface condition and support arrangement rather than assigning a category from appearance alone.'],
        ['Define the installed exposure', 'Give the sustained temperature, peak and duration, atmosphere, deposits and cleaning conditions. Review deformation, contamination and devitrification for the actual tube, loading and cycle. A material table does not establish a pressure boundary or assembly lifetime.'],
      ],
      tableNote: 'The numbers are attributed material-reference fields, not HeatThermo quartz-tube ratings or operating recommendations. The cited summary does not define a permitted peak duration or the mechanical load for a particular protection tube. Confirm those conditions and all probe, seal, lead and mounting limits with the finished assembly specification.',
      links: [
        ['Show the tube support and the hot-zone boundary', '/thermocouples/high-temperature/#furnace-thermocouple-installation'],
        ['Compare a ceramic protection arrangement for the actual process', '/temperature-sensors/accessories/ceramic-protection-tubes/'],
      ],
    },
  ]],
  ['platinum-thermocouple-wire', [
    'Platinum–Rhodium Sensing Wire Is a Different Item From R/SX Cable',
    [
      'Pages 14-102 and 14-111 of the ',
      ['Tempco thermocouple wire catalog', wireSource],
      ', distinguish precious-metal sensing wire from compensating extension cable. Its R/SX examples use copper/#11 alloy, not the platinum–rhodium sensing pairs identified above. Keep the two purchase items and their temperature conditions separate.',
    ], {
      anchor: 'platinum-sensing-wire-and-rsx-cable',
      table: [
        ['Tempco R/SX extension example', 'Published cable field and its meaning'],
        ['TCW-123-103, 20 gauge solid, FEP insulation', 'Copper/#11 compensating-alloy pair; the table lists a maximum cable temperature of 400 °F (204 °C). That is not a Type R or S sensing-junction range.'],
        ['TCW-123-104, 20 gauge solid, glass braid', 'The same named compensating-alloy pair is listed with 900 °F (482 °C) cable temperature. The higher insulation field does not turn the conductors into platinum sensing wire or establish the compensating accuracy interval.'],
        ['Precious-metal sensing-wire inquiry', 'Specify the thermocouple designation and alloy of each leg separately, diameter, length and delivery form. Keep positive and negative spools identified with their own material and lot records.'],
        ['Transition to a compensating cable', 'Identify the approved cable designation, polarity, transition locations and temperatures, and the instrument input. Obtain the applicable thermoelectric tolerance and compensation interval; do not derive them from insulation temperature.'],
        ['What the acceptance record must cover', 'Distinguish alloy identification and wire dimensions from thermoelectric testing. Record the applicable specification, test or reference-junction conditions and lot identity for the material actually supplied. The cable examples do not certify a precious-metal wire lot.'],
      ],
      tableNote: 'The manufacturer cable rows are explanatory third-party examples, not HeatThermo precious-metal wire models or working limits. R/SX is not a general designation for Type B extension wiring. Use the exact sensor and cable specifications for the complete measurement chain.',
      links: [
        ['Check Type R, S and B conductor and cable designations', '/guides/thermocouple-wire-color-code/#type-r-and-type-b-cable-and-polarity'],
        ['Mark each interface in the measurement chain', '/guides/temperature-sensor-calibration/#decide-which-part-of-the-measurement-chain-to-check'],
      ],
    },
  ]],
];
