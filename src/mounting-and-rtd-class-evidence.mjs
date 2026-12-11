const flexibleCatalog = 'https://www.tempco.com/Tempco/Resources/09-Flexible-Resources/SiliRubberCatalogPages.pdf';
const tr10aSheet = 'https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6001_en_co.pdf';

export const mountingAndRtdClassEvidence = [
  ['silicone-rubber-heaters', [
    'Can More Clamp Pressure Fix a Silicone Heater Hot Spot?',
    ['The clamping instructions on page 9-13 of the ', ['Tempco flexible-heater catalog', flexibleCatalog], ' call for reasonably smooth rigid plates, protection against insulation damage and relief in the upper plate for the thicker lead exit. The stated recommended maximum pressure is 40 psi, approximately 0.276 MPa.'],
    {
      anchor: 'silicone-heater-clamping-pressure-and-lead-relief',
      answer: 'Check plate flatness, contact and lead-exit clearance before increasing clamp force. A plate bearing on the reinforced lead connection can leave the heating area poorly supported. Use a relief that accommodates the actual termination envelope and keep the active area in contact with the heated surface.',
      drawing: {
        src: '/assets/heatthermo-silicone-heater-clamping-relief.webp', width: 2304, height: 1344,
        alt: 'Original silicone heater clamping section showing smooth rigid plates, full contact beneath the active pad and a relieved upper plate over the reinforced lead exit',
        caption: 'Conceptual compression mounting, not to scale. The upper plate contacts the pad over its working area and has a relief over the thicker lead connection. The relief and cable space must follow the actual assembly drawing; no recess depth or bolt torque is specified here.',
        download: ['Download the vector diagram (SVG)', '/assets/heatthermo-silicone-heater-clamping-relief.svg'],
      },
      table: [
        ['Check before tightening', 'Installation decision'],
        ['Plate and contact area', 'Check both mating surfaces for flatness, rough edges, debris and interruptions in contact. Page 9-12 also identifies trapped air beneath flexible heaters as a cause of hot spots.'],
        ['Thicker lead connection', 'Relieve the upper plate over the reinforced termination. Keep the wire route free of crushing, sharp edges and strain at the connection.'],
        ['40 psi in the cited instructions', 'Treat this as Tempco’s recommended maximum for the described clamping method, not a target pressure or a tightening torque. Use the selected heater and clamp design requirements.'],
        ['Uneven heating after assembly', 'Verify contact, sensor position and the temperatures of the heated surface, pad and lead exit under the actual load. More bolt torque does not establish uniform contact.'],
      ],
      tableNote: 'The pressure guidance belongs to the cited mounting instructions. Plate stiffness, fastener pattern and actual bearing area determine pressure distribution; the pressure value alone cannot specify a bolt torque.',
      links: [['Check the complete lead-exit clearance stack', '#silicone-rubber-heater-mounting'], ['Check watt density and the loaded-temperature conditions', '#silicone-heater-pad-area-basis-and-loaded-temperature']],
    },
  ]],
  ['polyimide-heaters', [
    'Can a 200 °C Film Heater Use Any Adhesive Backing?',
    ['Page 9-4 of the ', ['Tempco flexible-heater catalog', flexibleCatalog], ' lists 200 °C continuous operation for its SHK construction. Page 9-12 separately lists 149 °C continuous and 260 °C intermittent for the described PSA mounting option. Keep the heater construction, attachment and exposure conditions together when reviewing an assembly.'],
    {
      anchor: 'polyimide-heater-continuous-temperature-and-adhesive',
      answer: 'Select the attachment by its own temperature and contact requirements. A film heater’s 200 °C continuous catalog figure does not qualify every adhesive for that temperature. A 175 °C continuous bond-line requirement, for example, exceeds the cited PSA’s 149 °C continuous field even though it is below the SHK heater figure.',
      table: [
        ['Temperature or contact check', 'How to use the published field'],
        ['SHK construction: 200 °C continuous', 'This is the cited heater-construction limit. Check the selected part, lead termination and attachment separately.'],
        ['PSA option: 149 °C continuous', 'Compare this with the hottest continuous temperature at the adhesive interface, rather than only the process sensor reading. Confirm that the specified adhesive is the one in the actual assembly.'],
        ['PSA option: 260 °C intermittent', 'Keep this separate from continuous duty. It does not raise the SHK construction limit or define an acceptable exposure duration for an unspecified assembly.'],
        ['Uniform bond and installed temperatures', 'The mounting instructions require a clean, smooth surface and consistent adhesion, without trapped air. Verify the bond line, heater and lead connection under the intended load and heating cycle.'],
      ],
      tableNote: 'These are separate manufacturer catalog fields, not a tested 200 °C adhesive-backed combination. Confirm the complete ordered assembly and approved mounting process before accepting its service temperature.',
      links: [['Check outline tolerance and the lead-tab envelope', '#polyimide-film-heater-outline-tolerance-and-lead-exit'], ['Retain the voltage and wattage check for a replacement', '#polyimide-heater-catalog-same-size-ratings']],
    },
  ]],
  ['rtd', [
    'Does Class A Apply at the Required Pt100 Temperature?',
    ['Page 4 of the ', ['WIKA TR10-A data sheet TE 60.01, February 2026', tr10aSheet], ' ties accuracy-class validity to the sensor construction and connection method. Its Class A interval is −100 to +450 °C for wire-wound construction and −30 to +300 °C for thin-film construction.'],
    {
      anchor: 'pt100-class-a-temperature-range-and-wiring',
      answer: 'Check the declared accuracy interval as well as the operating range. At a required 400 °C point, the cited TR10-A wire-wound Class A interval includes the point, while its thin-film Class A interval does not. A Class A label without the construction, temperature interval and connection is insufficient to accept the replacement.',
      table: [
        ['Selection question', 'Check against the specified probe'],
        ['Can I apply the Class A formula at 400 °C?', 'The Class A expression gives ±(0.15 + 0.002 × 400) = ±0.95 °C. Use it only where the ordered probe declares Class A at that temperature; arithmetic does not extend the thin-film Class A interval.'],
        ['Can I keep the same class with two wires?', 'The cited TR10-A sheet excludes Class A and AA for the two-wire connection method. Verify the exact configuration rather than carrying the class over from a three- or four-wire variant.'],
        ['Does an operating-temperature limit establish the class?', 'An assembly being suitable for a temperature does not establish Class A there. Compare its declared class interval, element construction and connection with the required measuring points.'],
        ['Is ±0.95 °C the installed system accuracy?', 'That is the evaluated Class A tolerance at 400 °C, within the applicable class interval. Instrument, wiring, self-heating, immersion and other installation effects remain separate contributions.'],
      ],
      tableNote: 'The connection restrictions and intervals above are from the cited WIKA Pt100 model. The ±0.95 °C figure is a calculation from the class formula, not a calibration result or a measured HeatThermo probe specification.',
      links: [['Compare the assembled RTD class limits and intervals', '#rtd-tolerance-classes'], ['Check the matching instrument wiring', '/guides/pt100-wiring-diagram/']],
    },
  ]],
];
