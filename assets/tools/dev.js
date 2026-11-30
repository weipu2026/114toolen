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
        if (!root.qrcode) {
          api.loadScript('/assets/vendor/qrcode.js').then(draw, function () {
            api.toast('Could not load the QR engine');
          });
          return;
        }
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

  /* ---- hash generator (async WebCrypto) ---- */
  T['hash-generator'] = {
    custom: function (host, api) {
      var form = api.el('form', 'tool-form');
      form.noValidate = true;
      form.innerHTML =
        '<div class="field"><label for="hash-text">Text to hash</label><textarea id="hash-text" rows="3">hello</textarea></div>' +
        '<div class="row">' +
        '<div class="field"><label for="hash-algo">Algorithm</label><select id="hash-algo">' +
        '<option value="SHA-1">SHA-1</option>' +
        '<option value="SHA-256" selected>SHA-256</option>' +
        '<option value="SHA-384">SHA-384</option>' +
        '<option value="SHA-512">SHA-512</option>' +
        '</select></div>' +
        '<div class="field"><label for="hash-fmt">Output</label><select id="hash-fmt">' +
        '<option value="hex" selected>Hex</option>' +
        '<option value="base64">Base64</option>' +
        '</select></div>' +
        '</div>';

      var box = api.el('div');
      host.appendChild(form);
      host.appendChild(box);

      var textEl = document.getElementById('hash-text');
      var algoEl = document.getElementById('hash-algo');
      var fmtEl = document.getElementById('hash-fmt');

      function run() {
        var text = textEl.value;
        if (!text) { box.innerHTML = ''; return; }
        var subtle = (typeof crypto !== 'undefined' && crypto.subtle) ? crypto.subtle : null;
        if (!subtle) {
          api.renderResults(box, { note: { text: 'Your browser does not support WebCrypto, so hashing is unavailable.', warn: true } });
          return;
        }
        subtle.digest(algoEl.value, new TextEncoder().encode(text)).then(function (buf) {
          var bytes = new Uint8Array(buf);
          var hex = Array.prototype.map.call(bytes, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
          var b64 = btoa(String.fromCharCode.apply(null, bytes));
          var out = { primary: [{ label: algoEl.value + ' of “' + (text.length > 30 ? text.slice(0, 30) + '…' : text) + '”', value: fmtEl.value === 'hex' ? hex : b64 }] };
          if (algoEl.value === 'SHA-1') out.note = { text: 'SHA-1 is deprecated for security purposes — collisions are practical. Prefer SHA-256 or stronger.', warn: true };
          api.renderResults(box, out);
        }).catch(function (e) {
          api.renderResults(box, { note: { text: 'Hashing failed: ' + e.message, warn: true } });
        });
      }
      textEl.addEventListener('input', run);
      algoEl.addEventListener('change', run);
      fmtEl.addEventListener('change', run);
      run();
    }
  };

  /* ---- JWT decoder ---- */
  function b64url(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    return decodeURIComponent(escape(atob(s)));
  }
  T['jwt-decoder'] = {
    fields: [
      { name: 'token', type: 'textarea', label: 'JWT (header.payload.signature)', value: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c' }
    ],
    compute: function (v) {
      var a = A();
      var token = String(v.token || '').trim();
      var parts = token.split('.');
      if (parts.length < 2) return { note: { text: 'A JWT needs at least two dot-separated segments (header.payload).', warn: true } };
      var header, payload;
      try {
        header = JSON.parse(b64url(parts[0]));
        payload = JSON.parse(b64url(parts[1]));
      } catch (e) {
        return { note: { text: 'Those segments are not valid base64url JSON: ' + e.message, warn: true } };
      }
      var rows = Object.keys(payload).map(function (k) {
        var val = payload[k];
        if (k === 'exp' && isFinite(val)) {
          var d = new Date(val * 1000);
          val = a.dateStr(d) + ' (' + (d.getTime() > Date.now() ? 'not expired' : 'EXPIRED') + ')';
        }
        return [k, typeof val === 'object' ? JSON.stringify(val) : String(val)];
      });
      return {
        primary: [{
          label: 'Subject',
          value: payload.sub || payload.iss || '—',
          sub: 'Decoded from ' + (parts.length >= 3 ? 'a ' + parts.length + '-segment token' : 'a 2-segment token')
        }],
        rows: [
          { label: 'Algorithm (header.alg)', value: header.alg || '—' },
          { label: 'Token type (header.typ)', value: header.typ || '—' },
          { label: 'Claims decoded', value: rows.length + ' claims' }
        ],
        table: { head: ['Claim', 'Value'], rows: rows },
        note: {
          text: parts.length >= 3 ? 'Signature is present but cannot be verified without the secret — decoding is read-only.' : 'No signature segment; treat this token as unverified.'
        }
      };
    }
  };

  /* ---- color contrast ---- */
  function relLum(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
    if (!m) return null;
    var r = parseInt(m[1].slice(0, 2), 16) / 255, g = parseInt(m[1].slice(2, 4), 16) / 255, b = parseInt(m[1].slice(4, 6), 16) / 255;
    function ch(c) { return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
  }
  T['color-contrast-checker'] = {
    fields: [
      { name: 'fg', type: 'text', label: 'Foreground color (#hex)', value: '777777', half: true },
      { name: 'bg', type: 'text', label: 'Background color (#hex)', value: 'ffffff', half: true },
      {
        name: 'size', type: 'select', label: 'Text size', value: 'body',
        options: [{ value: 'body', label: 'Body text (needs 4.5:1)' }, { value: 'large', label: 'Large text (needs 3:1)' }]
      }
    ],
    compute: function (v) {
      var a = A();
      var l1 = relLum(v.fg), l2 = relLum(v.bg);
      if (l1 === null || l2 === null) return { note: { text: 'Enter both colors as six-digit hex, with or without “#”.', warn: true } };
      var hi = Math.max(l1, l2), lo = Math.min(l1, l2);
      var ratio = (hi + 0.05) / (lo + 0.05);
      var aa = v.size === 'large' ? ratio >= 3 : ratio >= 4.5;
      var aaa = v.size === 'large' ? ratio >= 4.5 : ratio >= 7;
      return {
        primary: [{
          label: 'Contrast ratio',
          value: a.fmt(ratio, 2) + ':1',
          sub: (aa ? 'Passes WCAG AA' : 'Fails WCAG AA') + ' for ' + (v.size === 'large' ? 'large' : 'body') + ' text'
        }],
        rows: [
          { label: 'WCAG AA (' + (v.size === 'large' ? '3:1' : '4.5:1') + ')', value: aa ? 'Pass' : 'Fail' },
          { label: 'WCAG AAA (' + (v.size === 'large' ? '4.5:1' : '7:1') + ')', value: aaa ? 'Pass' : 'Fail' },
          { label: 'Lighter color', value: (l1 > l2 ? v.fg : v.bg) },
          { label: 'Darker color', value: (l1 > l2 ? v.bg : v.fg) }
        ],
        note: ratio < 3 ? { text: 'Below 3:1 even large text fails — darken one side or lighten the other.', warn: true }
          : { text: 'Ratio = (L1 + 0.05) ÷ (L2 + 0.05) with WCAG relative luminance.' }
      };
    }
  };

  /* ---- number base ---- */
  T['number-base-converter'] = {
    fields: [
      { name: 'value', type: 'text', label: 'Number', value: '255', half: true },
      {
        name: 'from', type: 'select', label: 'From base', value: '10', half: true,
        options: [{ value: '2', label: 'Binary' }, { value: '8', label: 'Octal' }, { value: '10', label: 'Decimal' }, { value: '16', label: 'Hexadecimal' }]
      },
      {
        name: 'to', type: 'select', label: 'To base', value: '16', half: true,
        options: [{ value: '2', label: 'Binary' }, { value: '8', label: 'Octal' }, { value: '10', label: 'Decimal' }, { value: '16', label: 'Hexadecimal' }]
      }
    ],
    compute: function (v) {
      var s = String(v.value).trim();
      var base = +v.from;
      var neg = false;
      if (s[0] === '-' || s[0] === '+') { neg = s[0] === '-'; s = s.slice(1); }
      var n = 0;
      if (!s || !/^[0-9A-Za-z]+$/.test(s)) n = null;
      else {
        for (var i = 0; i < s.length; i++) {
          var d = parseInt(s[i], 36);
          if (d >= base) { n = null; break; }
          n = n * base + d;
        }
      }
      if (n === null) return { note: { text: '“' + String(v.value).trim() + '” is not a valid base-' + base + ' integer (whole numbers only).', warn: true } };
      if (neg) n = -n;
      var table = [
        ['Binary', n.toString(2)],
        ['Octal', n.toString(8)],
        ['Decimal', n.toString(10)],
        ['Hexadecimal', n.toString(16).toUpperCase()]
      ];
      return {
        primary: [{ label: 'In ' + v.to + ' base', value: n.toString(+v.to).toUpperCase() }],
        table: { head: ['Base', 'Value'], rows: table.map(function (r) { return [r[0], r[1]]; }) },
        note: { text: 'Digits above 9 are A–Z; bases above 36 need custom alphabets.' }
      };
    }
  };

  /* ---- password strength ---- */
  T['password-strength-checker'] = {
    fields: [
      { name: 'password', type: 'text', label: 'Password (stays in your browser)', value: 'Tr0ub4dor&3', share: false }
    ],
    compute: function (v) {
      var a = A();
      var pw = String(v.password || '');
      if (!pw) return { note: { text: 'Type a password to estimate its strength.', warn: true } };
      var pool = 0, classes = [];
      if (/[a-z]/.test(pw)) { pool += 26; classes.push('lowercase'); }
      if (/[A-Z]/.test(pw)) { pool += 26; classes.push('UPPERCASE'); }
      if (/[0-9]/.test(pw)) { pool += 10; classes.push('digits'); }
      if (/[^a-zA-Z0-9]/.test(pw)) { pool += 33; classes.push('symbols'); }
      var bits = pw.length * Math.log2(pool || 1);
      function secsToText(s) {
        if (s < 1) return 'instantly';
        var units = [['year', 31536000], ['day', 86400], ['hour', 3600], ['minute', 60], ['second', 1]];
        for (var i = 0; i < units.length; i++) {
          if (s >= units[i][1]) return a.fmt(s / units[i][1], 1) + ' ' + units[i][0] + (s / units[i][1] >= 2 ? 's' : '');
        }
      }
      var onlineS = Math.pow(2, bits) / 100;
      var offlineS = Math.pow(2, bits) / 1e11;
      return {
        primary: [{
          label: 'Estimated strength',
          value: bits < 28 ? 'Weak' : bits < 36 ? 'Fair' : bits < 60 ? 'Strong' : 'Excellent',
          sub: a.fmt(bits, 1) + ' bits of entropy'
        }],
        rows: [
          { label: 'Entropy estimate', value: a.fmt(bits, 1) + ' bits' },
          { label: 'Keyspace', value: a.int(Math.pow(pool || 1, pw.length)) + ' combinations' },
          { label: 'Guessing online (~100/s)', value: secsToText(onlineS) },
          { label: 'Guessing offline (~10¹¹/s)', value: secsToText(offlineS) },
          { label: 'Classes present', value: classes.join(', ') || 'none' }
        ],
        note: bits < 36 ? { text: 'Under ~36 bits, offline rigs crack it in hours — length beats clever symbols: passphrases win.', warn: true }
          : { text: 'Entropy = length × log₂(keyspace). Each class widens the keyspace; length multiplies it.' }
      };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
