import pseudolocale from './index.mjs';

const form = document.querySelector('#playground');
const field = (id) => document.getElementById(id);
const result = field('result');
const error = field('error');

function update() {
  const delimiter = field('delimiter').value;
  const startDelimiter = field('startDelimiter').value;
  const endDelimiter = field('endDelimiter').value;
  const extend = field('extend');

  if ((!startDelimiter || !endDelimiter) && !delimiter) {
    error.textContent =
      'Provide a token delimiter, or both a start and an end delimiter.';
    result.value = '';
    return;
  }
  if (!extend.validity.valid) {
    error.textContent = 'Enter an extension percentage between 0 and 200.';
    result.value = '';
    return;
  }

  error.textContent = '';
  result.value = pseudolocale(field('source').value, {
    prepend: field('prepend').value,
    append: field('append').value,
    delimiter,
    startDelimiter,
    endDelimiter,
    extend: Number(extend.value) / 100,
    extendCharacter: field('extendCharacter').value,
    override: field('override').value || undefined,
    rightToLeft: field('rightToLeft').checked,
  });
}

form.addEventListener('input', update);
form.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('reset', () => setTimeout(update, 0));
update();
