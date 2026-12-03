// Supplier documents explain evaluation inputs and control functions. They do
// not establish a HeatThermo pressure rating, allowable velocity or trip setting.
const wellSource = 'https://www.wika.com/media/Data-sheets/Temperature/Thermowells/ds_tw9510_en_co.pdf';
const heaterSource = 'https://content.chromalox.com/-/media/chromalox/documents/product-pdfs/im/im-pd495.ashx?rev=18bd86d3dfaf45cd8ce22c2804b958ba&hash=F84DB7E7CB1B6BCBBB116C58AE139B47';

export const wellAndFlowEvidence = [
  ['thermowells', [
    'Thermowell Flow Review: Convert the Actual Flow Before Checking the Stem',
    [
      'Page 4 of ', ['WIKA data sheet TW 95.10, August 2026', wellSource],
      ', separates thermowell geometry, material and flange rating from process flow and fluid density. Its optional ASME PTC 19.3 TW-2016 calculation addresses vortex-induced dynamic damage as well as static loading from lateral flow and process pressure. A flange pressure class alone does not supply an allowable flow velocity.',
    ], {
      anchor: 'thermowell-actual-flow-and-mechanical-review',
      table: [
        ['Evaluation input', 'What to provide or calculate'],
        ['Actual line flow and pipe inside diameter', 'For an explicitly hypothetical full circular pipe with 100 mm actual inside diameter and 60 m³/h volumetric flow at line conditions: Q = 60/3,600 = 0.01667 m³/s; A = π × 0.100²/4 = 0.007854 m²; average axial velocity Q/A ≈ 2.12 m/s. This is a bulk-flow conversion, not an acceptable thermowell velocity or a local velocity measurement.'],
        ['Flow units and reference conditions', 'State mass or volume flow and its units. For gas volume quoted at standard or normal conditions, include the reference temperature and absolute pressure and obtain the actual line-condition volume flow. A nominal pipe size does not supply its actual inside diameter.'],
        ['Installed stem and connection drawing', 'Identify the drawing revision, insertion and unsupported geometry, root and tip diameters, bore, stem profile, material and process connection. Show the nozzle and any proposed support. Do not replace the installed evaluation geometry with the exposed-tip projection alone.'],
        ['Fluid properties and operating cases', 'Give fluid composition, density and viscosity at the stated conditions, with the temperature, pressure and flow for each case to be evaluated. Include startup and operating ranges rather than a single normal-flow value. State any changes of fluid or operating duty.'],
        ['Requested mechanical evaluation', 'Agree the applicable calculation standard, edition and its applicability to the actual construction. The cited WIKA document names ASME PTC 19.3 TW-2016; that identifies its published evaluation basis, not certification of an arbitrary well or a claim about the latest edition. Request the calculation inputs and results for the actual drawing and process cases.'],
      ],
      tableNote: 'The 100 mm / 60 m³/h example assumes a full circular pipe and actual line-condition volume flow. It does not calculate local crossflow at the stem, wake frequency, natural frequency, stress, fatigue or pressure acceptance. WIKA’s document describes its own thermowells and optional calculation service. A HeatThermo installation needs its own geometry, material and process review; an existing calculation must be checked against any changed inputs.',
      links: [
        ['Locate the process face and probe seating face', '#thermowell-projection-and-probe-fit'],
        ['Separate well lagging from probe extension', '#thermowell-lagging-and-sensor-extension'],
        ['Review thermowell selection and flow-induced loading', '/guides/thermowell-selection-guide/#review-material-and-flow-conditions'],
      ],
    },
  ]],
  ['circulation-heaters', [
    'Circulation Heater Startup and Shutdown: Verify Flow, Process Control and Overtemperature Protection',
    [
      ['Chromalox PD495, September 2026, pages 7, 20 and 22–23', heaterSource],
      ', calls for minimum design flow before energizing, distinguishes process sensors from element overtemperature sensors, and requires commissioning checks before operation. These functions need an equipment-specific sequence: a pump command or a normal outlet-temperature display alone does not demonstrate the required flow through the heater.',
    ], {
      anchor: 'circulation-heater-flow-permissive-and-shutdown',
      table: [
        ['Operating stage or function', 'Requirement to resolve for the actual heater'],
        ['Before enabling heater power', 'Confirm commissioning is complete, the correct fluid path is established and the specified minimum design flow is present through the heater. PD495 requires flow and overtemperature protective devices to be tested before power is applied. For a liquid system, confirm filling and venting using the approved procedure.'],
        ['Process temperature control', 'The manual describes a thermocouple or RTD providing feedback from the process stream to its temperature controller. Identify the sensor location, target, range and power-control action. This control function is separate from the element overtemperature function.'],
        ['Element overtemperature protection', 'PD495 describes element-temperature sensors connected to a dedicated safety shutdown control system. Identify the supplied sensor, limit device and final power-disconnection action on the actual wiring diagram. An outlet sensor alone is not evidence that the heating-element temperature is within its limit.'],
        ['Reduced or lost flow', 'Page 20 calls for de-energizing or derating if the design flow is reduced or stopped. Use only the response permitted for the selected heater, medium and operating condition; do not interpret “derating” as permission to continue heating at zero flow. Obtain the actual flow threshold, detection method, response time and reset conditions.'],
        ['Normal shutdown and residual heat', 'Page 7 requires residual heat removal before flow is eliminated. Define the power-off sequence and any continued circulation or other approved cooling provision. Obtain the actual temperature endpoint and operating conditions; the manual does not establish a universal pump run-on time for every circulation heater.'],
        ['Commissioning record and replacement', 'Record the tested flow permissive, process-controller response, overtemperature trip and reset, and the shutdown sequence against the approved unit and control drawings. Recheck compatibility when changing the heater, fluid, pump, sensors or control system. Do not assume a replacement heater includes the complete protection system.'],
      ],
      tableNote: 'This is a specification and commissioning review based on the cited Chromalox equipment manual, not a wiring diagram or a HeatThermo trip-setting schedule. Establish minimum flow, permitted power, sensor locations, interlock logic, reset behavior and cooling requirements for the actual assembly. Hazardous-area requirements in the manual apply only to the identified installation and approvals.',
      links: [
        ['Check power at the actual flow and temperature rise', '#circulation-heater-flow-and-power'],
        ['Match the full order number and separate temperature limits', '#circulation-heater-order-and-temperature-boundaries'],
        ['Review oil viscosity and minimum flow for an oil loop', '/heating-elements/circulation-heaters/inline-oil/'],
      ],
    },
  ]],
];
