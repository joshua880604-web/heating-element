const ssr = 'https://files.omron.eu/downloads/latest/datasheet/en/j166_g3na_solid_state_relays_datasheet_en.pdf';
const scr = 'https://ccipower.com/system/files/brochures/1022-1025-Datasheet-2.00_0.pdf';
const panel = 'https://www.rittal.com/imf3/none/5_3097/Rittal_Whitepaper_Cooling_Industrial_Enclosures_with_Filt_5_3097';
const limit = 'https://www.chromalox.com/en/products-and-technologies/component-technologies/controls-and-sensors/temperature-and-process-controls/safety-limit-controllers';
const cap = 'https://assets.danfoss.com/documents/59982/AP172686419929en-000201.pdf';
const bi = 'https://www.wika.com/media/Data-sheets/Temperature/Temperature-switches/ds_tv3502_en_co.pdf';

export const powerCases = [
  ['solid-state-relays', [
    'Will a relay selected for 20 A carry a cold heater at high line?',
    ['Read the curve for the exact relay, heat sink and air temperature at the relay inlet. The ', ['Omron G3NA engineering data, page 6', ssr],
      ', show the G3NA-225B-UTU with a Y92B-A150N or Y92B-N150 heat sink at 25 A up to 40 °C and about 15 A at 60 °C. Check the relay voltage range and mounting instructions separately. The following figures describe a separate hypothetical circuit.'],
    {
      anchor: 'ssr-high-line-current', sizingTool: 'relayHeadroom',
      answer: 'A 12 Ω heater draws 20 A at 240 V when hot. With a cold resistance of 10.5 Ω and 252 V across it, the same branch initially draws 24 A RMS. Check how long that current persists and how often the start repeats.',
      table: [
        ['Operating condition', 'Comparison with an illustrative 22 A continuous allowance'],
        ['Hot at high line', '252 V ÷ 12 Ω gives 21 A. The remaining 1 A depends on maintaining the specified cooling conditions.'],
        ['Cold at high line', '252 V ÷ 10.5 Ω gives 24 A. This exceeds the continuous allowance by 2 A. Obtain the current versus time record and the permitted repetitive overload data.'],
      ],
      selectionCase: 'If only the first batch of a shift trips protection, compare cold starts with hot restarts. Ask for the minimum element resistance including tolerance, the supply range and the start interval. A one-cycle non-repetitive surge rating cannot qualify repeated starts lasting several seconds.',
      tableNote: 'The calculator holds resistance fixed at the entered value during full conduction. Use the voltage across that branch. Check semiconductor fuse coordination and an independent means of disconnecting heat if the output fails closed.',
      links: [['Check case temperature on a dedicated heat sink', '#ssr-case-temperature'], ['Review the independent high limit', '/temperature-controls/temperature-limit-controllers/']],
    },
  ]],
  ['scr-power-controllers', [
    'How much heat does a 60° SCR firing delay deliver?',
    ['Identify the feedback variable first. The ', ['Control Concepts 1022 and 1025 data sheet, pages 1–3', scr],
      ', describes single-phase controllers with RMS load voltage proportional to the command. At half rated RMS voltage, a fixed resistance dissipates one quarter of rated power. A controller linear in real power would instead deliver half power at midspan.'],
    {
      anchor: 'scr-phase-angle-power', sizingTool: 'phaseDelay',
      answer: 'A 60° delay leaves 120° of conduction in each half-cycle. The high-voltage portion around the sine peak still reaches the heater, so about 80.45% of full power remains. Enter the observed firing delay measured from voltage zero.',
      table: [
        ['Delay on a 240 V sine supply', 'One fixed 24 Ω element, 2,400 W at full conduction'],
        ['60°', 'About 215.27 V RMS and 1,930.8 W. Counting only the fraction of time on would predict 1,600 W.'],
        ['90°', 'About 169.71 V RMS and 1,200 W. Here half the time happens to give half the power.'],
        ['120°', 'About 106.12 V RMS and 469.2 W. The peak is now outside the conducting interval.'],
      ],
      selectionCase: 'A chart showing 12 mA on a linear 4–20 mA input establishes midspan only. Ask for the output mode, any current limit and a simultaneous power trace from an analyzer rated for the waveform and crest factor. Use the burst check for groups of whole cycles.',
      tableNote: 'For symmetric firing with delay α in radians, the power fraction q = (π − α + sin(2α)/2) / π follows from integrating squared sine over conduction. Load RMS voltage = supply RMS voltage × √q. Divide its square by resistance for watts. Excludes transformer loads, three-phase bridges and hot resistance changes.',
      links: [['Check whole-cycle burst operation', '#scr-burst-meter'], ['Interpret the command signal', '#scr-heater-command-scaling']],
    },
  ]],
  ['heater-control-panels', [
    'Will a filter fan keep the panel cool with all zones on?',
    ['The ', ['Rittal filter fan application paper', panel],
      ', explains how an outlet filter and internal restrictions move a fan away from its free-air rating. Obtain the fan curve and pressure loss for the inlet, cabinet and outlet under the intended filter maintenance condition.'],
    {
      anchor: 'panel-filter-airflow', sizingTool: 'cabinetFlow',
      answer: 'Start with the watts released inside the enclosure. Add the losses of simultaneously active switching devices, power supplies, transformers and other internal loads. Exclude heat delivered to the process outside the panel.',
      table: [
        ['Example heat balance', 'What the fan has to deliver'],
        ['300 W net loss, 30 °C inlet, 40 °C exhaust', 'At 1.2 kg/m³ and 1,005 J/(kg·K), about 89.6 m³/h must pass through the enclosure. A 110 m³/h free-air fan delivering 75 m³/h through the filters falls short.'],
        ['Inlet rises to 35 °C', 'The same exhaust target allows only 5 K of rise. The flow requirement doubles to about 179.1 m³/h. At 40 °C inlet the target is unattainable by ventilation alone.'],
      ],
      selectionCase: 'When trips appear only with the door closed, review the installed flow path for air bypassing the heat sinks. Record inlet, exhaust and local component air temperatures at simultaneous full load. Check the enclosure protection rating with the proposed openings and consider closed-loop cooling where dust or washdown prevents ventilation.',
      tableNote: 'Delivered flow in m³/h = 3,600 × net watts ÷ (inlet air density × specific heat × exhaust temperature rise). Account for heat through the walls and external gains once in the net load. The steady air balance does not predict local hot spots.',
      links: [['Compare simultaneous branch currents', '#panel-unequal-zones'], ['Check relay current at local ambient', '/temperature-controls/solid-state-relays/#ssr-high-line-current']],
    },
  ]],
  ['temperature-limit-controllers', [
    'Can a high limit trip on time and still exceed the permitted peak?',
    ['The ', ['Chromalox LIMIT product description', limit],
      ', identifies a latching, manually resettable relay that de-energizes on a high limit. The relay state records one event. To establish when heating stopped, qualified personnel also need evidence from the final switching device and the heater circuit.'],
    {
      anchor: 'limit-peak-after-cutoff', sizingTool: 'limitCoast',
      answer: 'Yes. A limit may operate within its trip band while the protected part continues to heat. Match the demand, loss of heater current and peak to one synchronized reference at the specified location. Apply the project peak criterion separately.',
      table: [
        ['Illustrative recorded sequence', 'What the evidence supports'],
        ['Demand at 180 °C, current ceases at 182 °C', 'A 2 K rise occurred before power interruption. Compare event timestamps with the permitted response time. The temperature difference alone cannot establish the delay.'],
        ['Peak at 188 °C with current still off', 'Another 6 K appeared after cutoff. Review stored heat, sensor lag and measuring location. Check the sample interval for a missed peak.'],
        ['190 °C ceiling, 3 K upper allowance', 'The assessed upper value is 191 °C. The run does not establish compliance with the peak criterion.'],
      ],
      selectionCase: 'If current continues beyond the allowed shutdown time, keep the equipment out of service for qualified investigation. Review the independent sensing path, possible failed-closed power switches and the device that interrupts heater power. Do not bypass protection to reproduce the fault.',
      tableNote: 'Use an approved test record with a rising trace and the specified upper allowance. This comparison cannot predict a safe trip setting or validate a safety function. A reset must follow the approved restart sequence.',
      links: [['Check the trip band separately', '#limit-trip-interval'], ['Review fault and reset requirements', '#temperature-limit-trip-and-reset']],
    },
  ]],
  ['capillary-thermostats', [
    'Will a one-metre capillary reach the bulb pocket after routing?',
    ['The ', ['Danfoss thermostat handling guide', cap],
      ', warns that flattening or repeatedly bending the tube at one spot can impair operation. Its bend guidance applies to the appliance thermostats it covers. Obtain the radius and straight exit requirements for the industrial unit being ordered.'],
    {
      anchor: 'capillary-route-length', sizingTool: 'capillaryRoute',
      answer: 'A route with 850 mm of straight runs, four 90° bends of 25 mm centreline radius and 75 mm of service length needs about 1,082 mm of usable capillary. A one-metre assembly would be about 82 mm short.',
      table: [
        ['Drawing check', 'How to avoid a false fit'],
        ['Measure the same endpoints', 'Confirm where the supplier starts and ends the usable length. Exclude the sensing bulb and rigid end fittings unless the drawing explicitly includes them.'],
        ['Count each arc once', 'Measure straight runs only to the tangent points. Each quarter turn adds π × radius ÷ 2, or about 39.27 mm here. A traced centreline that already follows the bends includes this length.'],
        ['Allow for service', 'Check door travel, vibration, restraint and clearance from hot surfaces. Include extra service length only if it has not already been measured.'],
      ],
      selectionCase: 'A door-mounted replacement can fit while closed and pull on the capillary when opened. Request a longer approved assembly or revise the mounting route. Never shorten the sealed tube by cutting it or force a sharper bend to make up a shortage.',
      tableNote: 'The example assumes equal quarter turns and an illustrative radius. Trace mixed bends directly on the drawing. Verify bulb contact, sensing location and the required response to capillary failure separately.',
      links: [['Check bulb seating and pocket fit', '#capillary-thermostat-bulb-pocket-fit'], ['Compare the published bulb dimensions', '#robertshaw-5300-bulb-dimensions']],
    },
  ]],
  ['bimetal-temperature-switches', [
    'How warm could an automatic thermal switch be when it recloses?',
    ['The ', ['WIKA TFS135 data sheet TV 35.02', bi],
      ', describes a reset temperature typically 15 to 30 K below switching temperature. A typical differential alone cannot establish the highest permissible restart temperature. The example below uses separate hypothetical guaranteed limits.'],
    {
      anchor: 'bimetal-reclosure-range', sizingTool: 'resetEnvelope',
      answer: 'For a normally closed contact that opens on heating, subtract the smallest guaranteed differential from the highest opening temperature to bound the warmest reclosure. For the coldest reclosure use the lowest opening temperature and largest differential.',
      table: [
        ['Opening range 95 to 105 °C, differential 15 to 25 K', 'Cooling behavior to check'],
        ['Warmest bound', '105 °C − 15 K = 90 °C. If the project requires reclosure at or below 85 °C, this combination leaves a 5 K shortfall.'],
        ['Coldest bound', '95 °C − 25 K = 70 °C. If the mounting surface stays above 70 °C, some units may stay open for the entire idle period.'],
      ],
      selectionCase: 'A sample opens at 100 °C and recloses at 80 °C. That pair gives a 20 K differential for that cycle. Request paired limits or a guaranteed reset band for the lot, with ramp rate, mounting pressure, sensing surface and contact load defined.',
      tableNote: 'Independent extremes give a conservative envelope when their correlation is unknown. Use a specified reset band directly when available. The calculation excludes manual-reset devices and contacts that close on heating. Automatic reclosure may restart a load and cannot satisfy a requirement for a latched manual reset by itself.',
      links: [['Identify the contact action', '#bimetal-heating-nc-and-cooling-no'], ['Review latching protection', '/temperature-controls/temperature-limit-controllers/']],
    },
  ]],
];
