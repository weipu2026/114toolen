/* ------------------------------------------------------------------
   114tools core: formatting, copy/download, declarative form renderer.
   Every tool module registers itself on window.TOOLS[slug].
   ------------------------------------------------------------------ */
(function (root) {
  'use strict';

  var TOOLS = root.TOOLS || (root.TOOLS = {});
  var nf = {};
  function numFmt(d) {
    d = Math.max(0, Math.min(12, d == null ? 2 : d));
    if (!nf[d]) nf[d] = new Intl.NumberFormat('en-US', { maximumFractionDigits: d });
    return nf[d];
  }

  function fmt(n, digits) {
    if (n === null || n === undefined || n === '' || !isFinite(n)) return '—';
    return numFmt(digits == null ? 2 : digits).format(n);
  }

  function int(n) { return fmt(n, 0); }

  function money(n, cur) {
    if (!isFinite(n)) return '—';
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency', currency: cur || 'USD', maximumFractionDigits: 2
      }).format(n);
    } catch (e) { return '$' + fmt(n, 2); }
  }

  function pct(n, d) { return fmt(n, d == null ? 2 : d) + '%'; }

  function num(v, fallback) {
    var n = typeof v === 'number' ? v : parseFloat(String(v).replace(/,/g, ''));
    return isFinite(n) ? n : (fallback == null ? 0 : fallback);
  }

  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

  function bytes(n) {
    if (!isFinite(n) || n < 0) return '—';
    if (n < 1024) return n + ' B';
    var u = ['KB', 'MB', 'GB'], i = -1;
    do { n /= 1024; i++; } while (n >= 1024 && i < u.length - 1);
    return (n < 10 ? n.toFixed(2) : n.toFixed(1)) + ' ' + u[i];
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function toast(msg) {
    var box = document.getElementById('toast');
    if (!box) { box = el('div', ''); box.id = 'toast'; document.body.appendChild(box); }
    box.textContent = msg;
    box.classList.add('show');
    clearTimeout(box._t);
    box._t = setTimeout(function () { box.classList.remove('show'); }, 1800);
  }

  function fallbackCopy(text) {
    var ta = el('textarea');
    ta.value = text;
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  function copy(text) {
    var p = (navigator.clipboard && navigator.clipboard.writeText)
      ? navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); })
      : Promise.resolve(fallbackCopy(text));
    return p.then(function (ok) { toast(ok ? 'Copied' : 'Press Ctrl+C to copy'); return ok; });
  }

  /* flash a copy button into a success state, then restore it */
  function wireCopy(btn, text) {
    btn.addEventListener('click', function () {
      copy(text).then(function (ok) {
        if (!ok || btn.classList.contains('copied')) return;
        var label = btn.textContent;
        btn.classList.add('copied');
        btn.textContent = 'Copied ✓';
        clearTimeout(btn._t);
        btn._t = setTimeout(function () {
          btn.classList.remove('copied');
          btn.textContent = label;
        }, 1200);
      });
    });
  }

  function downloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = el('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  function downloadText(text, filename, mime) {
    downloadBlob(new Blob([text], { type: mime || 'text/plain;charset=utf-8' }), filename);
  }

  function readFile(file, as) {
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onload = function () { resolve(fr.result); };
      fr.onerror = function () { reject(fr.error); };
      if (as === 'buffer') fr.readAsArrayBuffer(file);
      else if (as === 'dataurl') fr.readAsDataURL(file);
      else fr.readAsText(file);
    });
  }

  function loadImage(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('Unsupported image format')); };
      img.src = url;
    });
  }

  /* load a vendor script on first use instead of on page load */
  var loadedScripts = {};
  function loadScript(src) {
    if (loadedScripts[src]) return loadedScripts[src];
    loadedScripts[src] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Failed to load ' + src)); };
      document.head.appendChild(s);
    });
    return loadedScripts[src];
  }

  function canvasToBlob(canvas, type, quality) {
    return new Promise(function (resolve, reject) {
      if (canvas.toBlob) {
        canvas.toBlob(function (blob) {
          if (blob) resolve(blob);
          else reject(new Error('Canvas encoding failed'));
        }, type || 'image/jpeg', quality);
      } else {
        var d = canvas.toDataURL(type || 'image/jpeg', quality);
        if (!d || d.indexOf('data:') !== 0) { reject(new Error('Canvas encoding failed')); return; }
        var bin = atob(d.split(',')[1]);
        var arr = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        resolve(new Blob([arr], { type: type || 'image/jpeg' }));
      }
    });
  }

  function today() {
    var d = new Date();
    return dateStr(d);
  }
  function dateStr(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }
  function parseDate(s) {
    if (!s) return null;
    var p = String(s).split('-');
    if (p.length !== 3) return null;
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d) ? null : d;
  }
  function dayDiff(a, b) {
    var ms = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) -
             Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    return Math.round(ms / 86400000);
  }

  /* ---------------- declarative renderer ---------------- */

  function readValue(input, field) {
    if (field.type === 'checkbox') return input.checked;
    if (field.type === 'number' || field.type === 'range') return num(input.value, field.value || 0);
    return input.value;
  }

  function fieldControl(f, onChange) {
    var id = 'f_' + f.name;
    var ctrl;
    if (f.type === 'select') {
      ctrl = el('select');
      (f.options || []).forEach(function (o) {
        var opt = el('option');
        opt.value = typeof o === 'string' ? o : o.value;
        opt.textContent = typeof o === 'string' ? o : o.label;
        ctrl.appendChild(opt);
      });
      if (f.value != null) ctrl.value = f.value;
    } else if (f.type === 'textarea') {
      ctrl = el('textarea');
      if (f.placeholder) ctrl.placeholder = f.placeholder;
      if (f.rows) ctrl.rows = f.rows;
      if (f.value != null) ctrl.value = f.value;
    } else if (f.type === 'checkbox') {
      ctrl = el('input'); ctrl.type = 'checkbox';
      if (f.value) ctrl.checked = true;
    } else if (f.type === 'range') {
      ctrl = el('input'); ctrl.type = 'range';
      ctrl.min = f.min != null ? f.min : 0;
      ctrl.max = f.max != null ? f.max : 100;
      ctrl.step = f.step != null ? f.step : 1;
      ctrl.value = f.value != null ? f.value : ctrl.min;
    } else {
      ctrl = el('input');
      ctrl.type = f.type || 'text';
      if (f.placeholder) ctrl.placeholder = f.placeholder;
      if (f.min != null) ctrl.min = f.min;
      if (f.max != null) ctrl.max = f.max;
      if (f.step != null) ctrl.step = f.step;
      if (f.value != null) ctrl.value = f.value;
      if (f.type === 'number') ctrl.inputMode = 'decimal';
    }
    ctrl.id = id;
    ctrl.name = f.name;
    if (f.autocomplete) ctrl.autocomplete = f.autocomplete;
    return ctrl;
  }

  function buildField(f, onChange) {
    var wrap = el('div', 'field');
    wrap.dataset.field = f.name;
    var ctrl = fieldControl(f, onChange);

    if (f.type === 'checkbox') {
      var lab = el('label', 'check');
      lab.appendChild(ctrl);
      var span = el('span'); span.textContent = f.label || '';
      lab.appendChild(span);
      wrap.appendChild(lab);
    } else {
      if (f.label) {
        var l = el('label');
        l.setAttribute('for', ctrl.id);
        l.textContent = typeof f.label === 'function' ? f.label() : f.label;
        wrap.appendChild(l);
      }
      if (f.type === 'range') {
        var line = el('div', 'range-line');
        var out = el('output'); out.textContent = ctrl.value;
        line.appendChild(ctrl); line.appendChild(out);
        ctrl.addEventListener('input', function () { out.textContent = ctrl.value; });
        wrap.appendChild(line);
      } else {
        wrap.appendChild(ctrl);
      }
      if (f.hint) {
        var h = el('p', 'hint'); h.textContent = typeof f.hint === 'function' ? f.hint() : f.hint;
        wrap.appendChild(h);
      }
    }
    return wrap;
  }

  function mountDeclarative(host, def) {
    var form = el('form', 'tool-form');
    form.noValidate = true;
    form.addEventListener('submit', function (e) { e.preventDefault(); });

    var groups = [];
    var pending = [];
    def.fields.forEach(function (f) {
      if (f.half) {
        pending.push(f);
        if (pending.length === 2) { groups.push({ row: pending.slice() }); pending = []; }
      } else {
        if (pending.length) { groups.push({ row: pending.slice() }); pending = []; }
        groups.push({ field: f });
      }
    });
    if (pending.length) groups.push({ row: pending.slice() });

    var inputs = {};
    groups.forEach(function (g) {
      if (g.field) {
        var node = buildField(g.field, update);
        form.appendChild(node);
        inputs[g.field.name] = node.querySelector('input,select,textarea');
      } else {
        var row = el('div', 'row');
        g.row.forEach(function (f) {
          var node = buildField(f, update);
          row.appendChild(node);
          inputs[f.name] = node.querySelector('input,select,textarea');
        });
        form.appendChild(row);
      }
    });

    // actions row
    if (def.actions && def.actions.length) {
      var bar = el('div', 'actions');
      def.actions.forEach(function (a) {
        var b = el('button', 'btn btn-ghost btn-sm');
        b.type = 'button';
        b.textContent = a.label;
        b.addEventListener('click', function () { a.run(values(), inputs, update); });
        bar.appendChild(b);
      });
      form.appendChild(bar);
    }

    var results = el('div', 'results');
    results.setAttribute('aria-live', 'polite');

    host.appendChild(form);
    host.appendChild(results);

    function values() {
      var v = {};
      def.fields.forEach(function (f) {
        var ctrl = inputs[f.name];
        if (!ctrl) { v[f.name] = f.value; return; }
        v[f.name] = readValue(ctrl, f);
      });
      return v;
    }

    function visible(f, v) { return !f.showIf || f.showIf(v); }

    function applyVisibility(v) {
      def.fields.forEach(function (f) {
        var wrap = form.querySelector('[data-field="' + f.name + '"]');
        if (!wrap) return;
        wrap.style.display = visible(f, v) ? '' : 'none';
      });
    }

    function syncUrl(v) {
      if (def.share === false || !root.history || !root.history.replaceState) return;
      try {
        var p = new URLSearchParams(location.search);
        def.fields.forEach(function (f) { p.delete(f.name); });
        def.fields.forEach(function (f) {
          if (f.type === 'textarea') return; // keep long text out of the address bar
          if (f.share === false) return; // sensitive fields stay out of the URL
          var val = v[f.name];
          if (val === '' || val === null || val === undefined) return;
          p.set(f.name, String(val));
        });
        var qs = p.toString();
        history.replaceState(null, '', qs ? location.pathname + '?' + qs : location.pathname);
      } catch (e) {}
    }

    var urlTimer;
    function scheduleUrl(v) {
      clearTimeout(urlTimer);
      urlTimer = setTimeout(function () { syncUrl(v); }, 250);
    }

    function validate(v) {
      for (var i = 0; i < def.fields.length; i++) {
        var f = def.fields[i];
        if (f.type !== 'number' && f.type !== 'range') continue;
        if (f.showIf && !f.showIf(v)) continue;
        var val = v[f.name];
        if (val == null || val === '') continue;
        if (f.min != null && val < f.min) return { note: { text: (f.label || f.name) + ' must be at least ' + f.min + '.', warn: true } };
        if (f.max != null && val > f.max) return { note: { text: (f.label || f.name) + ' must be at most ' + f.max + '.', warn: true } };
      }
      return null;
    }

    function update(silent) {
      var v = values();
      applyVisibility(v);
      var out;
      var err = validate(v);
      if (err) {
        out = err;
      } else {
        try {
          out = def.compute(v) || {};
        } catch (e) {
          out = { note: { text: 'Something went wrong: ' + e.message, warn: true } };
        }
      }
      renderResults(results, out);
      if (silent !== true) scheduleUrl(v);
    }

    // restore state
    try {
      var p = new URLSearchParams(location.search);
      def.fields.forEach(function (f) {
        if (!p.has(f.name)) return;
        var ctrl = inputs[f.name];
        if (!ctrl) return;
        if (f.type === 'checkbox') ctrl.checked = p.get(f.name) === 'true';
        else ctrl.value = p.get(f.name);
      });
    } catch (e) {}

    update(true);
  }

  function renderResults(box, res) {
    box.innerHTML = '';

    if (res.primary) {
      res.primary.forEach(function (p) {
        var card = el('div', 'result-main');
        var head = el('div');
        head.style.display = 'flex';
        head.style.alignItems = 'flex-start';
        head.style.justifyContent = 'space-between';
        head.style.gap = '12px';

        var left = el('div');
        var k = el('div', 'k'); k.textContent = p.label || 'Result';
        var v = el('div', 'v'); v.textContent = p.value;
        left.appendChild(k); left.appendChild(v);
        if (p.sub) { var s = el('div', 's'); s.textContent = p.sub; left.appendChild(s); }
        head.appendChild(left);

        if (p.copy !== false && p.value) {
          var b = el('button', 'btn btn-ghost btn-sm');
          b.type = 'button';
          b.textContent = 'Copy';
          wireCopy(b, String(p.value));
          head.appendChild(b);
        }
        card.appendChild(head);
        box.appendChild(card);
      });
    }

    if (res.rows && res.rows.length) {
      var list = el('div', 'result-list');
      res.rows.forEach(function (r) {
        if (r.value === undefined || r.value === null) return;
        var row = el('div', 'result-row');
        var k = el('span', 'k'); k.textContent = r.label;
        var v = el('span', 'v'); v.textContent = r.value;
        row.appendChild(k); row.appendChild(v);
        list.appendChild(row);
      });
      box.appendChild(list);
    }

    if (res.table && res.table.rows && res.table.rows.length) {
      var wrap = el('div', 'table-wrap');
      var t = el('table', 'data');
      if (res.table.head) {
        var thead = el('thead'), tr = el('tr');
        res.table.head.forEach(function (h, i) {
          var th = el('th'); th.textContent = h;
          if ((res.table.numeric || []).indexOf(i) > -1) th.className = 'num';
          tr.appendChild(th);
        });
        thead.appendChild(tr); t.appendChild(thead);
      }
      var tb = el('tbody');
      res.table.rows.forEach(function (row) {
        var tr = el('tr');
        row.forEach(function (cell, i) {
          var td = el('td'); td.textContent = cell;
          if ((res.table.numeric || []).indexOf(i) > -1) td.className = 'num';
          tr.appendChild(td);
        });
        tb.appendChild(tr);
      });
      t.appendChild(tb); wrap.appendChild(t); box.appendChild(wrap);
    }

    if (res.output) {
      var o = el('div', 'output');
      var oh = el('div', 'output-head');
      var ok = el('span', 'k'); ok.textContent = res.output.label || 'Output';
      var ob = el('button', 'btn btn-ghost btn-sm');
      ob.type = 'button'; ob.textContent = 'Copy';
      wireCopy(ob, res.output.value || '');
      oh.appendChild(ok); oh.appendChild(ob);
      var ta = el('textarea');
      ta.readOnly = true;
      ta.value = res.output.value || '';
      o.appendChild(oh); o.appendChild(ta);
      box.appendChild(o);
    }

    if (res.note) {
      var n = el('p', 'note' + (res.note.warn ? ' warn' : ''));
      n.textContent = res.note.text;
      box.appendChild(n);
    }

    if (!box.children.length) {
      var e = el('p', 'note');
      e.textContent = 'Enter a value to see the result.';
      box.appendChild(e);
    }
  }

  /* ---------------- homepage search ---------------- */

  function initSearch() {
    var q = document.getElementById('q');
    if (!q) return;
    var cards = Array.prototype.slice.call(document.querySelectorAll('.grid .card'));
    var sections = Array.prototype.slice.call(document.querySelectorAll('.cat-section'));
    var empty = document.getElementById('no-match');

    function run() {
      var term = q.value.trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (c) {
        var hay = (c.dataset.search || '') + ' ' + c.textContent.toLowerCase();
        var hit = !term || hay.indexOf(term) > -1;
        c.style.display = hit ? '' : 'none';
        if (hit) shown++;
      });
      sections.forEach(function (s) {
        var any = Array.prototype.some.call(s.querySelectorAll('.card'), function (c) {
          return c.style.display !== 'none';
        });
        s.style.display = any ? '' : 'none';
      });
      if (empty) empty.hidden = shown > 0;
    }
    try {
      var initial = new URLSearchParams(location.search).get('q');
      if (initial) q.value = initial;
    } catch (e) {}
    q.addEventListener('input', run);
    run();
  }

  function init() {
    var host = document.getElementById('tool');
    if (host) {
      var slug = host.dataset.tool;
      var def = TOOLS[slug];
      if (!def) {
        host.innerHTML = '<p class="note warn">This tool failed to load. Check that JavaScript is enabled.</p>';
      } else if (def.custom) {
        try { def.custom(host, api); }
        catch (e) { host.innerHTML = '<p class="note warn">' + esc(e.message) + '</p>'; }
      } else {
        mountDeclarative(host, def);
      }
    }
    initSearch();
  }

  var api = {
    fmt: fmt, int: int, money: money, pct: pct, num: num, clamp: clamp, bytes: bytes,
    esc: esc, el: el, toast: toast, copy: copy,
    downloadBlob: downloadBlob, downloadText: downloadText,
    readFile: readFile, loadImage: loadImage, canvasToBlob: canvasToBlob, loadScript: loadScript,
    today: today, dateStr: dateStr, parseDate: parseDate, dayDiff: dayDiff,
    renderResults: renderResults,
    tools: TOOLS
  };

  root.App = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  if (document.readyState === 'complete') init();
  else document.addEventListener('DOMContentLoaded', init);
})(typeof window !== 'undefined' ? window : globalThis);
