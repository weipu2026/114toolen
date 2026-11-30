/* Unit converters — one engine, six pages. */
(function (root) {
  'use strict';
  var T = root.TOOLS || (root.TOOLS = {});
  function A() { return root.App; }

  var GROUPS = {
    length: {
      base: 'm',
      partner: { mm: 'in', cm: 'in', m: 'ft', km: 'mi', in: 'cm', ft: 'm', yd: 'm', mi: 'km', nmi: 'km' },
      units: [
        ['mm', 'Millimeter (mm)', 0.001],
        ['cm', 'Centimeter (cm)', 0.01],
        ['m', 'Meter (m)', 1],
        ['km', 'Kilometer (km)', 1000],
        ['in', 'Inch (in)', 0.0254],
        ['ft', 'Foot (ft)', 0.3048],
        ['yd', 'Yard (yd)', 0.9144],
        ['mi', 'Mile (mi)', 1609.344],
        ['nmi', 'Nautical mile (nmi)', 1852]
      ]
    },
    weight: {
      base: 'kg',
      partner: { mg: 'oz', g: 'oz', kg: 'lb', t: 'ton', oz: 'g', lb: 'kg', st: 'kg', ton: 't', lton: 'kg' },
      units: [
        ['mg', 'Milligram (mg)', 1e-6],
        ['g', 'Gram (g)', 0.001],
        ['kg', 'Kilogram (kg)', 1],
        ['t', 'Metric tonne (t)', 1000],
        ['oz', 'Ounce (oz)', 0.028349523125],
        ['lb', 'Pound (lb)', 0.45359237],
        ['st', 'Stone (st)', 6.35029318],
        ['ton', 'US ton (short ton)', 907.18474],
        ['lton', 'UK ton (long ton)', 1016.0469088]
      ]
    },
    area: {
      base: 'm2',
      partner: { mm2: 'in2', cm2: 'in2', m2: 'ft2', km2: 'mi2', ha: 'acre', in2: 'cm2', ft2: 'm2', yd2: 'm2', acre: 'ha', mi2: 'km2' },
      units: [
        ['mm2', 'Square millimeter (mm²)', 1e-6],
        ['cm2', 'Square centimeter (cm²)', 1e-4],
        ['m2', 'Square meter (m²)', 1],
        ['ha', 'Hectare (ha)', 10000],
        ['km2', 'Square kilometer (km²)', 1e6],
        ['in2', 'Square inch (in²)', 0.00064516],
        ['ft2', 'Square foot (ft²)', 0.09290304],
        ['yd2', 'Square yard (yd²)', 0.83612736],
        ['acre', 'Acre', 4046.8564224],
        ['mi2', 'Square mile (mi²)', 2589988.110336]
      ]
    },
    speed: {
      base: 'mps',
      partner: { mps: 'kmh', kmh: 'mph', mph: 'kmh', fps: 'kmh', knot: 'kmh' },
      units: [
        ['mps', 'Meter per second (m/s)', 1],
        ['kmh', 'Kilometer per hour (km/h)', 1 / 3.6],
        ['mph', 'Mile per hour (mph)', 0.44704],
        ['fps', 'Foot per second (ft/s)', 0.3048],
        ['knot', 'Knot (kn)', 0.5144444444]
      ]
    },
    volume: {
      base: 'l',
      partner: { ml: 'uscup', l: 'usgallon', tsp: 'ml', tbsp: 'ml', ustsp: 'ml', ustbsp: 'ml', usfloz: 'ml', uscup: 'ml', uspint: 'ml', usquart: 'l', usgallon: 'l', uktsp: 'ml', uktbsp: 'ml', ukfloz: 'ml', ukcup: 'ml', ukpint: 'ml', ukgallon: 'l' },
      units: [
        ['ml', 'Milliliter (ml)', 0.001],
        ['l', 'Liter (l)', 1],
        ['tsp', 'Metric teaspoon (5 ml)', 0.005],
        ['tbsp', 'Metric tablespoon (15 ml)', 0.015],
        ['ustsp', 'US teaspoon', 0.004928921594],
        ['ustbsp', 'US tablespoon', 0.01478676478],
        ['usfloz', 'US fluid ounce', 0.02957352956],
        ['uscup', 'US cup', 0.2365882365],
        ['uspint', 'US pint', 0.473176473],
        ['usquart', 'US quart', 0.946352946],
        ['usgallon', 'US gallon', 3.785411784],
        ['uktsp', 'UK teaspoon (imperial)', 0.00591938802],
        ['uktbsp', 'UK tablespoon (imperial)', 0.0177581641],
        ['ukfloz', 'UK fluid ounce', 0.0284130625],
        ['ukcup', 'UK cup (imperial)', 0.284130625],
        ['ukpint', 'UK pint', 0.56826125],
        ['ukgallon', 'UK gallon', 4.54609]
      ]
    }
  };

  var TEMPS = [
    ['c', 'Celsius (°C)'],
    ['f', 'Fahrenheit (°F)'],
    ['k', 'Kelvin (K)'],
    ['r', 'Rankine (°R)']
  ];

  function toC(v, from) {
    if (from === 'f') return (v - 32) * 5 / 9;
    if (from === 'k') return v - 273.15;
    if (from === 'r') return v * 5 / 9 - 273.15;
    return v;
  }
  function fromC(c, to) {
    if (to === 'f') return c * 9 / 5 + 32;
    if (to === 'k') return c + 273.15;
    if (to === 'r') return (c + 273.15) * 9 / 5;
    return c;
  }

  function smart(x) {
    if (!isFinite(x)) return '—';
    if (x === 0) return '0';
    var a = Math.abs(x);
    var d = a >= 1000 ? 2 : a >= 10 ? 3 : a >= 1 ? 4 : a >= 0.001 ? 6 : 8;
    var s = new Intl.NumberFormat('en-US', { maximumFractionDigits: d }).format(x);
    if (a < 0.000001) return x.toExponential(3);
    return s;
  }

  function unitLabel(group, key) {
    var list = GROUPS[group].units;
    for (var i = 0; i < list.length; i++) if (list[i][0] === key) return list[i][1];
    return key;
  }
  function unitFactor(group, key) {
    var list = GROUPS[group].units;
    for (var i = 0; i < list.length; i++) if (list[i][0] === key) return list[i][2];
    return 1;
  }

  function buildResult(group, value, from) {
    var g = GROUPS[group];
    var base = value * unitFactor(group, from);
    var rows = g.units.map(function (u) {
      return [u[1], smart(base / u[2])];
    });
    var p = g.partner[from] || g.base;
    var pv = base / unitFactor(group, p);
    return {
      primary: [{
        label: value + ' ' + singular(shortUnit(group, from), value) + ' equals',
        value: smart(pv) + ' ' + shortUnit(group, p),
        sub: 'Shown in every supported unit below.'
      }],
      table: { head: ['Unit', 'Value'], rows: rows, numeric: [1] }
    };
  }

  function singular(unit, value) {
    return value === 1 && /s$/.test(unit) ? unit.slice(0, -1) : unit;
  }

  function shortUnit(group, key) {
    var map = {
      length: { mm: 'mm', cm: 'cm', m: 'm', km: 'km', in: 'in', ft: 'ft', yd: 'yd', mi: 'mi', nmi: 'nmi' },
      weight: { mg: 'mg', g: 'g', kg: 'kg', t: 't', oz: 'oz', lb: 'lb', st: 'st', ton: 'ton', lton: 'ton' },
      area: { mm2: 'mm²', cm2: 'cm²', m2: 'm²', ha: 'ha', km2: 'km²', in2: 'in²', ft2: 'ft²', yd2: 'yd²', acre: 'acre', mi2: 'mi²' },
      speed: { mps: 'm/s', kmh: 'km/h', mph: 'mph', fps: 'ft/s', knot: 'kn' },
      volume: { ml: 'ml', l: 'l', ustsp: 'tsp', ustbsp: 'tbsp', usfloz: 'fl oz', uscup: 'cups', uspint: 'pt', usquart: 'qt', usgallon: 'gal', uktsp: 'tsp', uktbsp: 'tbsp', ukfloz: 'fl oz', ukcup: 'cups', ukpint: 'pt', ukgallon: 'gal' }
    };
    return (map[group] && map[group][key]) || key;
  }

  function makeConverter(group, defaults) {
    var units = GROUPS[group].units;
    var options = units.map(function (u) { return { value: u[0], label: u[1] }; });
    return {
      fields: [
        { name: 'value', type: 'number', label: 'Value', value: defaults.value, step: 'any' },
        { name: 'from', type: 'select', label: 'Convert from', value: defaults.from, options: options }
      ],
      compute: function (v) {
        return buildResult(group, v.value, v.from);
      }
    };
  }

  T['length-converter'] = makeConverter('length', { value: 1, from: 'm' });
  T['weight-converter'] = makeConverter('weight', { value: 1, from: 'kg' });
  T['area-converter'] = makeConverter('area', { value: 1, from: 'm2' });
  T['speed-converter'] = makeConverter('speed', { value: 100, from: 'kmh' });
  T['cooking-converter'] = makeConverter('volume', { value: 1, from: 'uscup' });

  T['temperature-converter'] = {
    fields: [
      { name: 'value', type: 'number', label: 'Temperature', value: 20, step: 'any' },
      { name: 'from', type: 'select', label: 'Scale', value: 'c', options: TEMPS.map(function (t) { return { value: t[0], label: t[1] }; }) }
    ],
    compute: function (v) {
      var SYM = { c: '°C', f: '°F', k: 'K', r: '°R' };
      var c = toC(v.value, v.from);
      var rows = TEMPS.map(function (t) { return [t[1], smart(fromC(c, t[0]))]; });
      var partner = v.from === 'c' ? 'f' : 'c';
      var pv = fromC(c, partner);
      return {
        primary: [{
          label: v.value + ' ' + SYM[v.from] + ' equals',
          value: smart(pv) + ' ' + SYM[partner],
          sub: 'All four scales below.'
        }],
        table: { head: ['Scale', 'Value'], rows: rows, numeric: [1] },
        note: { text: 'Kelvin and Rankine are absolute scales and do not use the degree symbol.' }
      };
    }
  };
  /* ---- fuel economy ---- */
  T['fuel-economy-converter'] = {
    fields: [
      { name: 'value', type: 'number', label: 'Economy figure', value: 30, step: 'any', min: 0, half: true },
      {
        name: 'from', type: 'select', label: 'Unit', value: 'mpgus', half: true,
        options: [
          { value: 'mpgus', label: 'US mpg (mi/US gal)' },
          { value: 'mpguk', label: 'UK mpg (mi/UK gal)' },
          { value: 'l100', label: 'L/100 km (Canada, Europe)' },
          { value: 'kml', label: 'km per litre' }
        ]
      },
      { name: 'distance', type: 'number', label: 'Trip distance (miles or km)', value: 500, step: 'any', min: 0, half: true },
      { name: 'price', type: 'number', label: 'Fuel price', value: 3.5, step: '0.01', min: 0, half: true },
      {
        name: 'priceUnit', type: 'select', label: 'Fuel price unit', value: 'perL',
        options: [{ value: 'perL', label: 'Per litre (CA, UK)' }, { value: 'perGal', label: 'Per US gallon (US)' }]
      }
    ],
    compute: function (v) {
      var a = A();
      var l100; // litres per 100 km
      if (v.from === 'mpgus') l100 = 235.214583 / v.value;
      else if (v.from === 'mpguk') l100 = 282.481 / v.value;
      else if (v.from === 'l100') l100 = v.value;
      else l100 = 100 / v.value;
      if (!(l100 > 0 && isFinite(l100))) return { note: { text: 'Enter an economy figure greater than zero.', warn: true } };
      var table = [
        ['US mpg', smart(235.214583 / l100)],
        ['UK mpg', smart(282.481 / l100)],
        ['L/100 km', smart(l100)],
        ['km per litre', smart(100 / l100)]
      ];
      var isMiles = v.from === 'mpgus' || v.from === 'mpguk';
      var dist = isMiles ? v.distance * 1.609344 : v.distance;
      var litres = dist / 100 * l100;
      var cost = v.priceUnit === 'perL' ? litres * v.price : litres / 3.78541 * v.price;
      var partner = v.from === 'mpgus' ? ['L/100 km', smart(l100)]
        : v.from === 'mpguk' ? ['L/100 km', smart(l100)]
          : v.from === 'l100' ? ['US mpg', smart(235.214583 / l100)]
            : ['US mpg', smart(235.214583 / l100)];
      var label = v.from === 'l100' ? ' L/100km' : v.from === 'kml' ? ' km/L' : ' mpg';
      return {
        primary: [{
          label: v.value + label + ' equals',
          value: partner[1] + ' ' + partner[0],
          sub: 'Full table below.'
        }],
        rows: [
          { label: 'US mpg', value: table[0][1] },
          { label: 'UK mpg', value: table[1][1] },
          { label: 'L/100 km', value: table[2][1] },
          { label: 'km per litre', value: table[3][1] }
        ],
        table: {
          head: ['Unit', 'Value'],
          rows: [['US mpg', table[0][1]], ['UK mpg', table[1][1]], ['L/100 km', table[2][1]], ['km per litre', table[3][1]]],
          numeric: [1]
        },
        note: {
          text: 'Trip: ' + a.fmt(v.distance, 0) + (isMiles ? ' miles' : ' km') + ' ≈ ' + a.fmt(litres, 1) + ' L ≈ ' + a.money(cost) + ' at ' + a.money(v.price) + ' per ' + (v.priceUnit === 'perL' ? 'litre' : 'US gallon') + '. Real-world figures run 20–30% worse on short trips.'
        }
      };
    }
  };

  /* ---- file size ---- */
  var DEC = ['B', 'kB', 'MB', 'GB', 'TB', 'PB'];
  var BIN = ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB'];
  function sizeTable(bytes) {
    var rows = [];
    for (var i = 0; i < DEC.length; i++) {
      var dv = bytes / Math.pow(1000, i);
      var bv = bytes / Math.pow(1024, i);
      if (dv >= 0.01 || i === 0) rows.push([DEC[i] + ' (1000)', smart(dv)]);
      if (i > 0 && bv >= 0.01) rows.push([BIN[i] + ' (1024)', smart(bv)]);
    }
    return rows;
  }
  T['file-size-converter'] = {
    fields: [
      { name: 'value', type: 'number', label: 'Size', value: 1, step: 'any', min: 0, half: true },
      {
        name: 'from', type: 'select', label: 'Unit', value: 'GB', half: true,
        options: DEC.map(function (u) { return { value: u, label: u + ' (1000-based)' }; })
      },
      { name: 'binary', type: 'checkbox', label: 'Show binary (1024) equivalents too', value: true }
    ],
    compute: function (v) {
      var a = A();
      var bytes = v.value * Math.pow(1000, DEC.indexOf(v.from));
      if (!(bytes >= 0)) return { note: { text: 'Enter a size of zero or more.', warn: true } };
      var rows = sizeTable(bytes);
      if (!v.binary) rows = rows.filter(function (r) { return r[0].indexOf('(1024)') === -1; });
      return {
        primary: [{
          label: v.value + ' ' + v.from + ' equals',
          value: smart(bytes) + ' B',
          sub: 'Decimal and binary spelled out below.'
        }],
        table: { head: ['Unit', 'Value'], rows: rows, numeric: [1] },
        note: { text: 'Drive makers use 1000-based GB; Windows reports 1024-based GiB — a 500 GB drive shows about 465 “GB” in File Explorer.' }
      };
    }
  };

  /* ---- Roman numerals ---- */
  var ROMAN_MAP = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
  ];
  function toRoman(n) {
    var out = '';
    for (var i = 0; i < ROMAN_MAP.length; i++) {
      while (n >= ROMAN_MAP[i][0]) { out += ROMAN_MAP[i][1]; n -= ROMAN_MAP[i][0]; }
    }
    return out;
  }
  function fromRoman(s) {
    s = s.trim().toUpperCase();
    if (!s || !/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(s)) return null;
    var total = 0;
    for (var i = 0; i < ROMAN_MAP.length; i++) {
      while (s.indexOf(ROMAN_MAP[i][1]) === 0) { total += ROMAN_MAP[i][0]; s = s.slice(ROMAN_MAP[i][1].length); }
    }
    return total;
  }
  T['roman-numeral-converter'] = {
    fields: [
      {
        name: 'mode', type: 'select', label: 'Direction', value: 'toRoman',
        options: [{ value: 'toRoman', label: 'Number → Roman' }, { value: 'fromRoman', label: 'Roman → number' }]
      },
      { name: 'value', type: 'text', label: 'Number or numeral', value: 1987 }
    ],
    compute: function (v) {
      if (v.mode === 'toRoman') {
        var n = parseInt(v.value, 10);
        if (!isFinite(n) || n < 1 || n > 3999) return { note: { text: 'Whole numbers from 1 to 3999 only.', warn: true } };
        return {
          primary: [{ label: n + ' in Roman numerals', value: toRoman(n) }],
          note: { text: 'Subtractive notation: 4 is IV (5 − 1), 9 is IX, 40 is XL, 90 is XC, 400 is CD, 900 is CM.' }
        };
      }
      var r = fromRoman(String(v.value));
      if (r === null) return { note: { text: 'That is not a well-formed Roman numeral.', warn: true } };
      return {
        primary: [{ label: String(v.value).trim().toUpperCase() + ' equals', value: r }],
        note: { text: 'Validated against the subtractive rules — a smaller value before a larger one subtracts.' }
      };
    }
  };

  /* ---- Morse code ---- */
  var MORSE = {
    A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....',
    I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.',
    Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
    Y: '-.--', Z: '--..',
    '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....',
    '6': '-....', '7': '--...', '8': '---..', '9': '----.',
    '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.', '!': '-.-.--',
    '/': '-..-.', '(': '-.--.', ')': '-.--.-', '&': '.-...', ':': '---...', ';': '-.-.-.',
    '=': '-...-', '+': '.-.-.', '-': '-....-', '_': '..--.-', '"': '.-..-.', '$': '...-..-',
    '@': '.--.-.'
  };
  var REVERSE = {};
  Object.keys(MORSE).forEach(function (k) { REVERSE[MORSE[k]] = k; });
  T['morse-code-translator'] = {
    fields: [
      {
        name: 'mode', type: 'select', label: 'Direction', value: 'toMorse',
        options: [{ value: 'toMorse', label: 'Text → Morse' }, { value: 'fromMorse', label: 'Morse → text' }]
      },
      { name: 'text', type: 'textarea', label: 'Text or Morse code', value: 'SOS' }
    ],
    compute: function (v) {
      if (v.mode === 'toMorse') {
        var words = String(v.text || '').toUpperCase().split(/\s+/).filter(Boolean);
        if (!words.length) return { note: { text: 'Type some text first.', warn: true } };
        var out = words.map(function (w) {
          return w.split('').map(function (ch) {
            return MORSE[ch] || (ch.match(/[À-ÿ]/) ? MORSE[ch.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase()] || '?' : '?');
          }).join(' ');
        }).join(' / ');
        var unknown = out.indexOf('?') >= 0;
        return {
          primary: [{ label: 'Morse code', value: out }],
          note: unknown
            ? { text: 'Unmapped characters are shown as “?” — Morse has no code for every symbol.', warn: true }
            : { text: 'Letters are separated by spaces, words by “ / ”.'}
        };
      }
      var groups = String(v.text || '').trim().split(/\s*\/\s*|\s{2,}/);
      var words = groups.map(function (g) {
        return g.trim().split(/\s+/).filter(Boolean).map(function (code) {
          return REVERSE[code] || '';
        }).join('');
      });
      var text = words.join(' ').trim();
      if (!text) return { note: { text: 'No decodable Morse found — use spaces between letters and “/” between words.', warn: true } };
      return {
        primary: [{ label: 'Decoded text', value: text }],
        note: { text: 'ITU alphabet; unknown dot/dash groups decode to nothing and are skipped.' }
      };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
