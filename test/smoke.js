/* Smoke test for pure tool logic. Run: node test/smoke.js */
'use strict';

global.document = {
  readyState: 'loading',
  addEventListener() {},
  getElementById() { return null; },
  querySelectorAll() { return []; }
};

require('../assets/core.js');
require('../assets/tools/convert.js');
require('../assets/tools/calc.js');
require('../assets/tools/datetime.js');
require('../assets/tools/text.js');
require('../assets/tools/dev.js');

const T = globalThis.TOOLS;
const meta = require('../data/tools.js');

let failures = 0;
let checked = 0;

function defaults(def) {
  const v = {};
  def.fields.forEach(f => {
    if (f.type === 'checkbox') v[f.name] = !!f.value;
    else if (f.value !== undefined) v[f.name] = f.value;
    else v[f.name] = f.type === 'number' || f.type === 'range' ? 0 : '';
  });
  return v;
}

function run(slug, values, label) {
  const def = T[slug];
  checked++;
  if (!def) { console.log(`MISSING ${slug}`); failures++; return null; }
  try {
    const out = def.compute(Object.assign(defaults(def), values || {}));
    if (!out) throw new Error('no result');
    return out;
  } catch (e) {
    console.log(`FAIL  ${slug} ${label || ''}: ${e.message}`);
    failures++;
    return null;
  }
}

function expect(slug, values, label, actual) {
  const out = run(slug, values, label);
  if (!out) return;
  const got = actual(out);
  if (got !== true) { console.log(`WRONG ${slug} ${label}: ${got}`); failures++; }
}

/* every declarative tool must compute with defaults */
meta.tools.forEach(t => {
  const def = T[t.slug];
  if (def && def.compute) run(t.slug);
});

