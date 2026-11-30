/* Site content. Single source of truth for pages, navigation and SEO copy. */
module.exports = {
  site: {
    name: '114tools',
    domain: 'https://114446.xyz',
    contact: 'voncing@gmail.com',
    tagline: 'Free online tools that run in your browser',
    description: 'Fifty-four free online tools for math, unit conversion, dates, text, code, security and images. Everything runs locally in your browser — no uploads, no sign-up.',
    updated: '2026-11-29' // update when visible copy changes; used by sitemap and JSON-LD
  },

  categories: [
    {
      slug: 'calculators', name: 'Calculators',
      blurb: 'Everyday math: percentages, body mass, tips, pay, interest, area, tax, loans and grades.',
      desc: 'Free calculators for percentages, BMI, tips, hourly pay, compound interest, square footage, sales tax, mortgage payments, GPA and unit prices. No sign-up.',
      intro: [
        'These calculators cover the sums that come up every week: a discount, a tip, a body mass index, a pay comparison, a savings projection, the area of a room, the sales tax on a purchase, a monthly mortgage payment, a GPA, a unit price comparison or the words on a cheque. Each one takes a small number of inputs and shows the formula it used, so the result can be checked by hand.',
        'Everything runs in JavaScript on your device. Nothing is sent to a server, there is no account and no usage limit, and each page can be bookmarked with its inputs in the URL.'
      ]
    },
    {
      slug: 'converters', name: 'Unit Converters',
      blurb: 'Length, weight, temperature, area, speed, cooking, fuel economy, file sizes, Roman numerals and Morse code.',
      desc: 'Convert length, weight, temperature, area, speed, cooking volumes, fuel economy, file sizes, Roman numerals and Morse code, with a full table for every input.',
      intro: [
        'Unit conversion is mostly multiplication, except when it is not: temperature needs an offset, US and UK cooking volumes differ, and a US short ton is not the same as a UK long ton. These converters use the exact legal definitions and show every supported unit at once, so you can compare instead of converting twice.',
        'The tables are generated in the browser from a single base unit per category, which keeps the ratios consistent across every pair of units.'
      ]
    },
    {
      slug: 'datetime', name: 'Date & Time',
      blurb: 'Age, date differences, timesheets, timestamps, countdowns, time zones, weekday and week-number lookups and zodiac signs.',
      desc: 'Calculate exact ages, date gaps, timesheet hours, Unix timestamps, countdowns, world-clock conversions, week numbers and zodiac signs, with DST handled.',
      intro: [
        'Dates are the category where naive arithmetic fails most often: months have different lengths, leap years appear every four years, and daylight saving moves an hour twice a year. These tools work with real calendar dates and time zone rules rather than assuming 30-day months or a fixed offset. Alongside the converters you also get weekday, day-of-year and week-number lookups, plus the zodiac sign for any date.',
        'All calculations happen locally. Time zone offsets come from the browser’s own IANA database, so they stay correct for past and future dates without a server lookup.'
      ]
    },
    {
      slug: 'text', name: 'Text Tools',
      blurb: 'Count, convert, clean, sort, diff and generate text without pasting it into an ad farm.',
      desc: 'Count words and characters, change case, remove duplicate lines, sort lists, diff two texts and generate placeholder text — all without sending your text anywhere.',
      intro: [
        'Text utilities are the tools people reach for with drafts, keyword lists and exported data, which makes them the worst place to paste something confidential into an ad-supported site. These run entirely in the page: the text never leaves the browser.',
        'The counters report words, characters, sentences, UTF-8 bytes and the limits that matter for meta descriptions, posts and SMS. The cleanup tools keep the original order unless you ask otherwise.'
      ]
    },
    {
      slug: 'developer', name: 'Developer Tools',
      blurb: 'Base64, URL encoding, colors, QR codes, UUIDs, passwords, hashing, JWT, contrast and base conversion.',
      desc: 'Encode Base64 and URLs, convert colors and number bases, generate QR codes, UUIDs and passwords, hash text with SHA, and decode JWTs — all locally in your browser.',
      intro: [
        'Small developer utilities should not require an account, an API key or a round trip to someone else’s server. Encoding a token, hashing a string, decoding a JWT, checking a contrast ratio, generating a UUID or making a QR code are all operations a browser can do offline.',
        'Random values here come from crypto.getRandomValues rather than Math.random, and the QR and color tools use the same libraries and formulas you would run locally.'
      ]
    },
    {
      slug: 'image', name: 'Image & Files',
      blurb: 'Compress, resize, convert and crop images, work out aspect ratios, and merge PDFs — all on your device.',
      desc: 'Compress, resize, convert and crop images, calculate aspect ratios, build favicons and merge PDFs on your own device. Files are processed locally and never uploaded.',
      intro: [
        'Image and PDF tools usually ask you to upload the file first, which means a passport photo or a signed contract sits on a stranger’s disk. Everything on this page is processed with the Canvas API and pdf-lib inside the browser tab. Aspect ratios are pure arithmetic, so they need no file at all.',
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
      lede: 'Percentages turn up in discounts, tips, interest and grades — including the discount calculator question "what is 20% off?". This calculator covers the five questions people actually ask, so you pick the one that matches your problem.',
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
      title: 'BMI Calculator — Metric & Imperial',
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
      title: 'Compound Interest Calculator',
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

    {
      slug: 'sales-tax-calculator',
      name: 'Sales Tax Calculator',
      short: 'US state and Canadian provincial sales tax, before or after tax.',
      cat: 'calculators',
      icon: 'receipt',
      title: 'Sales Tax Calculator — US States & Canada',
      desc: 'Add US state or Canadian provincial sales tax to a price, or work back from a tax-inclusive total. Combined state/county rates for the US, GST/HST/PST for Canada.',
      lede: 'Sales tax in North America is a patchwork: US rates combine state and county, Canadian provinces use GST, HST or PST, and Quebec layers two taxes. Pick your state or province and the calculator applies the combined rate — or reverse it when you only have the final price.',
      howto: [
        'Pick a US state or a Canadian province.',
        'Enter the price before tax, or the total after tax.',
        'Read the tax amount, the rate used and the taxable base.'
      ],
      formula: 'total = price × (1 + rate)  ·  price = total ÷ (1 + rate)',
      examples: [
        { q: '$120 in California (7.25%)', a: '$8.70 tax, $128.70 total' },
        { q: '$100 in Ontario (13% HST)', a: '$13 tax, $113 total' }
      ],
      faq: [
        { q: 'Why is the US rate different from the listed state rate?', a: 'US totals usually combine state and local (county/city) rates. The combined rate is what you actually pay.' },
        { q: 'What do GST, HST and PST mean in Canada?', a: 'GST is the federal 5% tax. HST combines GST with provincial tax (Ontario 13%, Nova Scotia 14%, other Maritimes 15%). PST is a separate provincial tax added on top of GST in Quebec, BC and Saskatchewan.' },
        { q: 'Can I reverse a tax-inclusive price?', a: 'Yes — switch to “total known” mode and the calculator divides by (1 + rate) to recover the pre-tax amount.' }
      ]
    },
    {
      slug: 'loan-calculator',
      name: 'Loan & Mortgage Calculator',
      short: 'Monthly payment, total interest and an amortization schedule.',
      cat: 'calculators',
      icon: 'coins',
      title: 'Loan & Mortgage Payment Calculator',
      desc: 'Monthly payment, total interest and a year-by-year amortization schedule for a fixed-rate loan or mortgage, with principal versus interest shown.',
      lede: 'A monthly payment is easy to quote and hard to compare, because interest, term and down payment all move it. Enter the amount, rate and term and you get the payment, the total you repay, and a schedule that shows how much of each payment is principal versus interest.',
      howto: [
        'Enter the loan amount, annual rate and term in years.',
        'Optionally add a down payment and extra monthly principal.',
        'Read the payment, total interest and the amortization table.'
      ],
      formula: 'M = P × i ÷ (1 − (1 + i)^(−n)), where i = monthly rate and n = number of months',
      examples: [
        { q: '$300,000 at 6.5% for 30 years', a: '$1,896 a month, $382,633 total interest' }
      ],
      faq: [
        { q: 'Why is the first payment mostly interest?', a: 'Interest is charged on the outstanding balance. Early in the loan the balance is nearly the full amount, so most of each payment covers interest.' },
        { q: 'Does an extra payment shorten the term?', a: 'Yes. Paying $200 extra a month on a 30-year loan can cut years off the term and tens of thousands off the interest.' },
        { q: 'Are these numbers including taxes and insurance?', a: 'No. This is principal and interest only; lenders quote P&I plus taxes, insurance and PMI separately.' }
      ]
    },
    {
      slug: 'gpa-calculator',
      name: 'GPA Calculator',
      short: 'Grade point average from letter grades and credits.',
      cat: 'calculators',
      icon: 'star',
      title: 'GPA Calculator — Weighted & Unweighted',
      desc: 'Calculate a grade point average from letter grades and credit hours, weighted or unweighted, on the standard 4.0 scale, with a running tally you can keep updating.',
      lede: 'A GPA is a credit-weighted average of letter grades. Enter each course with its grade and credits and the calculator does the weighting — unweighted keeps every course at 4.0 scale, weighted adds a point for honours and AP courses.',
      howto: [
        'Enter each course grade, credit hours and whether it is weighted.',
        'Add or remove rows as your term changes.',
        'Read the GPA on both the weighted and unweighted scales.'
      ],
      formula: 'GPA = Σ(grade points × credits) ÷ Σ(credits)',
      examples: [
        { q: 'A (4.0) × 3 credits + B+ (3.3) × 4 credits', a: 'GPA 3.63' }
      ],
      faq: [
        { q: 'What is the difference between weighted and unweighted GPA?', a: 'Unweighted caps every grade at 4.0. Weighted adds roughly one point per honours/AP course, so an A in AP Chemistry can count as 5.0.' },
        { q: 'How are plus and minus graded?', a: 'Commonly A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0, and so on. Some schools use slightly different tables.' },
        { q: 'Do pass/fail courses count?', a: 'Usually not toward GPA — they count toward credits and progress only.' }
      ]
    },
    {
      slug: 'number-to-words',
      name: 'Number to Words',
      short: '1234.56 → One thousand two hundred thirty-four and 56/100.',
      cat: 'calculators',
      icon: 'type',
      title: 'Number to Words — Cheque Amounts',
      desc: 'Convert a number into English words the way banks write them on cheques, with the fraction written as “and 56/100” for legal-style amounts.',
      lede: 'Cheques need the amount in words because numbers can be altered and words cannot. Enter the figure and you get the legal-style wording, including the “and XX/100” cents fraction used on US and Canadian cheques.',
      howto: [
        'Enter the amount, including cents.',
        'Read the amount in words, cheque-style.',
        'Copy it straight onto the cheque or invoice.'
      ],
      formula: 'Ones, tens and hundreds are grouped; cents are written as a fraction over 100.',
      examples: [
        { q: '1234.56', a: 'One thousand two hundred thirty-four and 56/100' },
        { q: '1000000', a: 'One million' }
      ],
      faq: [
        { q: 'Why write cents as a fraction?', a: '“And 56/100” is the legal wording on US and Canadian cheques; it removes any ambiguity about the amount.' },
        { q: 'Does it handle negative amounts?', a: 'Yes — negatives are written as “Negative …” or “Minus …” so the sign survives the translation.' },
        { q: 'How large a number does it handle?', a: 'Up to the trillions and beyond, with proper grouping into thousands, millions and billions.' }
      ]
    },
    {
      slug: 'unit-price-calculator',
      name: 'Unit Price Calculator',
      short: 'Price per ounce, litre or item — which size is actually cheaper?',
      cat: 'calculators',
      icon: 'scale',
      title: 'Unit Price Calculator — Compare Package Sizes',
      desc: 'Compare the price per ounce, litre, kilogram or item across two packages, so a bigger box is only a bargain when its unit price actually is lower.',
      lede: 'Supermarket sizes are engineered to make unit comparison hard. Enter two packages — price, quantity and unit — and the calculator puts both on the same per-unit footing, including the savings if you switch.',
      howto: [
        'Enter the price and quantity of each package.',
        'Pick the unit you want to compare in.',
        'Read both unit prices and the difference.'
      ],
      formula: 'unit price = price ÷ quantity',
      examples: [
        { q: '500 ml for $2.50 vs 1 L for $4.20', a: '$5.00/L vs $4.20/L — the 1 L bottle is cheaper' }
      ],
      faq: [
        { q: 'Should I compare per ounce or per 100 ml?', a: 'Either works as long as both packages use the same unit. Per 100 ml or per litre is common in Canada; per ounce in the US.' },
        { q: 'Does a bigger package always cost less per unit?', a: 'No — stores use size to hide price increases. Always check the unit price.' },
        { q: 'What about items sold per item rather than weight?', a: 'Pick “per item” as the unit and the calculator compares price per single unit.' }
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
      title: 'Temperature Converter — °C, °F, K & °R',
      desc: 'Convert temperatures between Celsius, Fahrenheit, Kelvin and Rankine instantly. Each result shows the formula used, so the math can be checked by hand.',
      lede: 'Convert Celsius to Fahrenheit (°C to °F), Fahrenheit to Celsius, or any of Celsius, Fahrenheit, Kelvin and Rankine to the rest. Enter a value in any scale and the other three update, with the formula shown so you can check the result.',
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
      title: 'Area Converter — Sq Meters, Feet & Acres',
      desc: 'Convert between square meters, square feet, square yards, acres, hectares, square miles and square kilometers instantly, with every formula shown.',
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
      desc: 'Convert between kilometers per hour, miles per hour, meters per second, feet per second and knots. Every result shows the formula it used.',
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
      lede: 'Convert cups to tablespoons, ml to cups, fluid ounces to milliliters and more. Recipe volumes are the most inconsistent units in the kitchen: a US cup is not a UK cup, so pick the system the recipe uses and convert once.',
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

    {
      slug: 'fuel-economy-converter',
      name: 'Fuel Economy Converter',
      short: 'mpg ↔ L/100km ↔ km/L, plus the cost of a trip.',
      cat: 'converters',
      icon: 'gauge',
      title: 'Fuel Economy Converter — MPG & L/100km',
      desc: 'Convert between US mpg, UK mpg, L/100km and km/L, then work out the fuel cost for a trip at today’s price per litre or gallon.',
      lede: 'The US measures fuel economy in miles per gallon, Canada in litres per 100 km, and the UK in its own larger gallon. This converter moves between all four and adds a trip-cost estimate, so a vehicle listing from across the border can be compared honestly.',
      howto: [
        'Enter the economy figure, choosing its unit.',
        'Enter the trip distance and the fuel price.',
        'Read every other unit plus the estimated fuel cost.'
      ],
      formula: 'L/100km = 235.214583 ÷ mpg (US)  ·  km/L = 100 ÷ (L/100km)',
      examples: [
        { q: '30 US mpg', a: '7.84 L/100km (12.75 km/L)' }
      ],
      faq: [
        { q: 'Why is UK mpg different from US mpg?', a: 'A UK gallon is 4.546 L, a US gallon 3.785 L. The same car returns about 20% more UK mpg than US mpg.' },
        { q: 'Is higher mpg better, or lower L/100km?', a: 'Higher mpg and km/L are better; lower L/100km is better. The units move in opposite directions.' },
        { q: 'How accurate is the trip cost?', a: 'It assumes constant fuel economy. Real-world figures on short trips can be 20–30% worse than the listed rating.' }
      ]
    },
    {
      slug: 'file-size-converter',
      name: 'File Size Converter',
      short: 'KB, MB, GB, TB — binary or decimal, both spelled out.',
      cat: 'converters',
      icon: 'file',
      title: 'File Size Converter — KB, MB & GB',
      desc: 'Convert between bytes, KB, MB, GB and TB using either the binary (1024) or decimal (1000) convention, so a “500 MB” download is never mistaken for a 500 MiB one.',
      lede: 'Convert MB to GB, bytes to MB, or any unit in both 1000-based decimal and 1024-based binary spelling. Drive makers use GB, operating systems often report GiB — this converter shows both so the mismatch is easy to explain.',
      howto: [
        'Enter the size.',
        'Pick the convention you are reading (1000 or 1024).',
        'Read every other unit in both conventions.'
      ],
      formula: 'decimal: 1 kB = 1000 B  ·  binary: 1 KiB = 1024 B',
      examples: [
        { q: '1 GB', a: '1,000,000,000 B decimal · 1,073,741,824 B binary (0.93 GiB)' }
      ],
      faq: [
        { q: 'Why does my 500 GB drive show 465 GB?', a: 'The drive is 500 GB decimal; Windows reports 1024-based GiB, which is about 465.' },
        { q: 'What do kB, KiB and KB mean?', a: 'kB is strictly 1000 bytes; KiB is 1024. In practice Windows labels 1024-based sizes as “KB”, which causes the confusion.' },
        { q: 'Which convention does my phone use?', a: 'iOS reports decimal sizes; Android varies by maker. When in doubt, compare in bytes.' }
      ]
    },
    {
      slug: 'roman-numeral-converter',
      name: 'Roman Numeral Converter',
      short: '1987 → MCMLXXXVII and back.',
      cat: 'converters',
      icon: 'hash',
      title: 'Roman Numeral Converter — To & From',
      desc: 'Convert integers to Roman numerals and Roman numerals back to integers, with the subtractive rules (IV, IX, XL, XC, CD, CM) validated.',
      lede: 'Roman numerals survive on clocks, credits and building cornerstones. This converter handles the subtractive notation correctly — IV is 4, not IIII — and validates malformed input rather than guessing.',
      howto: [
        'Enter a number for numerals, or a numeral for a number.',
        'Read the conversion in the other direction.',
        'Malformed numerals are flagged, not guessed.'
      ],
      formula: 'Values add left to right; a smaller value before a larger one subtracts (IV = 5 − 1).',
      examples: [
        { q: '1987', a: 'MCMLXXXVII' },
        { q: 'MCMXCIV', a: '1994' }
      ],
      faq: [
        { q: 'Why is 4 written IV and not IIII?', a: 'Subtractive notation keeps numerals short; IIII appears only on clock faces, a traditional exception.' },
        { q: 'What is the largest number it handles?', a: '3999 — MMMCMXCIX. Larger values needed vinculum notation, which is no longer in common use.' },
        { q: 'Does it accept lowercase?', a: 'Yes, and mixed case; numerals are case-insensitive.' }
      ]
    },
    {
      slug: 'morse-code-translator',
      name: 'Morse Code Translator',
      short: 'Text ↔ Morse, with letters separated by spaces.',
      cat: 'converters',
      icon: 'list',
      title: 'Morse Code Translator — Text & Morse',
      desc: 'Translate text to Morse code and Morse code back to text, with letters separated by spaces and words by slashes, using the ITU standard alphabet.',
      lede: 'Morse still appears in aviation, amateur radio and the occasional tattoo. This translator uses the ITU alphabet, separates letters with spaces and words with “/”, and handles accented letters through their plain equivalents.',
      howto: [
        'Type text for Morse, or Morse for text.',
        'Letters are space-separated; words use “/”.',
        'Read the translation in the other direction.'
      ],
      formula: 'Each letter maps to a dot/dash sequence; letters are separated by a single space.',
      examples: [
        { q: 'SOS', a: '... --- ...' },
        { q: 'HELLO WORLD', a: '.... . .-.. .-.. --- / .-- --- .-. .-.. -..' }
      ],
      faq: [
        { q: 'Why does my Morse come out run together?', a: 'Letters must be separated by a space; without it the decoder cannot tell where one letter ends.' },
        { q: 'Is there an SOS distress pattern?', a: 'Yes — three short, three long, three short: ... --- ...' },
        { q: 'What about numbers and punctuation?', a: 'Numbers have their own codes; common punctuation is covered, accented letters fall back to their plain form.' }
      ]
    },

    /* ---------------- datetime ---------------- */
    {
      slug: 'age-calculator',
      name: 'Age Calculator',
      short: 'Exact age in years, months and days, plus next birthday.',
      cat: 'datetime',
      icon: 'cake',
      title: 'Age Calculator — Years, Months & Days',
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
      title: 'Unix Timestamp Converter — Epoch to Date',
      desc: 'Convert Unix timestamps to readable dates and back, in local time and UTC, with seconds and milliseconds supported. See the formula behind each result.',
      lede: 'Convert a Unix timestamp (epoch time) to a readable date, or a date back to epoch seconds, in local time and UTC. Logs, APIs and databases use Unix time; humans do not — paste either form and get the other, plus ISO 8601.',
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

    {
      slug: 'date-details',
      name: 'Date Details',
      short: 'Weekday, day of year, week number and days remaining.',
      cat: 'datetime',
      icon: 'calendar',
      title: 'Date Details — Weekday, Day of Year & Week Number',
      desc: 'Look up the weekday, day of the year, ISO week number and days remaining in the year for any date, including leap-year handling.',
      lede: 'A date carries more than its calendar position: it sits on a weekday, a day-of-year count and an ISO week. This tool unpacks all of it, which matters for deadlines, fiscal calendars and “day 312 of 365” style planning.',
      howto: [
        'Pick or type a date.',
        'Read the weekday, day of year and week number.',
        'Check days remaining in the year, leap years included.'
      ],
      formula: 'Day of year counts from 1 January; ISO week starts on Monday and week 1 contains the year’s first Thursday.',
      examples: [
        { q: '29 November 2026', a: 'Sunday, day 333, week 48' }
      ],
      faq: [
        { q: 'Why is the ISO week number different from the calendar week?', a: 'ISO weeks start on Monday and week 1 is the week containing the year’s first Thursday, so late December can belong to week 1 of the next year.' },
        { q: 'How many days are in 2028?', a: '366 — 2028 is a leap year because it divides by 4 and is not a century year.' },
        { q: 'What is day 0?', a: 'There is none: day of year starts at 1 on 1 January.' }
      ]
    },
    {
      slug: 'zodiac-sign-calculator',
      name: 'Zodiac Sign Calculator',
      short: 'The sun sign for any birth date.',
      cat: 'datetime',
      icon: 'star',
      title: 'Zodiac Sign Calculator — Sun Sign by Date',
      desc: 'Find the Western zodiac sun sign for any birth date, including the exact cusp dates when the sign changes, plus a table of all twelve signs and their date ranges.',
      lede: 'The sun sign is fixed by the birth date alone: the sun sits in each sign for roughly a month, changing on the same four dates every year. Enter a date and you get the sign, its date range and the element and quality traditionally attached to it.',
      howto: [
        'Enter the birth date.',
        'Read the sun sign and its exact date range.',
        'Compare against the full twelve-sign table.'
      ],
      formula: 'Sign boundaries fall on roughly the same Gregorian dates every year (±1 day).',
      examples: [
        { q: '14 February', a: 'Aquarius (20 Jan – 18 Feb)' }
      ],
      faq: [
        { q: 'Why do cusp dates shift by a day?', a: 'The sun crosses the boundary on a slightly different Gregorian date each year, so cusp tables list approximate ranges.' },
        { q: 'Is the sun sign the whole horoscope?', a: 'No — astrologers also use the moon, rising sign and planet positions. The sun sign is the headline.' },
        { q: 'Do zodiac signs match the actual constellations?', a: 'No. The signs are seasonal 30° slices; precession has drifted the constellations out of alignment since the system was fixed.' }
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
      title: 'Case Converter — Title, camelCase & More',
      desc: 'Convert text between uppercase, lowercase, title case, sentence case, camelCase, snake_case and kebab-case instantly, with a live preview as you type.',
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
      title: 'Remove Duplicate Lines — Text Deduplicator',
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
      desc: 'Generate lorem ipsum placeholder text by paragraph, sentence or word count, with optional HTML paragraph tags. Handy for mockups and design drafts.',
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

    {
      slug: 'text-diff',
      name: 'Text Diff',
      short: 'Line-by-line differences between two texts.',
      cat: 'text',
      icon: 'edit',
      title: 'Text Diff — Compare Two Texts',
      desc: 'Compare two texts line by line, see added, removed and changed lines in a colour-coded table, and copy the changed lines only.',
      lede: 'Compare two texts line by line — a diff checker that runs entirely in the page. Paste the old and new text and you get a table marking what was added, removed or kept.',
      howto: [
        'Paste the original text and the revised text.',
        'Read the diff table: added, removed and unchanged lines.',
        'Copy the changed lines if that is all you need.'
      ],
      formula: 'Lines are aligned greedily; unmatched lines show as removed (old) or added (new).',
      examples: [
        { q: '“Hello world” vs “Hello there”', a: '1 line removed, 1 line added' }
      ],
      faq: [
        { q: 'Why do small edits show as remove + add pairs?', a: 'Line-based diff cannot split a line, so a one-word change is a removed line and an added line.' },
        { q: 'Is my text uploaded?', a: 'No. The comparison runs in your browser; nothing is sent anywhere.' },
        { q: 'Does it handle very large texts?', a: 'Yes, up to memory limits; a few thousand lines is instant.' }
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
      desc: 'Encode text to Base64 or decode Base64 back to text, with a URL-safe variant for tokens and query strings. Runs entirely in your browser.',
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
      desc: 'Encode or decode URLs and query strings with percent-encoding, choosing between full-URL and component modes. No upload, no signup.',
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
      lede: 'Design tools, CSS and brand guidelines each speak a different color format. Convert hex to RGB, RGB to hex, or pick a color and get HSL, HSV and the contrast ratios you need for accessible text.',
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

    {
      slug: 'hash-generator',
      name: 'Hash Generator',
      short: 'SHA-1, SHA-256, SHA-384 and SHA-512 digests, via WebCrypto.',
      cat: 'developer',
      icon: 'hash',
      title: 'Hash Generator — SHA Digests in Your Browser',
      desc: 'Generate SHA-1, SHA-256, SHA-384 or SHA-512 hashes of any text using the browser’s native WebCrypto API, with hex and base64 output.',
      lede: 'Hashing should never require an account or an API key. This tool uses the same WebCrypto primitives any local script would, so a password never leaves the tab and the digest is computed where you typed it.',
      howto: [
        'Type or paste the text to hash.',
        'Pick the algorithm and the output format.',
        'Read the digest and copy it.'
      ],
      formula: 'SHA-2 family: the digest is a one-way, fixed-length fingerprint of the input.',
      examples: [
        { q: 'SHA-256 of “hello”', a: '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824' }
      ],
      faq: [
        { q: 'Is SHA-1 safe to use?', a: 'No longer for security purposes — collisions are practical. Use SHA-256 or stronger for anything security-sensitive.' },
        { q: 'Can a hash be reversed?', a: 'No. Hashes are one-way; the only way back is brute-forcing candidate inputs.' },
        { q: 'Why do hashes of the same text match everywhere?', a: 'Standardized algorithms are deterministic: the same input always produces the same digest.' }
      ]
    },
    {
      slug: 'jwt-decoder',
      name: 'JWT Decoder',
      short: 'Decode a JSON Web Token’s header and payload.',
      cat: 'developer',
      icon: 'code',
      title: 'JWT Decoder — Header & Payload',
      desc: 'Paste a JSON Web Token and read its header and payload decoded, with expiry claims checked and base64url errors flagged.',
      lede: 'A JWT is three base64url segments: header, payload and signature. Only the first two are decodable without the secret; this tool decodes them, shows the claims as readable JSON and flags expired tokens.',
      howto: [
        'Paste the token, signature included.',
        'Read the decoded header and payload.',
        'Check the exp claim against the current time.'
      ],
      formula: 'JWT = base64url(header) . base64url(payload) . base64url(signature)',
      examples: [
        { q: 'A token with exp 1764720000', a: 'Decoded claims plus “expires 2025-12-02” status' }
      ],
      faq: [
        { q: 'Can this forge or verify signatures?', a: 'No — decoding is read-only. Verification needs the secret or public key and is deliberately not attempted here.' },
        { q: 'Why is my token flagged expired?', a: 'The exp claim is a Unix timestamp in seconds; the tool compares it with the current time when present.' },
        { q: 'Is pasting a token safe?', a: 'Yes — decoding happens locally, but avoid pasting live bearer tokens into any public page out of habit.' }
      ]
    },
    {
      slug: 'color-contrast-checker',
      name: 'Color Contrast Checker',
      short: 'WCAG AA/AAA pass or fail for any two colors.',
      cat: 'developer',
      icon: 'search',
      title: 'Color Contrast Checker — WCAG AA & AAA',
      desc: 'Enter foreground and background colors and check them against WCAG AA and AAA contrast requirements, with the ratio and the failing threshold spelled out.',
      lede: 'WCAG requires 4.5:1 contrast for body text and 3:1 for large text. This checker computes the ratio from your two colors, judges AA and AAA, and says which threshold failed so the fix is obvious.',
      howto: [
        'Enter the foreground and background colors.',
        'Pick the text size you are checking.',
        'Read the ratio and the AA/AAA verdicts.'
      ],
      formula: 'ratio = (L1 + 0.05) ÷ (L2 + 0.05), with L the WCAG relative luminance.',
      examples: [
        { q: '#777 on #fff', a: '4.48:1 — fails AA for body text by 0.02' }
      ],
      faq: [
        { q: 'What counts as large text?', a: 'WCAG large text is 18pt (24px) regular or 14pt (18.66px) bold — the 3:1 threshold applies there.' },
        { q: 'Why is my dark-on-dark pair failing?', a: 'Low luminance difference means low ratio; darken one side or lighten the other until the ratio passes.' },
        { q: 'Does AA mean accessible?', a: 'AA is a floor, not a guarantee — non-text contrast, focus states and motor accessibility matter too.' }
      ]
    },
    {
      slug: 'number-base-converter',
      name: 'Number Base Converter',
      short: 'Binary, octal, decimal, hex — and any base 2–36.',
      cat: 'developer',
      icon: 'code',
      title: 'Number Base Converter — Any Base 2–36',
      desc: 'Convert integers between binary, octal, decimal, hexadecimal and any custom base from 2 to 36, with signed and unsigned interpretation for hex.',
      lede: 'Convert binary to decimal, hex to decimal, decimal to binary — or between any base from 2 to 36 at once. The converter shows every common base side by side and flags malformed input.',
      howto: [
        'Enter the number in its own base.',
        'Read every other base, plus signed hex if wanted.',
        'Malformed digits are flagged, not truncated.'
      ],
      formula: 'value = Σ(digit × base^position), digits 0–9 then A–Z.',
      examples: [
        { q: '255', a: '11111111₂ · 377₈ · FF₁₆' }
      ],
      faq: [
        { q: 'Why is 0x10 equal to 16?', a: 'Hexadecimal is base 16: 1×16 + 0 = 16.' },
        { q: 'What is the largest base supported?', a: '36 — digits 0–9 then A–Z; beyond that needs custom alphabets.' },
        { q: 'Why does 0b and 0x appear in some languages?', a: 'Those prefixes mark the base for the parser: 0b binary, 0o octal, 0x hex.' }
      ]
    },
    {
      slug: 'password-strength-checker',
      name: 'Password Strength Checker',
      short: 'Entropy estimate and crack-time guess, locally.',
      cat: 'developer',
      icon: 'lock',
      title: 'Password Strength Checker — Entropy & Crack Time',
      desc: 'Estimate password strength from length and character classes with an entropy model, guessing online and offline attack speeds. The password never leaves your device.',
      lede: 'Strength is entropy, not a coloured bar: length multiplies the keyspace, each character class widens it. This checker estimates bits of entropy from the classes present and translates them into realistic crack-time guesses.',
      howto: [
        'Type the password — it stays in the page.',
        'Read the entropy estimate and guess times.',
        'See which classes are missing and would raise it.'
      ],
      formula: 'entropy ≈ length × log₂(keyspace); keyspace grows with each class present.',
      examples: [
        { q: 'Tr0ub4dor&3', a: '~72 bits by brute force — but it is a famous example word, so dictionary attacks guess it far faster' }
      ],
      faq: [
        { q: 'Why is a long passphrase stronger than a short odd symbol?', a: 'Length multiplies the keyspace by ~6.6 per word for English passphrases; a single symbol adds under 5 bits.' },
        { q: 'Does this store my password?', a: 'No. The estimate is computed in the page and the value is never sent or persisted.' },
        { q: 'What are realistic attack speeds?', a: 'Online attempts throttled to ~100/s; offline GPU rigs reach ~10¹¹/s, which is why 40+ bits is the practical floor.' }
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
      title: 'Image Resizer — Resize Photos & Images',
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
      desc: 'Convert images between JPEG, PNG and WebP in the browser, with quality control for lossy formats. Files are never uploaded — everything runs locally.',
      lede: 'Convert JPG to PNG, PNG to JPG or either to WebP, all locally in your browser. WebP is often 25–35% smaller than JPEG at the same quality, and PNG keeps transparency — compare the file sizes before you commit.',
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
      slug: 'aspect-ratio-calculator',
      name: 'Aspect Ratio Calculator',
      short: '16:9, 4:3, 1:1 — match any frame to any size.',
      cat: 'image',
      icon: 'resize',
      title: 'Aspect Ratio Calculator — Resize to Any Ratio',
      desc: 'Calculate the aspect ratio of any dimensions, then scale to a target ratio or a target width/height while keeping proportions, with presets for video and print.',
      lede: 'Aspect ratio is width ÷ height reduced to its simplest form: 1920×1080 is 16:9, not 2:1. This calculator reduces any dimensions to their ratio, scales to a target ratio, and lists the common presets — video, print and social — so resizing never distorts.',
      howto: [
        'Enter the original width and height.',
        'Pick a preset ratio or enter your own.',
        'Read the scaled dimensions and the crop option.'
      ],
      formula: 'ratio = gcd-reduced (width : height); scaled = target × (width ÷ height).',
      examples: [
        { q: '1920 × 1080', a: '16:9 — fits 4:3 only by cropping' }
      ],
      faq: [
        { q: 'What is the difference between resize and crop?', a: 'Resize scales the whole frame (letterboxing if ratios differ); crop fills the target by cutting the overflow. Both are shown.' },
        { q: 'Why does 1920×1080 equal 16:9?', a: 'Both divide by 120: 1920÷120 = 16, 1080÷120 = 9.' },
        { q: 'Which ratio is Instagram’s square?', a: '1:1 — 1080×1080. Stories are 9:16 (1080×1920).' }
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
