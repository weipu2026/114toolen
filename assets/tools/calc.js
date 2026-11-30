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
  /* ---- sales tax ---- */
  var US_STATES = [
    ['AL', 'Alabama', 4], ['AK', 'Alaska', 0], ['AZ', 'Arizona', 5.6],
    ['AR', 'Arkansas', 6.5], ['CA', 'California', 7.25], ['CO', 'Colorado', 2.9],
    ['CT', 'Connecticut', 6.35], ['DE', 'Delaware', 0], ['DC', 'Washington DC', 6],
    ['FL', 'Florida', 6], ['GA', 'Georgia', 4], ['HI', 'Hawaii', 4],
    ['ID', 'Idaho', 6], ['IL', 'Illinois', 6.25], ['IN', 'Indiana', 7],
    ['IA', 'Iowa', 6], ['KS', 'Kansas', 6.5], ['KY', 'Kentucky', 6],
    ['LA', 'Louisiana', 4.45], ['ME', 'Maine', 5.5], ['MD', 'Maryland', 6],
    ['MA', 'Massachusetts', 6.25], ['MI', 'Michigan', 6], ['MN', 'Minnesota', 6.875],
    ['MS', 'Mississippi', 7], ['MO', 'Missouri', 4.225], ['MT', 'Montana', 0],
    ['NE', 'Nebraska', 5.5], ['NV', 'Nevada', 6.85], ['NH', 'New Hampshire', 0],
    ['NJ', 'New Jersey', 6.625], ['NM', 'New Mexico', 5.125], ['NY', 'New York', 4],
    ['NC', 'North Carolina', 4.75], ['ND', 'North Dakota', 5], ['OH', 'Ohio', 5.75],
    ['OK', 'Oklahoma', 4.5], ['OR', 'Oregon', 0], ['PA', 'Pennsylvania', 6],
    ['RI', 'Rhode Island', 7], ['SC', 'South Carolina', 6], ['SD', 'South Dakota', 4.2],
    ['TN', 'Tennessee', 7], ['TX', 'Texas', 6.25], ['UT', 'Utah', 4.85],
    ['VT', 'Vermont', 6], ['VA', 'Virginia', 5.3], ['WA', 'Washington', 6.5],
    ['WV', 'West Virginia', 6], ['WI', 'Wisconsin', 5], ['WY', 'Wyoming', 4]
  ];
  var CA_PROVINCES = [
    ['AB', 'Alberta — GST only', 5], ['BC', 'British Columbia — GST + PST', 12],
    ['MB', 'Manitoba — GST + PST', 12], ['NB', 'New Brunswick — HST', 15],
    ['NL', 'Newfoundland & Labrador — HST', 15], ['NS', 'Nova Scotia — HST', 14],
    ['ON', 'Ontario — HST', 13], ['PE', 'Prince Edward Island — HST', 15],
    ['NT', 'Northwest Territories — GST only', 5], ['NU', 'Nunavut — GST only', 5],
    ['QC', 'Quebec — GST + QST', 14.975], ['SK', 'Saskatchewan — GST + PST', 11],
    ['YT', 'Yukon — GST only', 5]
  ];

  T['sales-tax-calculator'] = {
    fields: [
      {
        name: 'place', type: 'select', label: 'Where',
        value: 'CA-ON',
        options: [{ value: '__us', label: 'United States — state' }].concat(US_STATES.map(function (s) {
          return { value: 'US-' + s[0], label: s[1] };
        })).concat(CA_PROVINCES.map(function (s) {
          return { value: 'CA-' + s[0], label: s[1] };
        }))
      },
      { name: 'local', type: 'number', label: 'Extra local/county rate (%)', value: 0, step: '0.125', min: 0, half: true, showIf: function (v) { return v.place.indexOf('US-') === 0; } },
      {
        name: 'mode', type: 'select', label: 'Known amount', value: 'price',
        options: [{ value: 'price', label: 'Price before tax' }, { value: 'total', label: 'Total after tax' }]
      },
      { name: 'amount', type: 'number', label: 'Amount ($)', value: 120, step: '0.01', min: 0 }
    ],
    compute: function (v) {
      var a = A();
      var isUS = v.place.indexOf('US-') === 0;
      var entry = isUS ? US_STATES.filter(function (s) { return s[0] === v.place.slice(3); })[0]
        : CA_PROVINCES.filter(function (s) { return s[0] === v.place.slice(3); })[0];
      if (!entry) return { note: { text: 'Pick a state or province.', warn: true } };
      var rate = entry[2] + (v.local || 0);
      var base = v.mode === 'total' ? v.amount / (1 + rate / 100) : v.amount;
      if (!(base >= 0)) return { note: { text: 'Enter an amount of zero or more.', warn: true } };
      var tax = v.mode === 'total' ? v.amount - base : base * rate / 100;
      return {
        primary: [{
          label: v.mode === 'total' ? 'Pre-tax price' : 'Total to pay',
          value: v.mode === 'total' ? a.money(base) : a.money(v.amount + tax),
          sub: entry[1] + ' · combined rate ' + a.fmt(rate, 3) + '%'
        }],
        rows: [
          { label: 'Sales tax', value: a.money(tax) },
          { label: 'Combined tax rate', value: a.fmt(rate, 3) + '%' + (isUS ? ' (state + extra local)' : '') },
          { label: 'Taxable base', value: a.money(base) },
          { label: 'Rounded to the nearest cent', value: a.money(Math.round(tax * 100) / 100) }
        ],
        note: isUS
          ? { text: 'US totals combine state and local rates; the extra field adds your county or city rate on top of the state rate.' }
          : { text: 'Canadian rates include GST where applicable. Quebec combines 5% GST with 9.975% QST.' }
      };
    }
  };

  /* ---- loan & mortgage ---- */
  T['loan-calculator'] = {
    fields: [
      { name: 'amount', type: 'number', label: 'Loan amount ($)', value: 300000, step: '0.01', min: 0, half: true },
      { name: 'down', type: 'number', label: 'Down payment ($)', value: 0, step: '0.01', min: 0, half: true },
      { name: 'rate', type: 'number', label: 'Annual interest rate (%)', value: 6.5, step: '0.01', min: 0, half: true },
      { name: 'years', type: 'number', label: 'Term (years)', value: 30, step: 1, min: 1, max: 50, half: true },
      { name: 'extra', type: 'number', label: 'Extra monthly payment ($)', value: 0, step: '0.01', min: 0, half: true }
    ],
    compute: function (v) {
      var a = A();
      var principal = Math.max(0, v.amount - (v.down || 0));
      var n = Math.round(v.years * 12);
      var i = v.rate / 100 / 12;
      if (principal <= 0) return { note: { text: 'The loan amount must exceed the down payment.', warn: true } };
      if (n < 1) return { note: { text: 'Enter a term of at least one month.', warn: true } };
      var payment = i === 0 ? principal / n : principal * i / (1 - Math.pow(1 + i, -n));
      var monthly = payment + (v.extra || 0);
      var rows = [];
      var bal = principal, paid = 0, totalInterest = 0;
      var yearPaid = 0, yearInterest = 0, year = 0, months = 0;
      for (var m = 1; m <= n && bal > 0.005; m++) {
        var intr = bal * i;
        var apply = Math.min(monthly, bal + intr); // final payment is partial
        bal = bal + intr - apply;
        paid += apply; totalInterest += intr;
        yearPaid += apply; yearInterest += intr; months++;
        if (months === 12 || bal <= 0.005) {
          year++;
          rows.push([String(year), a.money(yearPaid), a.money(yearInterest), bal > 0.005 ? a.fmt(bal, 0) : '0']);
          yearPaid = 0; yearInterest = 0; months = 0;
        }
      }
      return {        primary: [{
          label: 'Monthly payment',
          value: a.money(payment + (v.extra || 0)),
          sub: a.money(payment) + ' principal & interest' + (v.extra > 0 ? ' + ' + a.money(v.extra) + ' extra' : '')
        }],
        rows: [
          { label: 'Borrowed', value: a.money(principal) },
          { label: 'Total repaid over the term', value: a.money(paid) },
          { label: 'Total interest', value: a.money(totalInterest) },
          { label: 'Interest as share of everything repaid', value: a.fmt((paid - principal) / paid * 100, 1) + '%' }
        ],
        table: v.years >= 2 ? { head: ['Year', 'Paid', 'Interest', 'Balance'], rows: rows, numeric: [1, 2, 3] } : undefined,
        note: { text: (v.extra > 0 ? 'Paid off in ' + Math.ceil(paid / monthly) + ' payments instead of ' + n + '. ' : '') + 'Principal and interest only — lenders quote taxes, insurance and PMI separately.' }
      };
    }
  };

  /* ---- GPA ---- */
  var GRADES = { A: 4, 'A-': 3.7, 'B+': 3.3, B: 3, 'B-': 2.7, 'C+': 2.3, C: 2, 'C-': 1.7, 'D+': 1.3, D: 1, 'D-': 0.7, F: 0 };
  T['gpa-calculator'] = {
    fields: [
      {
        name: 'scale', type: 'select', label: 'Scale', value: 'unweighted',
        options: [{ value: 'unweighted', label: 'Unweighted (4.0 cap)' }, { value: 'weighted', label: 'Weighted (+1 for honours/AP)' }]
      },
      {
        name: 'courses', type: 'textarea', label: 'Courses — one per line: Grade and credits, “w” marks weighted',
        value: 'A 3\nB+ 4 w\nA- 3'
      }
    ],
    compute: function (v) {
      var a = A();
      var lines = String(v.courses || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
      var unW = 0, unC = 0, wW = 0, wC = 0;
      var bad = [];
      lines.forEach(function (l) {
        var m = l.match(/^([A-F])([-+])?\s+(\d+(?:\.\d+)?)\s*(w)?$/i);
        if (!m) { bad.push(l); return; }
        var key = m[1].toUpperCase() + (m[2] || '');
        var g = GRADES[key];
        if (g === undefined) { bad.push(l); return; }
        var credits = parseFloat(m[3]);
        unW += g * credits; unC += credits;
        wW += (v.scale === 'weighted' && m[4]) ? (g + 1) * credits : g * credits;
        wC += credits;
      });
      if (!unC) return { note: { text: 'Add courses as “Grade credits”, one per line.', warn: true } };
      var un = unW / unC, wt = wW / unC;
      return {
        primary: [{
          label: v.scale === 'weighted' ? 'Weighted GPA' : 'GPA',
          value: wt.toFixed(2),
          sub: 'Unweighted equivalent: ' + un.toFixed(2)
        }],
        rows: [
          { label: 'Unweighted GPA', value: un.toFixed(2) },
          { label: 'Credits enrolled', value: a.int(unC) },
          { label: 'Weighted GPA', value: wt.toFixed(2) },
          { label: 'Weighted credits', value: a.int(wC) }
        ],
        note: bad.length ? { text: 'Skipped unreadable lines: ' + bad.slice(0, 3).join(', ') + (bad.length > 3 ? '…' : '') + '. Format each line as “Grade credits”, optionally “w” for weighted.', warn: true }
          : { text: 'Common scale: A 4.0, A− 3.7, B+ 3.3, B 3.0, B− 2.7, C+ 2.3, C 2.0, C− 1.7, D+ 1.3, D 1.0, D− 0.7, F 0.' }
      };
    }
  };

  /* ---- number to words ---- */
  var ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen',
    'eighteen', 'nineteen'];
  var TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  var GROUPS = ['', ' thousand', ' million', ' billion', ' trillion', ' quadrillion', ' quintillion'];
  function smallWords(n) {
    if (n < 20) return ONES[n];
    var t = Math.floor(n / 10), o = n % 10;
    return TENS[t] + (o ? '-' + ONES[o] : '');
  }
  function threeWords(n) {
    var h = Math.floor(n / 100), rest = n % 100;
    var s = h ? ONES[h] + ' hundred' : '';
    if (rest) s += (s ? ' and ' : '') + smallWords(rest);
    return s;
  }
  function intWords(n) {
    if (n === 0) return 'zero';
    var groups = [];
    while (n > 0) { groups.unshift(n % 1000); n = Math.floor(n / 1000); }
    var parts = [];
    for (var i = 0; i < groups.length; i++) {
      if (!groups[i]) continue;
      parts.push(threeWords(groups[i]) + GROUPS[groups.length - 1 - i]);
    }
    return parts.join(' ');
  }

  T['number-to-words'] = {
    fields: [
      { name: 'amount', type: 'number', label: 'Amount', value: 1234.56, step: '0.01', min: 0, half: true },
      { name: 'negative', type: 'checkbox', label: 'Allow negative amounts (shown as “Negative …”)', value: false }
    ],
    compute: function (v) {
      var a = A();
      if (!isFinite(v.amount)) return { note: { text: 'Enter a number of zero or more.', warn: true } };
      if (Math.abs(v.amount) >= 1e18) return { note: { text: 'Amounts of a quintillion or more exceed what this tool spells out.', warn: true } };
      var abs = Math.abs(v.amount);
      var dollars = Math.floor(abs);
      var cents = Math.round((abs - dollars) * 100);
      if (cents === 100) { dollars += 1; cents = 0; }
      var words = intWords(dollars);
      if (dollars === 1) words += ' dollar'; else words += ' dollars';
      if (cents > 0) words += ' and ' + a.int(cents) + '/100';
      else words += ' and 00/100';
      if (v.negative && v.amount < 0) words = 'Negative ' + words;
      return {
        primary: [{ label: 'Amount in words', value: words, sub: a.money(v.amount) }],
        note: { text: 'Cheque-style wording: dollars spelled out, cents as a fraction over 100.' }
      };
    }
  };

  /* ---- unit price ---- */
  var U2ML = { oz: 29.5735, ml: 1, l: 1000, gal: 3785.41 };
  var U2G = { oz: 28.3495, g: 1, kg: 1000, lb: 453.592 };
  T['unit-price-calculator'] = {
    fields: [
      { name: 'price1', type: 'number', label: 'Package 1 price ($)', value: 2.5, step: '0.01', min: 0, half: true },
      { name: 'qty1', type: 'number', label: 'Package 1 quantity', value: 500, step: 'any', min: 0, half: true },
      {
        name: 'unit1', type: 'select', label: 'Package 1 unit', value: 'ml', half: true,
        options: [{ value: 'oz', label: 'fl oz' }, { value: 'ml', label: 'ml' }, { value: 'l', label: 'litre' }, { value: 'gal', label: 'US gallon' }]
      },
      { name: 'price2', type: 'number', label: 'Package 2 price ($)', value: 4.2, step: '0.01', min: 0, half: true },
      { name: 'qty2', type: 'number', label: 'Package 2 quantity', value: 1000, step: 'any', min: 0, half: true },
      {
        name: 'unit2', type: 'select', label: 'Package 2 unit', value: 'l', half: true,
        options: [{ value: 'oz', label: 'fl oz' }, { value: 'ml', label: 'ml' }, { value: 'l', label: 'litre' }, { value: 'gal', label: 'US gallon' }]
      }
    ],
    compute: function (v) {
      var a = A();
      if (!(v.qty1 > 0) || !(v.qty2 > 0)) return { note: { text: 'Both quantities must be greater than zero.', warn: true } };
      var ml1 = v.qty1 * U2ML[v.unit1], ml2 = v.qty2 * U2ML[v.unit2];
      var per100ml1 = v.price1 / ml1 * 100, per100ml2 = v.price2 / ml2 * 100;
      var cheaper = per100ml1 <= per100ml2 ? 'Package 1' : 'Package 2';
      return {
        primary: [{
          label: 'Cheaper per 100 ml',
          value: cheaper,
          sub: a.money(Math.min(per100ml1, per100ml2)) + ' per 100 ml'
        }],
        rows: [
          { label: 'Package 1', value: a.money(v.price1) + ' · ' + a.fmt(v.qty1, 0) + ' ' + v.unit1 + ' · ' + a.money(per100ml1) + ' /100 ml' },
          { label: 'Package 2', value: a.money(v.price2) + ' · ' + a.fmt(v.qty2, 0) + ' ' + v.unit2 + ' · ' + a.money(per100ml2) + ' /100 ml' },
          { label: 'Saving on the cheaper unit', value: a.money(Math.abs(per100ml1 - per100ml2)) + ' per 100 ml' },
          { label: 'Price per item (per 1 ml)', value: a.fmt(v.price1 / ml1, 4) + ' vs ' + a.fmt(v.price2 / ml2, 4) }
        ],
        note: { text: 'Volumes are compared in millilitres; for weight-based goods use the same trick with grams.' }
      };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
