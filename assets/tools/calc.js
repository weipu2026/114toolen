/* Calculators. */
(function (root) {
  'use strict';
  var T = root.TOOLS || (root.TOOLS = {});

  function A() { return root.App; }

  T['percentage-calculator'] = {
    fields: [
      {
        name: 'mode', type: 'select', label: 'What do you want to work out?', value: 'of',
        options: [
          { value: 'of', label: 'X% of Y' },
          { value: 'is', label: 'X is what percent of Y' },
          { value: 'change', label: 'Percentage change from X to Y' },
          { value: 'base', label: 'X is Y% of what number' },
          { value: 'diff', label: 'Percentage difference between X and Y' }
        ]
      },
      { name: 'a', type: 'number', label: 'First value (X)', value: 15, step: 'any', half: true },
      { name: 'b', type: 'number', label: 'Second value (Y)', value: 240, step: 'any', half: true }
    ],
    compute: function (v) {
      var a = A();
      var x = v.a, y = v.b;
      if (v.mode === 'of') {
        return {
          primary: [{ label: x + '% of ' + a.fmt(y, 6), value: a.fmt(x / 100 * y, 6) }],
          note: { text: x + '% of ' + a.fmt(y, 6) + ' = ' + a.fmt(x, 6) + ' ÷ 100 × ' + a.fmt(y, 6) }
        };
      }
      if (v.mode === 'is') {
        if (y === 0) return { note: { text: 'The second value cannot be zero for this calculation.', warn: true } };
        return {
          primary: [{ label: a.fmt(x, 6) + ' as a percent of ' + a.fmt(y, 6), value: a.fmt(x / y * 100, 4) + '%' }],
          note: { text: 'Divide the part by the whole, then multiply by 100.' }
        };
      }
      if (v.mode === 'change') {
        if (x === 0) return { note: { text: 'The starting value cannot be zero for a percentage change.', warn: true } };
        var ch = (y - x) / Math.abs(x) * 100;
        return {
          primary: [{
            label: 'Change from ' + a.fmt(x, 6) + ' to ' + a.fmt(y, 6),
            value: (ch > 0 ? '+' : '') + a.fmt(ch, 4) + '%',
            sub: ch > 0 ? 'Increase' : ch < 0 ? 'Decrease' : 'No change'
          }],
          rows: [
            { label: 'Absolute change', value: a.fmt(y - x, 6) },
            { label: 'Multiplier', value: a.fmt(y / x, 6) + '×' }
          ]
        };
      }
      if (v.mode === 'base') {
        if (y === 0) return { note: { text: 'The percentage cannot be zero here.', warn: true } };
        return {
          primary: [{ label: a.fmt(x, 6) + ' is ' + a.fmt(y, 6) + '% of', value: a.fmt(x / (y / 100), 6) }],
          note: { text: 'Divide the part by the percentage, then multiply by 100.' }
        };
      }
      if (x + y === 0) return { note: { text: 'Enter two values that do not sum to zero.', warn: true } };
      var diff = Math.abs(x - y) / ((Math.abs(x) + Math.abs(y)) / 2) * 100;
      return {
        primary: [{ label: 'Percentage difference', value: a.fmt(diff, 4) + '%' }],
        rows: [
          { label: 'Absolute difference', value: a.fmt(Math.abs(x - y), 6) },
          { label: 'Average of the two values', value: a.fmt((Math.abs(x) + Math.abs(y)) / 2, 6) }
        ],
        note: { text: 'Difference uses the average as its base, so it has no direction.' }
      };
    }
  };

  T['bmi-calculator'] = {
    fields: [
      { name: 'units', type: 'select', label: 'Units', value: 'metric', options: [{ value: 'metric', label: 'Metric (cm, kg)' }, { value: 'imperial', label: 'Imperial (ft, in, lb)' }] },
      { name: 'cm', type: 'number', label: 'Height (cm)', value: 175, step: 'any', showIf: function (v) { return v.units === 'metric'; } },
      { name: 'kg', type: 'number', label: 'Weight (kg)', value: 70, step: 'any', showIf: function (v) { return v.units === 'metric'; } },
      { name: 'ft', type: 'number', label: 'Height (ft)', value: 5, step: 1, min: 0, showIf: function (v) { return v.units === 'imperial'; }, half: true },
      { name: 'in', type: 'number', label: 'Height (in)', value: 9, step: 'any', min: 0, showIf: function (v) { return v.units === 'imperial'; }, half: true },
      { name: 'lb', type: 'number', label: 'Weight (lb)', value: 154, step: 'any', showIf: function (v) { return v.units === 'imperial'; } }
    ],
    compute: function (v) {
      var a = A();
      var m, kg;
      if (v.units === 'metric') {
        m = v.cm / 100;
        kg = v.kg;
      } else {
        m = (v.ft * 12 + (v.in || 0)) * 0.0254;
        kg = v.lb * 0.45359237;
      }
      if (!(m > 0)) return { note: { text: 'Enter a height greater than zero.', warn: true } };
      if (!(kg > 0)) return { note: { text: 'Enter a weight greater than zero.', warn: true } };
      var bmi = kg / (m * m);
      var cat = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy weight' : bmi < 30 ? 'Overweight' : 'Obese';
      var lo = 18.5 * m * m, hi = 24.9 * m * m;
      var loTxt = v.units === 'metric' ? a.fmt(lo, 1) + ' kg' : a.fmt(lo / 0.45359237, 1) + ' lb';
      var hiTxt = v.units === 'metric' ? a.fmt(hi, 1) + ' kg' : a.fmt(hi / 0.45359237, 1) + ' lb';
      return {
        primary: [{ label: 'Body mass index', value: a.fmt(bmi, 1), sub: 'WHO category: ' + cat }],
        rows: [
          { label: 'Healthy weight range for this height', value: loTxt + ' – ' + hiTxt },
          { label: 'BMI prime (BMI ÷ 25)', value: a.fmt(bmi / 25, 2) },
          { label: 'Height used', value: a.fmt(m, 3) + ' m (' + a.fmt(m / 0.0254, 1) + ' in)' }
        ],
        note: { text: 'BMI is a screening tool, not a diagnosis. Athletes and older adults may need different measures.' }
      };
    }
  };

  T['tip-calculator'] = {
    fields: [
      { name: 'bill', type: 'number', label: 'Bill amount ($)', value: 86, step: '0.01', min: 0, half: true },
      { name: 'tip', type: 'number', label: 'Tip (%)', value: 18, step: '0.5', min: 0, half: true },
      { name: 'people', type: 'number', label: 'Split between (people)', value: 4, step: 1, min: 1, half: true },
      { name: 'round', type: 'checkbox', label: 'Round each share up to the nearest dollar', value: false }
    ],
    compute: function (v) {
      var a = A();
      var tip = v.bill * v.tip / 100;
      var total = v.bill + tip;
      var people = Math.max(1, Math.floor(v.people || 1));
      var each = total / people;
      if (v.round) each = Math.ceil(each);
      return {
        primary: [{ label: 'Tip', value: a.money(tip), sub: a.fmt(v.tip, 2) + '% of ' + a.money(v.bill) }],
        rows: [
          { label: 'Total to pay', value: a.money(v.round ? each * people : total) },
          { label: 'Each person pays', value: a.money(each) },
          { label: 'Effective tip if rounded', value: v.bill > 0 ? a.fmt((each * people - v.bill) / v.bill * 100, 2) + '%' : '—' }
        ]
      };
    }
  };

  T['hourly-to-salary'] = {
    fields: [
      {
        name: 'mode', type: 'select', label: 'Direction', value: 'toSalary',
        options: [{ value: 'toSalary', label: 'Hourly rate → annual salary' }, { value: 'toHourly', label: 'Annual salary → hourly rate' }]
      },
      { name: 'rate', type: 'number', label: 'Hourly rate or annual salary ($)', value: 22, step: '0.01', min: 0 },
      { name: 'hours', type: 'number', label: 'Hours per week', value: 40, step: '0.5', min: 0, half: true },
      { name: 'weeks', type: 'number', label: 'Weeks per year', value: 52, step: 1, min: 1, max: 52, half: true }
    ],
    compute: function (v) {
      var a = A();
      var hours = v.hours, weeks = v.weeks;
      if (v.mode === 'toHourly' && !(hours > 0)) return { note: { text: 'Hours per week must be greater than zero to convert salary to an hourly rate.', warn: true } };
      if (!(weeks > 0)) return { note: { text: 'Weeks per year must be greater than zero.', warn: true } };
      var annual = v.mode === 'toSalary' ? v.rate * hours * weeks : v.rate;
      var hourly = v.mode === 'toSalary' ? v.rate : v.rate / (hours * weeks);
      return {
        primary: [{
          label: v.mode === 'toSalary' ? 'Annual salary' : 'Equivalent hourly rate',
          value: v.mode === 'toSalary' ? a.money(annual) : a.money(hourly) + '/h',
          sub: a.fmt(hours, 1) + ' hours a week × ' + a.fmt(weeks, 0) + ' weeks = ' + a.fmt(hours * weeks, 0) + ' hours a year'
        }],
        rows: [
          { label: 'Per hour', value: a.money(hourly) },
          { label: 'Per day (8 hours)', value: a.money(hourly * 8) },
          { label: 'Per week', value: a.money(hourly * hours) },
          { label: 'Per month', value: a.money(annual / 12) },
          { label: 'Per year', value: a.money(annual) }
        ],
        note: { text: 'Gross pay, before tax and deductions. Self-employed contractors should also allow for unpaid admin time.' }
      };
    }
  };

  T['compound-interest'] = {
    fields: [
      { name: 'principal', type: 'number', label: 'Starting amount ($)', value: 10000, step: '0.01', min: 0, half: true },
      { name: 'monthly', type: 'number', label: 'Monthly contribution ($)', value: 0, step: '0.01', min: 0, half: true },
      { name: 'rate', type: 'number', label: 'Annual interest rate (%)', value: 7, step: '0.01', half: true },
      { name: 'years', type: 'number', label: 'Years', value: 20, step: 1, min: 0, max: 100, half: true },
      {
        name: 'freq', type: 'select', label: 'Compounding', value: '12',
        options: [{ value: '1', label: 'Annually' }, { value: '4', label: 'Quarterly' }, { value: '12', label: 'Monthly' }, { value: '365', label: 'Daily' }]
      }
    ],
    compute: function (v) {
      var a = A();
      var n = +v.freq, r = v.rate / 100, years = Math.max(0, Math.min(100, v.years));
      var rm = r === 0 ? 0 : Math.pow(1 + r / n, n / 12) - 1;
      var balance = v.principal;
      var contributed = v.principal;
      var rows = [];
      var months = Math.round(years * 12);
      for (var m = 1; m <= months; m++) {
        balance = balance * (1 + rm) + v.monthly;
        contributed += v.monthly;
        if (m % 12 === 0) {
          rows.push([String(m / 12), a.money(contributed), a.money(balance - contributed), a.money(balance)]);
        }
      }
      var interest = balance - contributed;
      return {
        primary: [{ label: 'Balance after ' + years + ' years', value: a.money(balance), sub: a.money(contributed) + ' contributed · ' + a.money(interest) + ' interest' }],
        rows: [
          { label: 'Total contributed', value: a.money(contributed) },
          { label: 'Total interest', value: a.money(interest) },
          { label: 'Effective annual rate (APY)', value: r === 0 ? '0%' : a.fmt((Math.pow(1 + r / n, n) - 1) * 100, 2) + '%' }
        ],
        table: years >= 2 ? {
          head: ['Year', 'Contributed', 'Interest', 'Balance'],
          rows: rows, numeric: [1, 2, 3]
        } : undefined,
        note: interest < 0 ? { text: 'A negative result means the rate or contributions are negative.', warn: true } : undefined
      };
    }
  };

  T['square-footage'] = {
    fields: [
      { name: 'length', type: 'number', label: 'Length', value: 12, step: 'any', min: 0, half: true },
      { name: 'width', type: 'number', label: 'Width', value: 14, step: 'any', min: 0, half: true },
      { name: 'unit', type: 'select', label: 'Unit', value: 'ft', options: [{ value: 'ft', label: 'Feet' }, { value: 'm', label: 'Metres' }], half: true },
      { name: 'qty', type: 'number', label: 'Number of identical areas', value: 1, step: 1, min: 1, half: true },
      { name: 'price', type: 'number', label: 'Price per ft² ($, optional)', value: 0, step: '0.01', min: 0 }
    ],
    compute: function (v) {
      var a = A();
      var raw = v.length * v.width * Math.max(1, v.qty || 1);
      var sqft = v.unit === 'ft' ? raw : raw * 10.7639104;
      var m2 = v.unit === 'ft' ? raw / 10.7639104 : raw;
      var cost = sqft * v.price;
      return {
        primary: [{ label: 'Total area', value: a.fmt(sqft, 1) + ' ft²', sub: a.fmt(m2, 2) + ' m²' }],
        rows: [
          { label: 'Square yards', value: a.fmt(sqft / 9, 2) + ' yd²' },
          { label: 'Acres', value: a.fmt(sqft / 43560, 4) + ' ac' },
          { label: 'Estimated cost', value: v.price > 0 ? a.money(cost) : '—' },
          { label: 'With 10% waste allowance', value: a.fmt(sqft * 1.1, 1) + ' ft²' }
        ],
        note: { text: 'For flooring and paint, add 5–10% for cuts and offcuts.' }
      };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
