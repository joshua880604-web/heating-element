import { pt100ResistanceChart, typeKMillivoltChart } from './product-references.mjs';

export const glossary = [
  {
    id: 'air-fryer-heating-element', name: 'Air Fryer Heating Element',
    definition: 'A heating element fitted in a forced-air cooking chamber. Match the tube profile, fan and guard clearance, mount and original electrical rating.',
    related: ['Air Fryer Heating Elements', '/heating-elements/tubular-heaters/air-fryer/'],
  },
  {
    id: 'air-handler-heating-element', name: 'Air Handler Heating Element',
    definition: 'An electrical heater in the path of air moving through a cabinet or duct section. A tubular rack is specified by its air path, stage ratings, mounting and protection requirements.',
    related: ['Air Handler Heating Elements', '/heating-elements/duct-heaters/air-handlers/'],
  },
  {
    id: 'aluminum-foil-heater', name: 'Aluminum Foil Heater',
    definition: 'A low-profile heater with an insulated resistance element and an aluminum foil facing that spreads heat into the mating surface. Its outline, heated area and mounting method depend on the equipment.',
    related: ['Aluminum Foil Heaters', '/heating-elements/flexible-heaters/aluminum-foil/'],
  },
  {
    id: 'aluminum-platen-heater', name: 'Aluminum Platen Heater',
    definition: 'An electrically heated aluminum plate that transfers heat through a tooling or process face. Specify the contact geometry, heating zones, sensor locations and the test conditions for temperature uniformity.',
    related: ['Aluminum Platen Heaters', '/heating-elements/cast-in-heaters/aluminum-platens/'],
  },
  {
    id: 'armored-thermocouple', name: 'Armored Thermocouple',
    definition: 'A thermocouple assembly with mechanical protection around a length of its signal cable. Specify the armor length and dimensions, transition fittings, route and environment.',
    related: ['Armored Thermocouple Probes', '/thermocouples/armored/#armored-thermocouple-lead-route'],
  },
  {
    id: 'autoclave-heating-element', name: 'Autoclave Heating Element',
    definition: 'A heater that supplies heat to water in an autoclave steam generator. The equipment drawing defines the connection, tube envelope, operating conditions and electrical rating.',
    related: ['Autoclave Heating Elements', '/heating-elements/immersion-heaters/autoclave/'],
  },
  {
    id: 'autoclave-thermocouple', name: 'Autoclave Thermocouple',
    definition: 'A temperature probe fitted to the measuring point specified for an autoclave. Its mount, seal, installed depth and instrument input must match the equipment drawing.',
    related: ['Autoclave Thermocouples', '/thermocouples/autoclave/'],
  },
  {
    id: 'band-heater-with-thermocouple', name: 'Band Heater with Thermocouple',
    definition: 'A band heater assembly with a thermocouple at a defined sensing point. The heater load and the thermocouple circuit have separate wiring requirements.',
    related: ['Band Heaters with Thermocouples', '/heating-elements/band-heaters/with-thermocouple/'],
  },
  {
    id: 'baseboard-heating-element', name: 'Baseboard Heating Element',
    definition: 'A finned electric heater core for an enclosure that directs warm air into a room. Specify the fin envelope, supports, expansion clearance and electrical rating.',
    related: ['Electric Baseboard Heating Elements', '/heating-elements/tubular-heaters/finned/baseboard/'],
  },
  {
    id: 'bayonet-thermocouple', name: 'Bayonet Thermocouple',
    definition: 'A thermocouple with a bayonet cap that engages a matching adapter. Some assemblies use a spring to maintain contact between the probe tip and the measurement surface.',
    related: ['Spring-Loaded & Bayonet Thermocouples', '/thermocouples/spring-loaded/'],
  },
  {
    id: 'bayonet-tank-heater', name: 'Bayonet Tank Heater',
    definition: 'A tank heater configuration with a removable electric insert and a separate closed sleeve in contact with the liquid. Specify the vessel interface, sleeve and insert dimensions and withdrawal clearance.',
    related: ['Bayonet Tank Heaters', '/heating-elements/immersion-heaters/bayonet/#bayonet-heater-insert-and-sleeve'],
  },
  {
    id: 'bare-wire-thermocouple', name: 'Bare Wire Thermocouple',
    definition: 'Two uninsulated thermocouple alloy wires joined at a measuring bead. The fixture or insulating spacers support and separate the bare conductors away from the junction.',
    related: ['Bare Wire Thermocouples', '/thermocouples/fine-wire/bare-wire/'],
  },
  {
    id: 'bearing-metal-thermocouple', name: 'Bearing Metal Thermocouple',
    definition: 'A thermocouple fitted to a specified point in a bearing pad or shell. Match the sensing depth, pocket, retention, lubrication exposure and monitor input to the assembly.',
    related: ['Bearing Metal Thermocouples', '/thermocouples/bearing-metal/'],
  },
  {
    id: 'bearing-rtd', name: 'Bearing RTD',
    definition: 'A resistance temperature detector fitted to a pocket in a stationary bearing shell or housing. The pocket and probe dimensions locate the sensing point, and the cable route must clear the moving parts.',
    related: ['Bearing RTD Probes', '/temperature-sensors/rtd/bearing-probes/'],
  },
  {
    id: 'bimetal-thermometer', name: 'Bimetal Thermometer',
    definition: 'A mechanical thermometer whose bonded metals deform in response to temperature and move a dial pointer. The dial, stem and connection are sized for the measurement point and viewing position.',
    related: ['Bimetal Thermometers', '/temperature-sensors/bimetal-thermometers/'],
  },
  {
    id: 'bimetal-temperature-switch', name: 'Bimetal Temperature Switch',
    definition: 'A mechanical switch that opens or closes contacts when a bimetal sensing element reaches a specified temperature. Specify trip and reset behavior, contact action and the electrical load.',
    related: ['Bimetal Temperature Switches', '/temperature-controls/bimetal-switches/'],
  },
  {
    id: 'bolt-on-thermocouple', name: 'Bolt-On Thermocouple',
    definition: 'A contact temperature sensor secured to equipment by a sensing bolt or ring lug. The seating surface, fastener geometry and lead route determine its installed position.',
    related: ['Bolt-On Thermocouples', '/thermocouples/surface-mount/bolt-on/'],
  },
  {
    id: 'brew-kettle-heating-element', name: 'Brew Kettle Heating Element',
    definition: 'An immersion heater fitted to an electric brewing kettle. Heated sheath area, minimum liquid level and cleaning access are part of the vessel specification.',
    related: ['Brew Kettle Heating Elements', '/heating-elements/immersion-heaters/brew-kettle/'],
  },
  {
    id: 'bulb-and-capillary-thermostat', name: 'Bulb and Capillary Thermostat',
    definition: 'A mechanical temperature switch that senses at a remote bulb. A sealed capillary carries the pressure change from the bulb to the switch mechanism.',
    related: ['Bulb and Capillary Thermostats', '/temperature-controls/capillary-thermostats/'],
  },
  {
    id: 'cartridge-heater', name: 'Cartridge Heater',
    definition: 'A cylindrical electric heater designed to transfer heat to a solid material through a fitted bore, such as a mold, die or sealing jaw.',
    related: ['Custom Cartridge Heaters', '/heating-elements/cartridge-heaters/'],
  },
  {
    id: 'cartridge-heater-bore-clearance', name: 'Cartridge Heater Bore Clearance',
    definition: 'The difference between the bore diameter and the heater outside diameter at a specified temperature. The allowable fit depends on heat transfer, machining tolerance, operating temperature and removal needs.',
    related: ['Custom Cartridge Heaters', '/heating-elements/cartridge-heaters/'],
  },
  {
    id: 'cartridge-heater-controller-kit', name: 'Cartridge Heater Controller Kit',
    definition: 'A specified cartridge heater together with temperature sensing and control components for a defined heating zone. Identify the heater duty, sensor input, controller output and switching requirements.',
    related: ['Cartridge Heaters with Controllers', '/heating-elements/cartridge-heaters/with-controller/#cartridge-heater-controller-matching'],
  },
  {
    id: 'cast-barrel-heater', name: 'Cast Barrel Heater',
    definition: 'A cast-metal heater with an embedded element and a machined face that transfers heat into an extruder barrel. Specify the zone and split casting, element load, and cooling layout where applicable.',
    related: ['Cast Aluminum Extruder Barrel Heaters', '/heating-elements/cast-in-heaters/extruder-barrel/#cast-barrel-heater-zone-and-cooling'],
  },
  {
    id: 'cast-iron-plate-heater', name: 'Cast Iron Plate Heater',
    definition: 'An electric heater with a cast iron body that transfers heat through a contact face. The finished plate, mounting points and heating zone are specified for the equipment drawing.',
    related: ['Cast Iron Plate Heaters', '/heating-elements/cast-iron-heaters/'],
  },
  {
    id: 'chemical-immersion-heater', name: 'Chemical Immersion Heater',
    definition: 'A heater used in a chemical process bath. The full bath and cleaning chemistry, wetted materials, active loading and lowest operating liquid level define the assembly requirements.',
    related: ['Chemical Tank Immersion Heaters', '/heating-elements/immersion-heaters/chemical-tanks/'],
  },
  {
    id: 'ceramic-cartridge-heater', name: 'Ceramic Cartridge Heater',
    definition: 'A compact resistance heater with a ceramic body supporting or insulating its heating element. Body fit, active zone and termination are specified to the assembly.',
    related: ['Ceramic Cartridge Heaters', '/heating-elements/cartridge-heaters/ceramic/'],
  },
  {
    id: 'ceramic-contact-plate-heater', name: 'Ceramic Contact Plate Heater',
    definition: 'A rigid ceramic heater plate that transfers heat through a contact face. Specify the plate and mating geometry, support, heated footprint, loads and uniformity requirements.',
    related: ['Ceramic Contact Plate Heaters', '/heating-elements/ptc-ceramic-heaters/contact-plates/#ceramic-plate-heater-contact-layout'],
  },
  {
    id: 'ceramic-fiber-heater', name: 'Ceramic Fiber Heater',
    definition: 'A furnace heater module with an electrical resistance element mounted in a formed ceramic fiber insulation body. The hot-face shape and zone layout match the chamber.',
    related: ['Ceramic Fiber Heaters', '/heating-elements/ceramic-fiber-heaters/'],
  },
  {
    id: 'ceramic-heating-element-insulator', name: 'Ceramic Heating Element Insulator',
    definition: 'A ceramic support or spacer that locates a heating conductor and helps maintain electrical separation. Specify the wire seat, mounting, expansion clearance, material and exposure.',
    related: ['Ceramic Insulators for Heating Elements', '/heating-elements/open-coil-heaters/ceramic-insulators/#ceramic-heater-insulator-fit'],
  },
  {
    id: 'ceramic-infrared-heating-element', name: 'Ceramic Infrared Heating Element',
    definition: 'A radiant heater in which an electrical resistance conductor heats a ceramic body. Face profile, emitter spacing and working distance affect how radiation reaches the work surface.',
    related: ['Ceramic Infrared Heating Elements', '/heating-elements/infrared-heaters/ceramic/'],
  },
  {
    id: 'ceramic-sheathed-thermocouple', name: 'Ceramic-Sheathed Thermocouple',
    definition: 'A temperature sensor assembly with a ceramic protection tube around the measuring element. Tube material, supports, atmosphere and cycling are specified with its instrument connection.',
    related: ['Ceramic-Sheathed Thermocouples', '/thermocouples/high-temperature/ceramic-sheathed/'],
  },
  {
    id: 'ceramic-strip-heater', name: 'Ceramic Strip Heater',
    definition: 'A strip or channel heater with ceramic insulation around its resistance element. The installed profile, terminal clearance and heat transfer path determine its configuration.',
    related: ['Ceramic Strip Heaters', '/heating-elements/strip-heaters/ceramic/'],
  },
  {
    id: 'ceramic-terminal-block', name: 'Ceramic Terminal Block',
    definition: 'A set of insulated terminals for equipment wiring with a ceramic body. Select the complete block by voltage, current, conductor range, pole spacing and installed temperature.',
    related: ['Ceramic Terminal Blocks for Heaters', '/temperature-controls/ceramic-terminal-blocks/'],
  },
  {
    id: 'ceramic-thermocouple-insulator', name: 'Ceramic Thermocouple Insulator',
    definition: 'A ceramic piece with one or more bores that supports and separates conductors in a thermocouple assembly. Specify the bore geometry, fit, material and service conditions.',
    related: ['Ceramic Thermocouple Insulators', '/temperature-sensors/accessories/ceramic-insulators/'],
  },
  {
    id: 'ceramic-thermocouple-protection-tube', name: 'Ceramic Thermocouple Protection Tube',
    definition: 'A ceramic tube that shields a thermocouple sensing element during furnace or kiln service. Its material, bore, wall thickness and supports depend on the installed geometry, atmosphere and thermal cycle.',
    related: ['Compare Ceramic Protection Tube Materials', '/temperature-sensors/accessories/ceramic-protection-tubes/#alumina-vs-silicon-carbide'],
  },
  {
    id: 'cf-thermocouple-feedthrough', name: 'CF Thermocouple Feedthrough',
    definition: 'A thermocouple signal connection through a vacuum boundary with a CF knife-edge flange. Specify the mating seal, pin pairs, alloys and vacuum and bakeout requirements.',
    related: ['CF Flange Thermocouple Feedthroughs', '/temperature-sensors/accessories/vacuum-feedthroughs/cf-flange/'],
  },
  {
    id: 'coil-immersion-heater', name: 'Coil Immersion Heater',
    definition: 'A tubular immersion element formed into a spiral or helix. Its outline must fit the vessel and its active turns must operate below the specified minimum liquid level.',
    related: ['Coil Immersion Heaters', '/heating-elements/immersion-heaters/coil/'],
  },
  {
    id: 'coffee-machine-heating-element', name: 'Coffee Machine Heating Element',
    definition: 'A resistance heater fitted to a coffee machine boiler for hot water or steam. Its mount, seal, heated length and electrical rating match the boiler specification.',
    related: ['Coffee Machine Heating Elements', '/heating-elements/immersion-heaters/coffee-machine/'],
  },
  {
    id: 'cold-end', name: 'Cold End',
    definition: 'The length of a heater outside the active heated section, often near a termination or mounting point. Adjacent hot sections can still transfer heat into the cold end.',
    related: ['Heating Element Watt Density', '/guides/heating-element-watt-density/'],
  },
  {
    id: 'cold-junction-compensation', name: 'Cold-Junction Compensation',
    definition: 'A correction an instrument applies for the temperature at the thermocouple reference connection so it can convert measured voltage into the temperature at the sensing junction.',
    related: ['How to Use the Type K mV Chart', typeKMillivoltChart + '#how-to-read-type-k-chart'],
  },
  {
    id: 'compressed-air-heater', name: 'Compressed Air Heater',
    definition: 'An in-line assembly that heats air as it flows through a chamber. Specify air flow and its reference conditions, pressure, temperature rise and allowable pressure drop.',
    related: ['In-Line Compressed Air Heaters', '/heating-elements/circulation-heaters/compressed-air/'],
  },
  {
    id: 'compression-fitting-thermocouple', name: 'Compression Fitting Thermocouple',
    definition: 'A sheathed thermocouple mounted using a ferrule and fitting. Specify the sheath diameter, process connection, sealing requirement and installed sensing depth.',
    related: ['Compression Fitting Thermocouples', '/thermocouples/threaded-probes/compression-fitting/'],
  },
  {
    id: 'composite-repair-heating-blanket', name: 'Composite Repair Heating Blanket',
    definition: 'A flexible contact heater specified for a composite part or repair area with a documented cure schedule. Include the heated footprint, part shape, required temperature profile and sensor locations.',
    related: ['Composite Repair Heating Blankets', '/heating-elements/flexible-heaters/silicone-rubber/composite-repair-blankets/#composite-blanket-footprint-and-cure-cycle'],
  },
  {
    id: 'constant-wattage-heating-cable', name: 'Constant Wattage Heating Cable',
    definition: 'A heat trace cable rated for a specified output per unit length at the design supply. Construction, circuit length and the temperature controls determine how it is specified.',
    related: ['Constant Wattage Heating Cables', '/heating-elements/heating-cables/constant-wattage/'],
  },
  {
    id: 'concrete-curing-tank-heater', name: 'Concrete Curing Tank Heater',
    definition: 'An immersion heater for water surrounding concrete test specimens during curing. The mounting rim, specimen racks, water level and thermal duty define the installed layout.',
    related: ['Concrete Curing Tank Heaters', '/heating-elements/immersion-heaters/over-the-side/curing-tanks/'],
  },
  {
    id: 'convection-oven-heating-element', name: 'Convection Oven Heating Element',
    definition: 'A tubular resistance heater in the air path of a fan-driven oven. The ring or formed profile is specified by the fan opening, baffle, mounts and electrical rating.',
    related: ['Convection Oven Heating Elements', '/heating-elements/tubular-heaters/convection-ovens/'],
  },
  {
    id: 'copper-sheathed-immersion-element', name: 'Copper-Sheathed Immersion Element',
    definition: 'A tubular heater with a copper outer sheath that transfers heat to the surrounding water. Water chemistry and operating conditions determine whether the sheath and other wetted components are suitable.',
    related: ['Copper-Sheathed Immersion Heating Elements', '/heating-elements/immersion-heaters/copper/'],
  },
  {
    id: 'ds18b20', name: 'DS18B20 Temperature Sensor',
    definition: 'A digital temperature sensor that sends readings over a 1-Wire interface. Specify the host, power mode and enclosure or probe sealing for the installation.',
    related: ['Waterproof DS18B20 Temperature Sensors', '/temperature-sensors/ds18b20/'],
  },
  {
    id: 'diesel-fuel-tank-heater', name: 'Diesel Fuel Tank Heater',
    definition: 'An immersion heater assembly specified to a stationary diesel fuel tank. Review the approved tank drawing, fuel and level conditions, and required installation documentation.',
    related: ['Stationary Diesel Fuel Tank Heaters', '/heating-elements/immersion-heaters/oil/diesel-fuel-tanks/'],
  },
  {
    id: 'din-rail-temperature-transmitter', name: 'DIN Rail Temperature Transmitter',
    definition: 'A rail-mounted module converting a specified temperature sensor input to an output such as 4–20 mA. Check input, scaling, isolation, supply, loop load and cabinet space.',
    related: ['DIN Rail Temperature Transmitters', '/temperature-controls/din-rail-temperature-transmitters/'],
  },
  {
    id: 'distiller-heating-element', name: 'Distiller Heating Element',
    definition: 'A heater that supplies heat to the feedwater in a water distiller. The boiling chamber, minimum operating water level and sealing interface define its installation.',
    related: ['Water Distiller Heating Elements', '/heating-elements/immersion-heaters/water-distiller/'],
  },
  {
    id: 'drain-pan-heating-element', name: 'Drain Pan Heating Element',
    definition: 'A heater positioned along the water path in a refrigeration drain pan to help keep defrost water moving to the outlet. Match the tray, heated route, mount and lead seals.',
    related: ['Refrigeration Drain Pan Heating Elements', '/heating-elements/defrost-heaters/drain-pans/'],
  },
  {
    id: 'drum-base-heater', name: 'Drum Base Heater',
    definition: 'A heater placed beneath a compatible drum to transfer heat through the bottom contact area. Specify the drum geometry, loaded mass, contents and allowable temperatures.',
    related: ['Drum Base Heaters', '/heating-elements/drum-base-heaters/#drum-base-heater-contact-and-load'],
  },
  {
    id: 'dry-block-calibrator', name: 'Dry Block Calibrator',
    definition: 'A controlled temperature source with an insert that accepts temperature probes for comparison measurements. Bore fit, immersion depth and the reference setup affect the result.',
    related: ['Dry Block Temperature Calibrators', '/temperature-controls/dry-block-calibrators/'],
  },
  {
    id: 'duct-heater', name: 'Duct Heater',
    definition: 'An assembly that heats air passing through a duct. Minimum airflow, inlet temperature, required temperature rise and duct dimensions are inputs to selection.',
    related: ['Industrial Duct Heaters', '/heating-elements/duct-heaters/'],
  },
  {
    id: 'dc-cartridge-heater', name: 'DC Cartridge Heater',
    definition: 'A bore-mounted electric heater designed for a specified direct-current supply. Match voltage and watts at the heater, mounting bore, wire and connector current and the operating cycle.',
    related: ['Low-Voltage DC Cartridge Heaters', '/heating-elements/cartridge-heaters/low-voltage-dc/'],
  },
  {
    id: 'dc-immersion-heater', name: 'DC Immersion Heater',
    definition: 'A liquid heater designed for a specified direct-current supply. Specify the voltage at the heater, rated load, mounting and sealing, liquid and minimum operating level.',
    related: ['12V DC Immersion Heaters', '/heating-elements/immersion-heaters/low-voltage-dc/#12v-immersion-heater-current-and-liquid-level'],
  },
  {
    id: 'duct-temperature-sensor', name: 'Duct Temperature Sensor',
    definition: 'A probe that measures air temperature at a specified position in a duct. Its insertion depth and sensing location determine which part of the air stream it measures.',
    related: ['Duct Temperature Sensors', '/temperature-sensors/duct-temperature-sensors/'],
  },
  {
    id: 'dual-element-rtd', name: 'Dual-Element RTD',
    definition: 'A resistance temperature probe with two separately wired sensing elements. Specify the sensing positions, lead groups and instrument inputs for both circuits.',
    related: ['Dual-Element RTD Probes', '/temperature-sensors/rtd/dual-element/'],
  },
  {
    id: 'dual-element-thermocouple', name: 'Dual Element Thermocouple',
    definition: 'A probe with two thermocouple sensing elements and two identified lead pairs in one assembly. Specify both junction positions and any isolation requirements between the circuits and the sheath.',
    related: ['Dual Element Thermocouples', '/thermocouples/dual-element/'],
  },
  {
    id: 'electric-dryer-heating-element', name: 'Electric Dryer Heating Element',
    definition: 'A resistance heater that warms air passing through an electric clothes dryer. Specify the coil or channel assembly, support and terminal layout, rated airflow and thermal limit interfaces.',
    related: ['Electric Clothes Dryer Heating Elements', '/heating-elements/open-coil-heaters/clothes-dryers/'],
  },
  {
    id: 'electric-grill-heating-element', name: 'Electric Grill Heating Element',
    definition: 'A resistance heater shaped to fit a cooking zone in an electric grill. Its tube profile, active length, placement and power help determine the heat distribution at the cooking surface.',
    related: ['Electric Grill Heating Elements', '/heating-elements/tubular-heaters/electric-grill/'],
  },
  {
    id: 'electric-smoker-heating-element', name: 'Electric Smoker Heating Element',
    definition: 'A shaped tubular element fitted in a smoking cabinet. The tube profile, mounting plate, tray clearance and electrical rating locate it within the original equipment.',
    related: ['Electric Smoker Heating Elements', '/heating-elements/tubular-heaters/electric-smokers/'],
  },
  {
    id: 'electric-stove-coil-heating-element', name: 'Electric Stove Coil Heating Element',
    definition: 'A flat spiral tubular heater for an exposed-coil electric cooktop. Specify the coil diameter, supports, socket geometry and electrical rating per burner.',
    related: ['Electric Stove Coil Heating Elements', '/heating-elements/tubular-heaters/electric-stove-coils/'],
  },
  {
    id: 'evaporator-defrost-heater', name: 'Evaporator Defrost Heater',
    definition: 'An element positioned near a refrigeration evaporator coil to melt frost during a controlled defrost cycle. Specify the coil envelope, active span, support clips and sealed lead ends.',
    related: ['Evaporator Defrost Heaters', '/heating-elements/defrost-heaters/evaporators/'],
  },
  {
    id: 'exhaust-gas-temperature', name: 'Exhaust Gas Temperature (EGT)',
    definition: 'Temperature measured at a defined point in an exhaust stream. Probe insertion, gas flow, sensor construction and installation affect the measured value and response.',
    related: ['Type K Exhaust Gas Thermocouples', '/thermocouples/exhaust-gas/'],
  },
  {
    id: 'enclosure-heater', name: 'Enclosure Heater',
    definition: 'A heater installed inside an electrical or instrument cabinet to maintain temperature or help control condensation. Heat loss, ambient conditions and the switching scheme determine the specification.',
    related: ['Electrical Enclosure Heaters', '/heating-elements/enclosure-heaters/'],
  },
  {
    id: 'exposed-junction', name: 'Exposed Junction',
    definition: 'A thermocouple junction where the joined conductors are exposed to the measurement medium. Direct exposure can reduce response time when the conductors can tolerate the environment.',
    related: ['Grounded vs. Ungrounded Thermocouples', '/guides/grounded-vs-ungrounded-thermocouples/'],
  },
  {
    id: 'explosion-proof-thermocouple', name: 'Explosion-Proof Thermocouple',
    definition: 'A thermocouple configuration for a specified hazardous-area protection requirement. Verify the applicable approval and marking for the complete assembly and its installation conditions.',
    related: ['Explosion-Proof Thermocouple Configurations', '/thermocouples/explosion-proof/'],
  },
  {
    id: 'extruder-barrel-heater', name: 'Extruder Barrel Heater',
    definition: 'A heater that fits around a barrel section on extrusion equipment. Its diameter, width, mounting and electrical rating are specified for the individual heating zone.',
    related: ['Extruder Barrel Heaters', '/heating-elements/band-heaters/extruder-barrel/'],
  },
  {
    id: 'fine-wire-thermocouple', name: 'Fine-Wire Thermocouple',
    definition: 'A thermocouple with small-diameter conductors joined at a small sensing bead. Wire size, bead geometry, mounting and the measurement medium affect the response.',
    related: ['Fine-Wire Thermocouples', '/thermocouples/fine-wire/'],
  },
  {
    id: 'fast-response-thermocouple', name: 'Fast-Response Thermocouple',
    definition: 'A thermocouple probe specified to reach a defined fraction of a temperature change in a stated test setup. Junction, tip geometry, medium, flow and installation affect the measured time.',
    related: ['Fast-Response Thermocouple Probes', '/thermocouples/fast-response/'],
  },
  {
    id: 'flexible-tubular-heater', name: 'Flexible Tubular Heater',
    definition: 'A formable metal-sheathed heater specified by installed centerline shape, allowed bends, active span, support and cold-end dimensions.',
    related: ['Flexible Tubular Heating Elements', '/heating-elements/tubular-heaters/flexible/'],
  },
  {
    id: 'finned-cartridge-heater', name: 'Finned Cartridge Heater',
    definition: 'A cylindrical cartridge heater with fins for transferring heat to moving air and electrical leads at one end. Specify the fin envelope, airflow and available wiring clearance.',
    related: ['Finned Cartridge Heaters', '/heating-elements/cartridge-heaters/finned/'],
  },
  {
    id: 'finned-ceramic-strip-heater', name: 'Finned Ceramic Strip Heater',
    definition: 'A ceramic-insulated strip heating element in a flat metal channel with fins for heating moving air. Specify the active span, fin envelope, mounting, rated circuit and airflow.',
    related: ['Finned Ceramic Strip Heaters', '/heating-elements/strip-heaters/finned/ceramic/#finned-ceramic-strip-air-path'],
  },
  {
    id: 'finned-strip-heater', name: 'Finned Strip Heater',
    definition: 'A flat-bodied electric heating element with fins that add surface area for air heating. The strip and fin profile determine the mounting and airflow clearances.',
    related: ['Finned Strip Heaters', '/heating-elements/strip-heaters/finned/'],
  },
  {
    id: 'fan-assisted-inline-duct-heater', name: 'Fan-Assisted Inline Duct Heater',
    definition: 'A heated duct section configured with a fan for a defined operating flow and static pressure. Specify the duct connections, supply scope, temperature rise and required protective controls.',
    related: ['Inline Duct Heaters with Fans', '/heating-elements/duct-heaters/inline/with-fan/#fan-assisted-duct-heater-operating-point'],
  },
  {
    id: 'finned-tubular-heater', name: 'Finned Tubular Heater',
    definition: 'A tubular heating element with metal fins around its sheath. The fins increase the exposed area available to transfer heat to moving air.',
    related: ['Finned Tubular Heaters', '/heating-elements/tubular-heaters/finned/'],
  },
  {
    id: 'flanged-immersion-heater', name: 'Flanged Immersion Heater',
    definition: 'An immersion heater mounted through a vessel flange. The flange establishes the mounting and sealing interface, while the heated sections extend into the liquid.',
    related: ['Flanged Immersion Heaters', '/heating-elements/immersion-heaters/flanged/'],
  },
  {
    id: 'flat-ring-heater', name: 'Flat Ring Heater',
    definition: 'An annular contact heater that transfers heat through a flat mating face. Specify the inner and outer diameters, contact shape, fastener positions and active footprint.',
    related: ['Flat Ring Heaters', '/heating-elements/strip-heaters/ring/#flat-ring-heater-contact-and-fit'],
  },
  {
    id: 'flanged-rtd-probe', name: 'Flanged RTD Probe',
    definition: 'A resistance temperature probe mounted by a flange. The flange and installed seating face define the mounting interface and the reference for probe insertion depth.',
    related: ['Flanged RTD Probes', '/temperature-sensors/rtd/flanged-probes/'],
  },
  {
    id: 'flanged-thermocouple', name: 'Flanged Thermocouple',
    definition: 'A thermocouple probe mounted by a flange. The mating face provides the reference for the installed insertion length and the probe position.',
    related: ['Flanged Thermocouple Probes', '/thermocouples/flanged/'],
  },
  {
    id: 'flanged-thermowell', name: 'Flanged Thermowell',
    definition: 'A closed-end probe housing mounted by a bolted flange. Match the mating flange and nozzle and review the stem and bore for the probe and process conditions.',
    related: ['Flanged Thermowells', '/temperature-sensors/accessories/thermowells/flanged/'],
  },
  {
    id: 'flexible-sheathed-thermocouple', name: 'Flexible Sheathed Thermocouple',
    definition: 'A mineral-insulated probe with a formable metal sheath for a fixed bend path. Specify the allowable bend radius, straight sections, probe support and sensing position.',
    related: ['Flexible Sheathed Thermocouples', '/thermocouples/mineral-insulated/flexible/'],
  },
  {
    id: 'food-thermocouple-probe', name: 'Food Thermocouple Probe',
    definition: 'A pointed thermocouple used to measure temperature at a defined location within food. Specify the sensing depth, product-contact materials, cleaning conditions and instrument connection.',
    related: ['Food Thermocouple Probes', '/thermocouples/needle-probes/food/'],
  },
  {
    id: 'garment-steamer-heating-element', name: 'Garment Steamer Heating Element',
    definition: 'An element that heats water in a garment steamer boiler. Specify the boiler opening, tube dimensions, gasket, active span and electrical rating.',
    related: ['Garment Steamer Heating Elements', '/heating-elements/immersion-heaters/garment-steamer/'],
  },
  {
    id: 'gas-actuated-thermometer', name: 'Gas Actuated Thermometer',
    definition: 'A mechanical thermometer in which pressure changes in a sealed gas-filled bulb operate a dial. A capillary can connect the bulb to a dial at a separate location.',
    related: ['Gas Actuated Thermometers', '/temperature-sensors/gas-actuated-thermometers/'],
  },
  {
    id: 'gas-turbine-exhaust-thermocouple', name: 'Gas Turbine Exhaust Thermocouple',
    definition: 'A temperature probe mounted at a specified measurement point in a stationary turbine exhaust system. The installation drawing defines insertion depth, orientation and channel assignment.',
    related: ['Gas Turbine Exhaust Thermocouples', '/thermocouples/high-temperature/gas-turbine-exhaust/'],
  },
  {
    id: 'grounded-junction', name: 'Grounded Junction',
    definition: 'A thermocouple junction bonded to the probe sheath. The bond creates an electrical connection to the sheath and can affect thermal response.',
    related: ['Grounded vs. Ungrounded Thermocouples', '/guides/grounded-vs-ungrounded-thermocouples/'],
  },
  {
    id: 'halogen-heating-element', name: 'Halogen Heating Element',
    definition: 'A radiant element with a heated tungsten filament inside a halogen-filled quartz envelope. The filament span and reflector help define the heated area.',
    related: ['Halogen Infrared Heating Elements', '/heating-elements/infrared-heaters/quartz/halogen/'],
  },
  {
    id: 'heat-trace-cable', name: 'Heat Trace Cable',
    definition: 'An electric heating cable applied along a pipe or equipment surface to offset heat loss, maintain a process temperature or help protect against freezing.',
    related: ['Heat Trace Cables', '/heating-elements/heating-cables/'],
  },
  {
    id: 'heat-trace-controller', name: 'Heat Trace Controller',
    definition: 'A device that switches or monitors electric tracing circuits for freeze protection or process temperature maintenance. Its inputs and load ratings depend on the sensing layout and cable circuit.',
    related: ['Industrial Heat Trace Controllers', '/temperature-controls/heat-trace-controllers/'],
  },
  {
    id: 'heated-length', name: 'Heated Length',
    definition: 'The active length over which an element generates heat. Use heated length, rather than overall length, when calculating cylindrical sheath area for watt density.',
    related: ['Heating Element Watt Density', '/guides/heating-element-watt-density/'],
  },
  {
    id: 'handheld-thermocouple-probe', name: 'Handheld Thermocouple Probe',
    definition: 'A handled temperature probe for spot measurements with a compatible thermocouple instrument. Select the tip for surface contact or insertion and match the connector to the instrument input.',
    related: ['Handheld Thermocouple Probes', '/thermocouples/handheld-probes/'],
  },
  {
    id: 'handheld-thermocouple-reader', name: 'Handheld Thermocouple Reader',
    definition: 'A portable instrument that displays temperature from a compatible thermocouple probe. Match the input type, connector, measurement range and uncertainty requirements.',
    related: ['Handheld Thermocouple Readers', '/temperature-controls/handheld-thermocouple-readers/'],
  },
  {
    id: 'heated-hose', name: 'Heated Hose',
    definition: 'A flexible transfer hose with an integrated heater and insulation. Specify the medium, fittings, working temperature and pressure, and the installed bend and movement.',
    related: ['Industrial Electrically Heated Hoses', '/heating-elements/flexible-heaters/heated-hoses/'],
  },
  {
    id: 'heater-tape-with-controller', name: 'Heater Tape with Controller',
    definition: 'A flexible surface heater paired with temperature control. Specify the contact path, active dimensions, sensor position, load and equipment temperature limits.',
    related: ['Flexible Heating Tapes with Controllers', '/heating-elements/flexible-heaters/heating-tapes-with-controller/'],
  },
  {
    id: 'heater-control-panel', name: 'Heater Control Panel',
    definition: 'A cabinet that houses the controls and power interfaces specified for one or more heater circuits. Define the supply, zone loads, sensor inputs and protection requirements.',
    related: ['Heater Control Panels', '/temperature-controls/heater-control-panels/'],
  },
  {
    id: 'high-temperature-thermocouple-connector', name: 'High Temperature Thermocouple Connector',
    definition: 'A thermocouple plug or socket specified for elevated temperature at its installed connection. Review the housing, contact alloy, mating geometry, cable termination and actual exposure.',
    related: ['High Temperature Thermocouple Connectors', '/temperature-sensors/accessories/connectors/high-temperature/#high-temperature-thermocouple-connector-fit-and-exposure'],
  },
  {
    id: 'heater-insulation-resistance', name: 'Heater Insulation Resistance',
    definition: 'The electrical resistance of the insulation path between a heater’s live conductors and its metallic sheath or other accessible metal parts. Test conditions, moisture and temperature affect the measured value.',
    related: ['Heating Element Resistance & Test Guide', '/guides/heating-element-resistance/#cold-and-insulation-resistance'],
  },
  {
    id: 'heater-lead-wire-insulation', name: 'Heater Lead Wire Insulation',
    definition: 'The dielectric covering around heater lead conductors. Select it for the voltage, local temperature at the lead exit, routing and environmental exposure.',
    related: ['How to Choose an Industrial Heating Element', '/guides/choose-a-heating-element/'],
  },
  {
    id: 'heat-gun-heating-element', name: 'Heat Gun Heating Element',
    definition: 'A heater core that transfers heat to air moving through a hot air tool. The ceramic support, coil circuit and airflow must suit the equipment.',
    related: ['Heat Gun Heating Elements', '/heating-elements/open-coil-heaters/heat-gun/'],
  },
  {
    id: 'heat-treatment-furnace-element', name: 'Heat Treatment Furnace Element',
    definition: 'A resistive heating element that supplies heat to a furnace zone. For supported metal coils, specify the alloy, pitch, supports, atmosphere and load for that zone.',
    related: ['Heat Treatment Furnace Elements', '/heating-elements/open-coil-heaters/heat-treatment-furnaces/'],
  },
  {
    id: 'heater-sheath-temperature', name: 'Heater Sheath Temperature',
    definition: 'The temperature at the outer surface of a sheathed heating element. It depends on power per unit surface area, the medium, flow, deposits and heat transfer conditions.',
    related: ['Heating Element Watt Density', '/guides/heating-element-watt-density/'],
  },
  {
    id: 'hot-plate-heating-element', name: 'Hot Plate Heating Element',
    definition: 'A resistive heater fitted beneath a working plate. Define the contact footprint, openings, fasteners, sensor position and rating for the assembly.',
    related: ['Hot Plate Heating Elements', '/heating-elements/hot-plate-heating-elements/'],
  },
  {
    id: 'hot-runner-coil-heater', name: 'Hot Runner Coil Heater',
    definition: 'A coiled heating element wrapped around a hot runner nozzle in molding equipment. Nozzle fit, heated length, lead exit and sensor position affect the specification.',
    related: ['Coil & Hot Runner Heaters', '/heating-elements/coil-heaters/'],
  },
  {
    id: 'hot-tub-heating-element', name: 'Hot Tub Heating Element',
    definition: 'A tubular element that heats spa water circulating through a heater chamber. Match terminal seals, wetted materials, water chemistry and the equipment’s flow and electrical requirements.',
    related: ['Hot Tub & Spa Heating Elements', '/heating-elements/immersion-heaters/hot-tub/'],
  },
  {
    id: 'high-pressure-thermocouple', name: 'High Pressure Thermocouple',
    definition: 'A process temperature probe specified with the approved pressure boundary and mating connection. Equipment design pressure, temperature, loads and required verification define the installation.',
    related: ['High Pressure Thermocouple Probes', '/thermocouples/threaded-probes/high-pressure/'],
  },
  {
    id: 'hydraulic-tank-immersion-heater', name: 'Hydraulic Tank Immersion Heater',
    definition: 'An element that heats hydraulic fluid directly in a reservoir. The fluid’s cold viscosity, operating level and permitted film temperature guide the heater design.',
    related: ['Hydraulic Tank Immersion Heaters', '/heating-elements/immersion-heaters/oil/hydraulic-tanks/'],
  },
  {
    id: 'ibc-tote-immersion-heater', name: 'IBC Tote Immersion Heater',
    definition: 'A submerged element mounted through an opening in a compatible intermediate bulk container. Review the support, tube clearance, liquid level and container material for the installation.',
    related: ['IBC Tote Immersion Heaters', '/heating-elements/immersion-heaters/ibc-tote/'],
  },
  {
    id: 'iec-60584', name: 'IEC 60584',
    definition: 'A series of International Electrotechnical Commission standards for thermocouples. Part 1 covers reference electromotive force and tolerances, and Part 3 covers extension and compensating cables.',
    related: ['Thermocouple Types and Selection', '/guides/thermocouple-types/#thermocouple-reference-intervals'],
  },
  {
    id: 'iec-60584-3', name: 'IEC 60584-3',
    definition: 'The part of IEC 60584 that specifies tolerances and identification for thermocouple extension and compensating cables, including the IEC color convention.',
    related: ['Thermocouple Wire Color Codes and Polarity', '/guides/thermocouple-wire-color-code/#thermocouple-wire-colors'],
  },
  {
    id: 'iec-60751', name: 'IEC 60751',
    definition: 'The IEC standard for industrial platinum resistance thermometers and temperature sensors. It specifies the nominal temperature–resistance relationship and tolerance classes for covered platinum RTDs.',
    related: ['IEC 60751 Pt100 Resistance Chart', pt100ResistanceChart],
  },
  {
    id: 'hot-runner-temperature-controller', name: 'Hot Runner Temperature Controller',
    definition: 'A controller for the nozzle and manifold heater zones in an injection mold. Match the heater loads, thermocouple types and connector pinout for each zone.',
    related: ['Hot Runner Temperature Controllers', '/temperature-controls/hot-runner-controllers/'],
  },
  {
    id: 'immersion-thermocouple', name: 'Immersion Thermocouple',
    definition: 'A temperature probe that locates the sensing point at a specified depth in a liquid, with a directly immersed sheath or a probe fitted inside a thermowell.',
    related: ['Liquid Immersion Thermocouple Probes', '/thermocouples/immersion/'],
  },
  {
    id: 'inconel-thermocouple', name: 'Inconel-Sheathed Thermocouple',
    definition: 'A thermocouple probe with a specified Inconel outer sheath. The sheath alloy is specified for the process, and the sensing conductor type sets the instrument input.',
    related: ['Inconel-Sheathed Thermocouple Probes', '/thermocouples/mineral-insulated/inconel/#inconel-probe-sheath-selection'],
  },
  {
    id: 'incoloy-heating-element', name: 'Incoloy Heating Element',
    definition: 'A sheathed heater with a specified iron–nickel–chromium alloy tube. The alloy grade, working medium, temperature and active surface loading form part of the heater specification.',
    related: ['Incoloy-Sheathed Tubular Heating Elements', '/heating-elements/tubular-heaters/incoloy/'],
  },
  {
    id: 'high-temperature-cartridge-heater', name: 'High-Temperature Cartridge Heater',
    definition: 'A cartridge heater for a bore in elevated-temperature tooling. The tool and sheath temperatures, surface loading, lead transition and actual bore fit define its installed duty.',
    related: ['High-Temperature Cartridge Heaters', '/heating-elements/cartridge-heaters/high-temperature/'],
  },
  {
    id: 'immersion-heater', name: 'Immersion Heater',
    definition: 'A heating element whose active section runs submerged to transfer heat directly to a liquid. Fluid compatibility, minimum submergence and watt density affect selection.',
    related: ['Industrial Immersion Heaters', '/heating-elements/immersion-heaters/'],
  },
  {
    id: 'immersion-cartridge-heater', name: 'Immersion Cartridge Heater',
    definition: 'A cylindrical cartridge heater specified for direct liquid heating. The wetted sheath, mounting seal, active span, minimum fill and dry-side termination are part of the assembly requirements.',
    related: ['Immersion Cartridge Heaters', '/heating-elements/cartridge-heaters/immersion/#immersion-cartridge-heater-seal-and-depth'],
  },
  {
    id: 'immersion-heater-dry-firing', name: 'Immersion Heater Dry Firing',
    definition: 'Energizing a liquid immersion heater with part or all of its active section above the liquid. The reduced heat removal can cause the heater sheath to overheat.',
    related: ['Industrial Immersion Heater Sizing Guide', '/guides/immersion-heater-sizing/'],
  },
  {
    id: 'impulse-sealer-heating-element', name: 'Impulse Sealer Heating Element',
    definition: 'A resistance ribbon or wire that heats briefly in a sealing jaw. Specify the active span, profile, terminals, cold resistance and insulation stack for the machine.',
    related: ['Impulse Sealer Heating Elements', '/heating-elements/open-coil-heaters/nichrome/impulse-sealers/'],
  },
  {
    id: 'incubator-heating-element', name: 'Incubator Heating Element',
    definition: 'An element that warms the air in a hatching cabinet. Match the tube profile, active length and electrical rating to the cabinet airflow and mounting requirements.',
    related: ['Incubator Heating Elements', '/heating-elements/tubular-heaters/incubators/'],
  },
  {
    id: 'high-temperature-thermocouple-wire', name: 'High Temperature Thermocouple Wire',
    definition: 'Thermocouple wire with insulation selected for elevated temperatures along the installed route. Verify the alloy or cable designation, insulation, termination and exposure at each transition.',
    related: ['High Temperature Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/high-temperature/'],
  },
  {
    id: 'ice-maker-heating-element', name: 'Ice Maker Heating Element',
    definition: 'A heater that briefly warms an ice mold to release ice during harvest. The mold contact area, mounting geometry and specified electrical duty determine the assembly.',
    related: ['Ice Maker Heating Elements', '/heating-elements/tubular-heaters/ice-makers/'],
  },
  {
    id: 'industrial-digital-thermometer', name: 'Industrial Digital Thermometer',
    definition: 'An industrial instrument that combines a temperature sensor with an electronic readout. Its process connection positions the sensor and the display is oriented for the operator.',
    related: ['Industrial Digital Thermometers', '/temperature-sensors/digital-thermometers/'],
  },
  {
    id: 'industrial-inline-water-heater', name: 'Industrial Inline Water Heater',
    definition: 'A chamber assembly that adds heat to flowing water. Specify flow and temperature rise, water quality, connections, design pressure and allowable pressure drop.',
    related: ['Industrial Inline Water Heaters', '/heating-elements/circulation-heaters/inline-water/#inline-water-heater-sizing'],
  },
  {
    id: 'industrial-oven-thermocouple', name: 'Industrial Oven Thermocouple',
    definition: 'A sheathed sensor arranged to measure temperature at a specified position in an industrial oven chamber. Mounting, insertion depth, airflow and radiation influence the installed reading.',
    related: ['Industrial Oven Thermocouples', '/thermocouples/industrial-ovens/'],
  },
  {
    id: 'industrial-radiant-space-heater', name: 'Industrial Radiant Space Heater',
    definition: 'A heater that directs radiant energy toward a work area. Mounting height, orientation and obstructions affect the area it covers.',
    related: ['Industrial Electric Radiant Space Heaters', '/heating-elements/infrared-heaters/space-heaters/'],
  },
  {
    id: 'industrial-unit-heater', name: 'Industrial Unit Heater',
    definition: 'A packaged space heater that moves air across a heating element with a fan. Its output, air throw and mounting position determine where it can supply heat.',
    related: ['Industrial Electric Unit Heaters', '/heating-elements/unit-heaters/'],
  },
  {
    id: 'infrared-heating-element', name: 'Infrared Heating Element',
    definition: 'An element that warms a target by radiation. Absorption at the target, working distance and exposure time affect the heating result.',
    related: ['Infrared Heating Elements', '/heating-elements/infrared-heaters/'],
  },
  {
    id: 'infrared-heating-panel', name: 'Infrared Heating Panel',
    definition: 'A mounted radiant heater assembly that directs heat toward a workpiece. Emitter spacing, working distance, exposure and zone power determine the panel specification.',
    related: ['Industrial Infrared Heating Panels', '/heating-elements/infrared-heaters/panels/'],
  },
  {
    id: 'infrared-thermocouple-sensor', name: 'Infrared Thermocouple Sensor',
    definition: 'A noncontact infrared temperature sensor with an output intended for a specified thermocouple input. Check the calibrated span, optical spot, emissivity and input configuration.',
    related: ['Infrared Thermocouple Sensors', '/temperature-sensors/infrared-thermocouples/'],
  },
  {
    id: 'infrared-spot-size', name: 'Infrared Spot Size',
    definition: 'The diameter or extent of the area an infrared instrument measures at a specified distance. The measured target should fill the spot so that surrounding surfaces have limited influence on the reading.',
    related: ['Handheld Infrared Pyrometers', '/temperature-sensors/handheld-infrared-pyrometers/'],
  },
  {
    id: 'inline-oil-heater', name: 'In-Line Oil Heater',
    definition: 'An electric circulation heater that transfers heat to oil as it passes through a chamber. Specify the oil properties, flow, temperature rise and pressure limits.',
    related: ['In-Line Oil Heaters', '/heating-elements/circulation-heaters/inline-oil/'],
  },
  {
    id: 'inline-duct-heater', name: 'Inline Duct Heater',
    definition: 'An electric heater bank installed in a separate section between upstream and downstream ductwork. Specify the connections, airflow, required temperature rise and permitted pressure drop.',
    related: ['Inline Duct Heaters', '/heating-elements/duct-heaters/inline/#inline-duct-heater-sizing-and-fit'],
  },
  {
    id: 'insertion-length', name: 'Insertion Length',
    definition: 'The distance a probe or immersion heater extends from a specified reference face into the equipment, typically measured from the seating surface shown on its drawing.',
    related: ['Threaded Thermocouple Probes', '/thermocouples/threaded-probes/'],
  },
  {
    id: 'kiln-heating-element', name: 'Kiln Heating Element',
    definition: 'A resistive heating component for a kiln. A formed coil is specified by the firing cycle, support or groove profile, installed span, terminal tails and electrical circuit.',
    related: ['Electric Kiln Heating Elements', '/heating-elements/open-coil-heaters/kilns/'],
  },
  {
    id: 'kiln-thermocouple', name: 'Kiln Thermocouple',
    definition: 'A thermocouple assembly that measures temperature at a specified location in a kiln. The probe type, protection tube, hot-face projection and firing conditions determine the assembly requirements.',
    related: ['Kiln Thermocouples', '/thermocouples/high-temperature/kiln/'],
  },
  {
    id: 'low-density-cartridge-heater', name: 'Low Density Cartridge Heater',
    definition: 'A cartridge heater specified for lower power per unit of active sheath area. Review the average surface loading with heat transfer in the actual bore and the required heating cycle.',
    related: ['Low Density Cartridge Heaters', '/heating-elements/cartridge-heaters/low-density/#low-density-cartridge-heater-loading'],
  },
  {
    id: 'low-watt-density-water-heater-element', name: 'Low Watt Density Water Heater Element',
    definition: 'A tubular immersion element with a relatively large active surface area for its power. Its allowable watt density depends on water conditions, heat transfer and the installed layout.',
    related: ['Low Watt Density Water Heater Elements', '/heating-elements/immersion-heaters/low-watt-density-water/'],
  },
  {
    id: 'melt-bolt-thermocouple', name: 'Melt Bolt Thermocouple',
    definition: 'A threaded temperature probe whose sensing tip is located in a polymer melt channel. Specify the thread, seat, tip position and process conditions using the equipment drawing.',
    related: ['Melt Bolt Thermocouples', '/thermocouples/melt-bolt/'],
  },
  {
    id: 'metal-jacketed-drum-heater', name: 'Metal-Jacketed Drum Heater',
    definition: 'An external heater with a metal jacket fitted around a compatible drum. Specify the measured drum diameter, heated height, latch clearance and permitted wall and contents temperatures.',
    related: ['Metal-Jacketed Drum Heaters', '/heating-elements/metal-jacketed-drum-heaters/'],
  },
  {
    id: 'mica-strip-heater', name: 'Mica Strip Heater',
    definition: 'A flat heater with an electrical resistance element insulated by mica. The contact face, mounting pressure and heated area determine how heat is transferred into the equipment.',
    related: ['Mica Strip Heaters', '/heating-elements/strip-heaters/mica/'],
  },
  {
    id: 'mineral-insulated-thermocouple', name: 'Mineral Insulated (MI) Thermocouple',
    definition: 'A thermocouple construction in which compacted mineral insulation separates the conductors within a metal sheath.',
    related: ['Mineral Insulated Thermocouples', '/thermocouples/mineral-insulated/'],
  },
  {
    id: 'mineral-insulated-thermocouple-cable', name: 'Mineral Insulated Thermocouple Cable',
    definition: 'Cable stock containing thermocouple conductors in compacted mineral insulation within a metal sheath. Specify the conductor pair and count, sheath material, diameter and supplied form.',
    related: ['Mineral Insulated Thermocouple Cables', '/temperature-sensors/accessories/extension-wire/mineral-insulated/#mi-thermocouple-cable-stock-selection'],
  },
  {
    id: 'miniature-rtd-probe', name: 'Miniature RTD Probe',
    definition: 'A compact resistance temperature detector assembly for confined locations. The available diameter, insertion depth and lead transition define the probe envelope.',
    related: ['Miniature RTD Probes', '/temperature-sensors/rtd/miniature/'],
  },
  {
    id: 'miniature-sheathed-thermocouple', name: 'Miniature Sheathed Thermocouple',
    definition: 'A small-diameter thermocouple probe with a measuring junction inside a metal sheath. Sheath geometry, junction construction and installed heat transfer influence its response.',
    related: ['Miniature Sheathed Thermocouples', '/thermocouples/mineral-insulated/miniature/'],
  },
  {
    id: 'miniature-thermocouple-connector', name: 'Miniature Thermocouple Connector',
    definition: 'A compact plug or socket for a thermocouple circuit, typically with two flat contacts. Match the blade dimensions, polarity and contact materials to the sensor type and mating connector.',
    related: ['Miniature Thermocouple Connectors', '/temperature-sensors/accessories/connectors/miniature/'],
  },
  {
    id: 'multipair-thermocouple-extension-cable', name: 'Multipair Thermocouple Extension Cable',
    definition: 'A cable containing multiple thermocouple extension circuits under a common jacket. Specify each pair designation and polarity, screen and drain structure and termination mapping.',
    related: ['Multipair Thermocouple Extension Cable', '/temperature-sensors/accessories/extension-wire/multipair/'],
  },
  {
    id: 'minimum-submergence', name: 'Minimum Submergence',
    definition: 'The minimum liquid coverage required above the active section of an immersion heater for its specified installation. The reference point, mounting orientation and level limits belong on the heater or tank drawing.',
    related: ['Industrial Immersion Heater Sizing Guide', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
  },
  {
    id: 'molten-metal-thermocouple', name: 'Molten Metal Thermocouple',
    definition: 'A temperature probe with a protection tube for contact with a specified molten metal bath. The alloy, exposure cycle, tube material and holder define the service conditions.',
    related: ['Molten Metal Thermocouples', '/thermocouples/high-temperature/molten-metal/'],
  },
  {
    id: 'mosi2-heating-element', name: 'MoSi2 Heating Element',
    definition: 'A furnace resistance element made from molybdenum disilicide. Its hot section, terminal legs and support arrangement are specified for the original furnace.',
    related: ['MoSi2 Heating Elements', '/heating-elements/mosi2-heating-elements/'],
  },
  {
    id: 'muffle-furnace-thermocouple', name: 'Muffle Furnace Thermocouple',
    definition: 'A probe that measures temperature at a specified point in or beside a muffle furnace chamber. Match the wall port, tip projection, protection tube and configured input.',
    related: ['Muffle Furnace Thermocouples', '/thermocouples/high-temperature/muffle-furnaces/'],
  },
  {
    id: 'multipoint-thermocouple', name: 'Multipoint Thermocouple',
    definition: 'A thermocouple assembly with sensing junctions at several defined locations and a common mounting interface. Each junction position is mapped to its readout channel.',
    related: ['Compare Multipoint Thermocouple Layouts', '/thermocouples/multipoint/#multipoint-thermocouple-layout'],
  },
  {
    id: 'natural-convection-heater', name: 'Natural Convection Heater',
    definition: 'A heater that uses the buoyancy of warmed air to move it through an enclosure. Its mounting and required inlet and outlet clearances support the natural circulation.',
    related: ['Industrial Electric Convection Heaters', '/heating-elements/convection-heaters/'],
  },
  {
    id: 'nichrome-heating-element', name: 'Nichrome Heating Element',
    definition: 'An electric resistance heating component made with a nickel–chromium alloy. Specify the alloy, geometry, supports and cold resistance at a stated reference temperature.',
    related: ['Nichrome Heating Elements', '/heating-elements/open-coil-heaters/nichrome/'],
  },
  {
    id: 'nozzle-band-heater', name: 'Nozzle Band Heater',
    definition: 'A compact band heater clamped around a molding or extrusion nozzle. Its fit depends on the nozzle diameter, available width, clamp access and lead clearance.',
    related: ['Nozzle Band Heaters', '/heating-elements/band-heaters/nozzle/'],
  },
  {
    id: 'ntc-thermistor', name: 'NTC Thermistor',
    definition: 'A temperature-sensitive resistor whose resistance decreases as temperature rises. Specify the nominal resistance at 25 °C and the resistance–temperature curve or beta value with its reference temperatures.',
    related: ['NTC Thermistor Probes', '/temperature-sensors/ntc-thermistor-probes/'],
  },
  {
    id: 'over-the-side-immersion-heater', name: 'Over-the-Side Immersion Heater',
    definition: 'An immersion heater that enters an open tank from above and is mounted at the rim or on a support. The active section operates below the minimum liquid level.',
    related: ['Over-the-Side Immersion Heaters', '/heating-elements/immersion-heaters/over-the-side/'],
  },
  {
    id: 'panel-mount-thermometer', name: 'Panel Mount Thermometer',
    definition: 'An instrument mounted in a panel opening to display temperature from a sensor. Match the instrument input, cutout, rear clearance, supply and reading range.',
    related: ['Panel Mount Thermometers', '/temperature-sensors/digital-thermometers/panel-mount/'],
  },
  {
    id: 'pcb-thermocouple-connector', name: 'PCB-Mount Thermocouple Connector',
    definition: 'A thermocouple socket with terminals for a printed circuit board. Specify the mating plug and polarity, contact alloys, footprint, mounting and location of reference-junction sensing.',
    related: ['PCB-Mount Thermocouple Connectors', '/temperature-sensors/accessories/connectors/pcb/#pcb-thermocouple-connector-footprint'],
  },
  {
    id: 'pid-temperature-control', name: 'PID Temperature Control',
    definition: 'A control method that adjusts an output using proportional, integral and derivative terms derived from the difference between the measured temperature and setpoint.',
    related: ['PID Temperature Controllers', '/temperature-controls/pid/'],
  },
  {
    id: 'platinum-thermocouple-wire', name: 'Platinum Thermocouple Wire',
    definition: 'A platinum or platinum–rhodium conductor used as a sensing leg in Type R, S or B thermocouples. Specify the alloy, diameter and polarity of each leg.',
    related: ['Platinum & Platinum–Rhodium Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/platinum-rhodium/'],
  },
  {
    id: 'platinum-rhodium-thermocouple', name: 'Platinum–Rhodium Thermocouple',
    definition: 'A platinum-based thermocouple family covering Types S, R and B. Each type has its own alloy pair and temperature-to-voltage reference relationship.',
    related: ['Platinum–Rhodium Thermocouples', '/thermocouples/high-temperature/#platinum-rhodium'],
  },
  {
    id: 'parts-washer-heating-element', name: 'Parts Washer Heating Element',
    definition: 'A resistive immersion heater for the wash sump of an aqueous parts cleaner. Operating fluid levels, cleaning chemistry, deposits, pump clearance and the mount define the design.',
    related: ['Parts Washer Heating Elements', '/heating-elements/immersion-heaters/parts-washers/'],
  },
  {
    id: 'pipe-clamp-thermocouple', name: 'Pipe Clamp Thermocouple',
    definition: 'A contact sensor held against a pipe wall by a clamp. Specify the actual pipe outside diameter, contact point, available clearance and instrument input.',
    related: ['Pipe Clamp Thermocouples', '/thermocouples/surface-mount/pipe-clamp/'],
  },
  {
    id: 'pizza-oven-heating-element', name: 'Pizza Oven Heating Element',
    definition: 'A resistance element supplying heat to a zone in an electric pizza oven. For a tubular element, specify the deck coverage, mounting, air gap and electrical rating.',
    related: ['Pizza Oven Heating Elements', '/heating-elements/tubular-heaters/industrial-oven/pizza/'],
  },
  {
    id: 'pizza-oven-thermocouple', name: 'Pizza Oven Thermocouple',
    definition: 'A temperature probe located at a defined electric pizza oven sensing point. Liner projection, local radiant exposure, lead route and controller input define the installation.',
    related: ['Pizza Oven Thermocouples', '/thermocouples/industrial-ovens/pizza/'],
  },
  {
    id: 'plating-tank-heater', name: 'Plating Tank Heater',
    definition: 'An immersion heater for an electroplating or surface-treatment bath. Selection depends on bath chemistry, temperature, minimum liquid level and clearance inside the tank.',
    related: ['Plating Tank Heaters', '/heating-elements/immersion-heaters/plating-tanks/'],
  },
  {
    id: 'process-gas-heater', name: 'Process Gas Heater',
    definition: 'A heater that transfers heat to a flowing gas stream. Specify gas composition, minimum and normal flow, temperature rise, pressure limits and required shutdown functions.',
    related: ['Inline Process Gas Heaters', '/heating-elements/circulation-heaters/process-gas/'],
  },
  {
    id: 'ptfe-flanged-immersion-heater', name: 'PTFE Flanged Immersion Heater',
    definition: 'A flange-mounted liquid heater with specified PTFE coverage on wetted surfaces. Define the bath chemistry and temperatures, covered areas, exposed materials and vessel seal.',
    related: ['PTFE Flanged Immersion Heaters', '/heating-elements/immersion-heaters/flanged/ptfe/#ptfe-flanged-heater-wetted-construction'],
  },
  {
    id: 'pt100', name: 'Pt100',
    definition: 'A platinum resistance temperature detector with a nominal resistance of 100 ohms at 0 °C. The instrument and wiring configuration are part of the measurement.',
    related: ['RTD & Pt100 Sensors', '/temperature-sensors/rtd/'],
  },
  {
    id: 'pt100-tolerance-class', name: 'Pt100 Tolerance Class',
    definition: 'A designation for permissible deviation from the nominal Pt100 curve over the applicable temperature range. The specified class applies to the covered sensing element or thermometer, and the installed measurement also includes wiring and instrument error.',
    related: ['Pt100 vs. Pt1000 RTD Sensors', '/guides/pt100-vs-pt1000/'],
  },
  {
    id: 'pt1000-sensor', name: 'Pt1000 Sensor',
    definition: 'A platinum resistance temperature detector with a nominal resistance of 1,000 ohms at 0 °C. It requires an input configured for the Pt1000 curve and the probe’s wiring.',
    related: ['Pt1000 Temperature Sensors', '/temperature-sensors/rtd/pt1000/'],
  },
  {
    id: 'ptc-heating-element', name: 'PTC Heating Element',
    definition: 'A heating element designed around a positive temperature coefficient of resistance. Its resistance rises with temperature over the designed operating region, changing power at a fixed supply voltage.',
    related: ['PTC & Ceramic Heating Elements', '/heating-elements/ptc-ceramic-heaters/'],
  },
  {
    id: 'ptc-air-heating-element', name: 'PTC Air Heating Element',
    definition: 'An air heater core using positive-temperature-coefficient heating elements to heat an air path, often through a fin stack. Specify the air conditions, geometry, electrical startup and operating duty.',
    related: ['Finned PTC Air Heating Elements', '/heating-elements/ptc-ceramic-heaters/air-heating/#ptc-air-heater-startup-and-airflow'],
  },
  {
    id: 'pvc-conduit-heater', name: 'PVC Conduit Heater',
    definition: 'A wrap heater that warms a specified section of PVC conduit for bending. Its active length, fit and control requirements depend on the conduit dimensions, material and allowable heating conditions.',
    related: ['PVC Conduit Bending Heaters', '/heating-elements/flexible-heaters/pvc-conduit-heaters/'],
  },
  {
    id: 'quartz-immersion-heater', name: 'Quartz Immersion Heater',
    definition: 'An electric heater that transfers heat into a liquid through a quartz sheath. The bath chemistry, level, tube supports and cleaning conditions determine suitability.',
    related: ['Quartz Immersion Heaters', '/heating-elements/immersion-heaters/quartz/'],
  },
  {
    id: 'quartz-thermocouple-protection-tube', name: 'Quartz Thermocouple Protection Tube',
    definition: 'A fused-silica sleeve used to separate a temperature probe from its surroundings. Check the usable bore, support, process atmosphere and temperature cycle for the selected grade.',
    related: ['Quartz Thermocouple Protection Tubes', '/temperature-sensors/accessories/quartz-protection-tubes/'],
  },
  {
    id: 'quick-disconnect-thermocouple', name: 'Quick Disconnect Thermocouple',
    definition: 'A rigid thermocouple probe with a plug attached to the sheath. Match the connector geometry, polarity, contact materials and temperature limits to the mating socket and instrument.',
    related: ['Quick Disconnect Thermocouple Probes', '/thermocouples/quick-disconnect/'],
  },
  {
    id: 'radiator-heating-element', name: 'Radiator Heating Element',
    definition: 'An electric immersion rod that transfers heat to the fill medium in a compatible radiator. Match its mount, installed dimensions, rating and controls to the radiator drawing.',
    related: ['Electric Radiator Heating Elements', '/heating-elements/immersion-heaters/radiator/'],
  },
  {
    id: 'reference-junction', name: 'Reference Junction',
    definition: 'The connection where thermocouple conductors transition to the measuring circuit, also called the cold junction. The instrument uses its temperature to calculate the sensing-junction temperature.',
    related: ['What Is a Thermocouple and How Does It Work?', '/guides/how-thermocouples-work/'],
  },
  {
    id: 'reference-thermometer', name: 'Reference Thermometer',
    definition: 'A thermometer used as the comparison standard during a temperature check or calibration. Specify its calibrated range, uncertainty, probe and readout configuration, and fit in the temperature source.',
    related: ['Reference Thermometers for Calibration', '/temperature-sensors/digital-thermometers/reference/'],
  },
  {
    id: 'remote-reading-digital-thermometer', name: 'Remote Reading Digital Thermometer',
    definition: 'A digital instrument with a cabled temperature probe and separate display. Match the process connection, probe, cable and readout for the installed measurement.',
    related: ['Remote Reading Digital Thermometers', '/temperature-sensors/digital-thermometers/remote-reading/'],
  },
  {
    id: 'retort-thermocouple', name: 'Retort Thermocouple',
    definition: 'A temperature probe matched to a measuring point in a food processing vessel. The equipment drawing defines the port, sealing surface, projection and recorder input.',
    related: ['Retort Thermocouples', '/thermocouples/autoclave/retort/'],
  },
  {
    id: 'retractable-melt-bolt-thermocouple', name: 'Retractable Melt Bolt Thermocouple',
    definition: 'An extrusion temperature probe with adjustable tip projection relative to the mounted seat. The approved tool drawing defines the port, seal and permitted tip travel.',
    related: ['Retractable Melt Bolt Thermocouples', '/thermocouples/melt-bolt/retractable/'],
  },
  {
    id: 'rigid-exposed-junction-probe', name: 'Rigid Exposed Junction Probe',
    definition: 'A thermocouple with a rigid mount that locates its exposed sensing bead at a defined point in the medium. Specify insertion, wire and bead geometry, clearances and flow conditions.',
    related: ['Rigid Exposed Junction Thermocouple Probes', '/thermocouples/exposed-junction/'],
  },
  {
    id: 'right-angle-cartridge-heater', name: 'Right-Angle Cartridge Heater',
    definition: 'A cartridge heater with a straight cylindrical heating body and a lead outlet that turns 90 degrees at the unheated end. The elbow fits outside the tool bore.',
    related: ['Right-Angle Cartridge Heaters', '/heating-elements/cartridge-heaters/right-angle/'],
  },
  {
    id: 'roller-surface-thermocouple', name: 'Roller Surface Thermocouple',
    definition: 'A contact probe with a head intended for measuring the temperature of a moving surface. Selection depends on the surface material, speed, temperature and permitted contact.',
    related: ['Roller Surface Thermocouple Probes', '/thermocouples/surface-mount/roller/'],
  },
  {
    id: 'rtd', name: 'RTD',
    definition: 'A resistance temperature detector uses the change in electrical resistance of a sensing element to determine temperature. Pt100 is a common platinum RTD type.',
    related: ['Thermocouple vs. RTD', '/guides/thermocouple-vs-rtd/'],
  },
  {
    id: 'rtd-connector', name: 'RTD Connector',
    definition: 'A detachable connection for a resistance temperature detector circuit. Match the mating shell, keying and pin assignments to the probe wiring and instrument drawing.',
    related: ['RTD Connectors', '/temperature-sensors/rtd/connectors/'],
  },
  {
    id: 'rtd-self-heating', name: 'RTD Self-Heating',
    definition: 'A rise in sensing-element temperature caused by the current used to measure RTD resistance. The resulting error depends on the measuring current, element resistance and the rate of heat exchange with the surroundings.',
    related: ['Pt100 vs. Pt1000 RTD Sensors', '/guides/pt100-vs-pt1000/'],
  },
  {
    id: 'rtd-signal-calibrator', name: 'RTD Signal Calibrator',
    definition: 'An instrument that simulates resistance values representing an RTD at known temperatures. Match the resistance curve and electrical interface to the instrument being checked.',
    related: ['RTD Signal Calibrators', '/temperature-controls/rtd-calibrators/'],
  },
  {
    id: 'rtd-temperature-transmitter', name: 'RTD Temperature Transmitter',
    definition: 'A device that converts an RTD resistance measurement to an output signal, such as 4–20 mA. The input curve, wire count and temperature scale must match the sensor and receiving instrument.',
    related: ['4–20 mA RTD Temperature Transmitters', '/temperature-controls/rtd-transmitters/'],
  },
  {
    id: 'sanitary-rtd', name: 'Sanitary RTD',
    definition: 'A resistance temperature probe fitted to a hygienic process connection. Specify the mating fitting, wetted materials and finish, insertion depth and cleaning conditions for the assembly.',
    related: ['Sanitary RTD Probes', '/temperature-sensors/rtd/sanitary/'],
  },
  {
    id: 'sanitary-thermowell', name: 'Sanitary Thermowell',
    definition: 'A protective well that isolates a temperature probe from a process at a hygienic connection. Specify the mating seal, wetted finish, insertion length, probe fit and cleaning conditions.',
    related: ['Sanitary Thermowells', '/temperature-sensors/accessories/thermowells/sanitary/'],
  },
  {
    id: 'scr-power-controller', name: 'SCR Power Controller',
    definition: 'An electronic controller that modulates AC power using silicon-controlled rectifiers. Select it for the supply, heater load, command signal, firing mode and cooling.',
    related: ['SCR Power Controllers for Electric Heaters', '/temperature-controls/scr-power-controllers/'],
  },
  {
    id: 'screw-plug-immersion-heater', name: 'Screw Plug Immersion Heater',
    definition: 'An immersion heater with a threaded plug for mounting into a matching tank or vessel port. Thread form, size, sealing and insertion clearance are key dimensions.',
    related: ['Screw Plug Immersion Heaters', '/heating-elements/immersion-heaters/screw-plug/'],
  },
  {
    id: 'seebeck-effect', name: 'Seebeck Effect',
    definition: 'The development of an electrical potential along a conductor in a temperature gradient. The different responses of the two conductor materials produce a thermocouple’s measurable voltage.',
    related: ['What Is a Thermocouple and How Does It Work?', '/guides/how-thermocouples-work/#seebeck-effect-in-thermocouples'],
  },
  {
    id: 'sheath', name: 'Sheath',
    definition: 'The outer protective tube of a sheathed sensor or heater. Material and thickness affect compatibility with the process, mechanical protection and heat transfer.',
    related: ['Custom Tubular Heaters', '/heating-elements/tubular-heaters/'],
  },
  {
    id: 'self-adhesive-thermocouple', name: 'Self-Adhesive Thermocouple',
    definition: 'A surface temperature sensor in which an adhesive-backed pad holds the junction against the measurement point. Match adhesive limits, surface finish and lead routing to the installation.',
    related: ['Self-Adhesive Thermocouples', '/thermocouples/surface-mount/self-adhesive/'],
  },
  {
    id: 'self-regulating-heating-cable', name: 'Self-Regulating Heating Cable',
    definition: 'A heat trace cable whose temperature-sensitive core reduces local heat output as the cable gets warmer. Check rated output at maintenance temperature and cold startup current for the selected cable.',
    related: ['Self-Regulating Heating Cables', '/heating-elements/heating-cables/self-regulating/'],
  },
  {
    id: 'shielded-thermocouple', name: 'Shielded Thermocouple',
    definition: 'A thermocouple with a conductive shield around the signal leads. The shield and its termination are part of the wiring design. Junction isolation from the probe sheath is specified separately.',
    related: ['Shielded Thermocouple Probes', '/thermocouples/shielded/'],
  },
  {
    id: 'silicon-carbide-heating-element', name: 'Silicon Carbide Heating Element',
    definition: 'A ceramic resistance element used in furnaces and kilns. The rod geometry, hot and cold lengths and electrical reference conditions are specified for the installation.',
    related: ['Silicon Carbide Heating Elements', '/heating-elements/silicon-carbide-heating-elements/'],
  },
  {
    id: 'silicon-carbide-protection-tube', name: 'Silicon Carbide Protection Tube',
    definition: 'A ceramic tube that surrounds a temperature sensor in high-temperature service. Match the silicon carbide grade, atmosphere, thermal cycle, tube geometry and support to the installation.',
    related: ['Silicon Carbide Thermocouple Protection Tubes', '/temperature-sensors/accessories/ceramic-protection-tubes/silicon-carbide/'],
  },
  {
    id: 'silicon-nitride-protection-tube', name: 'Silicon Nitride Protection Tube',
    definition: 'A ceramic sleeve made from a silicon nitride grade that shields a temperature sensor from the process. Its suitability depends on the grade, contacting medium, thermal cycle and support.',
    related: ['Silicon Nitride Thermocouple Protection Tubes', '/temperature-sensors/accessories/ceramic-protection-tubes/silicon-nitride/'],
  },
  {
    id: 'silicone-rubber-heater', name: 'Silicone Rubber Heater',
    definition: 'A flexible heater with a resistive element incorporated into a silicone rubber construction, shaped to fit a surface, enclosure or assembly.',
    related: ['Silicone Rubber Heaters', '/heating-elements/flexible-heaters/silicone-rubber/'],
  },
  {
    id: 'soldering-iron-heating-element', name: 'Soldering Iron Heating Element',
    definition: 'A resistive heater core that transfers heat to a soldering iron tip. The tip and holder geometry, voltage and power, and any separate sensor circuit define the replacement.',
    related: ['Soldering Iron Heating Elements', '/heating-elements/cartridge-heaters/ceramic/soldering-iron/#soldering-iron-heater-core-fit'],
  },
  {
    id: 'solid-state-relay', name: 'Solid-State Relay',
    definition: 'A relay that switches a load with semiconductor devices. For heater control, match its input to the controller and check load voltage, current and heat dissipation.',
    related: ['Solid-State Relays for Heating Elements', '/temperature-controls/solid-state-relays/'],
  },
  {
    id: 'split-sheath-cartridge-heater', name: 'Split-Sheath Cartridge Heater',
    definition: 'A cartridge heater with a longitudinal division in the sheath that allows its sections to move as the heater warms. Fit depends on the finished bore tolerance and operating conditions.',
    related: ['Split-Sheath Cartridge Heaters', '/heating-elements/cartridge-heaters/split-sheath/'],
  },
  {
    id: 'spring-loaded-rtd', name: 'Spring-Loaded RTD',
    definition: 'A resistance temperature probe with a spring that holds its tip against a specified contact point. The mount, installed travel and pocket dimensions determine the fit.',
    related: ['Spring-Loaded RTD Probes', '/temperature-sensors/rtd/spring-loaded/'],
  },
  {
    id: 'square-cartridge-heater', name: 'Square Cartridge Heater',
    definition: 'A cartridge heater with a square cross-section for a specified tool pocket. Match the dimensions across flats, corner geometry and thermal contact faces.',
    related: ['Square Cartridge Heaters', '/heating-elements/cartridge-heaters/square/'],
  },
  {
    id: 'steam-generator-heating-element', name: 'Steam Generator Heating Element',
    definition: 'A tubular immersion heater that supplies heat to a steam generator’s water chamber. Specify the vessel interface, active span, minimum water level and per-circuit rating.',
    related: ['Steam Generator Heating Elements', '/heating-elements/immersion-heaters/steam-generators/'],
  },
  {
    id: 'steam-humidifier-heating-element', name: 'Steam Humidifier Heating Element',
    definition: 'A tubular resistance heater that boils water in a steam humidifier reservoir. The chamber drawing defines the mounting, seal and position of the active section below the minimum water level.',
    related: ['Steam Humidifier Heating Elements', '/heating-elements/immersion-heaters/steam-humidifiers/'],
  },
  {
    id: 'steam-iron-heating-element', name: 'Steam Iron Heating Element',
    definition: 'A resistive element that heats a steam iron soleplate. For a cast-in design, specify the heat path, steam passages, sensor position, controls and electrical rating together.',
    related: ['Steam Iron Heating Elements', '/heating-elements/cast-in-heaters/steam-irons/'],
  },
  {
    id: 'stainless-steel-immersion-heater', name: 'Stainless Steel Immersion Heater',
    definition: 'An immersion assembly with stainless steel heating sheath. Specify the wetted grades, liquid chemistry, tank connection, active sheath area and minimum operating liquid level.',
    related: ['Stainless Steel Immersion Heaters', '/heating-elements/immersion-heaters/stainless-steel/'],
  },
  {
    id: 'stainless-steel-tubular-heater', name: 'Stainless Steel Tubular Heater',
    definition: 'A resistive element with a straight or formed stainless steel sheath. The grade, active surface area, geometry and installation conditions define the selection.',
    related: ['Stainless Steel Tubular Heaters', '/heating-elements/tubular-heaters/stainless-steel/#stainless-tubular-heater-sheath-selection'],
  },
  {
    id: 'shielded-thermocouple-wire', name: 'Shielded Thermocouple Wire',
    definition: 'An extension or compensating cable with a conductive screen around its signal pair. Match the cable designation, foil or braid construction, drain wire and shield terminations to the equipment.',
    related: ['Shielded Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/shielded/'],
  },
  {
    id: 'stock-tank-heating-element', name: 'Stock Tank Heating Element',
    definition: 'A heater for livestock water tank warming or deicing equipment. The approved assembly defines tank materials, guard geometry, minimum fill and controls.',
    related: ['Stock Tank Heating Elements', '/heating-elements/immersion-heaters/stock-tanks/'],
  },
  {
    id: 'straight-tubular-heating-element', name: 'Straight Tubular Heating Element',
    definition: 'An unbent metal-sheathed resistance heater with an active length along its axis. The overall length can also include cold ends and electrical terminals.',
    related: ['Straight Tubular Heating Elements', '/heating-elements/tubular-heaters/straight/'],
  },
  {
    id: 'stranded-thermocouple-wire', name: 'Stranded Thermocouple Wire',
    definition: 'Thermocouple wire with multiple fine strands per conductor leg. Specify the alloy or cable designation, strand construction, insulation and termination.',
    related: ['Stranded Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/stranded/'],
  },
  {
    id: 'surface-mount-rtd', name: 'Surface-Mount RTD',
    definition: 'A resistance temperature detector with a contact pad or similar body that sits against an equipment surface. Contact quality and heat exchange with the surroundings affect the installed reading.',
    related: ['Surface-Mount RTD Probes', '/temperature-sensors/rtd/surface-mount/'],
  },
  {
    id: 'surface-mount-thermocouple', name: 'Surface-Mount Thermocouple',
    definition: 'A contact temperature sensor fixed against an equipment surface at the measurement point. The mounting interface, surface shape and contact conditions affect the reading.',
    related: ['Check Surface-Mount Thermocouple Contact', '/thermocouples/surface-mount/#surface-contact-and-service'],
  },
  {
    id: 'tankless-water-heater-element', name: 'Tankless Water Heater Element',
    definition: 'An electric heating component fitted to a water flow chamber. Specify the chamber drawing, seal, electrical rating and minimum flow required by the equipment.',
    related: ['Tankless Water Heater Elements', '/heating-elements/immersion-heaters/tankless-water-heaters/'],
  },
  {
    id: 'temperature-calibration-bath', name: 'Temperature Calibration Bath',
    definition: 'A controlled liquid reservoir used to compare temperature probes with a reference. Fluid choice, usable immersion depth, stability and temperature uniformity affect the comparison.',
    related: ['Liquid Temperature Calibration Baths', '/temperature-controls/calibration-baths/'],
  },
  {
    id: 'temperature-limit-controller', name: 'Temperature Limit Controller',
    definition: 'A device that monitors a temperature input and changes its output at a defined limit. Verify the sensing, output and reset requirements for the complete equipment circuit.',
    related: ['Temperature Limit Controllers', '/temperature-controls/temperature-limit-controllers/'],
  },
  {
    id: 'thermistor-beta-value', name: 'Thermistor Beta Value',
    definition: 'A constant in kelvin that describes how an NTC thermistor’s resistance changes between a specified temperature pair. A designation such as B25/85 uses 25 °C and 85 °C as its reference points.',
    related: ['NTC Thermistor Resistance Curve', '/guides/ntc-thermistor-guide/#ntc-resistance-curve'],
  },
  {
    id: 'thermostatic-silicone-heater-pad', name: 'Thermostatic Silicone Heater Pad',
    definition: 'A silicone contact heater specified with a temperature-actuated switch at a defined location. Specify attachment, switching and reset temperatures, electrical rating and any separate protection.',
    related: ['Silicone Heater Pads with Thermostats', '/heating-elements/flexible-heaters/silicone-rubber/with-thermostat/#silicone-pad-thermostat-selection'],
  },
  {
    id: 'thermocouple', name: 'Thermocouple',
    definition: 'A temperature sensor made from two dissimilar conductors. Its thermoelectric voltage depends on the temperatures at the sensing junction and reference connection.',
    related: ['What Is a Thermocouple and How Does It Work?', '/guides/how-thermocouples-work/'],
  },
  {
    id: 'thermocouple-bayonet-adapter', name: 'Thermocouple Bayonet Adapter',
    definition: 'A threaded mounting part with a pin that engages a slotted probe cap. Its installed height and locking geometry help determine tip position and spring travel.',
    related: ['Thermocouple Bayonet Adapters', '/temperature-sensors/accessories/bayonet-adapters/'],
  },
  {
    id: 'thermocouple-connection-head', name: 'Thermocouple Connection Head',
    definition: 'An enclosure at the probe termination where sensor leads connect to field wiring. The head layout is specified by cable entry, terminals, installed clearance and operating temperature.',
    related: ['Thermocouple Connection Head Housings', '/temperature-sensors/accessories/connection-heads/'],
  },
  {
    id: 'thermocouple-crimp-connector', name: 'Thermocouple Crimp Connector',
    definition: 'A sleeve or contact crimped onto a thermocouple or extension conductor to form a permanent splice. Specify the conductor alloy and gauge, polarity, temperature and tooling.',
    related: ['Thermocouple Crimp Connectors', '/temperature-sensors/accessories/connectors/crimp-splices/'],
  },
  {
    id: 'thermocouple-data-logger', name: 'Thermocouple Data Logger',
    definition: 'An instrument that records temperatures over time from compatible thermocouple inputs. Specify the channel count, recording interval, isolation, run time and data export.',
    related: ['Thermocouple Data Loggers', '/temperature-controls/thermocouple-data-loggers/'],
  },
  {
    id: 'thermocouple-extension-wire', name: 'Thermocouple Extension Wire',
    definition: 'A cable that extends a thermocouple circuit to an instrument or terminal block. Its extension-grade conductors match the nominal alloys of the thermocouple pair and are rated for a specified temperature interval.',
    related: ['Thermocouple Extension & Compensating Wire', '/temperature-sensors/accessories/extension-wire/'],
  },
  {
    id: 'thermocouple-feedthrough', name: 'Thermocouple Feedthrough',
    definition: 'A sealed interface for routing thermocouple circuits through a chamber wall. Specify the flange, seal performance, contact materials and polarity of each pair.',
    related: ['Thermocouple Vacuum Feedthroughs', '/temperature-sensors/accessories/vacuum-feedthroughs/'],
  },
  {
    id: 'thermocouple-multiplexer', name: 'Thermocouple Multiplexer',
    definition: 'A module that automatically switches thermocouple channels into an input in a defined sequence. Specify the channel map, scan timing, reference-junction handling and readout interface.',
    related: ['Thermocouple Multiplexers', '/temperature-controls/thermocouple-multiplexers/#thermocouple-multiplexer-channel-and-scan'],
  },
  {
    id: 'thermocouple-junction-welder', name: 'Thermocouple Junction Welder',
    definition: 'A device that joins a specified pair of thermocouple wires to form a measuring junction. Select it by alloy pair, wire diameters, junction geometry and production needs.',
    related: ['Thermocouple Junction Welders', '/temperature-sensors/accessories/thermocouple-welders/'],
  },
  {
    id: 'thermocouple-panel-jack', name: 'Thermocouple Panel Jack',
    definition: 'A female socket mounted in a panel cutout for a matching thermocouple plug. Specify the contact materials, polarity, panel thickness and rear wiring clearance.',
    related: ['Thermocouple Panel Jacks', '/temperature-sensors/accessories/connectors/panel-jacks/'],
  },
  {
    id: 'thermocouple-polarity', name: 'Thermocouple Polarity',
    definition: 'The positive and negative designation of the two thermocouple conductors. Preserve the designated polarity through connectors, extension cable and instrument terminals to maintain the intended voltage sign.',
    related: ['Thermocouple Wire Color Codes and Polarity', '/guides/thermocouple-wire-color-code/'],
  },
  {
    id: 'thermocouple-response-time', name: 'Thermocouple Response Time',
    definition: 'The time a thermocouple assembly takes to indicate a specified fraction of a temperature step. The specified fraction, probe construction, medium, flow and mounting are needed to compare measurements.',
    related: ['Grounded vs. Ungrounded Thermocouples', '/guides/grounded-vs-ungrounded-thermocouples/'],
  },
  {
    id: 'thermocouple-selector-switch', name: 'Thermocouple Selector Switch',
    definition: 'A switch that connects a selected thermocouple circuit to a compatible shared readout. Specify contact materials, channel count, poles, wiring and panel layout.',
    related: ['Thermocouple Selector Switches', '/temperature-controls/thermocouple-selector-switches/#thermocouple-selector-switch-channel-mapping'],
  },
  {
    id: 'thermocouple-signal-calibrator', name: 'Thermocouple Signal Calibrator',
    definition: 'An instrument used to source a simulated thermocouple signal or measure an applied signal in supported modes. Specify the supported types, range, accuracy and compensation method.',
    related: ['Thermocouple Signal Calibrators', '/temperature-controls/thermocouple-calibrators/'],
  },
  {
    id: 'thermocouple-signal-conditioner', name: 'Thermocouple Signal Conditioner',
    definition: 'A module that converts a thermocouple signal to a specified output for receiving equipment. Specify the input type and span, reference-junction compensation, output range, load and isolation.',
    related: ['Thermocouple Signal Conditioners', '/temperature-controls/thermocouple-signal-conditioners/#thermocouple-signal-conditioner-input-and-output'],
  },
  {
    id: 'thermocouple-terminal-block', name: 'Thermocouple Terminal Block',
    definition: 'An insulated set of terminals that joins probe leads to field wiring. The thermocouple type, polarity, contact materials and temperature at the connections are specified for the circuit.',
    related: ['Thermocouple Terminal Blocks', '/temperature-sensors/accessories/terminal-blocks/'],
  },
  {
    id: 'thermocouple-transmitter', name: 'Thermocouple Transmitter',
    definition: 'An instrument that converts a thermocouple signal to an output such as 4–20 mA. It uses the configured thermocouple type and cold-junction compensation to calculate temperature and scales it to the specified output span.',
    related: ['4–20 mA Thermocouple Transmitters', '/temperature-controls/thermocouple-transmitters/'],
  },
  {
    id: 'thermocouple-vacuum-gauge-tube', name: 'Thermocouple Vacuum Gauge Tube',
    definition: 'A sensing tube that uses heat transfer to indicate vacuum pressure when paired with a compatible gauge. Match the instrument, gas, pressure range, vacuum port and pinout.',
    related: ['Thermocouple Vacuum Gauge Tubes', '/temperature-sensors/accessories/vacuum-gauge-tubes/'],
  },
  {
    id: 'thermostat-switching-differential', name: 'Thermostat Switching Differential',
    definition: 'The temperature difference between the points where a thermostat changes and returns its switch state in normal operation. Give both switching temperatures and the contact action when specifying a heater control.',
    related: ['Immersion Heaters with Thermostats', '/heating-elements/immersion-heaters/with-thermostat/'],
  },
  {
    id: 'thermowell', name: 'Thermowell',
    definition: 'A closed-end protective fitting that separates a temperature sensor from a process fluid. Its material, mounting and bore must suit the vessel and the probe.',
    related: ['Thermowell Selection Guide', '/guides/thermowell-selection-guide/'],
  },
  {
    id: 'thermowell-insertion-length', name: 'Thermowell Insertion Length',
    definition: 'The length from the specified process connection reference to the thermowell tip. Check the drawing datum and the nozzle length to determine how far the tip extends into the process.',
    related: ['Thermowell Selection Guide', '/guides/thermowell-selection-guide/#thermowell-insertion'],
  },
  {
    id: 'thin-film-rtd-element', name: 'Thin-Film RTD Element',
    definition: 'A resistance temperature sensing element made from a patterned resistive film on a substrate. Select it by nominal resistance, temperature curve, tolerance, chip size and leads.',
    related: ['Thin-Film Platinum RTD Elements', '/temperature-sensors/rtd/thin-film-elements/'],
  },
  {
    id: 'threaded-rtd-probe', name: 'Threaded RTD Probe',
    definition: 'A resistance temperature probe with a threaded fitting that locates the sensor in a port or thermowell. Specify the thread, sealing reference, insertion depth and instrument input.',
    related: ['Threaded RTD Probes', '/temperature-sensors/rtd/threaded-probes/'],
  },
  {
    id: 'threaded-thermocouple-probe', name: 'Threaded Thermocouple Probe',
    definition: 'A thermocouple installed through a threaded body or fitting. Thread form, sealing interface and insertion length from the installed reference face determine its fit.',
    related: ['Threaded Thermocouple Probes', '/thermocouples/threaded-probes/'],
  },
  {
    id: 'threaded-thermowell', name: 'Threaded Thermowell',
    definition: 'A closed-end probe housing screwed into a matching process port. Specify the process thread and seal, the instrument connection, the installed insertion length and the bore separately.',
    related: ['Threaded Thermowells', '/temperature-sensors/accessories/thermowells/threaded/'],
  },
  {
    id: 'toaster-oven-heating-element', name: 'Toaster Oven Heating Element',
    definition: 'An electric heater for an upper or lower zone in a countertop oven. A tubular configuration is specified by its metal sheath profile, cavity clearances, mounting and watts per circuit.',
    related: ['Toaster Oven Heating Elements', '/heating-elements/tubular-heaters/toaster-ovens/'],
  },
  {
    id: 'tube-skin-thermocouple', name: 'Tube Skin Thermocouple',
    definition: 'A probe with a contact shoe that measures the external metal temperature at a specified point on a tube. Shoe curvature, attachment and heat exchange at the contact affect the reading.',
    related: ['Tube Skin Thermocouples', '/thermocouples/surface-mount/tube-skin/'],
  },
  {
    id: 'tubular-heating-element', name: 'Tubular Heating Element',
    definition: 'An electric resistance element enclosed within an insulated metal tube. The tube can be straight or formed, with sheath and mounting chosen for the application.',
    related: ['Custom Tubular Heaters', '/heating-elements/tubular-heaters/'],
  },
  {
    id: 'type-b-thermocouple', name: 'Type B Thermocouple',
    definition: 'A high-temperature thermocouple with a platinum–30% rhodium positive leg and a platinum–6% rhodium negative leg. Specify the protected assembly and compatible instrument for the required measurement interval.',
    related: ['Type B Thermocouples', '/thermocouples/type-b/'],
  },
  {
    id: 'type-c-thermocouple', name: 'Type C Thermocouple',
    definition: 'A tungsten–rhenium thermocouple with a tungsten–5% rhenium positive leg and a tungsten–26% rhenium negative leg. Its use depends on the atmosphere, protection and instrument input.',
    related: ['Type C Tungsten–Rhenium Thermocouples', '/thermocouples/type-c/'],
  },
  {
    id: 'type-c-thermocouple-wire', name: 'Type C Thermocouple Wire',
    definition: 'Sensing conductors made of tungsten–5% rhenium for the positive leg and tungsten–26% rhenium for the negative leg. Specify each diameter and length, and review the hot-zone atmosphere and supports.',
    related: ['Type C Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/type-c/#type-c-wire-alloy-and-hot-zone'],
  },
  {
    id: 'type-e-thermocouple', name: 'Type E Thermocouple',
    definition: 'A nickel-chromium and copper–nickel thermocouple with relatively high thermoelectric output per degree over many practical temperature intervals. Use the Type E instrument input and matching wiring.',
    related: ['Type E Thermocouples', '/thermocouples/type-e/'],
  },
  {
    id: 'type-e-thermocouple-wire', name: 'Type E Thermocouple Wire',
    definition: 'A nickel–chromium positive and copper–nickel negative pair for a Type E circuit. Specify sensing grade or an approved EX extension grade, conductor identification and transition temperatures.',
    related: ['Type E Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/type-e/#type-e-wire-grade-and-polarity'],
  },
  {
    id: 'type-j-thermocouple', name: 'Type J Thermocouple',
    definition: 'An iron–copper-nickel thermocouple. The probe, extension wire and instrument input must match Type J for the measurement to use the correct voltage-to-temperature relationship.',
    related: ['Type J Thermocouples', '/thermocouples/type-j/'],
  },
  {
    id: 'type-j-thermocouple-wire', name: 'Type J Thermocouple Wire',
    definition: 'Iron positive and copper–nickel negative conductors for a Type J circuit. Specify sensing grade or approved JX extension grade and verify the wiring convention and transition temperature.',
    related: ['Type J Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/type-j/#type-j-wire-grade-and-polarity'],
  },
  {
    id: 'type-k-thermocouple', name: 'Type K Thermocouple',
    definition: 'A thermocouple type that uses two nickel-based alloys. The application limits of a Type K probe also depend on its sheath, junction, leads and operating conditions.',
    related: ['Type K Thermocouples', '/thermocouples/type-k/'],
  },
  {
    id: 'type-k-thermocouple-wire', name: 'Type K Thermocouple Wire',
    definition: 'Nickel–chromium and nickel–aluminum sensing conductors for Type K circuits. Specify sensing grade or an approved KX extension grade and verify cable polarity and temperature limits.',
    related: ['Type K Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/type-k/#type-k-wire-grade-and-polarity'],
  },
  {
    id: 'type-n-thermocouple', name: 'Type N Thermocouple',
    definition: 'A thermocouple that pairs a nickel–chromium–silicon positive leg with a nickel–silicon negative leg. It is considered for elevated-temperature applications where stability matters.',
    related: ['Type N Thermocouples', '/thermocouples/type-n/'],
  },
  {
    id: 'type-n-thermocouple-wire', name: 'Type N Thermocouple Wire',
    definition: 'A nickel–chromium–silicon positive and nickel–silicon negative pair for Type N circuits. Specify the sensing pair or approved NX extension grade and the temperatures at their connections.',
    related: ['Type N Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/type-n/#type-n-wire-hot-zone-transition'],
  },
  {
    id: 'type-r-thermocouple', name: 'Type R Thermocouple',
    definition: 'A platinum-based thermocouple with a platinum–13% rhodium positive leg and a platinum negative leg. A furnace assembly is specified by its protection tube, installation and Type R instrument input.',
    related: ['Type R Thermocouples', '/thermocouples/type-r/'],
  },
  {
    id: 'type-s-thermocouple', name: 'Type S Thermocouple',
    definition: 'A platinum-based thermocouple with a platinum–10% rhodium positive leg and a platinum negative leg. It is used in selected furnace and kiln applications with a compatible instrument input and protection tube.',
    related: ['Type S Thermocouples', '/thermocouples/type-s/'],
  },
  {
    id: 'type-s-thermocouple-compensating-wire', name: 'Type S Thermocouple Compensating Wire',
    definition: 'A cable grade that reproduces the specified Type S thermoelectric response over a defined compensation interval. Verify the grade, polarity and temperatures at the connection points.',
    related: ['Type S Thermocouple Compensating Wire', '/temperature-sensors/accessories/extension-wire/type-s/#type-s-compensating-cable-selection'],
  },
  {
    id: 'type-t-thermocouple', name: 'Type T Thermocouple',
    definition: 'A copper and copper–nickel thermocouple often used for lower-temperature measurement. Select the probe, lead insulation and termination for the installed environment.',
    related: ['Type T Thermocouples', '/thermocouples/type-t/'],
  },
  {
    id: 'type-t-thermocouple-wire', name: 'Type T Thermocouple Wire',
    definition: 'A copper positive and copper–nickel negative pair for a Type T measuring circuit. Identify the sensing section and any TX extension run, and check the insulation and connection temperatures.',
    related: ['Type T Thermocouple Wire', '/temperature-sensors/accessories/extension-wire/type-t/#type-t-wire-for-cold-routing'],
  },
  {
    id: 'u-shaped-tubular-heating-element', name: 'U-Shaped Tubular Heating Element',
    definition: 'A metal-sheathed heater with two legs joined by a return bend. The two tube ends can enter the same side of an assembly. Specify leg centers, bend radius and the active centerline span.',
    related: ['U-Shaped Tubular Heating Elements', '/heating-elements/tubular-heaters/u-shaped/'],
  },
  {
    id: 'uhv-loop-thermocouple-feedthrough', name: 'UHV Loop Thermocouple Feedthrough',
    definition: 'A thermocouple signal feedthrough with specified loop terminations for a vacuum interface. Specify flange and pinout, conductor alloys, loop geometry, bakeout and leak-test acceptance.',
    related: ['UHV Loop Thermocouple Feedthroughs', '/temperature-sensors/accessories/vacuum-feedthroughs/uhv-loop/#uhv-loop-feedthrough-flange-and-termination'],
  },
  {
    id: 'ultrasonic-cleaner-heating-element', name: 'Ultrasonic Cleaner Heating Element',
    definition: 'An electric heater that supplies heat to an ultrasonic cleaning bath. An external design transfers heat through the tank wall and is specified with the transducer and sensor layout.',
    related: ['Ultrasonic Cleaner Heating Elements', '/heating-elements/tubular-heaters/ultrasonic-cleaners/'],
  },
  {
    id: 'ungrounded-junction', name: 'Ungrounded Junction',
    definition: 'A thermocouple junction separated from the metal sheath by insulation. This construction provides electrical isolation between the junction and sheath.',
    related: ['Grounded vs. Ungrounded Thermocouples', '/guides/grounded-vs-ungrounded-thermocouples/'],
  },
  {
    id: 'vacuum-chamber-heater', name: 'Vacuum Chamber Heater',
    definition: 'A heater that supplies heat to a vacuum chamber wall or an internal plate or fixture. Its position relative to the vacuum boundary determines material and connection requirements.',
    related: ['Vacuum Chamber Heaters', '/heating-elements/vacuum-chamber-heaters/'],
  },
  {
    id: 'vacuum-chamber-thermocouple', name: 'Vacuum Chamber Thermocouple',
    definition: 'A probe for temperature measurement at a point in an evacuated enclosure. The process cycle, exposed materials, probe support and feedthrough interface inform its design.',
    related: ['Vacuum Chamber Thermocouples', '/thermocouples/vacuum-chambers/'],
  },
  {
    id: 'vacuum-furnace-heating-element', name: 'Vacuum Furnace Heating Element',
    definition: 'A resistance element that radiates heat inside a vacuum furnace hot zone. Specify the material, geometry, supports, power interfaces and pressure and gas cycle.',
    related: ['Vacuum Furnace Heating Elements', '/heating-elements/vacuum-chamber-heaters/furnace-elements/'],
  },
  {
    id: 'washing-machine-heating-element', name: 'Washing Machine Heating Element',
    definition: 'A tubular heater that transfers heat to wash water in a washing machine tub. Its installed profile, gasket, retention and terminals must match the washer assembly.',
    related: ['Washing Machine Heating Elements', '/heating-elements/immersion-heaters/washing-machine/'],
  },
  {
    id: 'washer-thermocouple', name: 'Washer Thermocouple',
    definition: 'A surface temperature sensor built into a flat ring held beneath a fastener. The ring thickness, seating face and edge clearance for the lead are part of the installed fit.',
    related: ['Washer Thermocouples', '/thermocouples/surface-mount/bolt-on/washer/'],
  },
  {
    id: 'washdown-unit-heater', name: 'Washdown Unit Heater',
    definition: 'An electric space heater for an installation with defined cleaning exposure. Air delivery, enclosure and wiring protection, materials and mounting must be considered together.',
    related: ['Electric Washdown Unit Heaters', '/heating-elements/unit-heaters/washdown/'],
  },
  {
    id: 'water-bath-heating-element', name: 'Water Bath Heating Element',
    definition: 'An immersion heater for a laboratory or process water bath. Tank and tray geometry, minimum water level and available circulation determine the installed heater layout.',
    related: ['Water Bath Heating Elements', '/heating-elements/immersion-heaters/water-baths/'],
  },
  {
    id: 'water-dispenser-heating-element', name: 'Water Dispenser Heating Element',
    definition: 'A heater for the hot reservoir in a water dispenser. The tank determines the mount, seal, liquid level and clearances, while the equipment specification sets wetted-material requirements.',
    related: ['Water Dispenser Heating Elements', '/heating-elements/immersion-heaters/water-dispensers/'],
  },
  {
    id: 'waterproof-thermocouple', name: 'Waterproof Thermocouple',
    definition: 'A thermocouple probe assembly specified for wet service. Evaluate the sheath and cable transition against the liquid and exposure, and define the conditions at the termination separately.',
    related: ['Waterproof Thermocouple Probes', '/thermocouples/waterproof/'],
  },
  {
    id: 'watt-density', name: 'Watt Density',
    definition: 'Electrical power divided by active heating surface area, often expressed in W/cm² or W/in². For a cylindrical tubular sheath, surface area is π times sheath diameter times active heated length.',
    related: ['Heating Element Watt Density', '/guides/heating-element-watt-density/#surface-watt-density'],
  },
  {
    id: 'wireless-thermocouple-system', name: 'Wireless Thermocouple System',
    definition: 'A thermocouple, transmitter and compatible receiver or gateway used to report readings remotely. Specify the input, site conditions, reporting interval and receiving interface.',
    related: ['Wireless Thermocouple Systems', '/temperature-controls/wireless-thermocouples/'],
  },
  {
    id: 'wire-wound-rtd-element', name: 'Wire-Wound RTD Element',
    definition: 'A resistance temperature sensing element made from fine wire wound on or within an insulating support. Confirm the nominal resistance, temperature curve and construction for the intended probe.',
    related: ['Wire-Wound Platinum RTD Elements', '/temperature-sensors/rtd/wire-wound-elements/'],
  },
  {
    id: 'zero-cross-switching', name: 'Zero-Cross Switching',
    definition: 'A method of switching an AC load on near the supply-voltage zero crossing after a control signal is applied. Check the device’s switching behavior against the load and control strategy.',
    related: ['Match the SSR to the controller and heater', '/guides/solid-state-relay-heater-guide/#match-ssr-to-heater'],
  },
];
