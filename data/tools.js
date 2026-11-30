/* Site content. Single source of truth for pages, navigation and SEO copy. */
module.exports = {
  site: {
    name: '114tools',
    domain: 'https://114446.xyz',
    contact: 'voncing@gmail.com',
    tagline: 'Free online tools that run in your browser',
    description: 'Thirty-six free online tools for math, unit conversion, dates, text, code and images. Everything runs locally in your browser — no uploads, no sign-up.',
    updated: '2026-11-29' // update when visible copy changes; used by sitemap and JSON-LD
  },

  categories: [
    {
      slug: 'calculators', name: 'Calculators',
      blurb: 'Everyday math: percentages, body mass, tips, pay, interest and area.',
      desc: 'Six browser-based calculators for percentages, BMI, tips, hourly pay, compound interest and square footage. No uploads and no sign-up.',
      intro: [
        'These six calculators cover the sums that come up every week: a discount, a tip, a body mass index, a pay comparison, a savings projection or the area of a room. Each one takes a small number of inputs and shows the formula it used, so the result can be checked by hand.',
        'Everything runs in JavaScript on your device. Nothing is sent to a server, there is no account and no usage limit, and each page can be bookmarked with its inputs in the URL.'
      ]
    },
    {
      slug: 'converters', name: 'Unit Converters',
      blurb: 'Length, weight, temperature, area, speed and cooking volumes.',
      desc: 'Convert length, weight, temperature, area, speed and cooking volumes using exact definitions, with a full comparison table for every input.',
      intro: [
        'Unit conversion is mostly multiplication, except when it is not: temperature needs an offset, US and UK cooking volumes differ, and a US short ton is not the same as a UK long ton. These converters use the exact legal definitions and show every supported unit at once, so you can compare instead of converting twice.',
        'The tables are generated in the browser from a single base unit per category, which keeps the ratios consistent across every pair of units.'
      ]
    },
    {
      slug: 'datetime', name: 'Date & Time',
      blurb: 'Age, date differences, timesheets, timestamps, countdowns and time zones.',
      desc: 'Calculate ages, date gaps, timesheet hours, Unix timestamps, countdowns and world clock conversions, with daylight saving handled.',
      intro: [
        'Dates are the category where naive arithmetic fails most often: months have different lengths, leap years appear every four years, and daylight saving moves an hour twice a year. These tools work with real calendar dates and time zone rules rather than assuming 30-day months or a fixed offset.',
        'All calculations happen locally. Time zone offsets come from the browser’s own IANA database, so they stay correct for past and future dates without a server lookup.'
      ]
    },
    {
      slug: 'text', name: 'Text Tools',
      blurb: 'Count, convert, clean, sort and generate text without pasting it into an ad farm.',
      desc: 'Count words and characters, change case, remove duplicate lines, sort lists and generate placeholder text — all without sending your text anywhere.',
      intro: [
        'Text utilities are the tools people reach for with drafts, keyword lists and exported data, which makes them the worst place to paste something confidential into an ad-supported site. These six run entirely in the page: the text never leaves the browser.',
        'The counters report words, characters, sentences, UTF-8 bytes and the limits that matter for meta descriptions, posts and SMS. The cleanup tools keep the original order unless you ask otherwise.'
      ]
    },
    {
      slug: 'developer', name: 'Developer Tools',
      blurb: 'Base64, URL encoding, colors, QR codes, UUIDs and passwords.',
      desc: 'Encode Base64 and URLs, convert colors, generate QR codes, UUIDs and strong passwords locally in the browser, with no data sent to a server.',
      intro: [
        'Small developer utilities should not require an account, an API key or a round trip to someone else’s server. Encoding a token, checking a contrast ratio, generating a UUID or making a QR code are all operations a browser can do offline.',
        'Random values here come from crypto.getRandomValues rather than Math.random, and the QR and color tools use the same libraries and formulas you would run locally.'
      ]
    },
    {
      slug: 'image', name: 'Image & Files',
      blurb: 'Compress, resize, convert and crop images, and merge PDFs — all on your device.',
      desc: 'Compress, resize, convert and crop images, build favicons and merge PDFs on your own device. Files are processed locally and never uploaded.',
      intro: [
        'Image and PDF tools usually ask you to upload the file first, which means a passport photo or a signed contract sits on a stranger’s disk. Everything on this page is processed with the Canvas API and pdf-lib inside the browser tab.',
        'That also means there is no file size limit beyond your own memory, and the tools keep working after the page has loaded, even offline.'
      ]
    }
  ],

  tools: [
    /* ---------------- calculators ---------------- */
    {
      slug: 'percentage-calculator',
      name: 'Percentage Calculator',
      short: 'Any percentage question: of, is what %, change and difference.',
      cat: 'calculators',
      icon: 'percent',
      title: 'Percentage Calculator — Percent Of & Change',
      desc: 'Free percentage calculator for five common questions: percent of a number, what percent, increase or decrease, and percentage difference.',
      lede: 'Percentages turn up in discounts, tips, interest and grades, and the wording changes the math. This calculator covers the five questions people actually ask, so you pick the one that matches your problem.',
      howto: [
        'Choose the question that matches what you have.',
        'Enter the two numbers.',
        'Read the answer, plus the formula that produced it.'
      ],
      formula: 'part = whole × percent ÷ 100  ·  change = (new − old) ÷ |old| × 100',
      examples: [
        { q: 'What is 15% of 240?', a: '36' },
        { q: 'A price rises from 80 to 92 — by what percent?', a: '15%' }
      ],
      faq: [
        { q: 'What is the difference between percentage change and percentage difference?', a: 'Change compares a new value with an old one. Difference compares two values with no direction, using their average as the base.' },
        { q: 'Why does a 20% rise need only a 16.7% fall to get back?', a: 'Percentages are taken from different bases: 100 to 120 is +20%, but 120 back to 100 is −16.7%.' },
        { q: 'Can a percentage be over 100?', a: 'Yes. Growth can exceed 100%, and a share can exceed 100% only with a negative base or double counting.' }
      ]
    },
    {
      slug: 'bmi-calculator',
      name: 'BMI Calculator',
      short: 'Body mass index in metric or imperial, with category and range.',
      cat: 'calculators',
      icon: 'heart',
      title: 'BMI Calculator — Metric & Imperial Body Mass Index',
      desc: 'Calculate BMI from height and weight in metric or imperial units, see your WHO category and the healthy weight range for your height.',
      lede: 'BMI is a quick screening number, not a diagnosis. Enter height and weight in metric or imperial and you get the index, the WHO category and the weight range usually described as healthy for your height.',
      howto: [
        'Pick metric or imperial units.',
        'Enter your height and weight.',
        'Read your BMI, category and healthy weight range.'
      ],
      formula: 'BMI = weight (kg) ÷ height (m)²  ·  imperial: 703 × lb ÷ in²',
      examples: [
        { q: '1.75 m and 70 kg', a: 'BMI 22.9 — healthy weight' },
        { q: '5 ft 9 in and 200 lb', a: 'BMI 29.5 — overweight' }
      ],
      faq: [
        { q: 'Is BMI accurate for athletes?', a: 'No. Muscle is dense, so muscular people often score “overweight” even at low body fat.' },
        { q: 'What BMI counts as healthy?', a: 'The WHO adult range is 18.5 to 24.9. Below 18.5 is underweight, 25–29.9 overweight and 30+ obese.' },
        { q: 'Does BMI work for children?', a: 'Not with adult cut-offs. Children and teenagers use age- and sex-specific percentile charts.' }
      ]
    },
    {
      slug: 'tip-calculator',
      name: 'Tip Calculator',
      short: 'Tip, total and per-person split for any bill.',
      cat: 'calculators',
      icon: 'receipt',
      title: 'Tip Calculator — Tip, Total & Split the Bill',
      desc: 'Work out the tip and total for a restaurant bill, then split it between any number of people, with adjustable tip percentage and rounding.',
      lede: 'A tip calculator should take three seconds. Enter the bill, pick a tip percentage and the number of people, and you get the tip, the total and each person’s share.',
      howto: [
        'Enter the bill amount.',
        'Set the tip percentage and party size.',
        'Read the tip, total and per-person amount.'
      ],
      formula: 'tip = bill × tip% ÷ 100; total = bill + tip; per person = total ÷ people',
      examples: [
        { q: '$86 bill, 18% tip, 4 people', a: '$15.48 tip, $101.48 total, $25.37 each' }
      ],
      faq: [
        { q: 'Should I tip on the pre-tax or post-tax amount?', a: 'Either is acceptable. Tipping on the pre-tax subtotal is the more common convention in the US.' },
        { q: 'What is a normal tip in the US?', a: '15–20% for table service, 20% or more for excellent service. Counter service usually needs less.' },
        { q: 'Do I tip on takeout?', a: 'Commonly 10% or nothing for pickup, more if the order was large or complicated.' }
      ]
    },
    {
      slug: 'hourly-to-salary',
      name: 'Hourly to Salary Calculator',
      short: 'Turn an hourly rate into weekly, monthly and yearly pay.',
      cat: 'calculators',
      icon: 'coins',
      title: 'Hourly to Salary Calculator — Annual Pay',
      desc: 'Convert an hourly wage into weekly, monthly and annual salary, or turn an annual salary back into an hourly rate, with adjustable hours and weeks.',
      lede: 'Job listings mix hourly rates and annual salaries, which makes offers hard to compare. This converter switches between the two using the hours and weeks you actually work.',
      howto: [
        'Choose hourly to salary or salary to hourly.',
        'Enter your rate and working hours.',
        'Read the weekly, monthly and annual figures.'
      ],
      formula: 'annual = hourly × hours per week × weeks per year',
      examples: [
        { q: '$22 an hour, 40 hours, 52 weeks', a: '$45,760 a year' }
      ],
      faq: [
        { q: 'Should I use 52 weeks or subtract vacation?', a: '52 weeks is the standard full-time figure. Use 50 if you take two weeks unpaid.' },
        { q: 'Is the annual salary before or after tax?', a: 'All figures are gross pay, before tax and deductions.' },
        { q: 'How do I compare a contract rate with a salary?', a: 'Multiply the hourly rate by realistic billable hours — often 1,500–1,800 a year for contractors, not 2,080.' }
      ]
    },
    {
      slug: 'compound-interest',
      name: 'Compound Interest Calculator',
      short: 'Growth with monthly contributions at any frequency.',
      cat: 'calculators',
      icon: 'trend',
      title: 'Compound Interest Calculator — Monthly Contributions',
      desc: 'Calculate compound interest on a lump sum plus regular monthly contributions. See the final balance, total interest and a year-by-year breakdown.',
      lede: 'Compounding means interest earning interest. Add regular contributions and the curve steepens, which is why starting early usually beats saving more later. This calculator shows the balance and how much of it came from contributions.',
      howto: [
        'Enter the starting amount and monthly contribution.',
        'Set the annual rate, years and compounding frequency.',
        'Read the final balance, contributions and interest.'
      ],
      formula: 'FV = P(1+i)^m + PMT × [((1+i)^m − 1) ÷ i], where i = (1 + r/n)^(n/12) − 1. Contributions are added monthly; compounding frequency affects the effective monthly rate.',
      examples: [
        { q: '$10,000 at 7% compounded monthly for 20 years', a: '$40,387' }
      ],
      faq: [
        { q: 'What is the difference between APR and APY?', a: 'APR is the nominal rate; APY includes compounding. At 7% compounded monthly, APY is about 7.23%.' },
        { q: 'Does compounding frequency matter much?', a: 'Less than most people expect. At 7% over 10 years, monthly compounding adds about 2% to the balance compared with annual compounding.' },
        { q: 'Are these returns realistic?', a: '7% is a long-run stock market average before inflation, not a promise for any particular period.' }
      ]
    },
    {
      slug: 'square-footage',
      name: 'Square Footage Calculator',
      short: 'Area and material cost from length and width.',
      cat: 'calculators',
      icon: 'square',
      title: 'Square Footage Calculator — Area & Cost',
      desc: 'Calculate square footage from length and width in feet or meters, multiply by the number of identical areas, and estimate material cost.',
      lede: 'Whether you are buying flooring, paint or a rug, the number you need is area, not dimensions. Enter length and width and you get square feet, square meters and the cost at a given price per square foot.',
      howto: [
        'Enter length and width, choosing feet or meters.',
        'Add the number of identical areas.',
        'Optionally enter a price per square foot for the total cost.'
      ],
      formula: 'area (ft²) = length (ft) × width (ft); cost = area × price per ft²',
      examples: [
        { q: 'A 12 ft × 14 ft room', a: '168 ft² (15.6 m²)' }
      ],
      faq: [
        { q: 'How do I convert inches to feet?', a: 'Divide by 12. A wall of 10 ft 6 in is 10.5 ft.' },
        { q: 'Should I add waste for flooring?', a: 'Yes, add 5–10% for cuts and offcuts, and 15% for diagonal or herringbone patterns.' },
        { q: 'Is a square meter the same as square footage?', a: 'No. One square meter is about 10.76 square feet.' }
      ]
    },

    /* ---------------- converters ---------------- */
    {
      slug: 'length-converter',
      name: 'Length Converter',
      short: 'mm, cm, m, km, inches, feet, yards and miles.',
      cat: 'converters',
      icon: 'ruler',
      title: 'Length Converter — Metric and Imperial Units',
      desc: 'Convert between millimeters, centimeters, meters, kilometers, inches, feet, yards, miles and nautical miles, with a full conversion table.',
      lede: 'Length splits into two families: metric (mm to km) and imperial (inches to miles). Type one value and every other unit updates, so you can compare without doing the arithmetic twice.',
      howto: [
        'Enter a value.',
        'Pick the unit you are converting from.',
        'Read every other unit in the table.'
      ],
      formula: '1 in = 25.4 mm · 1 ft = 0.3048 m · 1 mi = 1.609344 km',
      examples: [
        { q: '180 cm', a: '5 ft 10.9 in' }
      ],
      faq: [
        { q: 'How many centimeters are in an inch?', a: 'Exactly 2.54 cm, by definition since 1959.' },
        { q: 'Is a nautical mile the same as a mile?', a: 'No. A nautical mile is 1,852 m; a statute mile is 1,609.344 m.' },
        { q: 'Why do US and UK feet match?', a: 'Both use the international foot of 0.3048 m, agreed in 1959.' }
      ]
    },
    {
      slug: 'weight-converter',
      name: 'Weight Converter',
      short: 'kg, g, lb, oz, stone and tonnes.',
      cat: 'converters',
      icon: 'scale',
      title: 'Weight Converter — kg, lb, oz, Stone & Tonnes',
      desc: 'Convert between kilograms, grams, milligrams, pounds, ounces, stone and tonnes, with a full conversion table for each entry.',
      lede: 'Body weight, parcels and recipes use different units in different countries. Enter a figure once and see it in every common unit, including stone for UK body weight.',
      howto: [
        'Enter the weight.',
        'Select the unit you have.',
        'Read the equivalents, including pounds and ounces.'
      ],
      formula: '1 kg = 2.2046226 lb · 1 lb = 16 oz · 1 stone = 14 lb',
      examples: [
        { q: '70 kg', a: '154.3 lb (11 st 0.3 lb)' }
      ],
      faq: [
        { q: 'Is a US ton the same as a UK ton?', a: 'No. A US short ton is 907.18 kg, a UK long ton is 1,016.05 kg, and a metric tonne is 1,000 kg.' },
        { q: 'How many ounces are in a pound?', a: '16 ounces, in both the US and UK avoirdupois system.' },
        { q: 'Why is stone still used?', a: 'Body weight in the UK and Ireland is still commonly given in stone and pounds.' }
      ]
    },
    {
      slug: 'temperature-converter',
      name: 'Temperature Converter',
      short: 'Celsius, Fahrenheit, Kelvin and Rankine.',
      cat: 'converters',
      icon: 'thermometer',
      title: 'Temperature Converter — Celsius, Fahrenheit & Kelvin',
      desc: 'Convert temperatures between Celsius, Fahrenheit, Kelvin and Rankine, with the formulas and common reference points.',
      lede: 'Temperature is the one everyday unit that is not a simple multiplication. Enter a value in any scale and the other three update, with the formula shown so you can check the result.',
      howto: [
        'Enter the temperature.',
        'Choose the scale you are converting from.',
        'Read the other three scales.'
      ],
      formula: '°F = °C × 9/5 + 32 · K = °C + 273.15',
      examples: [
        { q: '100 °F', a: '37.78 °C' }
      ],
      faq: [
        { q: 'At what temperature are Celsius and Fahrenheit equal?', a: '−40 degrees: −40 °C equals −40 °F.' },
        { q: 'Why does Kelvin have no degree symbol?', a: 'Kelvin is an absolute scale, so the unit is simply kelvin, written K.' },
        { q: 'What is normal body temperature in Celsius?', a: 'About 36.5–37.5 °C, or 97.7–99.5 °F.' }
      ]
    },
    {
      slug: 'area-converter',
      name: 'Area Converter',
      short: 'm², ft², acres, hectares and square miles.',
      cat: 'converters',
      icon: 'map',
      title: 'Area Converter — Square Meters, Square Feet & Acres',
      desc: 'Convert between square meters, square feet, square yards, acres, hectares, square miles and square kilometers.',
      lede: 'Area conversions appear in real estate, land and renovation. One acre is not a round number of square meters, which is why a converter beats mental arithmetic.',
      howto: [
        'Enter the area.',
        'Pick the unit you have.',
        'Compare all units in the table.'
      ],
      formula: '1 acre = 4,046.86 m² · 1 hectare = 10,000 m² · 1 ft² = 0.092903 m²',
      examples: [
        { q: '1 acre', a: '4,046.9 m² (0.405 ha)' }
      ],
      faq: [
        { q: 'How many square feet are in an acre?', a: '43,560 square feet.' },
        { q: 'Is a hectare bigger than an acre?', a: 'Yes, about 2.47 acres.' },
        { q: 'Why is a square mile 640 acres?', a: 'That ratio comes from the historical definitions of the mile and the acre chain.' }
      ]
    },
    {
      slug: 'speed-converter',
      name: 'Speed Converter',
      short: 'km/h, mph, m/s, knots and ft/s.',
      cat: 'converters',
      icon: 'gauge',
      title: 'Speed Converter — km/h, mph, m/s & Knots',
      desc: 'Convert between kilometers per hour, miles per hour, meters per second, feet per second and knots.',
      lede: 'Speed limits, running paces and wind forecasts use different units. Convert once and see every common unit, including knots for aviation and sailing.',
      howto: [
        'Enter the speed.',
        'Select the unit.',
        'Read the equivalents.'
      ],
      formula: '1 mph = 1.609344 km/h · 1 knot = 1.852 km/h',
      examples: [
        { q: '60 mph', a: '96.6 km/h' }
      ],
      faq: [
        { q: 'How fast is a knot?', a: 'One nautical mile per hour, or 1.852 km/h.' },
        { q: 'What is a good running pace in km/h?', a: 'A 5:30 min/km pace is about 10.9 km/h.' },
        { q: 'Is m/s used outside physics?', a: 'Wind speed in meteorology is often given in m/s, especially in Europe.' }
      ]
    },
    {
      slug: 'cooking-converter',
      name: 'Cooking Converter',
      short: 'Cups, tablespoons, milliliters and fluid ounces.',
      cat: 'converters',
      icon: 'cup',
      title: 'Cooking Converter — Cups, Tablespoons, ml & fl oz',
      desc: 'Convert cooking volumes between cups, tablespoons, teaspoons, milliliters, fluid ounces, pints and gallons, with US and UK differences.',
      lede: 'Recipe volumes are the most inconsistent units in the kitchen: a US cup is not a UK cup, and a fluid ounce differs on each side of the Atlantic. Pick the system the recipe uses and convert once.',
      howto: [
        'Enter the amount.',
        'Choose the unit and the US or UK system.',
        'Read the equivalents in the table.'
      ],
      formula: '1 US cup = 236.588 ml · 1 UK cup = 284.131 ml · 1 US fl oz = 29.574 ml',
      examples: [
        { q: '1 US cup', a: '236.6 ml (16 tbsp)' }
      ],
      faq: [
        { q: 'Is a US cup the same as a metric cup?', a: 'No. A US cup is 236.6 ml, a metric cup is 250 ml, and a UK cup is 284.1 ml.' },
        { q: 'How many tablespoons are in a cup?', a: '16 US tablespoons. An Australian cup is 250 ml, or 12½ tablespoons of 20 ml each.' },
        { q: 'Can I convert cups to grams directly?', a: 'Not without knowing the ingredient. A cup of flour is about 120 g; a cup of sugar about 200 g.' }
      ]
    },

    /* ---------------- datetime ---------------- */
    {
      slug: 'age-calculator',
      name: 'Age Calculator',
      short: 'Exact age in years, months and days, plus next birthday.',
      cat: 'datetime',
      icon: 'cake',
      title: 'Age Calculator — Exact Age in Years, Months & Days',
      desc: 'Calculate your exact age from a date of birth in years, months and days, plus total days lived and a countdown to your next birthday.',
      lede: 'Age is not just years: months and days matter for forms, visas and medical records. This calculator gives the exact difference between two dates in calendar terms, not just a day count.',
      howto: [
        'Enter the date of birth.',
        'Set the date to calculate age at (today by default).',
        'Read years, months, days and time to the next birthday.'
      ],
      formula: 'Full calendar years, then remaining months, then remaining days.',
      examples: [
        { q: 'Born 14 May 1990, as of 29 November 2026', a: '36 years, 6 months, 15 days' }
      ],
      faq: [
        { q: 'Why is my age in days different from years × 365?', a: 'Leap years add a day every four years, so the day count grows slightly faster than 365 per year.' },
        { q: 'How is age counted for legal purposes?', a: 'Most countries count completed years, so you turn a year older on your birthday, not on 1 January.' },
        { q: 'Do time zones matter?', a: 'A birth close to midnight can shift the day count by one depending on the time zone used.' },
        { q: 'How is a 29 February birthday handled?', a: 'In non-leap years the anniversary falls on 28 February, so that is the date used for the next-birthday countdown.' }
      ]
    },
    {
      slug: 'date-difference',
      name: 'Date Difference Calculator',
      short: 'Days, weeks, months and business days between dates.',
      cat: 'datetime',
      icon: 'calendar',
      title: 'Date Difference Calculator — Days Between Dates',
      desc: 'Count the days, weeks, months and weekdays between two dates, with an option to include the end date and exclude weekends.',
      lede: 'Counting days between dates sounds trivial until a deadline crosses a month or a daylight-saving change. This calculator uses calendar arithmetic, not rough estimates, and can exclude weekends for business planning.',
      howto: [
        'Enter the start and end dates.',
        'Choose whether to include the end date.',
        'Read days, weeks, months and business days.'
      ],
      formula: 'days = end − start; business days exclude Saturdays and Sundays.',
      examples: [
        { q: '29 November 2026 to 15 January 2027', a: '47 days (34 weekdays)' }
      ],
      faq: [
        { q: 'Does it account for leap years?', a: 'Yes. It uses real calendar dates, so 29 February is counted when it falls in range.' },
        { q: 'Are public holidays excluded?', a: 'No. Only weekends are excluded; holidays vary by country and are not applied.' },
        { q: 'Why is the month count approximate?', a: 'Months have different lengths, so the month figure is a calendar breakdown rather than a fraction of 30 days.' }
      ]
    },
    {
      slug: 'time-card',
      name: 'Time Card Calculator',
      short: 'Hours worked and pay from start, end and break.',
      cat: 'datetime',
      icon: 'clock',
      title: 'Time Card Calculator — Hours Worked and Pay',
      desc: 'Calculate hours worked from start and end times, subtract unpaid breaks, multiply by days worked and an hourly rate to get gross pay.',
      lede: 'Timesheets go wrong when a shift crosses noon or includes an unpaid break. Enter the shift, the break and how many days you worked the same pattern, and get decimal hours and gross pay.',
      howto: [
        'Enter the start and end times.',
        'Subtract the unpaid break in minutes.',
        'Add days worked and an hourly rate for pay.'
      ],
      formula: 'hours = (end − start − break ÷ 60) × days; pay = hours × rate',
      examples: [
        { q: '9:00–17:30, 30-minute break, 5 days, $20/h', a: '40 hours, $800' }
      ],
      faq: [
        { q: 'How do I convert minutes to decimal hours?', a: 'Divide minutes by 60. 45 minutes is 0.75 hours.' },
        { q: 'Does it handle overnight shifts?', a: 'Yes. If the end time is earlier than the start, it is treated as the next day.' },
        { q: 'Is overtime included?', a: 'No. This calculates straight time; overtime rules vary by country and contract.' }
      ]
    },
    {
      slug: 'timestamp-converter',
      name: 'Timestamp Converter',
      short: 'Unix time to date, and date to Unix time.',
      cat: 'datetime',
      icon: 'timer',
      title: 'Timestamp Converter — Unix Time to Date',
      desc: 'Convert Unix timestamps to readable dates and back, in local time and UTC, with seconds and milliseconds supported.',
      lede: 'Unix time is the number of seconds since 1 January 1970 UTC. Logs, APIs and databases use it; humans do not. Paste either form and get the other, plus ISO 8601.',
      howto: [
        'Paste a Unix timestamp or pick a date.',
        'Choose seconds or milliseconds.',
        'Read local time, UTC and ISO 8601.'
      ],
      formula: 'Unix time = seconds elapsed since 1970-01-01T00:00:00Z',
      examples: [
        { q: '1764374400', a: '29 November 2025, 00:00 UTC' }
      ],
      faq: [
        { q: 'Why are some timestamps 10 digits and others 13?', a: '10 digits is seconds, 13 is milliseconds. JavaScript’s Date.now() returns milliseconds.' },
        { q: 'What is ISO 8601?', a: 'A standard date format such as 2026-11-29T10:30:00Z — sortable and unambiguous.' },
        { q: 'Does Unix time handle leap seconds?', a: 'No. It ignores leap seconds, so it can differ from astronomical UTC by a few seconds.' }
      ]
    },
    {
      slug: 'countdown',
      name: 'Countdown Timer',
      short: 'Live countdown in days, hours, minutes and seconds.',
      cat: 'datetime',
      icon: 'hourglass',
      title: 'Countdown Timer — Days Until Any Date',
      desc: 'Create a live countdown to any date and time, showing days, hours, minutes and seconds remaining, with a shareable link.',
      lede: 'A countdown makes a deadline concrete. Set a date and time and the page updates every second, showing days, hours, minutes and seconds remaining.',
      howto: [
        'Pick the target date and time.',
        'Optionally add a label.',
        'Watch the countdown update live.'
      ],
      formula: 'remaining = target − now',
      examples: [
        { q: '25 December 2026, 00:00', a: 'Counts down live, to the second' }
      ],
      faq: [
        { q: 'Does the countdown keep running if I close the tab?', a: 'It recalculates from the current time when you reopen the page, so it stays accurate.' },
        { q: 'Which time zone is used?', a: 'Your device’s local time zone.' },
        { q: 'Can I share a countdown?', a: 'Yes. The date is stored in the URL, so the link opens the same countdown for anyone.' }
      ]
    },
    {
      slug: 'time-zone-converter',
      name: 'Time Zone Converter',
      short: 'Compare one time across major world cities.',
      cat: 'datetime',
      icon: 'globe',
      title: 'Time Zone Converter — Compare World Clocks',
      desc: 'Convert a date and time between major time zones, including New York, London, Berlin, Dubai, Singapore, Tokyo and Sydney, with daylight saving handled.',
      lede: 'Scheduling across continents fails when someone forgets daylight saving. Pick a time and a source zone, and see the same moment in the major business cities, with DST applied automatically.',
      howto: [
        'Enter a date and time.',
        'Choose the source time zone.',
        'Read the time in each target zone.'
      ],
      formula: 'Every zone converts through UTC; offsets include daylight saving on that date.',
      examples: [
        { q: '09:00 in London on 29 November 2026', a: '17:00 in Singapore, 18:00 in Tokyo' }
      ],
      faq: [
        { q: 'Does it handle daylight saving?', a: 'Yes. Offsets are calculated for the specific date, so summer and winter results differ correctly.' },
        { q: 'Why is India 30 minutes off?', a: 'India uses UTC+5:30, a half-hour offset shared by a few countries.' },
        { q: 'Is UTC the same as GMT?', a: 'For everyday purposes yes, though GMT is a time zone and UTC is the reference standard.' }
      ]
    },

    /* ---------------- text ---------------- */
    {
      slug: 'word-counter',
      name: 'Word Counter',
      short: 'Words, characters, sentences and reading time.',
      cat: 'text',
      icon: 'type',
      title: 'Word Counter — Words, Characters & Reading Time',
      desc: 'Count words, characters, sentences and paragraphs as you type, with reading time and character limits for social posts and meta descriptions.',
      lede: 'Writers need three numbers: word count, character count and how long the text takes to read. This counter updates live and shows the limits that matter for social posts, meta descriptions and essays.',
      howto: [
        'Paste or type your text.',
        'Read the live counts.',
        'Check the platform limits below the results.'
      ],
      formula: 'reading time = words ÷ 200 words per minute',
      examples: [
        { q: 'A 500-word article', a: '500 words, about 2.5 minutes to read' }
      ],
      faq: [
        { q: 'How is a word counted?', a: 'Any run of characters separated by whitespace. Hyphenated words count as one.' },
        { q: 'Why does the character count differ from my word processor?', a: 'Some editors exclude spaces or count line breaks differently. Here both are shown.' },
        { q: 'What reading speed is used?', a: '200 words per minute, a common average for adults reading on screen.' }
      ]
    },
    {
      slug: 'case-converter',
      name: 'Case Converter',
      short: 'UPPER, lower, Title, Sentence, camelCase and more.',
      cat: 'text',
      icon: 'case',
      title: 'Case Converter — Uppercase, Title Case & camelCase',
      desc: 'Convert text between uppercase, lowercase, title case, sentence case, camelCase, snake_case and kebab-case instantly.',
      lede: 'Retitling a heading or turning a phrase into a variable name is mechanical work. Paste the text, pick the case and copy the result; nothing is uploaded.',
      howto: [
        'Paste your text.',
        'Choose the target case.',
        'Copy the converted text.'
      ],
      formula: 'Title case capitalizes major words. Sentence case lowercases the text and capitalizes each sentence start; check proper nouns by hand.',
      examples: [
        { q: 'the quick brown fox', a: 'The Quick Brown Fox' }
      ],
      faq: [
        { q: 'What counts as a minor word in title case?', a: 'Articles, short prepositions and conjunctions such as a, an, the, of, in, and, but — unless first or last.' },
        { q: 'Does it preserve acronyms?', a: 'Yes. Existing all-caps tokens such as USA or API stay uppercase in title case.' },
        { q: 'Is camelCase conversion reliable?', a: 'It splits on spaces, hyphens and underscores; unusual punctuation may need a manual check.' }
      ]
    },
    {
      slug: 'character-counter',
      name: 'Character Counter',
      short: 'Characters, bytes and platform limits.',
      cat: 'text',
      icon: 'hash',
      title: 'Character Counter — Characters, Bytes & Limits',
      desc: 'Count characters with and without spaces, UTF-8 bytes, and check limits for Twitter, meta descriptions, SMS, Instagram and LinkedIn.',
      lede: 'Character limits are everywhere: 280 for a post, 60 for a page title, 160 for a meta description. This counter shows length, byte size and how much room is left in each limit.',
      howto: [
        'Paste your text.',
        'Read characters with and without spaces.',
        'Check the limits table to see what still fits.'
      ],
      formula: 'UTF-8 bytes: 1 per ASCII character, 2–4 per character outside ASCII.',
      examples: [
        { q: 'A 155-character meta description', a: 'Fits the 160 limit with 5 to spare' }
      ],
      faq: [
        { q: 'Why do emoji count as more than one character?', a: 'An emoji can be several code points joined together, and each code point takes up to 4 UTF-8 bytes, so platforms often count it as 2 or more.' },
        { q: 'Do spaces count toward Twitter’s limit?', a: 'Yes. Links are shortened to 23 characters regardless of their real length.' },
        { q: 'What is a good meta description length?', a: 'Around 150–160 characters; longer text is truncated in search results.' }
      ]
    },
    {
      slug: 'remove-duplicate-lines',
      name: 'Remove Duplicate Lines',
      short: 'Deduplicate a list while keeping its order.',
      cat: 'text',
      icon: 'list',
      title: 'Remove Duplicate Lines — Deduplicate Text Online',
      desc: 'Remove duplicate lines from any list while keeping the original order, with options to ignore case, trim whitespace and keep the last occurrence.',
      lede: 'Duplicated rows in an email list, keyword export or log file cause double counting. Paste the list, choose whether case and whitespace matter, and get a clean version with a count of what was removed.',
      howto: [
        'Paste one item per line.',
        'Choose case and whitespace options.',
        'Copy the deduplicated list.'
      ],
      formula: 'Keep the first occurrence of each normalized line and drop the rest.',
      examples: [
        { q: 'apple, Banana, apple', a: 'apple, Banana — 1 duplicate removed' }
      ],
      faq: [
        { q: 'Is the original order preserved?', a: 'Yes. The first occurrence stays exactly where it was.' },
        { q: 'Does it ignore leading spaces?', a: 'Only if you enable trimming; otherwise “ apple” and “apple” count as different lines.' },
        { q: 'Can I keep the last occurrence instead?', a: 'Yes, switch the keep option to last.' }
      ]
    },
    {
      slug: 'sort-lines',
      name: 'Sort Lines',
      short: 'Alphabetical, numeric, by length or random.',
      cat: 'text',
      icon: 'sort',
      title: 'Sort Lines — Alphabetical, Numeric & Random',
      desc: 'Sort a list of lines alphabetically, numerically, by length or randomly, in ascending or descending order, with optional deduplication.',
      lede: 'Sorting a list by hand is slow and error-prone, especially with numbers where “10” comes before “9” in a text sort. Choose the comparison that matches your data and get a clean list.',
      howto: [
        'Paste one item per line.',
        'Choose text, numeric or length sorting.',
        'Pick the order and copy the result.'
      ],
      formula: 'Text sort ignores case and compares letters alphabetically; numbers inside text are still compared character by character.',
      examples: [
        { q: '10, 9, 100', a: '9, 10, 100 in numeric order' }
      ],
      faq: [
        { q: 'Why does 10 come before 9 in a text sort?', a: 'Text comparison is character by character, and “1” sorts before “9”.' },
        { q: 'Is the sort stable?', a: 'Yes. Equal items keep their original relative order.' },
        { q: 'Can it shuffle instead?', a: 'Yes, choose random order to shuffle the lines.' }
      ]
    },
    {
      slug: 'lorem-ipsum',
      name: 'Lorem Ipsum Generator',
      short: 'Placeholder paragraphs, sentences or words.',
      cat: 'text',
      icon: 'edit',
      title: 'Lorem Ipsum Generator — Placeholder Text',
      desc: 'Generate lorem ipsum placeholder text by paragraph, sentence or word count, with optional HTML paragraph tags.',
      lede: 'Design mockups need text with realistic length but no meaning. Generate as many paragraphs, sentences or words as the layout needs, with optional HTML tags for pasting into templates.',
      howto: [
        'Choose paragraphs, sentences or words.',
        'Set the amount.',
        'Copy plain text or HTML.'
      ],
      formula: 'Uses the standard lorem ipsum word pool; the first sentence begins “Lorem ipsum dolor sit amet”.',
      examples: [
        { q: '3 paragraphs', a: 'Three blocks of roughly 40–60 words each' }
      ],
      faq: [
        { q: 'What is lorem ipsum?', a: 'Latin-like filler derived from Cicero’s De Finibus, used in typesetting since the 1500s.' },
        { q: 'Why not use real text?', a: 'Readers stop judging the layout and start reading the content instead.' },
        { q: 'Can I get HTML output?', a: 'Yes, enable HTML to wrap each paragraph in <p> tags.' }
      ]
    },

    /* ---------------- developer ---------------- */
    {
      slug: 'base64-encoder',
      name: 'Base64 Encoder',
      short: 'Encode or decode text, with a URL-safe option.',
      cat: 'developer',
      icon: 'code',
      title: 'Base64 Encoder & Decoder — Text and URLs',
      desc: 'Encode text to Base64 or decode Base64 back to text, with a URL-safe variant for tokens and query strings.',
      lede: 'Base64 turns binary or UTF-8 text into ASCII, which is why it appears in data URLs, email attachments and API tokens. Encode or decode locally; nothing leaves the browser.',
      howto: [
        'Choose encode or decode.',
        'Paste the text or Base64 string.',
        'Copy the result, using URL-safe if needed.'
      ],
      formula: 'Every 3 bytes become 4 Base64 characters; “=” pads the final group.',
      examples: [
        { q: 'Hello', a: 'SGVsbG8=' }
      ],
      faq: [
        { q: 'Is Base64 encryption?', a: 'No. It is encoding, reversible by anyone. Never use it to protect secrets.' },
        { q: 'Why does decoded text look broken?', a: 'The input may not be UTF-8, or may be missing padding. Try adding “=” until the length is a multiple of four.' },
        { q: 'What is URL-safe Base64?', a: 'It replaces + and / with - and _, so the string can go in a URL without escaping.' }
      ]
    },
    {
      slug: 'url-encoder',
      name: 'URL Encoder',
      short: 'Percent-encode or decode URLs and query strings.',
      cat: 'developer',
      icon: 'link',
      title: 'URL Encoder & Decoder — Percent Encoding',
      desc: 'Encode or decode URLs and query strings with percent-encoding, choosing between full-URL and component modes.',
      lede: 'Spaces, ampersands and non-ASCII characters break URLs. Percent-encoding fixes that, but the rules differ for a whole URL and a single parameter value. Pick the mode that matches where the text will be used.',
      howto: [
        'Choose encode or decode.',
        'Select component or full URL mode.',
        'Paste the text and copy the result.'
      ],
      formula: '%20 for a space; encodeURIComponent also escapes / : ? & = +',
      examples: [
        { q: 'a b&c', a: 'a%20b%26c' }
      ],
      faq: [
        { q: 'What is the difference between encodeURI and encodeURIComponent?', a: 'encodeURI keeps URL structure characters such as / and ?; encodeURIComponent escapes them.' },
        { q: 'Why is a space sometimes written as +?', a: 'That is form encoding for application/x-www-form-urlencoded data, common in HTML forms.' },
        { q: 'Does decoding ever fail?', a: 'Yes, if the string contains a stray % or an invalid byte sequence; the tool reports the error.' }
      ]
    },
    {
      slug: 'color-converter',
      name: 'Color Converter',
      short: 'HEX, RGB, HSL and HSV, with contrast checking.',
      cat: 'developer',
      icon: 'palette',
      title: 'Color Converter — HEX, RGB, HSL & Contrast',
      desc: 'Enter a HEX color and read its RGB, HSL and HSV values, or pick from the color picker. Check contrast against black and white.',
      lede: 'Design tools, CSS and brand guidelines each speak a different color format. Enter a hex value, pick a color, and get RGB, HSL, HSV and the contrast ratios you need for accessible text.',
      howto: [
        'Type a hex code or use the color picker.',
        'Read the RGB, HSL and HSV values.',
        'Check the contrast ratios.'
      ],
      formula: 'HSL: hue in degrees, saturation and lightness in percent. Contrast uses WCAG relative luminance.',
      examples: [
        { q: '#1d4ed8', a: 'rgb(29, 78, 216)' }
      ],
      faq: [
        { q: 'What contrast ratio do I need?', a: '4.5:1 for normal text and 3:1 for large text under WCAG AA.' },
        { q: 'Why do HSL and HSV differ?', a: 'HSL models lightness; HSV models brightness. The same color has different numbers in each.' },
        { q: 'Does hex support transparency?', a: 'This tool reads #RGB and #RRGGBB. CSS also allows #RRGGBBAA, but alpha is not handled here.' }
      ]
    },
    {
      slug: 'qr-code-generator',
      name: 'QR Code Generator',
      short: 'Create a QR code for any text or link.',
      cat: 'developer',
      icon: 'qr',
      title: 'QR Code Generator — Text and Link QR Codes',
      desc: 'Generate a QR code for a URL or text, choose the size and error correction, and download a PNG. Everything is generated in your browser.',
      lede: 'A QR code is just encoded text, which means it can be generated locally without sending the payload to a server. Enter a link or text, choose a size and download a PNG at any resolution.',
      howto: [
        'Enter a URL or text.',
        'Choose the size and error correction level.',
        'Download the PNG.'
      ],
      formula: 'QR versions 1–40 hold up to 2,953 bytes; higher error correction makes a denser code.',
      examples: [
        { q: 'https://example.com', a: 'A 25×25 module code at level M' }
      ],
      faq: [
        { q: 'Is the QR code permanent?', a: 'Yes, unless it points to a short link you control. The code itself never expires.' },
        { q: 'What error correction should I use?', a: 'Level M for screens and print; H if the code may be partly covered or printed small.' },
        { q: 'Can I use it commercially?', a: 'Yes. QR codes are an open standard with no license fee.' }
      ]
    },
    {
      slug: 'uuid-generator',
      name: 'UUID Generator',
      short: 'Generate v4 UUIDs in bulk.',
      cat: 'developer',
      icon: 'key',
      title: 'UUID Generator — Random v4 UUIDs',
      desc: 'Generate one or many version 4 UUIDs using the browser’s cryptographic random number generator, with uppercase and no-hyphen options.',
      lede: 'A UUID is a 128-bit identifier with enough randomness that collisions are not a practical concern. Generate one or a batch, in standard, uppercase or compact form.',
      howto: [
        'Set how many UUIDs you need.',
        'Choose case and hyphen options.',
        'Copy or download the list.'
      ],
      formula: 'UUID v4 uses 122 random bits plus a version nibble (4) and variant bits (8, 9, a or b).',
      examples: [
        { q: 'One UUID', a: 'f47ac10b-58cc-4372-a567-0e02b2c3d479' }
      ],
      faq: [
        { q: 'Are these UUIDs really random?', a: 'They use crypto.getRandomValues, a cryptographically secure source, not Math.random.' },
        { q: 'Can two UUIDs collide?', a: 'Not in practice: 122 random bits give about 5.3×10^36 possibilities.' },
        { q: 'What is the difference between v1 and v4?', a: 'v1 encodes time and a MAC address; v4 is purely random and leaks nothing.' }
      ]
    },
    {
      slug: 'password-generator',
      name: 'Password Generator',
      short: 'Strong random passwords with an entropy score.',
      cat: 'developer',
      icon: 'lock',
      title: 'Password Generator — Strong Random Passwords',
      desc: 'Generate strong random passwords with custom length and character sets, excluding ambiguous characters, and see the entropy in bits.',
      lede: 'A good password is long and random, not clever. Choose a length and character set and the generator uses the browser’s cryptographic random source; the entropy figure tells you how hard it is to brute-force.',
      howto: [
        'Set the length.',
        'Choose which character sets to include.',
        'Generate, then copy the password.'
      ],
      formula: 'entropy ≈ length × log2(alphabet size)',
      examples: [
        { q: '16 characters, upper + lower + digits + symbols', a: 'About 103 bits of entropy' }
      ],
      faq: [
        { q: 'How long should a password be?', a: '16 characters or more for important accounts; 12 is a reasonable floor.' },
        { q: 'Do I need symbols?', a: 'Length matters more than symbols. A 20-character passphrase beats a 10-character mix.' },
        { q: 'Is it safe to generate a password here?', a: 'Yes. Generation happens in the browser and nothing is transmitted or stored.' }
      ]
    },

    /* ---------------- image ---------------- */
    {
      slug: 'image-compressor',
      name: 'Image Compressor',
      short: 'Shrink JPG, PNG and WebP without uploading.',
      cat: 'image',
      icon: 'image',
      title: 'Image Compressor — Reduce Size in Your Browser',
      desc: 'Compress JPG, PNG and WebP images locally, adjusting quality, maximum width or a target file size. Images never leave your device.',
      lede: 'Upload limits are usually about file size, not dimensions. This compressor re-encodes in the browser, so you can hit a 200 KB or 2 MB cap without your photos touching a server.',
      howto: [
        'Upload an image.',
        'Set quality, width or a target size.',
        'Download the compressed file.'
      ],
      formula: 'Lower quality and smaller dimensions both reduce size; quality has the bigger effect on JPEG.',
      examples: [
        { q: 'A 4 MB phone photo at quality 0.7 and 1600 px', a: 'About 300–500 KB' }
      ],
      faq: [
        { q: 'Does compressing reduce image quality?', a: 'Yes, lossy formats lose detail. At 70–80% the difference is usually invisible on screen.' },
        { q: 'Why did my PNG get bigger?', a: 'PNG is lossless; re-encoding a photo as PNG often increases size. Use JPEG or WebP for photographs.' },
        { q: 'Are my images uploaded?', a: 'No. The file is read with the File API and processed on a canvas in your browser.' }
      ]
    },
    {
      slug: 'image-resizer',
      name: 'Image Resizer',
      short: 'Resize to exact width and height, keeping the ratio.',
      cat: 'image',
      icon: 'resize',
      title: 'Image Resizer — Change Dimensions in the Browser',
      desc: 'Resize images to an exact width and height, with optional aspect-ratio locking, and download the result in its original format.',
      lede: 'Some forms want 600 px wide, others 1200 px. Resizing locally avoids re-uploading private images to a random site, and the aspect-ratio lock stops faces from stretching.',
      howto: [
        'Upload an image.',
        'Enter a new width or height; the other side follows when the ratio is locked.',
        'Download the resized file.'
      ],
      formula: 'new height = original height × (new width ÷ original width)',
      examples: [
        { q: '3000×2000 at 1500 px wide', a: '1500×1000' }
      ],
      faq: [
        { q: 'Does resizing reduce file size?', a: 'Usually, because fewer pixels are stored, but the encoding settings also matter.' },
        { q: 'What happens if I unlock the ratio?', a: 'The image stretches to exactly the dimensions you enter.' },
        { q: 'Which format is the download?', a: 'JPEG, PNG and WebP stay in their original format. Other types are saved as JPEG.' },
        { q: 'Can I enlarge an image?', a: 'Yes, but upscaling cannot add detail; it only interpolates.' }
      ]
    },
    {
      slug: 'image-converter',
      name: 'Image Converter',
      short: 'JPG, PNG and WebP, converted locally.',
      cat: 'image',
      icon: 'swap',
      title: 'Image Converter — JPG, PNG & WebP',
      desc: 'Convert images between JPEG, PNG and WebP in the browser, with quality control for lossy formats. No upload required.',
      lede: 'WebP is often 25–35% smaller than JPEG at the same quality, and PNG keeps transparency. Convert between formats locally and compare the file sizes before you commit.',
      howto: [
        'Upload an image.',
        'Choose the output format.',
        'Set quality if the format is lossy and download.'
      ],
      formula: 'Canvas re-encodes pixels into the chosen MIME type; WebP and JPEG are lossy, PNG is lossless.',
      examples: [
        { q: 'A 1.2 MB JPEG converted to WebP at 0.8', a: 'About 400–600 KB' }
      ],
      faq: [
        { q: 'Does WebP work everywhere?', a: 'All current browsers support it; older software and some email clients may not.' },
        { q: 'Why did transparency disappear?', a: 'JPEG has no alpha channel. Choose PNG or WebP to keep transparency.' },
        { q: 'Can I convert HEIC from an iPhone?', a: 'Only if your browser can decode HEIC. Safari can; most others cannot without extra software.' }
      ]
    },
    {
      slug: 'passport-photo',
      name: 'Passport Photo Maker',
      short: 'Crop to official US, UK and EU photo sizes.',
      cat: 'image',
      icon: 'id',
      title: 'Passport Photo — US, UK & EU Size Crops',
      desc: 'Crop a photo to official passport and visa sizes for the US, UK, EU, Canada, Australia, India and China at 300 DPI, ready to print or upload.',
      lede: 'Passport photos fail on millimeters, not on looks. Choose the country preset and the tool crops to the exact aspect ratio and pixel dimensions that correspond to 300 DPI, so the print size matches the specification.',
      howto: [
        'Upload a portrait photo.',
        'Choose the country or document size.',
        'Download the cropped JPEG.'
      ],
      formula: 'Pixels = millimeters ÷ 25.4 × 300 DPI. US 2×2 in = 600×600 px.',
      examples: [
        { q: 'US passport, 2×2 in', a: '600×600 px at 300 DPI' }
      ],
      faq: [
        { q: 'Can I use a phone photo?', a: 'Yes, if the face is front-on, evenly lit and against a plain background.' },
        { q: 'What DPI should I use?', a: 'The output pixel dimensions match 300 DPI for the specified print size. Set your printer or print service to 300 DPI when printing.' },
        { q: 'Does this guarantee acceptance?', a: 'No. Rules on expression, background and head size vary; check the official guidance for your document.' }
      ]
    },
    {
      slug: 'favicon-generator',
      name: 'Favicon Generator',
      short: 'PNG icons and a multi-size ICO from one image.',
      cat: 'image',
      icon: 'star',
      title: 'Favicon Generator — PNG and ICO Files',
      desc: 'Turn an image or logo into favicon PNGs at 16, 32, 48 and 180 pixels plus a multi-resolution ICO file, generated locally.',
      lede: 'A favicon needs several sizes: 16 and 32 for browser tabs, 180 for iOS home screens, and an ICO for older Windows shortcuts. Upload one square image and download the set.',
      howto: [
        'Upload a square image, ideally 512×512.',
        'Preview the small sizes.',
        'Download the PNGs and ICO.'
      ],
      formula: 'Each size is rendered from the source with high-quality downscaling; the ICO packs 16, 32 and 48 px.',
      examples: [
        { q: 'A 512×512 logo', a: '16, 32, 48 and 180 px PNGs plus favicon.ico' }
      ],
      faq: [
        { q: 'Does the image need to be square?', a: 'It is center-cropped if not; a square source gives the best result.' },
        { q: 'What is an ICO file?', a: 'A container holding several bitmap sizes, used by Windows and older browsers.' },
        { q: 'Where do the files go?', a: 'Site root: favicon.ico, plus the PNGs referenced by <link rel="icon">.' }
      ]
    },
    {
      slug: 'pdf-merge',
      name: 'PDF Merge',
      short: 'Combine several PDFs into one, locally.',
      cat: 'image',
      icon: 'file',
      title: 'PDF Merge — Combine PDF Files in Your Browser',
      desc: 'Merge multiple PDF files into a single document, reorder them, and download. Files are processed in the browser with pdf-lib and never uploaded.',
      lede: 'Merging PDFs usually means uploading confidential documents to a stranger’s server. This tool uses pdf-lib in the browser, so contracts and statements stay on your device.',
      howto: [
        'Select two or more PDFs.',
        'Reorder them with the arrows.',
        'Merge and download.'
      ],
      formula: 'Pages are copied in file order into a new document; bookmarks and forms are not preserved.',
      examples: [
        { q: 'Three invoices', a: 'One PDF with all pages in order' }
      ],
      faq: [
        { q: 'Are my files uploaded?', a: 'No. The merge runs entirely in the browser using JavaScript.' },
        { q: 'Is there a size limit?', a: 'Only your device’s memory. Very large files may be slow on phones.' },
        { q: 'Are bookmarks kept?', a: 'No. Page content is copied; interactive forms and bookmarks are dropped.' }
      ]
    }
  ]
};
