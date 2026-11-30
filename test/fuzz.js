/* One-off robustness sweep: mutate every field of every declarative tool and
   look for NaN / undefined / Infinity leaking into the rendered result. */
'use strict';

global.document = { readyState: 'loading', addEventListener() {}, getElementById() { return null; }, querySelectorAll() { return []; } };
require('../assets/core.js');
['convert', 'calc', 'datetime', 'text', 'dev'].forEach(m => require('../assets/tools/' + m + '.js'));

const T = globalThis.TOOLS;
const meta = require('../data/tools.js');

function defaults(def) {
  const v = {};
  def.fields.forEach(f => {
    if (f.type === 'checkbox') v[f.name] = !!f.value;
    else if (f.value !== undefined) v[f.name] = f.value;
    else v[f.name] = f.type === 'number' || f.type === 'range' ? 0 : '';
  });
  return v;
}

const NUM_MUTATIONS = [0, -1, -5, 1, 1e6, 0.5];
const TEXT_MUTATIONS = ['', ' ', 'a', 'a\nb\na', 'Hello, world! 123', 'é😀', '  spaced  '];
let bad = 0, runs = 0;

for (const t of meta.tools) {
  const def = T[t.slug];
  if (!def || !def.compute) continue;
  const base = defaults(def);
  for (const f of def.fields) {
    const muts = (f.type === 'number' || f.type === 'range') ? NUM_MUTATIONS
      : f.type === 'checkbox' ? [true, false]
        : f.type === 'select' ? f.options.map(o => o.value)
          : TEXT_MUTATIONS;
    for (const m of muts) {
      const v = Object.assign({}, base);
      v[f.name] = m;
      runs++;
      try {
        const out = def.compute(v);
        function check(o, path) {
          if (o === null || o === undefined) return;
          if (typeof o === 'number' && !Number.isFinite(o)) {
            bad++;
            console.log(`NONFINITE ${t.slug} ${f.name}=${JSON.stringify(m)} :: ${path} = ${o}`);
            return;
          }
          if (typeof o === 'object') {
            for (const k in o) check(o[k], path + '.' + k);
          }
          if (Array.isArray(o)) o.forEach((x, i) => check(x, path + '[' + i + ']'));
        }
        check(out, 'root');
      } catch (e) {
        bad++;
        console.log(`THROW ${t.slug} ${f.name}=${JSON.stringify(m)} :: ${e.message}`);
      }
    }
  }
}

console.log(`${runs} mutated runs, ${bad} problems`);
