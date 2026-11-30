/* Text tools. */
(function (root) {
  'use strict';
  var T = root.TOOLS || (root.TOOLS = {});
  function A() { return root.App; }

  var SIMPLE_LIMITS = [
    ['Meta title', 60],
    ['Meta description', 160],
    ['Instagram caption', 2200],
    ['LinkedIn post', 3000],
    ['YouTube title', 100]
  ];

  function countWords(text) {
    var t = text.trim();
    return t ? t.split(/\s+/).length : 0;
  }
  function codePoints(text) { return Array.from(text).length; }

  /* X/Twitter weighted character counting: URLs are 23 chars, most
     emojis and supplementary-plane chars count as 2, everything else is 1. */
  function xWeighted(text) {
    var re = /(https?:\/\/[^\s]+)|([\uD800-\uDBFF][\uDC00-\uDFFF])|([☀-➿])|([️])|([‍])|([ἀ0-ᾯF])/g;
    var count = 0, m;
    var last = 0;
    while ((m = re.exec(text)) !== null) {
      count += (text.slice(last, m.index).length);
      last = m.index + m[0].length;
      count += m[1] ? 23 : 2; // URL or emoji/supplementary
    }
    count += text.length - last;
    return count;
  }

  /* SMS: GSM-7 allows 160 chars per segment; UCS-2 (Unicode) allows 70.
     If any char is outside GSM-7, the whole message uses UCS-2. */
  var GSM7 = /^[@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ!"#¤%&'()*+,\-./0-9:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà]*$/;
  function smsSegments(text) {
    var isGsm = GSM7.test(text);
    var limit = isGsm ? 160 : 70;
    var len = codePoints(text);
    var segs = Math.ceil(len / limit);
    return { limit: limit, segments: segs, isGsm: isGsm };
  }

  T['word-counter'] = {
    fields: [
      { name: 'text', type: 'textarea', label: 'Your text', rows: 10, placeholder: 'Paste or type here…', value: '' }
    ],
    compute: function (v) {
      var a = A();
      var t = v.text || '';
      var words = countWords(t);
      var chars = codePoints(t);
      var noSpaces = codePoints(t.replace(/\s/g, ''));
      var sentences = (t.match(/[^.!?]+[.!?]+/g) || []).length || (words ? 1 : 0);
      var paragraphs = t.split(/\n\s*\n/).filter(function (p) { return p.trim(); }).length;
      var readMin = words / 200;
      var speakMin = words / 130;
      var xCount = xWeighted(t);
      var sms = smsSegments(t);
      var limits = [].concat(
        [['X (Twitter) post', 280, xCount]],
        SIMPLE_LIMITS.map(function (l) {
          var left = l[1] - chars;
          return [l[0], a.int(l[1]), left >= 0 ? a.int(left) + ' left' : a.int(Math.abs(left)) + ' over'];
        }),
        [['SMS (single)', sms.isGsm ? 160 : 70, sms.segments]]
      ).map(function (l) {
        var limit = l[1], used = l[2];
        if (l[0] === 'X (Twitter) post') {
          var left = 280 - used;
          return [l[0], '280 (weighted)', left >= 0 ? a.int(left) + ' left' : a.int(Math.abs(left)) + ' over'];
        }
        if (l[0] === 'SMS (single)') {
          var left2 = limit - used;
          return [l[0], limit + ' (' + (sms.isGsm ? 'GSM-7' : 'UCS-2') + ')', left2 >= 0 ? a.int(Math.max(0, left2)) + ' left' : a.int(Math.abs(left2)) + ' over'];
        }
        return l;
      });
      return {
        primary: [{ label: 'Words', value: a.int(words), sub: a.int(chars) + ' characters · ' + a.int(paragraphs) + ' paragraphs' }],
        rows: [
          { label: 'Characters (with spaces)', value: a.int(chars) },
          { label: 'Characters (no spaces)', value: a.int(noSpaces) },
          { label: 'Sentences', value: a.int(sentences) },
          { label: 'Lines', value: a.int(t ? t.split(/\n/).length : 0) },
          { label: 'Reading time', value: words ? (readMin < 1 ? Math.max(1, Math.round(readMin * 60)) + ' sec' : a.fmt(readMin, 1) + ' min') : '—' },
          { label: 'Speaking time', value: words ? (speakMin < 1 ? Math.max(1, Math.round(speakMin * 60)) + ' sec' : a.fmt(speakMin, 1) + ' min') : '—' }
        ],
        table: { head: ['Platform limit', 'Limit', 'Remaining'], rows: limits, numeric: [1, 2] },
        note: { text: 'Reading time assumes 200 words per minute; speaking assumes 130.' }
      };
    }
  };

  var MINOR = /^(a|an|and|as|at|but|by|en|for|if|in|nor|of|on|or|per|the|to|v|via|vs)$/i;

  function titleCase(s) {
    var parts = s.split(/(\s+)/);
    var total = parts.filter(function (p) { return p && !/^\s+$/.test(p); }).length;
    var seen = 0;
    return parts.map(function (w) {
      if (!w || /^\s+$/.test(w)) return w;
      seen++;
      // Keep existing acronyms and initialisms (USA, API, iOS-style) intact.
      if (w.length > 1 && /^[A-Z0-9&.]+$/.test(w) && /[A-Z]/.test(w)) return w;
      var lower = w.toLowerCase();
      var isEdge = seen === 1 || seen === total;
      if (!isEdge && MINOR.test(lower)) return lower;
      return lower.replace(/^[\p{L}]/u, function (c) { return c.toUpperCase(); });
    }).join('');
  }

  function wordsOf(s) {
    return s.replace(/[^\p{L}\p{N}\s_-]/gu, ' ').split(/[\s_-]+/).filter(Boolean);
  }

  T['case-converter'] = {
    fields: [
      { name: 'text', type: 'textarea', label: 'Your text', rows: 8, placeholder: 'Paste text here…' },
      {
        name: 'mode', type: 'select', label: 'Convert to', value: 'title',
        options: [
          { value: 'title', label: 'Title Case' },
          { value: 'sentence', label: 'Sentence case' },
          { value: 'upper', label: 'UPPERCASE' },
          { value: 'lower', label: 'lowercase' },
          { value: 'camel', label: 'camelCase' },
          { value: 'pascal', label: 'PascalCase' },
          { value: 'snake', label: 'snake_case' },
          { value: 'kebab', label: 'kebab-case' },
          { value: 'constant', label: 'CONSTANT_CASE' }
        ]
      }
    ],
    compute: function (v) {
      var t = v.text || '';
      var out = t;
      var w = wordsOf(t);
      if (v.mode === 'upper') out = t.toUpperCase();
      else if (v.mode === 'lower') out = t.toLowerCase();
      else if (v.mode === 'title') out = titleCase(t);
      else if (v.mode === 'sentence') {
        out = t.toLowerCase().replace(/\bi\b/g, 'I')
          .replace(/(^\s*\p{L}|[.!?]\s+\p{L}|\n\s*\p{L})/gu, function (m) { return m.toUpperCase(); });
      } else if (v.mode === 'camel') {
        out = w.map(function (x, i) {
          x = x.toLowerCase();
          return i === 0 ? x : x.charAt(0).toUpperCase() + x.slice(1);
        }).join('');
      } else if (v.mode === 'pascal') {
        out = w.map(function (x) { x = x.toLowerCase(); return x.charAt(0).toUpperCase() + x.slice(1); }).join('');
      } else if (v.mode === 'snake') out = w.map(function (x) { return x.toLowerCase(); }).join('_');
      else if (v.mode === 'kebab') out = w.map(function (x) { return x.toLowerCase(); }).join('-');
      else if (v.mode === 'constant') out = w.map(function (x) { return x.toUpperCase(); }).join('_');
      return {
        output: { label: 'Converted text', value: out },
        note: t ? undefined : { text: 'Paste some text to convert it.' }
      };
    }
  };

  T['character-counter'] = {
    fields: [
      { name: 'text', type: 'textarea', label: 'Your text', rows: 8, placeholder: 'Paste text here…' }
    ],
    compute: function (v) {
      var a = A();
      var t = v.text || '';
      var chars = codePoints(t);
      var noSpaces = codePoints(t.replace(/\s/g, ''));
      var bytes = new TextEncoder().encode(t).length;
      var xCount = xWeighted(t);
      var sms = smsSegments(t);
      var rows = [].concat(
        [['X (Twitter) post', '280 (weighted)', (280 - xCount >= 0 ? a.int(280 - xCount) + ' left' : a.int(xCount - 280) + ' over')]],
        SIMPLE_LIMITS.map(function (l) {
          var left = l[1] - chars;
          return [l[0], a.int(l[1]), left >= 0 ? left + ' left' : Math.abs(left) + ' over'];
        }),
        [['SMS (single)', sms.isGsm ? 160 : 70 + ' (' + (sms.isGsm ? 'GSM-7' : 'UCS-2') + ')', (sms.isGsm ? 160 : 70) - sms.segments >= 0 ? a.int(Math.max(0, (sms.isGsm ? 160 : 70) - sms.segments)) + ' left' : a.int(sms.segments - (sms.isGsm ? 160 : 70)) + ' over']]
      );
      return {
        primary: [{ label: 'Characters', value: a.int(chars), sub: a.int(noSpaces) + ' without spaces · ' + a.int(bytes) + ' bytes (UTF-8)' }],
        rows: [
          { label: 'Characters (no spaces)', value: a.int(noSpaces) },
          { label: 'UTF-8 bytes', value: a.int(bytes) },
          { label: 'Words', value: a.int(countWords(t)) },
          { label: 'Lines', value: a.int(t ? t.split(/\n/).length : 0) }
        ],
        table: { head: ['Platform limit', 'Limit', 'Remaining'], rows: rows, numeric: [1, 2] }
      };
    }
  };

  T['remove-duplicate-lines'] = {
    fields: [
      { name: 'text', type: 'textarea', label: 'One item per line', rows: 10, placeholder: 'apple\nbanana\napple' },
      { name: 'trim', type: 'checkbox', label: 'Trim leading and trailing spaces', value: true, half: true },
      { name: 'case', type: 'checkbox', label: 'Ignore case', value: false, half: true },
      { name: 'keep', type: 'select', label: 'Keep', value: 'first', options: [{ value: 'first', label: 'First occurrence' }, { value: 'last', label: 'Last occurrence' }] }
    ],
    compute: function (v) {
      var a = A();
      var lines = (v.text || '').split(/\r?\n/);
      var map = new Map();
      lines.forEach(function (line, i) {
        var key = v.trim ? line.trim() : line;
        if (v.case) key = key.toLowerCase();
        if (!map.has(key)) map.set(key, { line: line, i: i });
        else if (v.keep === 'last') map.set(key, { line: line, i: i });
      });
      var kept = Array.from(map.values()).sort(function (x, y) { return x.i - y.i; }).map(function (o) { return v.trim ? o.line.trim() : o.line; });
      var removed = lines.length - kept.length;
      return {
        primary: [{ label: 'Unique lines', value: a.int(kept.length), sub: a.int(removed) + ' duplicate' + (removed === 1 ? '' : 's') + ' removed' }],
        output: { label: 'Deduplicated list', value: kept.join('\n') }
      };
    }
  };

  T['sort-lines'] = {
    fields: [
      { name: 'text', type: 'textarea', label: 'One item per line', rows: 10, placeholder: '10\n9\n100' },
      {
        name: 'type', type: 'select', label: 'Sort by', value: 'text',
        options: [{ value: 'text', label: 'Text (A–Z)' }, { value: 'number', label: 'Number' }, { value: 'length', label: 'Line length' }]
      },
      {
        name: 'order', type: 'select', label: 'Order', value: 'asc',
        options: [{ value: 'asc', label: 'Ascending' }, { value: 'desc', label: 'Descending' }, { value: 'random', label: 'Random shuffle' }]
      },
      { name: 'dedupe', type: 'checkbox', label: 'Remove duplicates', value: false }
    ],
    compute: function (v) {
      var a = A();
      var lines = (v.text || '').split(/\r?\n/).filter(function (l) { return l.length > 0; });
      if (v.dedupe) lines = Array.from(new Set(lines));
      var out = lines.slice();
      var cmp;
      if (v.type === 'number') {
        var isNum = function (s) { return s !== '' && isFinite(parseFloat(s)); };
        cmp = function (x, y) {
          var nx = parseFloat(x), ny = parseFloat(y);
          if (isNum(x) && isNum(y)) return nx - ny;
          if (isNum(x)) return -1;
          if (isNum(y)) return 1;
          return x < y ? -1 : x > y ? 1 : 0;
        };
      }
      else if (v.type === 'length') cmp = function (x, y) { return x.length - y.length; };
      else cmp = function (x, y) {
        return x.localeCompare(y, 'en', { sensitivity: 'base' }) || (x < y ? -1 : x > y ? 1 : 0);
      };
      if (v.order === 'random') {
        for (var i = out.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = out[i]; out[i] = out[j]; out[j] = tmp;
        }
      } else if (v.order === 'desc') {
        out.sort(function (x, y) { return cmp(y, x); });
      } else {
        out.sort(cmp);
      }
      return {
        primary: [{ label: 'Lines sorted', value: a.int(out.length) }],
        output: { label: 'Sorted list', value: out.join('\n') }
      };
    }
  };

  var LOREM = ('lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ' +
    'enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure ' +
    'in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident ' +
    'sunt culpa qui officia deserunt mollit anim id est laborum curabitur pretium tincidunt lacus nulla gravida orci a odio ' +
    'nullam varius turpis et commodo pharetra erat eros bibendum elit nec luctus magna felis sollicitudin mauris').split(/\s+/);

  function loremSentence() {
    var n = 8 + Math.floor(Math.random() * 9);
    var w = [];
    for (var i = 0; i < n; i++) w.push(LOREM[Math.floor(Math.random() * LOREM.length)]);
    var s = w.join(' ');
    return s.charAt(0).toUpperCase() + s.slice(1) + '.';
  }

  T['lorem-ipsum'] = {
    fields: [
      { name: 'count', type: 'number', label: 'How many', value: 3, min: 1, max: 200, step: 1, half: true },
      {
        name: 'unit', type: 'select', label: 'Unit', value: 'paragraphs', half: true,
        options: [{ value: 'paragraphs', label: 'Paragraphs' }, { value: 'sentences', label: 'Sentences' }, { value: 'words', label: 'Words' }]
      },
      { name: 'start', type: 'checkbox', label: 'Start with “Lorem ipsum dolor sit amet…”', value: true, half: true },
      { name: 'html', type: 'checkbox', label: 'Wrap paragraphs in <p> tags', value: false, half: true }
    ],
    compute: function (v) {
      var a = A();
      var n = Math.max(1, Math.min(200, Math.floor(v.count || 1)));
      var out = [];
      if (v.unit === 'words') {
        var ws = [];
        for (var i = 0; i < n; i++) ws.push(LOREM[i % LOREM.length]);
        if (v.start) {
          ['Lorem', 'ipsum', 'dolor', 'sit', 'amet'].forEach(function (w, k) { if (k < ws.length) ws[k] = w; });
        }
        out = [ws.join(' ')];
      } else if (v.unit === 'sentences') {
        for (var j = 0; j < n; j++) out.push(loremSentence());
      } else {
        for (var k = 0; k < n; k++) {
          var s = [];
          var count = 4 + Math.floor(Math.random() * 3);
          for (var q = 0; q < count; q++) s.push(loremSentence());
          out.push(s.join(' '));
        }
      }
      if (v.start && v.unit !== 'words') {
        var fixed = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ';
        out[0] = out[0].replace(/^[^.]*\.\s*/, '').trim();
        out[0] = fixed + out[0];
      }
      var plain = (v.unit === 'paragraphs' && v.html)
        ? out.map(function (p) { return '<p>' + p + '</p>'; }).join('\n')
        : out.join(v.unit === 'paragraphs' ? '\n\n' : ' ');
      return {
        primary: [{ label: 'Generated', value: a.int(plain.replace(/<\/?p>/g, ' ').split(/\s+/).filter(Boolean).length) + ' words' }],
        output: { label: 'Placeholder text', value: plain }
      };
    }
  };

  /* ---- text diff ---- */
  function lcsLines(a, b) {
    var n = a.length, m = b.length;
    var dp = [];
    for (var i = 0; i <= n; i++) dp[i] = new Array(m + 1).fill(0);
    for (var i2 = n - 1; i2 >= 0; i2--) {
      for (var j = m - 1; j >= 0; j--) {
        dp[i2][j] = a[i2] === b[j] ? dp[i2 + 1][j + 1] + 1 : Math.max(dp[i2 + 1][j], dp[i2][j + 1]);
      }
    }
    var out = [], i3 = 0, j2 = 0;
    while (i3 < n && j2 < m) {
      if (a[i3] === b[j2]) { out.push(['=', a[i3], b[j2]]); i3++; j2++; }
      else if (dp[i3 + 1][j2] >= dp[i3][j2 + 1]) { out.push(['-', a[i3], '']); i3++; }
      else { out.push(['+', '', b[j2]]); j2++; }
    }
    while (i3 < n) { out.push(['-', a[i3++], '']); }
    while (j2 < m) { out.push(['+', '', b[j2++]]); }
    return out;
  }
  T['text-diff'] = {
    fields: [
      { name: 'old', type: 'textarea', label: 'Original text', value: 'Hello world\nThis is the old line\nThird line here' },
      { name: 'new', type: 'textarea', label: 'Revised text', value: 'Hello there\nThis is the old line\nA brand new line' }
    ],
    compute: function (v) {
      var a = A();
      var oldLines = String(v.old || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
      var newLines = String(v.new || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
      var diff = lcsLines(oldLines, newLines);
      var rows = diff.map(function (d) {
        return [d[0] === '=' ? 'unchanged' : d[0] === '-' ? 'removed' : 'added', d[1], d[2]];
      });
      var added = rows.filter(function (r) { return r[0] === 'added'; }).length;
      var removed = rows.filter(function (r) { return r[0] === 'removed'; }).length;
      var changed = rows.filter(function (r) { return r[0] !== 'unchanged'; }).map(function (r) { return (r[1] || r[2]); }).filter(Boolean);
      return {
        primary: [{
          label: 'Diff summary',
          value: added + ' added ﾷ ' + removed + ' removed',
          sub: changed.length + ' changed lines total'
        }],
        table: { head: ['Status', 'Original', 'Revised'], rows: rows },
        note: { text: 'Line-based diff: a one-word change shows as one removed and one added line. Both texts stay in your browser.' }
      };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
