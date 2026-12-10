// NWS El Paso wxcalc_rh: esubs, invertedRH and Dewpoint (liquid water).
// Input limits below define this cabinet check, not heater operating ratings.
export function enclosureDewPoint(airC, humidity, surfaceC) {
  if (![airC, humidity, surfaceC].every(Number.isFinite)
    || airC < 0 || airC > 50 || humidity < 1 || humidity > 100
    || surfaceC < 0 || surfaceC > 80) {
    throw new RangeError('Use air temperatures from 0 to 50 °C, surface temperatures from 0 to 80 °C, and relative humidity from 1 to 100%.');
  }
  const vaporPressure = 6.112 * Math.exp(17.67 * airC / (airC + 243.5)) * humidity / 100;
  const logPressure = Math.log(vaporPressure / 6.112);
  const dewPointC = 243.5 * logPressure / (17.67 - logPressure);
  const rawDifferenceC = surfaceC - dewPointC;
  const differenceC = Math.abs(rawDifferenceC) < 1e-8 ? 0 : rawDifferenceC;
  const freezing = dewPointC < 0 || surfaceC <= 0;
  const relation = Math.abs(differenceC) < 1e-8 ? 'at' : differenceC < 0 ? 'below' : 'above';
  return { dewPointC, differenceC, freezing, relation };
}

if (typeof document !== 'undefined') {
  const form = document.querySelector('[data-enclosure-dew-point]');
  if (form) {
    const fields = form.elements;
    const output = form.querySelector('output');
    const quote = form.querySelector('[data-enclosure-quote]');
    const quoteUrl = new URL(quote.href);
    const format = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
    let units = fields.units.value;
    const toC = value => units === 'f' ? (value - 32) * 5 / 9 : value;
    const fromC = value => units === 'f' ? value * 9 / 5 + 32 : value;
    const invalidate = () => {
      output.textContent = 'Select Calculate to update the check.';
      quote.hidden = true;
      quote.href = quoteUrl.href;
    };
    function calculate() {
      try {
        const air = fields.air.valueAsNumber;
        const humidity = fields.humidity.valueAsNumber;
        const surface = fields.surface.valueAsNumber;
        const result = enclosureDewPoint(toC(air), humidity, toC(surface));
        const unit = units === 'f' ? '°F' : '°C';
        const dew = format.format(fromC(result.dewPointC));
        const difference = format.format(result.differenceC * (units === 'f' ? 9 / 5 : 1));
        const status = result.freezing
          ? 'Freezing conditions need a separate frost-point review.'
          : result.relation === 'below'
            ? 'The surface is below the estimated dew point; condensation can form.'
            : result.relation === 'at'
              ? 'The surface is at the estimated dew point.'
              : 'The surface is above the estimated dew point for these inputs. Recheck cold spots and shutdown conditions.';
        output.replaceChildren(
          document.createTextNode(`Estimated dew point: ${dew} ${unit}.`), document.createElement('br'),
          document.createTextNode(`Surface minus dew point: ${difference} ${unit}.`), document.createElement('br'),
          document.createTextNode(status),
        );
        const estimate = `Cabinet dew-point check (approximate): air ${format.format(air)} ${unit}, relative humidity ${format.format(humidity)}%, surface ${format.format(surface)} ${unit}; estimated dew point ${dew} ${unit}; surface minus dew point ${difference} ${unit}. ${status} Heater wattage has not been calculated. Add cabinet dimensions, exposure, ventilation, equipment heat and shutdown conditions.`;
        const target = new URL(quoteUrl);
        target.hash = new URLSearchParams({ estimate }).toString();
        quote.href = target.href;
        quote.hidden = false;
      } catch (error) {
        output.textContent = error.message;
        quote.hidden = true;
        quote.href = quoteUrl.href;
      }
    }
    form.querySelector('fieldset').disabled = false;
    form.addEventListener('input', invalidate);
    fields.units.addEventListener('change', () => {
      const old = units;
      units = fields.units.value;
      for (const [name, maximum] of [['air', 50], ['surface', 80]]) {
        const field = fields[name];
        const value = field.valueAsNumber;
        if (Number.isFinite(value)) {
          const celsius = old === 'f' ? (value - 32) * 5 / 9 : value;
          field.value = Number(fromC(celsius).toFixed(8));
        }
        field.min = fromC(0);
        field.max = fromC(maximum);
      }
      for (const label of form.querySelectorAll('[data-enclosure-unit]')) label.textContent = units === 'f' ? '°F' : '°C';
      invalidate();
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      calculate();
    });
    calculate();
  }
}
