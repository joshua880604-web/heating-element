export const infraredVerification = [
  ['quartz-infrared-heating-elements', [
    'How far should a quartz emitter sit from a sheet with hot spots at the center?',
    ['In ', ['Ceramicx report CCII-00107, section 2.3', 'https://www.ceramicx.com/download/18.704530a319e62e1275e2468b/1780559163802/CCII-00107-Quartz-glass-comparison-1.pdf'],
      ', a sensor maps incident heat flux on a grid at multiple distances. For a replacement, repeat the same grid over the actual sheet width with the production reflector and protective window in place.'],
    {
      anchor: 'quartz-working-distance', sizingTool: 'quartzMap',
      answer: 'Compare the lowest and highest irradiance measured at each working distance against a window established by product trials. More distance may even out the pattern but leave the edges too cold. Tube wattage alone cannot tell you which plane works.',
      table: [
        ['Illustrative process window of 6–10 kW/m²', 'What the measured extremes would mean'],
        ['100 mm from the face, readings of 7–12 kW/m²', 'The minimum clears the lower limit by 1 kW/m², but the hottest point exceeds the upper limit by 2 kW/m². The limiting margin is −2 kW/m².'],
        ['150 mm from the face, readings of 6.5–9 kW/m²', 'The lowest reading has 0.5 kW/m² to spare and the highest has 1 kW/m². The smaller margin is 0.5 kW/m² before allowing for measurement uncertainty.'],
        ['Sheet height varies during travel', 'Repeat the grid at the nearest and farthest product surfaces. Include edges, seams between emitters and any shadow from a guard. Record where each extreme occurs.'],
      ],
      selectionCase: 'If a new quartz window leaves a cold stripe, compare its grade, thickness and transmission over the emitter spectrum with the previous window. Check for deposits and reflector misalignment. Repeat the map at the same stabilized input and validate part temperature before changing spacing or power.',
      tableNote: 'The signed margin is the smaller of measured minimum minus required minimum and permitted maximum minus measured maximum. Distances label measured planes. The calculation does not extrapolate using an inverse-square law or predict unmeasured points.',
      links: [['Check body, leads and unheated ends', '#quartz-emitter-ceramicx-stqh-reference'], ['Review the Ceramicx working-distance guidance', 'https://www.ceramicx.com/resources/faq/ir-faq/whats-the-optimum-distance-to-have-between-an-infrared-emitter-and-the-target-material']],
    },
  ]],
  ['carbon-fiber-infrared-heating-elements', [
    'How much energy does a coated web absorb from a carbon infrared emitter?',
    ['The ', ['Noblelight emitter comparison, page 9', 'https://www.noblelight.com/media/media/hng/doc_hng/products_and_solutions_1/infrared_emitters_and_systems/IR_products_ENupdate_23.pdf'],
      ' lists a 2 µm peak for its carbon twin tube. That peak describes one source. A wet coating, dry film and backing can absorb different fractions of its full spectrum.'],
    {
      anchor: 'carbon-web-absorption', sizingTool: 'carbonAbsorption',
      answer: 'Use the irradiance reaching the web and the total reflected and transmitted fractions for the same sample and spectrum. Multiply the remaining fraction by incident irradiance and time in the heated zone. A measurement of the complete web includes energy absorbed by the backing.',
      table: [
        ['Illustrative coating trial', 'Energy balance at the web'],
        ['20% reflected and 15% transmitted', 'The sample absorbs 65%. At 8 kW/m² incident irradiance the absorbed radiant power is 5.2 kW/m². Include diffuse as well as specular components.'],
        ['600 mm of exposure at 3 m/min', 'The web spends 12 seconds in the zone. Each square metre receives 96 kJ of incident radiation and absorbs 62.4 kJ under the assumed conditions.'],
        ['Transmission rises to 35% at the same reflectance', 'Absorptance falls to 45%. At the same speed and irradiance the absorbed energy falls to 43.2 kJ/m². Check whether more energy now reaches the carrier or belt.'],
      ],
      selectionCase: 'For a coating that skins over while remaining wet underneath, compare sample moisture or residual solvent and backing temperature after each pass. Record coat weight, initial moisture, airflow and line speed. If absorption changes appreciably during drying, evaluate successive zones with their own optical data and exposure times.',
      tableNote: 'Use incident-spectrum-weighted values for the installed geometry. A visible color or single-wavelength reading cannot establish broadband absorption. Absorbed radiant energy alone cannot determine evaporation, final temperature or cure.',
      links: [['Check the radiation balance in NIST SP 250-94, equation 1', 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.250-94.pdf'], ['Compare emission spectra with material absorption', 'https://www.noblelight.com/en/etc/industries_and_applications/infrared_heat/emission_spectra_of_infrared_lamps.html'], ['Verify active span across the web', '#parameter-example']],
    },
  ]],
  ['halogen-infrared-heating-elements', [
    'Why does a quartz halogen bank trip at cold start but run normally when warm?',
    ['The ', ['USHIO quartz infrared heater catalog, page 29', 'https://www.ushio.com/files/catalog/qih-heater-catalog.pdf'],
      ' explains how tungsten resistance changes with temperature. It gives a typical inrush of about 7–10 times operating current for the lamps discussed and notes that both duration and magnitude depend on the lamp.'],
    {
      anchor: 'halogen-lamp-cold-start', sizingTool: 'halogenStart',
      answer: 'Check how many cold filaments start together on the same circuit. Compare running current, first-cycle RMS current and the instantaneous peak separately. For the estimate below, obtain a lamp-specific first-cycle RMS value at the actual starting conditions. A peak-current multiplier cannot supply that value.',
      table: [
        ['Example with six parallel 1,000 W lamps at 240 V', 'One single-phase circuit at full voltage'],
        ['All filaments hot', 'Each lamp draws about 4.17 A at its rating. The bank draws 25 A. This is the operating load after warm-up.'],
        ['All six start cold together', 'Assume a measured first-cycle RMS current of 35 A per lamp. Adding those RMS values gives an upper bound of 210 A for that interval.'],
        ['Last two lamps start after four have stabilized', 'The four hot lamps draw about 16.67 A. Add 70 A for the cold pair to obtain an RMS upper bound of about 86.67 A. If the earlier lamps are still warming, this assumption fails.'],
      ],
      selectionCase: 'For repeated startup trips, have a qualified technician compare the cold-start waveform and duration with the lamp, controller and protection data. Confirm the actual firing mode, restart interval and permitted switching frequency. Ask the manufacturer about compatible soft-start control. Keep the specified protective devices in service.',
      tableNote: 'The estimate adds RMS current magnitudes over the same first cycle for identical lamps. It assumes all earlier groups are fully hot. It cannot establish peak current, pulse energy, breaker coordination or a safe delay. Review every switching step and circuit individually.',
      links: [['Check holder travel and lamp seating', '#parameter-example'], ['Review tungsten lamp characteristics in USHIO’s technical guide', 'https://www.ushio.com/files/manual/ushio-halogen-technical-specifications.pdf']],
    },
  ]],
  ['ceramic-infrared-heating-elements', [
    'Can a shorter ceramic heater bank maintain the same process at higher line speed?',
    ['The ', ['Ceramicx full trough element reference', 'https://www.ceramicx.com/infrared-products/infrared-element/ceramic-element/ceramic-trough-element/full-trough-element-fte'],
      ' describes a ceramic emitter with a 2–10 µm emission range. Compare trials on the actual sheet grade, thickness and surface finish. An emitter face temperature cannot establish the temperature through the sheet.'],
    {
      anchor: 'ceramic-ir-dwell-time',
      answer: 'Check exposure time and electrical energy per metre separately. A shorter heated path cuts exposure even if the bank draws the same total power. Matching the original electrical energy per metre at a higher speed can still leave a thin surface layer hot and the back face cold.',
      table: [
        ['Illustrative thermoforming line', 'Time and electrical input'],
        ['1.5 m heated path at 3 m/min, 6 kW mean input', 'Exposure is 30 seconds. The bank supplies 120 kJ per metre of travel. Record the front and back temperatures at the forming station.'],
        ['Same path at 5 m/min', 'Exposure falls to 18 seconds and input falls to 72 kJ/m. Matching 120 kJ/m would require 10 kW mean input, subject to the approved equipment limits.'],
        ['Shorter 1.0 m bank at 5 m/min', 'Even at a hypothetical 10 kW the exposure is only 12 seconds. Restoring 30 seconds at this speed would require 2.5 m of effective heated travel. Evaluate the available space and thermal profile.'],
      ],
      selectionCase: 'If a sheet sags on the emitter side but forms poorly at the corners, compare front, back and edge readings at the same point after heating. Record reflector condition, element spacing, standby duration and the first sheets after restart. Trial the approved zone settings on sample material before accepting a shorter bank.',
      tableNote: 'Exposure in seconds equals heated length in metres × 60 divided by speed in m/min. The line calculator uses mean electrical power over the run. Check optical absorption, losses and heat penetration separately before changing installed wattage.',
      links: [['Compare electrical energy at both speeds', '#ceramic-emitter-line-energy'], ['Verify trough spacing and body dimensions', '#ceramic-ir-ceramicx-trough-catalog-dimensions'], ['Review Ceramicx guidance on sample tests', 'https://www.ceramicx.com/resources/faq/ir-faq/how-do-i-choose-the-best-infrared-emitter-for-my-application']],
    },
  ]],
];
