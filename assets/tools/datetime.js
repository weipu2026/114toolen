/* Date and time tools. */
(function (root) {
  'use strict';
  var T = root.TOOLS || (root.TOOLS = {});
  function A() { return root.App; }

  function addMonths(d, n) {
    var y = d.getFullYear(), m = d.getMonth() + n, day = d.getDate();
    var last = new Date(y, m + 1, 0).getDate();
    var out = new Date(y, m, Math.min(day, last));
    out.setHours(0, 0, 0, 0);
    return out;
  }

  /* Calendar difference. Month arithmetic always runs from the ORIGINAL date so a
     29-Feb start never drifts to the 28th permanently: 29 Feb 2000 → 28 Feb 2024
     counts as 23y 11m 30d (the 24th anniversary is 29 Feb 2024), and on 29 Feb
     itself the age is exactly 24 years. */
  function ymd(a, b) {
    if (b < a) { var t = a; a = b; b = t; }
    var total = (b.getFullYear() - a.getFullYear()) * 12;
    while (addMonths(a, total) > b) total--;
    while (addMonths(a, total + 1) <= b) total++;
    var cur = addMonths(a, total);
    var d = Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) -
      Date.UTC(cur.getFullYear(), cur.getMonth(), cur.getDate())) / 86400000);
    return { y: Math.floor(total / 12), m: total % 12, d: d };
  }

  /* Next birthday, with 29 Feb observed on 28 Feb in non-leap years. The clamp
     is applied when the candidate is built, so a Feb-29 birthday on 1 March of a
     non-leap year correctly rolls to next year's 28 Feb instead of landing in
     the past. */
  function nextBirthday(dob, from) {
    var day = dob.getDate();
    function inYear(y) {
      var last = new Date(y, dob.getMonth() + 1, 0).getDate();
      return new Date(y, dob.getMonth(), Math.min(day, last));
    }
    var y = from.getFullYear();
    var cand = inYear(y);
    var f = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    if (cand < f) cand = inYear(y + 1);
    return cand;
  }

  function plural(n, word) {
    return Number(n).toLocaleString('en-US') + ' ' + word + (n === 1 ? '' : 's');
  }

  T['age-calculator'] = {
    fields: [
      { name: 'dob', type: 'date', label: 'Date of birth', value: '1990-05-14' },
      { name: 'asof', type: 'date', label: 'Age at date', value: A() ? A().today() : '2026-11-29' }
    ],
    compute: function (v) {
      var a = A();
      var dob = a.parseDate(v.dob), asof = a.parseDate(v.asof);
      if (!dob || !asof) return { note: { text: 'Enter both dates.', warn: true } };
      if (dob > asof) return { note: { text: 'The date of birth must be before the age-at date.', warn: true } };
      var p = ymd(dob, asof);
      var totalDays = a.dayDiff(dob, asof);
      var nb = nextBirthday(dob, asof);
      var daysToBirthday = a.dayDiff(asof, nb);
      return {
        primary: [{
          label: 'Age',
          value: plural(p.y, 'year') + ', ' + plural(p.m, 'month') + ', ' + plural(p.d, 'day'),
          sub: 'As of ' + asof.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
        }],
        rows: [
          { label: 'Total days', value: a.int(totalDays) },
          { label: 'Total weeks', value: plural(Math.floor(totalDays / 7), 'week') + ', ' + plural(totalDays % 7, 'day') },
          { label: 'Total hours', value: a.int(totalDays * 24) },
          { label: 'Next birthday', value: nb.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + (daysToBirthday === 0 ? ' (today)' : ' (in ' + plural(daysToBirthday, 'day') + ')') }
        ]
      };
    }
  };

  var now = new Date();
  var in30 = new Date(now.getTime() + 30 * 86400000);

  T['date-difference'] = {
    fields: [
      { name: 'start', type: 'date', label: 'Start date', value: A() ? A().today() : '2026-11-29', half: true },
      { name: 'end', type: 'date', label: 'End date', value: A() ? A().dateStr(in30) : '2026-12-29', half: true },
      { name: 'inclusive', type: 'checkbox', label: 'Include the end date (count both days)', value: false }
    ],
    compute: function (v) {
      var a = A();
      var s = a.parseDate(v.start), e = a.parseDate(v.end);
      if (!s || !e) return { note: { text: 'Enter both dates.', warn: true } };
      var sign = e >= s ? 1 : -1;
      var from = sign > 0 ? s : e, to = sign > 0 ? e : s;
      var days = a.dayDiff(from, to) + (v.inclusive ? 1 : 0);
      var months = ymd(from, to);
      var business = 0;
      for (var d = new Date(from); v.inclusive ? d <= to : d < to; d.setDate(d.getDate() + 1)) {
        var wd = d.getDay();
        if (wd !== 0 && wd !== 6) business++;
      }
      return {
        primary: [{ label: 'Days between the dates', value: a.int(days), sub: sign < 0 ? 'The end date is before the start date.' : (v.inclusive ? 'End date included.' : 'End date excluded.') }],
        rows: [
          { label: 'Weeks', value: plural(Math.floor(days / 7), 'week') + ', ' + plural(days % 7, 'day') },
          { label: 'Calendar breakdown', value: plural(months.y, 'year') + ', ' + plural(months.m, 'month') + ', ' + plural(months.d, 'day') },
          { label: 'Weekdays (Mon–Fri)', value: a.int(business) },
          { label: 'Weekend days', value: a.int(days - business) },
          { label: 'Hours', value: a.int(days * 24) }
        ],
        note: { text: 'Public holidays are not excluded. Business days count Monday to Friday only.' }
      };
    }
  };

  T['time-card'] = {
    fields: [
      { name: 'start', type: 'time', label: 'Start time', value: '09:00', half: true },
      { name: 'end', type: 'time', label: 'End time', value: '17:30', half: true },
      { name: 'brk', type: 'number', label: 'Unpaid break (minutes)', value: 30, step: 5, min: 0, half: true },
      { name: 'days', type: 'number', label: 'Days worked at this pattern', value: 5, step: 1, min: 1, half: true },
      { name: 'rate', type: 'number', label: 'Hourly rate ($)', value: 20, step: '0.01', min: 0 }
    ],
    compute: function (v) {
      var a = A();
      function mins(t) {
        var p = String(t || '').split(':');
        if (p.length < 2) return NaN;
        return (+p[0]) * 60 + (+p[1]);
      }
      var s = mins(v.start), e = mins(v.end);
      if (!isFinite(s) || !isFinite(e)) return { note: { text: 'Enter both times.', warn: true } };
      if (e < s) e += 24 * 60; // overnight shift
      var perDay = (e - s - v.brk) / 60;
      if (perDay < 0) return { note: { text: 'The break is longer than the shift.', warn: true } };
      var total = perDay * v.days;
      var totalMin = Math.round(total * 60);
      var hh = Math.floor(totalMin / 60), mm = totalMin % 60;
      return {
        primary: [{ label: 'Total hours', value: a.fmt(total, 2) + ' h', sub: hh + ' h ' + mm + ' min · ' + a.fmt(perDay, 2) + ' h per day' }],
        rows: [
          { label: 'Gross pay', value: a.money(total * v.rate) },
          { label: 'Hours per day (decimal)', value: a.fmt(perDay, 2) },
          { label: 'Minutes per day', value: a.int(perDay * 60) + ' min' },
          { label: 'Overtime (over 40 h)', value: total > 40 ? a.fmt(total - 40, 2) + ' h' : 'None' }
        ],
        note: { text: 'Straight time only. Overtime multipliers and holiday rules vary by country.' }
      };
    }
  };

  /* ---------- timestamp (custom) ---------- */

  T['timestamp-converter'] = {
    custom: function (host, api) {
      var wrap = api.el('div', 'stack');
      var nowBox = api.el('div', 'result-main');
      nowBox.innerHTML = '<div class="k">Current Unix time</div><div class="v" id="ts-now">—</div><div class="s" id="ts-now-iso">—</div>';
      wrap.appendChild(nowBox);

      var form = api.el('form', 'tool-form');
      form.noValidate = true;
      form.addEventListener('submit', function (e) { e.preventDefault(); });

      var f1 = api.el('div', 'field');
      f1.innerHTML = '<label for="ts-in">Unix timestamp or date</label><input id="ts-in" type="text" value="' + Math.floor(Date.now() / 1000) + '">';
      var f2 = api.el('div', 'field');
      f2.innerHTML = '<label for="ts-unit">Input unit</label><select id="ts-unit"><option value="s">Seconds</option><option value="ms">Milliseconds</option></select>';
      var row = api.el('div', 'row');
      row.appendChild(f1); row.appendChild(f2);
      form.appendChild(row);

      var btnRow = api.el('div');
      btnRow.style.display = 'flex'; btnRow.style.gap = '10px';
      var useNow = api.el('button', 'btn btn-ghost btn-sm');
      useNow.type = 'button'; useNow.textContent = 'Use current time';
      btnRow.appendChild(useNow);
      form.appendChild(btnRow);

      var out = api.el('div', 'results');
      host.appendChild(form);
      host.appendChild(out);

      var input = f1.querySelector('input'), unit = f2.querySelector('select');

      function pad(n) { return n < 10 ? '0' + n : '' + n; }

      function parseInput(raw) {
        if (/^-?\d+(\.\d+)?$/.test(raw)) {
          var n = parseFloat(raw);
          return new Date(unit.value === 's' ? n * 1000 : n);
        }
        // A bare YYYY-MM-DD is a calendar date, so read it as local midnight
        // rather than the UTC midnight that Date.parse assumes.
        var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
        if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
        return new Date(raw);
      }

      function relative(seconds) {
        var s = Math.abs(Math.round(seconds));
        var t = s < 60 ? s + ' s' : s < 3600 ? Math.round(s / 60) + ' min'
          : s < 86400 ? Math.round(s / 3600) + ' h' : s < 604800 ? Math.round(s / 86400) + ' d'
          : s < 2592000 ? Math.round(s / 604800) + ' wk' : s < 31536000 ? Math.round(s / 2592000) + ' mo'
          : Math.round(s / 31536000) + ' y';
        return seconds < 0 ? t + ' ago' : 'in ' + t;
      }

      function render() {
        var raw = input.value.trim();
        var d = parseInput(raw);
        if (isNaN(d.getTime())) {
          out.innerHTML = '<p class="note warn">Could not read that value. Use digits for a Unix timestamp, or a date like 2026-11-29 10:30.</p>';
          return;
        }
        var local = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
        var utc = d.toISOString().slice(0, 19).replace('T', ' ') + ' UTC';
        var rel = Math.abs(d.getTime() - Date.now()) < 60000 ? 'just now' : relative((d.getTime() - Date.now()) / 1000);
        api.renderResults(out, {
          primary: [{ label: 'Unix timestamp', value: String(Math.floor(d.getTime() / 1000)), sub: 'Milliseconds: ' + d.getTime() }],
          rows: [
            { label: 'ISO 8601 (UTC)', value: d.toISOString() },
            { label: 'Local time', value: local },
            { label: 'UTC', value: utc },
            { label: 'Relative to now', value: rel }
          ]
        });
      }

      useNow.addEventListener('click', function () {
        unit.value = 's';
        input.value = String(Math.floor(Date.now() / 1000));
        render();
      });
      input.addEventListener('input', render);
      unit.addEventListener('change', render);

      function tick() {
        var t = Date.now();
        var el = document.getElementById('ts-now');
        var iso = document.getElementById('ts-now-iso');
        if (el) el.textContent = Math.floor(t / 1000);
        if (iso) iso.textContent = new Date(t).toISOString();
      }
      tick();
      setInterval(tick, 1000);
      render();
    }
  };

  /* ---------- countdown (custom) ---------- */

  T['countdown'] = {
    custom: function (host, api) {
      var form = api.el('form', 'tool-form');
      form.noValidate = true;
      form.addEventListener('submit', function (e) { e.preventDefault(); });
      form.innerHTML =
        '<div class="row">' +
        '<div class="field"><label for="cd-date">Target date</label><input id="cd-date" type="date" value="2026-12-25"></div>' +
        '<div class="field"><label for="cd-time">Time</label><input id="cd-time" type="time" value="00:00"></div>' +
        '</div>' +
        '<div class="field"><label for="cd-label">Label (optional)</label><input id="cd-label" type="text" placeholder="Christmas Day"></div>';

      var box = api.el('div', 'result-main');
      box.style.textAlign = 'center';
      box.innerHTML = '<div class="k" id="cd-name">Countdown</div><div class="v" id="cd-main">—</div><div class="s" id="cd-sub"></div>';
      var units = api.el('div', 'result-list');
      units.style.gridTemplateColumns = 'repeat(4, 1fr)';
      units.style.display = 'grid';
      units.innerHTML = ['Days', 'Hours', 'Minutes', 'Seconds'].map(function (u, i) {
        return '<div style="text-align:center;border:0"><div style="font-size:26px;font-weight:650;font-variant-numeric:tabular-nums" id="cd-u' + i + '">0</div><div class="k">' + u + '</div></div>';
      }).join('');

      host.appendChild(form);
      host.appendChild(box);
      host.appendChild(units);

      var dateEl = document.getElementById('cd-date');
      var timeEl = document.getElementById('cd-time');
      var labelEl = document.getElementById('cd-label');

      var params = new URLSearchParams(location.search);
      (function () {
        var n = new Date(), y = n.getFullYear();
        var cand = new Date(y, 11, 25);
        if (cand < new Date(y, n.getMonth(), n.getDate())) cand = new Date(y + 1, 11, 25);
        dateEl.value = api.dateStr(cand);
      })();
      if (params.get('d')) dateEl.value = params.get('d');
      if (params.get('t')) timeEl.value = params.get('t');
      if (params.get('n')) labelEl.value = params.get('n');

      function target() {
        var d = api.parseDate(dateEl.value);
        if (!d) return null;
        var p = (timeEl.value || '00:00').split(':');
        d.setHours(+p[0] || 0, +p[1] || 0, 0, 0);
        return d;
      }

      function tick() {
        var t = target();
        if (!t) { document.getElementById('cd-main').textContent = 'Pick a date'; return; }
        var diff = t.getTime() - Date.now();
        var main = document.getElementById('cd-main');
        var sub = document.getElementById('cd-sub');
        var name = document.getElementById('cd-name');
        name.textContent = labelEl.value || 'Countdown';
        if (diff <= 0) {
          main.textContent = 'Time’s up';
          sub.textContent = t.toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short' });
          ['0', '0', '0', '0'].forEach(function (v, i) { document.getElementById('cd-u' + i).textContent = v; });
          return;
        }
        var s = Math.floor(diff / 1000);
        var d = Math.floor(s / 86400);
        var h = Math.floor((s % 86400) / 3600);
        var m = Math.floor((s % 3600) / 60);
        var sec = s % 60;
        document.getElementById('cd-u0').textContent = d;
        document.getElementById('cd-u1').textContent = h;
        document.getElementById('cd-u2').textContent = m;
        document.getElementById('cd-u3').textContent = sec;
        main.textContent = d + (d === 1 ? ' day' : ' days') + ', ' + h + ' h';
        sub.textContent = 'Until ' + t.toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short' });
      }

      function sync() {
        var qs = '?d=' + encodeURIComponent(dateEl.value) + '&t=' + encodeURIComponent(timeEl.value) +
          (labelEl.value ? '&n=' + encodeURIComponent(labelEl.value) : '');
        try { history.replaceState(null, '', location.pathname + qs); } catch (e) {}
      }

      [dateEl, timeEl, labelEl].forEach(function (el) {
        el.addEventListener('input', function () { tick(); sync(); });
      });
      tick();
      setInterval(tick, 1000);
    }
  };

  /* ---------- time zone ---------- */

  var ZONES = [
    ['Etc/UTC', 'UTC'],
    ['America/Los_Angeles', 'Los Angeles'],
    ['America/Chicago', 'Chicago'],
    ['America/New_York', 'New York'],
    ['America/Toronto', 'Toronto'],
    ['America/Vancouver', 'Vancouver'],
    ['America/Sao_Paulo', 'São Paulo'],
    ['Europe/London', 'London'],
    ['Europe/Paris', 'Paris'],
    ['Europe/Berlin', 'Berlin'],
    ['Europe/Moscow', 'Moscow'],
    ['Asia/Dubai', 'Dubai'],
    ['Asia/Kolkata', 'Mumbai / Delhi'],
    ['Asia/Singapore', 'Singapore'],
    ['Asia/Hong_Kong', 'Hong Kong'],
    ['Asia/Tokyo', 'Tokyo'],
    ['Australia/Sydney', 'Sydney']
  ];

  function zonedToUtc(y, mo, d, h, mi, tz) {
    function offset(ms) {
      var dtf = new Intl.DateTimeFormat('en-US', {
        timeZone: tz, hour12: false,
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
      var parts = dtf.formatToParts(new Date(ms)).reduce(function (acc, p) { acc[p.type] = p.value; return acc; }, {});
      var asUTC = Date.UTC(+parts.year, +parts.month - 1, +parts.day, (+parts.hour) % 24, +parts.minute, +parts.second);
      return asUTC - ms;
    }
    var guess = Date.UTC(y, mo - 1, d, h, mi);
    var off = offset(guess);
    var utc = guess - off;
    var off2 = offset(utc);
    if (off2 !== off) {
      // Ambiguous or nonexistent local time during a DST transition.
      // Try the other offset and pick whichever round-trips correctly.
      var utc2 = guess - off2;
      var off3 = offset(utc2);
      if (off3 === off2) utc = utc2;
    }
    return utc;
  }

  function checkDstGap(utc, y, mo, d, h, mi, tz) {
    // Returns a warning string if the local time does not exist or is ambiguous.
    // `utc` is the result of zonedToUtc for the given local time.
    function offset(ms) {
      var dtf = new Intl.DateTimeFormat('en-US', {
        timeZone: tz, hour12: false,
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
      var parts = dtf.formatToParts(new Date(ms)).reduce(function (acc, p) { acc[p.type] = p.value; return acc; }, {});
      var asUTC = Date.UTC(+parts.year, +parts.month - 1, +parts.day, (+parts.hour) % 24, +parts.minute, +parts.second);
      return asUTC - ms;
    }
    function localParts(ms) {
      var fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: tz, hour12: false,
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit'
      });
      return fmt.formatToParts(new Date(ms)).reduce(function (acc, p) { acc[p.type] = p.value; return acc; }, {});
    }
    function matches(ms) {
      var p = localParts(ms);
      return ((+p.hour) % 24 === h && +p.minute === mi);
    }
    // Check if the chosen UTC round-trips to the same local time.
    if (!matches(utc)) {
      return 'This local time does not exist — clocks jumped forward during the daylight saving transition. The tool used the standard interpretation (the time as if the offset had not changed).';
    }
    // Check if a different offset also produces the same local time (fall back ambiguity).
    var off = offset(utc);
    var off2 = offset(utc + 3600000);
    if (off2 !== off) {
      var utc2 = Date.UTC(y, mo - 1, d, h, mi) - off2;
      if (matches(utc2)) {
        return 'This local time is ambiguous during the daylight saving transition. The tool picked one of the two possible UTC values.';
      }
    }
    return null;
  }

  T['time-zone-converter'] = {
    fields: [
      { name: 'date', type: 'date', label: 'Date', value: A() ? A().today() : '2026-11-29' },
      { name: 'time', type: 'time', label: 'Time', value: '09:00', half: true },
      {
        name: 'from', type: 'select', label: 'From time zone', value: 'Europe/London', half: true,
        options: ZONES.map(function (z) { return { value: z[0], label: z[1] }; })
      }
    ],
    compute: function (v) {
      var a = A();
      var d = a.parseDate(v.date);
      if (!d) return { note: { text: 'Pick a date.', warn: true } };
      var tp = (v.time || '00:00').split(':');
      var utc = zonedToUtc(d.getFullYear(), d.getMonth() + 1, d.getDate(), +tp[0] || 0, +tp[1] || 0, v.from);
      var dstWarn = checkDstGap(utc, d.getFullYear(), d.getMonth() + 1, d.getDate(), +tp[0] || 0, +tp[1] || 0, v.from);
      var rows = ZONES.map(function (z) {
        var fmt = new Intl.DateTimeFormat('en-GB', {
          timeZone: z[0], weekday: 'short', day: '2-digit', month: 'short',
          hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
        });
        var off = new Intl.DateTimeFormat('en-GB', { timeZone: z[0], timeZoneName: 'shortOffset' })
          .formatToParts(new Date(utc)).filter(function (p) { return p.type === 'timeZoneName'; })[0];
        return [z[1], fmt.format(new Date(utc)).replace(',', ''), off ? off.value : ''];
      });
      return {
        primary: [{
          label: 'Same moment in UTC',
          value: new Date(utc).toISOString().slice(0, 19).replace('T', ' ') + ' UTC'
        }],
        table: { head: ['City', 'Local time', 'Offset'], rows: rows },
        note: dstWarn ? { text: dstWarn, warn: true } : { text: 'Offsets include daylight saving for the chosen date.' }
      };
    }
  };

  /* ---- date details ---- */
  var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function isoWeek(d) {
    // Returns [weekNumber, isoYear]; the ISO year can differ from the
    // calendar year for late-December and early-January dates.
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    var dow = (t.getUTCDay() + 6) % 7; // Monday = 0
    t.setUTCDate(t.getUTCDate() - dow); // Monday of this week
    var thisMonday = t.getTime();
    t.setUTCDate(t.getUTCDate() + 3); // Thursday of this week
    var isoYear = t.getUTCFullYear();
    t = new Date(Date.UTC(isoYear, 0, 1));
    if (t.getUTCDay() !== 4) t.setUTCDate(1 + ((4 - t.getUTCDay()) + 7) % 7);
    t.setUTCDate(t.getUTCDate() - 3); // Monday of ISO week 1
    var week = Math.round((thisMonday - t.getTime()) / 604800000) + 1;
    return [week, isoYear];
  }
  T['date-details'] = {
    fields: [
      { name: 'date', type: 'date', label: 'Date', value: A() ? A().today() : '2026-11-29' }
    ],
    compute: function (v) {
      var a = A();
      var d = a.parseDate(v.date);
      if (!d) return { note: { text: 'Pick a date.', warn: true } };
      var start = new Date(d.getFullYear(), 0, 1);
      var doy = Math.floor((d - start) / 86400000) + 1;
      var end = new Date(d.getFullYear(), 11, 31);
      var daysInYear = (d.getFullYear() % 4 === 0 && d.getFullYear() % 100 !== 0) || d.getFullYear() % 400 === 0 ? 366 : 365;
      var weekAndYear = isoWeek(d);
      var week = weekAndYear[0], weekYear = weekAndYear[1];
      return {
        primary: [{
          label: a.dateStr(d),
          value: WEEKDAYS[d.getDay()],
          sub: 'Day ' + doy + ' of ' + daysInYear + ' · ISO week ' + week
        }],
        rows: [
          { label: 'Day of year', value: doy + ' of ' + daysInYear },
          { label: 'ISO week number', value: 'Week ' + week + ' of ' + (weekYear === d.getFullYear() ? d.getFullYear() : weekYear + ' (ISO year)') },
          { label: 'Weekday', value: WEEKDAYS[d.getDay()] },
          { label: 'Days remaining in the year', value: (daysInYear - doy) + ' days' },
          { label: 'Quarter', value: 'Q' + (Math.floor(d.getMonth() / 3) + 1) },
          { label: 'Leap year', value: daysInYear === 366 ? 'Yes — ' + d.getFullYear() + ' has 366 days' : 'No — ' + d.getFullYear() + ' has 365 days' }
        ],
        note: { text: 'ISO weeks start on Monday; week 1 is the week containing the year’s first Thursday, so late December can fall in week 1 of the next year.' }
      };
    }
  };

  /* ---- zodiac ---- */
  var SIGNS = [
    ['Capricorn', 'Dec 22 – Jan 19', 'earth'], ['Aquarius', 'Jan 20 – Feb 18', 'air'],
    ['Pisces', 'Feb 19 – Mar 20', 'water'], ['Aries', 'Mar 21 – Apr 19', 'fire'],
    ['Taurus', 'Apr 20 – May 20', 'earth'], ['Gemini', 'May 21 – Jun 20', 'air'],
    ['Cancer', 'Jun 21 – Jul 22', 'water'], ['Leo', 'Jul 23 – Aug 22', 'fire'],
    ['Virgo', 'Aug 23 – Sep 22', 'earth'], ['Libra', 'Sep 23 – Oct 22', 'air'],
    ['Scorpio', 'Oct 23 – Nov 21', 'water'], ['Sagittarius', 'Nov 22 – Dec 21', 'fire']
  ];
  function signOf(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    if ((m === 12 && day >= 22) || (m === 1 && day <= 19)) return 0;
    if ((m === 1 && day >= 20) || (m === 2 && day <= 18)) return 1;
    if ((m === 2 && day >= 19) || (m === 3 && day <= 20)) return 2;
    if ((m === 3 && day >= 21) || (m === 4 && day <= 19)) return 3;
    if ((m === 4 && day >= 20) || (m === 5 && day <= 20)) return 4;
    if ((m === 5 && day >= 21) || (m === 6 && day <= 20)) return 5;
    if ((m === 6 && day >= 21) || (m === 7 && day <= 22)) return 6;
    if ((m === 7 && day >= 23) || (m === 8 && day <= 22)) return 7;
    if ((m === 8 && day >= 23) || (m === 9 && day <= 22)) return 8;
    if ((m === 9 && day >= 23) || (m === 10 && day <= 22)) return 9;
    if ((m === 10 && day >= 23) || (m === 11 && day <= 21)) return 10;
    return 11;
  }
  T['zodiac-sign-calculator'] = {
    fields: [
      { name: 'date', type: 'date', label: 'Birth date', value: A() ? A().today() : '2026-11-29' }
    ],
    compute: function (v) {
      var a = A();
      var d = a.parseDate(v.date);
      if (!d) return { note: { text: 'Pick a date.', warn: true } };
      var i = signOf(d);
      var rows = SIGNS.map(function (s, idx) {
        return [s[0], s[1], s[2] + (idx === i ? '  ← your sign' : '')];
      });
      return {
        primary: [{
          label: a.dateStr(d) + ' is',
          value: SIGNS[i][0],
          sub: SIGNS[i][1] + ' · ' + SIGNS[i][2] + ' sign'
        }],
        table: { head: ['Sign', 'Date range', 'Element'], rows: rows },
        note: { text: 'Sun-sign boundaries shift by about a day year to year; cusp dates are approximate.' }
      };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
