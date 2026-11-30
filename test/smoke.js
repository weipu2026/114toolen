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
require('../assets/tools/image.js');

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

/* new tools: sales tax */
expect('sales-tax-calculator', { place: 'US-CA', local: 0, mode: 'price', amount: 120 }, 'CA 7.25%', o => o.primary[0].value === '$128.70' && o.rows[0].value === '$8.70');
expect('sales-tax-calculator', { place: 'CA-ON', local: 0, mode: 'total', amount: 113 }, 'ON reverse', o => o.primary[0].value === '$100.00' && o.rows[1].value === '13%');
/* new tools: loan */
expect('loan-calculator', { amount: 300000, down: 0, rate: 6.5, years: 30, extra: 0 }, 'mortgage', o => o.primary[0].value === '$1,896.20');
/* new tools: GPA */
expect('gpa-calculator', { scale: 'unweighted', courses: 'A 3\nB+ 4 w\nA- 3' }, 'GPA 3.63', o => o.primary[0].value === '3.63');
/* new tools: number to words */
expect('number-to-words', { amount: 1234.56, negative: false }, 'words', o => o.primary[0].value === 'one thousand two hundred and thirty-four dollars and 56/100');
expect('number-to-words', { amount: 1000000, negative: false }, 'million', o => o.primary[0].value === 'one million dollars and 00/100');
/* new tools: unit price */
expect('unit-price-calculator', { price1: 2.5, qty1: 500, unit1: 'ml', price2: 4.2, qty2: 1000, unit2: 'l' }, 'cheaper', o => o.primary[0].value === 'Package 2');
/* new tools: converters */
expect('fuel-economy-converter', { value: 30, from: 'mpgus', distance: 500, price: 3.5, priceUnit: 'perL' }, '30 mpg', o => o.primary[0].value === '7.8405 L/100 km');
expect('roman-numeral-converter', { mode: 'toRoman', value: 1987 }, 'MCMLXXXVII', o => o.primary[0].value === 'MCMLXXXVII');
expect('roman-numeral-converter', { mode: 'fromRoman', value: 'MCMXCIV' }, '1994', o => String(o.primary[0].value) === '1994');
expect('roman-numeral-converter', { mode: 'fromRoman', value: 'IIII' }, 'malformed', o => o.note && o.note.warn === true);
expect('morse-code-translator', { mode: 'toMorse', text: 'SOS' }, 'SOS', o => o.primary[0].value === '... --- ...');
expect('morse-code-translator', { mode: 'fromMorse', text: '... --- ...' }, 'decode SOS', o => o.primary[0].value === 'SOS');
expect('file-size-converter', { value: 1, from: 'GB', binary: true }, '1 GB', o => o.primary[0].value === '1,000,000,000 B');
/* new tools: datetime */
expect('date-details', { date: '2026-11-29' }, 'weekday', o => o.primary[0].value === 'Sunday' && o.rows[0].value === '333 of 365');
expect('date-details', { date: '2028-02-29' }, 'leap', o => o.rows[5].value === 'Yes — 2028 has 366 days');
expect('zodiac-sign-calculator', { date: '1990-02-14' }, 'Aquarius', o => o.primary[0].value === 'Aquarius');
expect('zodiac-sign-calculator', { date: '2000-03-21' }, 'Aries cusp', o => o.primary[0].value === 'Aries');
/* new tools: text diff — exact separator so mojibake cannot sneak back in */
expect('text-diff', { old: 'a\nb\nc', new: 'a\nc\nd' }, 'diff', o => o.primary[0].value === '1 added · 1 removed' && o.table.rows.length === 4);
/* text diff: oversized input is refused, not hung on */
expect('text-diff', { old: 'x\n'.repeat(2001), new: 'y' }, 'too many lines', o => o.note && o.note.warn === true);
/* new tools: developer */
expect('jwt-decoder', { token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c' }, 'JWT', o => o.primary[0].value === '1234567890' && o.rows[0].value === 'HS256');
expect('color-contrast-checker', { fg: '777777', bg: 'ffffff', size: 'body' }, 'contrast', o => o.primary[0].value === '4.48:1' && o.rows[0].value === 'Fail');
expect('color-contrast-checker', { fg: '000000', bg: 'ffffff', size: 'body' }, 'black on white', o => o.rows[0].value === 'Pass' && o.rows[1].value === 'Pass');
expect('number-base-converter', { value: '255', from: '10', to: '16' }, 'FF', o => o.primary[0].value === 'FF');
/* new tools: image */
expect('aspect-ratio-calculator', { width: 1920, height: 1080, target: '4:3', fit: 'fit' }, '16:9 ratio', o => o.primary[0].value === '16:9' && o.rows[0].value === '1920 × 1440 px' && o.rows[1].value === '1440 × 1080 px');
expect('aspect-ratio-calculator', { width: 1920, height: 1080, target: '9:16', fit: 'crop' }, 'crop 9:16', o => o.rows[0].value === '608 × 1080 px' && o.rows[1].value === '608 × 1080 px');

/* coverage: shared smart() formatter output for weight/area/speed converters */
expect('weight-converter', { value: 1, from: 'kg' }, 'kg → lb', o => o.primary[0].label === '1 kg equals' && o.primary[0].value === '2.2046 lb' && o.table.rows[3][1] === '0.001' && o.table.rows[5][1] === '2.2046');
expect('area-converter', { value: 1, from: 'm2' }, 'm² → ft²', o => o.primary[0].value === '10.764 ft²' && o.table.rows[3][1] === '0.0001' && o.table.rows[6][1] === '10.764');
expect('speed-converter', { value: 100, from: 'kmh' }, 'km/h → mph', o => o.primary[0].value === '62.137 mph' && o.table.rows[2][1] === '62.137');
/* coverage: password strength classification and class list */
expect('password-strength-checker', { password: 'abc' }, 'weak', o => o.primary[0].value === 'Weak' && o.note.warn === true);
expect('password-strength-checker', { password: 'Tr0ub4dor&3' }, 'excellent, all classes', o => o.primary[0].value === 'Excellent' && o.rows[4].value === 'lowercase, UPPERCASE, digits, symbols');

console.log(`\n${checked} computations, ${failures} failures`);
process.exit(failures ? 1 : 0);
