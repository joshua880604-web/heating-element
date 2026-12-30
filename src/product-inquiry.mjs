import { orderFields } from './order-checks.mjs';
import { quoteFamilyFor } from './quote-products.mjs';

// State the practical scope of the review. No implied approval or guaranteed fit.
const reviews = {
  thermocouples: 'Send a sketch from the mounting seat to the measuring point and a photo of the input label. We’ll check the sensing position and signal path together.',
  rtd: 'Share the element designation, lead arrangement and installation drawing. We’ll check the input configuration and how the sensor connects to it.',
  'other-sensors': 'Show the measurement location and the receiving device. We’ll check which sensor characteristics the input expects and what could affect the reading.',
  thermometers: 'Tell us the reading that triggers a decision and the error you can allow there. We’ll check the proposed range and measurement method against that point.',
  'sensor-wire': 'Mark the endpoints, cable grade and hottest sections of the route. We’ll check conductor compatibility and insulation requirements along the run.',
  'sensor-connectors': 'Send both mating views with polarity and terminal markings visible. We’ll check the contact arrangement and space for the cable exit.',
  thermowells: 'Mark the process connection, bore and probe reach on one section view. We’ll check the dimensional fit and flag operating data needed for a separate mechanical review.',
  'sensor-accessories': 'Show the parts that must stay in service and mark the interface you need to replace. We’ll check the mating details and identify missing dimensions.',
  tubular: 'Send a dimensioned outline with mounting centers, cold ends and terminal positions. We’ll check how much heated length remains inside the working area.',
  immersion: 'Mark the heater position, liquid levels or flow path and nearby obstructions. We’ll check the active section against the liquid coverage available in service.',
  cartridge: 'Show the heater seat, insertion depth and lead exit. We’ll check the active length against the heated zone and the clearance needed for the connection.',
  'band-cast': 'Mark the contact surface, cutouts and terminal orientation on one view. We’ll check where the heating area and mounting hardware may compete for space.',
  flexible: 'Show the heated surface, attachment points and cable route. We’ll check where the active zones can fit around edges, openings and connections.',
  'air-flow': 'Share the installation layout, power supply and how heat leaves the element. We’ll check the duty against the available cooling and mounting space.',
  'strip-ptc': 'Send the mounting footprint and describe what carries heat away. We’ll review contact or airflow, terminal clearance and the supply requirements.',
  'radiant-furnace': 'Show the element position, nearby surfaces and supports. We’ll check the heating geometry and the space available for the hot section and terminals.',
  'heat-trace': 'Mark pipe runs, branches and fittings on the route drawing. We’ll review the heated length and circuit limits at the lowest expected startup temperature.',
  'cooling-equipment': 'Send an installed view and describe when the heater runs. We’ll check the heat path, available space and control sequence for that duty.',
  'heater-wire': 'Mark the hot sections, terminations and measured current. We’ll check the insulation and connection limits separately along the route.',
  controllers: 'Share the wiring diagram and zone list. We’ll check which input, output and power device serve each load and flag missing control details.',
  'power-switching': 'Send the load diagram, current per circuit and enclosure conditions. We’ll review the electrical connections and the heat that must leave the panel.',
  thermostats: 'Send the switching sequence and the temperature trace at the sensing point. We’ll check trip, reset and temperature rise after switch-off.',
  transmitters: 'Share the sensor type and the range settings at both ends. We’ll check how the transmitted signal maps to the displayed temperature.',
  recorders: 'List the channels and the shortest event you need to see. We’ll check the input arrangement and timing needed to capture that event.',
  calibrators: 'Send the instrument model, test points and acceptance rule. We’ll review the comparison setup and what uncertainty information is still needed.',
};

export function reviewFor(product) {
  const review = product.inquiryReview ?? reviews[quoteFamilyFor(product).id];
  if (!review) throw new Error('Missing inquiry guidance for ' + product.id);
  return review;
}

export function productEmail(product, recipient, origin) {
  const subject = 'RFQ - ' + product.name;
  const body = [
    'Please review my requirements for ' + product.name + '.',
    origin + product.path,
    'Application or problem to solve',
    'Quantity and destination',
    'Equipment model or part number (if replacing)',
    ...orderFields(product),
  ].join('\r\n\r\n');
  return 'mailto:' + encodeURIComponent(recipient).replace('%40', '@')
    + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}
