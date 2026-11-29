/* Unit converters — one engine, six pages. */
(function (root) {
  'use strict';
  var T = root.TOOLS || (root.TOOLS = {});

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
})(typeof window !== 'undefined' ? window : globalThis);
