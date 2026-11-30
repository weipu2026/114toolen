/* Developer tools. */
(function (root) {
  'use strict';
  var T = root.TOOLS || (root.TOOLS = {});
  function A() { return root.App; }

  /* ---------------- Base64 ---------------- */

  function bytesToB64(bytes) {
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function b64ToBytes(s) {
    var bin = atob(s);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  T['base64-encoder'] = {
    fields: [
      { name: 'mode', type: 'select', label: 'Direction', value: 'encode', options: [{ value: 'encode', label: 'Encode to Base64' }, { value: 'decode', label: 'Decode from Base64' }] },
      { name: 'text', type: 'textarea', label: 'Input', rows: 8, placeholder: 'Hello, world' },
      { name: 'urlSafe', type: 'checkbox', label: 'URL-safe alphabet (- and _ instead of + and /)', value: false }
    ],
    compute: function (v) {
      var a = A();
      var text = v.text || '';
      if (!text) return { note: { text: 'Enter some text to convert.' } };
      try {
        if (v.mode === 'encode') {
          var b64 = bytesToB64(new TextEncoder().encode(text));
          if (v.urlSafe) b64 = b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
          return {
            output: { label: 'Base64', value: b64 },
            rows: [{ label: 'Output length', value: a.int(b64.length) + ' characters' }],
            note: { text: 'Base64 is encoding, not encryption. Anyone can reverse it.' }
          };
        }
        var s = text.replace(/\s+/g, '');
        if (v.urlSafe) s = s.replace(/-/g, '+').replace(/_/g, '/');
        while (s.length % 4) s += '=';
        var decoded = new TextDecoder().decode(b64ToBytes(s));
        return {
          output: { label: 'Decoded text', value: decoded },
          rows: [{ label: 'Characters', value: a.int(decoded.length) }]
        };
      } catch (e) {
        return { note: { text: 'That does not look like valid Base64. Check for missing padding or stray characters.', warn: true } };
      }
    }
  };

  /* ---------------- URL encoding ---------------- */

  T['url-encoder'] = {
    fields: [
      { name: 'mode', type: 'select', label: 'Direction', value: 'encode', options: [{ value: 'encode', label: 'Encode' }, { value: 'decode', label: 'Decode' }] },
      { name: 'scope', type: 'select', label: 'Scope', value: 'component', options: [{ value: 'component', label: 'Query value or component' }, { value: 'full', label: 'Full URL' }] },
      { name: 'text', type: 'textarea', label: 'Input', rows: 6, placeholder: 'hello world & more' }
    ],
    compute: function (v) {
      var text = v.text || '';
      if (!text) return { note: { text: 'Enter some text to convert.' } };
      try {
        var out = v.mode === 'encode'
          ? (v.scope === 'full' ? encodeURI(text) : encodeURIComponent(text))
          : (v.scope === 'full' ? decodeURI(text) : decodeURIComponent(text));
        return {
          output: { label: v.mode === 'encode' ? 'Encoded' : 'Decoded', value: out },
          note: { text: v.scope === 'component' ? 'Component mode escapes / : ? & = as well.' : 'Full URL mode keeps the URL structure intact.' }
        };
      } catch (e) {
        return { note: { text: 'Invalid percent-encoding — a % is probably not followed by two hex digits.', warn: true } };
      }
    }
  };

  /* ---------------- Colour ---------------- */

  function hexToRgb(hex) {
    var h = String(hex).trim().replace(/^#/, '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
  }
  function rgbToHex(c) {
    return '#' + [c.r, c.g, c.b].map(function (x) {
      return Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0');
    }).join('');
  }
  function rgbToHsl(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b);
    var h = 0, s = 0, l = (max + min) / 2;
    var d = max - min;
    if (d) {
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / d + 2) / 6;
      else h = ((r - g) / d + 4) / 6;
    }
    return { h: h * 360, s: s * 100, l: l * 100 };
  }
  function relativeLum(c) {
    var a = [c.r, c.g, c.b].map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  }
  function contrast(a, b) {
    var la = relativeLum(a), lb = relativeLum(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }

  T['color-converter'] = {
    custom: function (host, api) {
      var form = api.el('form', 'tool-form');
      form.noValidate = true;
      form.addEventListener('submit', function (e) { e.preventDefault(); });
      form.innerHTML =
        '<div class="row">' +
        '<div class="field"><label for="col-hex">Hex colour</label><input id="col-hex" type="text" value="#1d4ed8" spellcheck="false"></div>' +
        '<div class="field"><label for="col-pick">Picker</label><input id="col-pick" type="color" value="#1d4ed8" style="width:100%"></div>' +
        '</div>';

      var swatch = api.el('div', 'preview-frame');
      swatch.style.minHeight = '90px';
      swatch.id = 'col-swatch';

      var out = api.el('div', 'results');
      host.appendChild(form);
      host.appendChild(swatch);
      host.appendChild(out);

      var hex = document.getElementById('col-hex');
      var pick = document.getElementById('col-pick');

      function paint(hexVal) {
        var c = hexToRgb(hexVal);
        if (!c) { out.innerHTML = '<p class="note warn">Enter a hex colour such as #1d4ed8.</p>'; return; }
        var hsl = rgbToHsl(c);
        var hsv = (function () {
          var r = c.r / 255, g = c.g / 255, b = c.b / 255;
          var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
          var h = 0, s = max ? d / max : 0, v = max;
          if (d) {
            if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
            else if (max === g) h = ((b - r) / d + 2) / 6;
            else h = ((r - g) / d + 4) / 6;
          }
          return { h: h * 360, s: s * 100, v: v * 100 };
        })();
        var white = { r: 255, g: 255, b: 255 }, black = { r: 0, g: 0, b: 0 };
        var cw = contrast(c, white), cb = contrast(c, black);
        swatch.style.background = '#' + [c.r, c.g, c.b].map(function (x) { return x.toString(16).padStart(2, '0'); }).join('');
        api.renderResults(out, {
          primary: [{ label: 'HEX', value: '#' + [c.r, c.g, c.b].map(function (x) { return x.toString(16).padStart(2, '0'); }).join('').toUpperCase() }],
          rows: [
            { label: 'RGB', value: 'rgb(' + c.r + ', ' + c.g + ', ' + c.b + ')' },
            { label: 'HSL', value: 'hsl(' + Math.round(hsl.h) + ', ' + Math.round(hsl.s) + '%, ' + Math.round(hsl.l) + '%)' },
            { label: 'HSV', value: 'hsv(' + Math.round(hsv.h) + ', ' + Math.round(hsv.s) + '%, ' + Math.round(hsv.v) + '%)' },
            { label: 'Contrast with white', value: api.fmt(cw, 2) + ':1' + (cw >= 4.5 ? ' — AA text' : cw >= 3 ? ' — large text only' : '') },
            { label: 'Contrast with black', value: api.fmt(cb, 2) + ':1' + (cb >= 4.5 ? ' — AA text' : cb >= 3 ? ' — large text only' : '') }
          ]
        });
      }

      hex.addEventListener('input', function () {
        if (hexToRgb(hex.value)) pick.value = '#' + hex.value.replace(/^#/, '');
        paint(hex.value);
      });
      pick.addEventListener('input', function () { hex.value = pick.value; paint(pick.value); });
      paint(hex.value);
    }
  };

  /* ---------------- QR ---------------- */

  T['qr-code-generator'] = {
    custom: function (host, api) {
      var form = api.el('form', 'tool-form');
      form.noValidate = true;
      form.addEventListener('submit', function (e) { e.preventDefault(); });
      form.innerHTML =
        '<div class="field"><label for="qr-text">Text or URL</label><textarea id="qr-text" rows="3" placeholder="https://example.com">https://example.com</textarea></div>' +
        '<div class="row">' +
        '<div class="field"><label for="qr-size">Image size</label><select id="qr-size"><option value="512">512 px</option><option value="1024" selected>1024 px</option><option value="2048">2048 px</option></select></div>' +
        '<div class="field"><label for="qr-ecc">Error correction</label><select id="qr-ecc"><option value="L">L — 7%</option><option value="M" selected>M — 15%</option><option value="Q">Q — 25%</option><option value="H">H — 30%</option></select></div>' +
        '</div>';

      var frame = api.el('div', 'preview-frame');
      var canvas = document.createElement('canvas');
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', 'QR code preview');
      frame.appendChild(canvas);

      var bar = api.el('div');
      bar.style.display = 'flex'; bar.style.gap = '10px'; bar.style.marginTop = '12px';
      var dl = api.el('button', 'btn btn-sm');
      dl.type = 'button'; dl.textContent = 'Download PNG';
      bar.appendChild(dl);

      host.appendChild(form);
      host.appendChild(frame);
      host.appendChild(bar);

      var textEl = document.getElementById('qr-text');
      var sizeEl = document.getElementById('qr-size');
      var eccEl = document.getElementById('qr-ecc');
      var current = null;

      function draw() {
        var text = textEl.value.trim();
        if (!text) { canvas.width = canvas.height = 0; return; }
        try {
          if (window.qrcode.stringToBytesFuncs && window.qrcode.stringToBytesFuncs['UTF-8']) {
            window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs['UTF-8'];
          }
          var qr = window.qrcode(0, eccEl.value);
          qr.addData(text, 'Byte');
          qr.make();
          var count = qr.getModuleCount();
          var size = parseInt(sizeEl.value, 10);
          var margin = 4;
          var scale = Math.floor(size / (count + margin * 2));
          var dim = scale * (count + margin * 2);
          canvas.width = dim; canvas.height = dim;
          var ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, dim, dim);
          ctx.fillStyle = '#000000';
          for (var r = 0; r < count; r++) {
            for (var c = 0; c < count; c++) {
              if (qr.isDark(r, c)) ctx.fillRect((c + margin) * scale, (r + margin) * scale, scale, scale);
            }
          }
          current = dim;
          dl.textContent = 'Download PNG (' + dim + ' px)';
        } catch (e) {
          canvas.width = canvas.height = 0;
          if (text) api.toast('That text is too long for a QR code at this error-correction level');
        }
      }

      dl.addEventListener('click', function () {
        if (!canvas.width) { api.toast('Nothing to download'); return; }
        api.canvasToBlob(canvas, 'image/png').then(function (blob) {
          api.downloadBlob(blob, 'qr-code.png');
        });
      });

      [textEl, sizeEl, eccEl].forEach(function (el) {
        el.addEventListener('input', draw);
        el.addEventListener('change', draw);
      });
      draw();
    }
  };

  /* ---------------- UUID ---------------- */

  function uuid4() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      var b = new Uint8Array(16);
      crypto.getRandomValues(b);
      b[6] = (b[6] & 0x0f) | 0x40;
      b[8] = (b[8] & 0x3f) | 0x80;
      var h = Array.from(b, function (x) { return x.toString(16).padStart(2, '0'); }).join('');
      return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
    }
    return null;
  }

  T['uuid-generator'] = {
    custom: function (host, api) {
      var form = api.el('form', 'tool-form');
      form.noValidate = true;
      form.addEventListener('submit', function (e) { e.preventDefault(); });
      form.innerHTML =
        '<div class="row">' +
        '<div class="field"><label for="uu-count">How many</label><input id="uu-count" type="number" value="5" min="1" max="500" step="1"></div>' +
        '<div class="field" style="align-content:end"><label class="check"><input id="uu-upper" type="checkbox"> Uppercase</label></div>' +
        '</div>' +
        '<label class="check"><input id="uu-hyphen" type="checkbox" checked> Include hyphens</label>';

      var bar = api.el('div');
      bar.style.display = 'flex'; bar.style.gap = '10px'; bar.style.marginTop = '12px';
      var gen = api.el('button', 'btn btn-sm');
      gen.type = 'button'; gen.textContent = 'Generate';
      bar.appendChild(gen);
      var dl = api.el('button', 'btn btn-ghost btn-sm');
      dl.type = 'button'; dl.textContent = 'Download .txt';
      bar.appendChild(dl);

      var out = api.el('div', 'results');
      host.appendChild(form);
      host.appendChild(bar);
      host.appendChild(out);

      var lastList = '';

      function run() {
        var n = Math.max(1, Math.min(500, parseInt(document.getElementById('uu-count').value, 10) || 1));
        var upper = document.getElementById('uu-upper').checked;
        var hyphen = document.getElementById('uu-hyphen').checked;
        var first = uuid4();
        if (!first) {
          api.renderResults(out, { note: { text: 'Your browser does not support cryptographic random generation. UUIDs require a secure random source.', warn: true } });
          return;
        }
        var list = [];
        for (var i = 0; i < n; i++) {
          var u = uuid4();
          if (!hyphen) u = u.replace(/-/g, '');
          if (upper) u = u.toUpperCase();
          list.push(u);
        }
        lastList = list.join('\n');
        api.renderResults(out, {
          primary: [{ label: 'UUIDs generated', value: String(n), copy: false }],
          output: { label: 'UUID v4', value: lastList }
        });
      }

      dl.addEventListener('click', function () {
        if (!lastList) { api.toast('Generate some UUIDs first'); return; }
        api.downloadText(lastList, 'uuids.txt', 'text/plain;charset=utf-8');
      });

      gen.addEventListener('click', run);
      document.getElementById('uu-count').addEventListener('input', run);
      document.getElementById('uu-upper').addEventListener('change', run);
      document.getElementById('uu-hyphen').addEventListener('change', run);
      run();
    }
  };

  /* ---------------- Password ---------------- */

  var SETS = {
    lower: 'abcdefghijklmnopqrstuvwxyz',
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    digits: '0123456789',
    symbols: '!@#$%^&*()-_=+[]{};:,.?/'
  };
  var AMBIGUOUS = /[Il1O0o]/g;

  function pick(chars) {
    var buf = new Uint32Array(1);
    var limit = Math.floor(0xffffffff / chars.length) * chars.length;
    do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
    return chars[buf[0] % chars.length];
  }

  function randInt(n) {
    var buf = new Uint32Array(1);
    var limit = Math.floor(0xffffffff / n) * n;
    do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
    return buf[0] % n;
  }

  T['password-generator'] = {
    custom: function (host, api) {
      var form = api.el('form', 'tool-form');
      form.noValidate = true;
      form.addEventListener('submit', function (e) { e.preventDefault(); });
      form.innerHTML =
        '<div class="field"><label for="pw-len">Length</label>' +
        '<div class="range-line"><input id="pw-len" type="range" min="8" max="64" value="20"><output id="pw-out">20</output></div></div>' +
        '<div class="row">' +
        '<label class="check"><input id="pw-lower" type="checkbox" checked> Lowercase</label>' +
        '<label class="check"><input id="pw-upper" type="checkbox" checked> Uppercase</label>' +
        '</div>' +
        '<div class="row">' +
        '<label class="check"><input id="pw-digits" type="checkbox" checked> Digits</label>' +
        '<label class="check"><input id="pw-symbols" type="checkbox" checked> Symbols</label>' +
        '</div>' +
        '<label class="check"><input id="pw-amb" type="checkbox"> Exclude ambiguous characters (I, l, 1, O, 0)</label>';

      var bar = api.el('div');
      bar.style.display = 'flex'; bar.style.gap = '10px'; bar.style.marginTop = '12px';
      var gen = api.el('button', 'btn btn-sm');
      gen.type = 'button'; gen.textContent = 'Generate new password';
      bar.appendChild(gen);

      var out = api.el('div', 'results');
      host.appendChild(form);
      host.appendChild(bar);
      host.appendChild(out);

      var len = document.getElementById('pw-len');
      var outLen = document.getElementById('pw-out');
      len.addEventListener('input', function () { outLen.textContent = len.value; });

      function sets() {
        var s = [];
        ['lower', 'upper', 'digits', 'symbols'].forEach(function (k) {
          if (document.getElementById('pw-' + k).checked) s.push(k);
        });
        return s;
      }

      function run() {
        var keys = sets();
        if (!keys.length) {
          api.renderResults(out, { note: { text: 'Select at least one character set.', warn: true } });
          return;
        }
        var strip = document.getElementById('pw-amb').checked;
        var alphabet = '';
        var pools = keys.map(function (k) {
          var cs = SETS[k];
          if (strip) cs = cs.replace(AMBIGUOUS, '');
          alphabet += cs;
          return cs;
        });
        var n = parseInt(len.value, 10);
        var chars = [];
        // guarantee one character from each selected set
        pools.forEach(function (pool) { chars.push(pick(pool)); });
        while (chars.length < n) chars.push(pick(alphabet));
        for (var i = chars.length - 1; i > 0; i--) {
          var j = randInt(i + 1);
          var t = chars[i]; chars[i] = chars[j]; chars[j] = t;
        }
        var pw = chars.slice(0, n).join('');
        var bits = n * Math.log2(alphabet.length);
        var strength = bits < 50 ? 'Weak' : bits < 70 ? 'Fair' : bits < 90 ? 'Strong' : 'Very strong';
        api.renderResults(out, {
          primary: [{ label: 'Password', value: pw, sub: api.int(bits) + ' bits of entropy — ' + strength }],
          rows: [
            { label: 'Length', value: n + ' characters' },
            { label: 'Alphabet size', value: String(alphabet.length) }
          ],
          note: { text: 'Generated with crypto.getRandomValues. Nothing is stored or sent.' }
        });
      }

      gen.addEventListener('click', run);
      len.addEventListener('input', run);
      ['pw-lower', 'pw-upper', 'pw-digits', 'pw-symbols', 'pw-amb'].forEach(function (id) {
        document.getElementById(id).addEventListener('change', run);
      });
      run();
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
