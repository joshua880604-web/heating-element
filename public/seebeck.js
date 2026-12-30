import { referenceMillivolts } from './thermocouple-reference.js';

const diagram = document.querySelector('[data-seebeck]');
const controls = diagram.querySelector('[data-tc-demo]');
const tip = controls.querySelector('[name=hot]');
const ref = controls.querySelector('[name=ref]');
function draw() {
  const hot = tip.valueAsNumber;
  const cold = ref.valueAsNumber;
  const mv = referenceMillivolts('K', hot) - referenceMillivolts('K', cold);
  diagram.querySelector('[data-hot-label]').textContent = hot + ' °C';
  diagram.querySelector('[data-ref-label]').textContent = cold + ' °C';
  diagram.querySelector('[data-voltage]').textContent = mv.toFixed(3) + ' mV';
  const note = hot === cold ? 'Both ends are at the same temperature. A zero signal can occur well above freezing.'
    : hot < cold ? 'The tip is colder than the terminals. A negative signal is expected with correct polarity.'
    : 'The tip is warmer than the terminals. Raise the reference temperature while holding the tip steady to reduce the signal.';
  controls.querySelector('output').textContent = `E(${hot} °C) − E(${cold} °C) ≈ ${mv.toFixed(3)} mV. ${note}`;
}
controls.addEventListener('input', draw);
controls.querySelector('[data-equal]').addEventListener('click', () => {
  tip.value = ref.value;
  draw();
});
controls.querySelector('[data-reset]').addEventListener('click', () => {
  tip.value = tip.defaultValue;
  ref.value = ref.defaultValue;
  draw();
});
controls.hidden = false;
draw();