/* spot checks */
expect('percentage-calculator', { mode: 'of', a: 15, b: 240 }, '15% of 240', o => o.primary[0].value === '36');
expect('percentage-calculator', { mode: 'is', a: 45, b: 180 }, '45 of 180', o => o.primary[0].value === '25%');
expect('percentage-calculator', { mode: 'change', a: 80, b: 92 }, '80→92', o => o.primary[0].value === '+15%');
expect('bmi-calculator', { units: 'metric', cm: 175, kg: 70 }, 'BMI 22.9', o => o.primary[0].value === '22.9');
expect('bmi-calculator', { units: 'imperial', ft: 5, in: 9, lb: 200 }, 'BMI imperial', o => o.primary[0].value === '29.5');
expect('tip-calculator', { bill: 86, tip: 18, people: 4, round: false }, 'tip 15.48', o => o.primary[0].value === '$15.48');
expect('hourly-to-salary', { mode: 'toSalary', rate: 22, hours: 40, weeks: 52 }, '45760', o => o.primary[0].value === '$45,760.00');
expect('compound-interest', { principal: 10000, monthly: 0, rate: 7, years: 20, freq: '12' }, '40387', o => o.primary[0].value === '$40,387.39');
expect('square-footage', { length: 12, width: 14, unit: 'ft', qty: 1, price: 0 }, '168 ft2', o => o.primary[0].value === '168 ft²');
expect('length-converter', { value: 1, from: 'm' }, '1m=3.28ft', o => o.primary[0].value === '3.2808 ft');
expect('temperature-converter', { value: 20, from: 'c' }, '20C=68F', o => o.primary[0].value === '68 °F');
expect('temperature-converter', { value: 0, from: 'k' }, '0K=-273.15C', o => o.primary[0].value === '-273.15 °C');
expect('cooking-converter', { value: 1, from: 'uscup' }, '1 cup ml', o => o.table.rows[0][1] === '236.588');
expect('cooking-converter', { value: 1, from: 'uscup' }, '1 cup label', o => o.primary[0].label === '1 cup equals');
expect('cooking-converter', { value: 2, from: 'uscup' }, '2 cups label', o => o.primary[0].label === '2 cups equals');
expect('temperature-converter', { value: 20, from: 'c' }, 'label', o => o.primary[0].label === '20 °C equals');
expect('age-calculator', { dob: '1990-05-14', asof: '2026-11-29' }, 'age', o => o.primary[0].value === '36 years, 6 months, 15 days');
expect('age-calculator', { dob: '1990-01-31', asof: '2026-03-01' }, 'month-end age', o => o.primary[0].value === '36 years, 1 month, 1 day');
expect('date-difference', { start: '2026-11-29', end: '2027-01-15', inclusive: false }, '47 days', o => o.primary[0].value === '47');
expect('date-difference', { start: '2026-11-29', end: '2026-12-06', inclusive: true }, 'inclusive week', o => o.primary[0].value === '8');
expect('time-card', { start: '09:00', end: '17:30', brk: 30, days: 5, rate: 20 }, '40 h', o => o.primary[0].value === '40 h');
expect('time-zone-converter', { date: '2026-11-29', time: '09:00', from: 'Europe/London' }, 'UTC 09:00', o => o.primary[0].value === '2026-11-29 09:00:00 UTC');
expect('word-counter', { text: 'hello world this is a test' }, '6 words', o => o.primary[0].value === '6');
expect('case-converter', { text: 'the quick brown fox', mode: 'title' }, 'Title Case', o => o.output.value === 'The Quick Brown Fox');
expect('case-converter', { text: 'the USA and API guide', mode: 'title' }, 'acronyms kept', o => o.output.value === 'The USA and API Guide');
expect('case-converter', { text: 'i live in london. it rains.', mode: 'sentence' }, 'sentence case', o => o.output.value === 'I live in london. It rains.');
expect('character-counter', { text: 'é' }, 'utf8 bytes', o => o.rows[1].value === '2');
expect('lorem-ipsum', { count: 10, unit: 'words', start: true, html: false }, 'lorem 10 words', o => o.output.value.split(/\s+/).length === 10 && o.output.value.indexOf('Lorem ipsum dolor sit amet') === 0);
expect('square-footage', { length: 10, width: 10, unit: 'm', qty: 1, price: 0 }, '100 m2 in ft2', o => o.primary[0].value === '1,076.4 ft²');
expect('remove-duplicate-lines', { text: 'a\nb\na', trim: true, case: false, keep: 'first' }, 'dedupe', o => o.primary[0].value === '2');
expect('sort-lines', { text: '10\n9\n100', type: 'number', order: 'asc', dedupe: false }, 'numeric sort', o => o.output.value === '9\n10\n100');
expect('sort-lines', { text: 'banana\nApple\ncherry', type: 'text', order: 'asc', dedupe: false }, 'case-insensitive sort', o => o.output.value === 'Apple\nbanana\ncherry');
expect('base64-encoder', { mode: 'encode', text: 'Hello', urlSafe: false }, 'SGVsbG8=', o => o.output.value === 'SGVsbG8=');
expect('base64-encoder', { mode: 'decode', text: 'SGVsbG8=', urlSafe: false }, 'Hello', o => o.output.value === 'Hello');
expect('url-encoder', { mode: 'encode', scope: 'component', text: 'a b&c' }, 'a%20b%26c', o => o.output.value === 'a%20b%26c');

/* regression: hourly-to-salary must reject 0 hours */
expect('hourly-to-salary', { mode: 'toHourly', rate: 52000, hours: 0, weeks: 52 }, '0 hours error', o => o.note && o.note.warn === true);
/* regression: BMI must reject negative weight */
expect('bmi-calculator', { units: 'metric', cm: 175, kg: -70 }, 'negative BMI error', o => o.note && o.note.warn === true);
/* regression: Feb 29 birthday in non-leap year uses Feb 28 */
expect('age-calculator', { dob: '2000-02-29', asof: '2025-03-01' }, 'Feb 29 non-leap', o => {
  var m = o.primary[0].value.match(/(\d+) years, (\d+) months, (\d+) day/);
  return m && m[2] === '0' && m[3] === '1'; // 25 years, 0 months, 1 day (Feb 28 to Mar 1)
});
/* regression: dedup trim applies to output */
expect('remove-duplicate-lines', { text: ' a \na', trim: true, case: false, keep: 'first' }, 'trimmed output', o => o.output.value === 'a');
/* regression: numeric sort puts non-numbers after numbers */
expect('sort-lines', { text: '10\nabc\n2', type: 'number', order: 'asc', dedupe: false }, 'invalid number sort', o => o.output.value === '2\n10\nabc');

console.log(`\n${checked} computations, ${failures} failures`);
process.exit(failures ? 1 : 0);
