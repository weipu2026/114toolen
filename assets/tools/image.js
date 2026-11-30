/* Image and file tools. Everything runs on canvas / pdf-lib in the browser. */
(function (root) {
  'use strict';
  var T = root.TOOLS || (root.TOOLS = {});
  function A() { return root.App; }

  function fileField(id, multiple, accept, label) {
    var wrap = document.createElement('div');
    wrap.className = 'field';
    wrap.innerHTML = '<label for="' + id + '">' + (label || 'Choose a file') + '</label>' +
      '<input id="' + id + '" type="file" accept="' + (accept || 'image/*') + '"' + (multiple ? ' multiple' : '') + '>';
    return wrap;
  }

  function button(label, primary) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn' + (primary ? '' : ' btn-ghost') + ' btn-sm';
    b.textContent = label;
    return b;
  }

  function preview() {
    var f = document.createElement('div');
    f.className = 'preview-frame';
    f.hidden = true;
    var img = document.createElement('img');
    img.alt = 'Preview';
    f.appendChild(img);
    return { frame: f, img: img };
  }

  function nameOf(file, suffix, ext) {
    return (file.name || 'image').replace(/\.[^.]+$/, '') + suffix + '.' + (ext || 'jpg');
  }

  function mimeFor(fmt) {
    return fmt === 'png' ? 'image/png' : fmt === 'webp' ? 'image/webp' : 'image/jpeg';
  }

  /* ---------------- compressor ---------------- */

  T['image-compressor'] = {
    custom: function (host, api) {
      var form = api.el('form', 'tool-form');
      form.noValidate = true;
      form.addEventListener('submit', function (e) { e.preventDefault(); });
      form.appendChild(fileField('ic-file', false, 'image/*', 'Choose an image'));

      var opts = api.el('div', 'row');
      opts.innerHTML =
        '<div class="field"><label for="ic-fmt">Output format</label><select id="ic-fmt"><option value="jpeg">JPEG</option><option value="webp">WebP</option><option value="png">PNG</option></select></div>' +
        '<div class="field"><label for="ic-q">Quality (JPEG/WebP)</label><div class="range-line"><input id="ic-q" type="range" min="10" max="100" value="75"><output id="ic-qo">75</output></div></div>';
      form.appendChild(opts);

      var opts2 = api.el('div', 'row');
      opts2.innerHTML =
        '<div class="field"><label for="ic-w">Max width (px, 0 = keep)</label><input id="ic-w" type="number" value="0" min="0" step="10"></div>' +
        '<div class="field"><label for="ic-target">Target size (KB, optional)</label><input id="ic-target" type="number" value="0" min="0" step="10"></div>';
      form.appendChild(opts2);

      var pv = preview();
      var out = api.el('div', 'results');
      host.appendChild(form);
      host.appendChild(pv.frame);
      host.appendChild(out);

      var fileEl, img = null, lastUrl = null, sourceName = 'image';
      var seq = 0;

      function setPreview(blob) {
        if (lastUrl) URL.revokeObjectURL(lastUrl);
        lastUrl = URL.createObjectURL(blob);
        pv.img.src = lastUrl;
        pv.frame.hidden = false;
      }

      function draw(imgEl, maxW, white) {
        var scale = maxW > 0 && imgEl.width > maxW ? maxW / imgEl.width : 1;
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(imgEl.width * scale));
        c.height = Math.max(1, Math.round(imgEl.height * scale));
        var ctx = c.getContext('2d');
        if (white) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
        ctx.drawImage(imgEl, 0, 0, c.width, c.height);
        return c;
      }

      async function run() {
        if (!img) {
          api.renderResults(out, { note: { text: 'Choose an image to compress. Nothing leaves your device.' } });
          return;
        }
        var mySeq = ++seq;
        var fmt = document.getElementById('ic-fmt').value;
        var mime = mimeFor(fmt);
        var quality = parseInt(document.getElementById('ic-q').value, 10) / 100;
        var maxW = parseInt(document.getElementById('ic-w').value, 10) || 0;
        var target = parseInt(document.getElementById('ic-target').value, 10) || 0;
        var canvas = draw(img, maxW, fmt === 'jpeg');
        var blob;
        try {
          blob = await api.canvasToBlob(canvas, mime, quality);
        } catch (e) {
          if (mySeq === seq) api.renderResults(out, { note: { text: 'Could not encode the image. Try a different format.', warn: true } });
          return;
        }
        if (mySeq !== seq) return;

        if (target > 0 && blob.size > target * 1024 && fmt !== 'png') {
          var lo = 0.05, hi = quality;
          for (var i = 0; i < 8 && blob.size > target * 1024; i++) {
            var mid = (lo + hi) / 2;
            try { blob = await api.canvasToBlob(canvas, mime, mid); } catch (e) { break; }
            if (blob.size > target * 1024) hi = mid; else lo = mid;
          }
        }
        if (target > 0 && blob.size > target * 1024) {
          // shrink dimensions as a last resort
          var ratio = Math.sqrt((target * 1024) / blob.size) * 0.95;
          var c2 = document.createElement('canvas');
          c2.width = Math.max(1, Math.round(canvas.width * ratio));
          c2.height = Math.max(1, Math.round(canvas.height * ratio));
          c2.getContext('2d').drawImage(canvas, 0, 0, c2.width, c2.height);
          canvas = c2;
          try { blob = await api.canvasToBlob(canvas, mime, 0.8); } catch (e) {}
        }
        if (mySeq !== seq) return;

        setPreview(blob);
        var saved = img.file.size ? (1 - blob.size / img.file.size) * 100 : 0;
        api.renderResults(out, {
          primary: [{ label: 'Compressed size', value: api.bytes(blob.size), sub: 'Original ' + api.bytes(img.file.size) + (saved > 0 ? ' · ' + api.fmt(saved, 0) + '% smaller' : '') }],
          rows: [
            { label: 'Dimensions', value: canvas.width + ' × ' + canvas.height + ' px' },
            { label: 'Format', value: fmt.toUpperCase() },
            { label: 'Target met', value: target > 0 ? (blob.size <= target * 1024 ? 'Yes' : 'No — try a smaller width') : '—' }
          ]
        });
        var dl = button('Download', true);
        dl.addEventListener('click', function () { api.downloadBlob(blob, nameOf({ name: sourceName }, '-compressed', fmt === 'jpeg' ? 'jpg' : fmt)); });
        out.appendChild(dl);
      }

      form.addEventListener('change', async function (e) {
        var f = e.target.files && e.target.files[0];
        if (!f) return;
        sourceName = f.name;
        try {
          img = await api.loadImage(f);
          img.file = f;
          api.toast('Loaded ' + api.bytes(f.size));
          run();
        } catch (err) { api.toast('Could not read that image'); }
      });
      ['ic-fmt', 'ic-q', 'ic-w', 'ic-target'].forEach(function (id) {
        var el = document.getElementById(id);
        el.addEventListener('input', run);
        el.addEventListener('change', run);
      });
      document.getElementById('ic-q').addEventListener('input', function () {
        document.getElementById('ic-qo').textContent = this.value;
      });
      run();
    }
  };

  /* ---------------- resizer ---------------- */

  T['image-resizer'] = {
    custom: function (host, api) {
      var form = api.el('form', 'tool-form');
      form.noValidate = true;
      form.addEventListener('submit', function (e) { e.preventDefault(); });
      form.appendChild(fileField('ir-file', false, 'image/*', 'Choose an image'));

      var row = api.el('div', 'row');
      row.innerHTML =
        '<div class="field"><label for="ir-w">Width (px)</label><input id="ir-w" type="number" min="1" value="1200"></div>' +
        '<div class="field"><label for="ir-h">Height (px)</label><input id="ir-h" type="number" min="1" value="800"></div>';
      form.appendChild(row);

      var row2 = api.el('div');
      row2.innerHTML = '<label class="check"><input id="ir-lock" type="checkbox" checked> Keep aspect ratio</label>';
      form.appendChild(row2);

      var pv = preview();
      var out = api.el('div', 'results');
      host.appendChild(form);
      host.appendChild(pv.frame);
      host.appendChild(out);

      var img = null, lastUrl = null;
      var seq = 0;

      function run(changed) {
        if (!img) { api.renderResults(out, { note: { text: 'Choose an image to resize.' } }); return; }
        var mySeq = ++seq;
        var wEl = document.getElementById('ir-w');
        var hEl = document.getElementById('ir-h');
        var lock = document.getElementById('ir-lock').checked;
        var w = Math.max(1, parseInt(wEl.value, 10) || img.width);
        var h = Math.max(1, parseInt(hEl.value, 10) || img.height);
        if (lock) {
          if (changed === 'ir-h') { w = Math.max(1, Math.round(h * img.width / img.height)); wEl.value = w; }
          else { h = Math.max(1, Math.round(w * img.height / img.width)); hEl.value = h; }
        }
        var src = img.file && img.file.type;
        var type = src === 'image/png' ? 'image/png' : src === 'image/webp' ? 'image/webp' : 'image/jpeg';
        var ext = type === 'image/png' ? 'png' : type === 'image/webp' ? 'webp' : 'jpg';
        var c = document.createElement('canvas');
        c.width = w; c.height = h;
        var ctx = c.getContext('2d');
        if (type === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); }
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, w, h);
        c.toBlob(function (blob) {
          if (mySeq !== seq || !blob) return;
          if (lastUrl) URL.revokeObjectURL(lastUrl);
          lastUrl = URL.createObjectURL(blob);
          pv.img.src = lastUrl;
          pv.frame.hidden = false;
          api.renderResults(out, {
            primary: [{ label: 'New size', value: w + ' × ' + h + ' px', sub: api.bytes(blob.size) + ' · ' + ext.toUpperCase() }],
            rows: [{ label: 'Original', value: img.width + ' × ' + img.height + ' px' }]
          });
          var dl = button('Download', true);
          dl.addEventListener('click', function () {
            api.downloadBlob(blob, nameOf(img.file, '-' + w + 'x' + h, ext));
          });
          out.appendChild(dl);
        }, type, 0.92);
      }

      form.addEventListener('change', async function (e) {
        var f = e.target.files && e.target.files[0];
        if (!f) return;
        img = await api.loadImage(f);
        img.file = f;
        document.getElementById('ir-w').value = img.width;
        document.getElementById('ir-h').value = img.height;
        run();
      });
      ['ir-w', 'ir-h', 'ir-lock'].forEach(function (id) {
        var el = document.getElementById(id);
        el.addEventListener('input', function () { run(id); });
        el.addEventListener('change', function () { run(id); });
      });
      run();
    }
  };

  /* ---------------- format converter ---------------- */

  T['image-converter'] = {
    custom: function (host, api) {
      var form = api.el('form', 'tool-form');
      form.noValidate = true;
      form.addEventListener('submit', function (e) { e.preventDefault(); });
      form.appendChild(fileField('cv-file', false, 'image/*', 'Choose an image'));

      var row = api.el('div', 'row');
      row.innerHTML =
        '<div class="field"><label for="cv-fmt">Convert to</label><select id="cv-fmt"><option value="jpeg">JPEG</option><option value="png">PNG</option><option value="webp">WebP</option></select></div>' +
        '<div class="field"><label for="cv-q">Quality (lossy formats)</label><div class="range-line"><input id="cv-q" type="range" min="10" max="100" value="85"><output id="cv-qo">85</output></div></div>';
      form.appendChild(row);

      var pv = preview();
      var out = api.el('div', 'results');
      host.appendChild(form);
      host.appendChild(pv.frame);
      host.appendChild(out);

      var img = null, lastUrl = null;
      var seq = 0;

      async function run() {
        if (!img) { api.renderResults(out, { note: { text: 'Choose an image to convert.' } }); return; }
        var mySeq = ++seq;
        var fmt = document.getElementById('cv-fmt').value;
        var q = parseInt(document.getElementById('cv-q').value, 10) / 100;
        var c = document.createElement('canvas');
        c.width = img.width; c.height = img.height;
        var ctx = c.getContext('2d');
        if (fmt === 'jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
        ctx.drawImage(img, 0, 0);
        var blob;
        try {
          blob = await api.canvasToBlob(c, mimeFor(fmt), q);
        } catch (e) {
          if (mySeq === seq) api.renderResults(out, { note: { text: 'Could not encode the image.', warn: true } });
          return;
        }
        if (mySeq !== seq) return;
        if (lastUrl) URL.revokeObjectURL(lastUrl);
        lastUrl = URL.createObjectURL(blob);
        pv.img.src = lastUrl;
        pv.frame.hidden = false;
        api.renderResults(out, {
          primary: [{ label: 'Converted file', value: api.bytes(blob.size), sub: fmt.toUpperCase() + ' · ' + img.width + ' × ' + img.height }],
          rows: [{ label: 'Original size', value: api.bytes(img.file.size) }]
        });
        var dl = button('Download', true);
        dl.addEventListener('click', function () { api.downloadBlob(blob, nameOf(img.file, '-' + fmt, fmt === 'jpeg' ? 'jpg' : fmt)); });
        out.appendChild(dl);
      }

      form.addEventListener('change', async function (e) {
        var f = e.target.files && e.target.files[0];
        if (!f) return;
        img = await api.loadImage(f);
        img.file = f;
        run();
      });
      ['cv-fmt', 'cv-q'].forEach(function (id) {
        var el = document.getElementById(id);
        el.addEventListener('input', run);
        el.addEventListener('change', run);
      });
      document.getElementById('cv-q').addEventListener('input', function () {
        document.getElementById('cv-qo').textContent = this.value;
      });
      run();
    }
  };

  /* ---------------- passport photo ---------------- */

  var PRESETS = [
    { id: 'us', label: 'United States — 2×2 in (51×51 mm)', w: 600, h: 600 },
    { id: 'uk', label: 'United Kingdom — 35×45 mm', w: 413, h: 531 },
    { id: 'eu', label: 'EU / Schengen — 35×45 mm', w: 413, h: 531 },
    { id: 'ca', label: 'Canada — 50×70 mm', w: 591, h: 827 },
    { id: 'au', label: 'Australia — 35×45 mm', w: 413, h: 531 },
    { id: 'in', label: 'India — 51×51 mm', w: 602, h: 602 },
    { id: 'cn', label: 'China — 33×48 mm', w: 390, h: 567 }
  ];

  T['passport-photo'] = {
    custom: function (host, api) {
      var form = api.el('form', 'tool-form');
      form.noValidate = true;
      form.addEventListener('submit', function (e) { e.preventDefault(); });
      form.appendChild(fileField('pp-file', false, 'image/*', 'Choose a portrait'));

      var row = api.el('div', 'row');
      row.innerHTML =
        '<div class="field"><label for="pp-preset">Document</label><select id="pp-preset">' +
        PRESETS.map(function (p) { return '<option value="' + p.id + '">' + p.label + '</option>'; }).join('') +
        '</select></div>' +
        '<div class="field"><label for="pp-y">Vertical framing</label><div class="range-line"><input id="pp-y" type="range" min="0" max="100" value="45"><output id="pp-yo">45</output></div></div>';
      form.appendChild(row);

      var pv = preview();
      var out = api.el('div', 'results');
      host.appendChild(form);
      host.appendChild(pv.frame);
      host.appendChild(out);

      var img = null, lastUrl = null;

      function run() {
        if (!img) { api.renderResults(out, { note: { text: 'Choose a portrait photo. It stays on your device.' } }); return; }
        var p = PRESETS.filter(function (x) { return x.id === document.getElementById('pp-preset').value; })[0];
        var off = parseInt(document.getElementById('pp-y').value, 10) / 100;
        var targetRatio = p.w / p.h;
        var srcRatio = img.width / img.height;
        var sw, sh, sx, sy;
        if (srcRatio > targetRatio) {
          sh = img.height; sw = sh * targetRatio;
          sx = (img.width - sw) / 2; sy = 0;
        } else {
          sw = img.width; sh = sw / targetRatio;
          sx = 0; sy = (img.height - sh) * off;
        }
        var c = document.createElement('canvas');
        c.width = p.w; c.height = p.h;
        var ctx = c.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, p.w, p.h);
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, p.w, p.h);
        c.toBlob(function (blob) {
          if (lastUrl) URL.revokeObjectURL(lastUrl);
          lastUrl = URL.createObjectURL(blob);
          pv.img.src = lastUrl;
          pv.frame.hidden = false;
          api.renderResults(out, {
            primary: [{ label: 'Photo size', value: p.w + ' × ' + p.h + ' px', sub: 'At 300 DPI · ' + api.bytes(blob.size) }],
            rows: [
              { label: 'Document', value: p.label },
              { label: 'Print size', value: api.fmt(p.w / 300 * 25.4, 0) + ' × ' + api.fmt(p.h / 300 * 25.4, 0) + ' mm' }
            ],
            note: { text: 'Crop only. Check your document authority for head size, background and expression rules.' }
          });
          var dl = button('Download JPEG', true);
          dl.addEventListener('click', function () { api.downloadBlob(blob, nameOf(img.file, '-' + p.id + '-photo', 'jpg')); });
          out.appendChild(dl);
        }, 'image/jpeg', 0.95);
      }

      form.addEventListener('change', async function (e) {
        var f = e.target.files && e.target.files[0];
        if (!f) return;
        img = await api.loadImage(f);
        img.file = f;
        run();
      });
      ['pp-preset', 'pp-y'].forEach(function (id) {
        var el = document.getElementById(id);
        el.addEventListener('input', run);
        el.addEventListener('change', run);
      });
      document.getElementById('pp-y').addEventListener('input', function () {
        document.getElementById('pp-yo').textContent = this.value;
      });
      run();
    }
  };

  /* ---------------- favicon ---------------- */

  function icoFromPngs(items) {
    var header = new ArrayBuffer(6 + 16 * items.length);
    var dv = new DataView(header);
    dv.setUint16(0, 0, true);
    dv.setUint16(2, 1, true);
    dv.setUint16(4, items.length, true);
    var offset = 6 + 16 * items.length;
    items.forEach(function (it, i) {
      var o = 6 + i * 16;
      dv.setUint8(o, it.size >= 256 ? 0 : it.size);
      dv.setUint8(o + 1, it.size >= 256 ? 0 : it.size);
      dv.setUint8(o + 2, 0);
      dv.setUint8(o + 3, 0);
      dv.setUint16(o + 4, 1, true);
      dv.setUint16(o + 6, 32, true);
      dv.setUint32(o + 8, it.buf.byteLength, true);
      dv.setUint32(o + 12, offset, true);
      offset += it.buf.byteLength;
    });
    return new Blob([header].concat(items.map(function (i) { return i.buf; })), { type: 'image/x-icon' });
  }

  T['favicon-generator'] = {
    custom: function (host, api) {
      var form = api.el('form', 'tool-form');
      form.noValidate = true;
      form.addEventListener('submit', function (e) { e.preventDefault(); });
      form.appendChild(fileField('fv-file', false, 'image/*', 'Choose an image'));
      form.insertAdjacentHTML('beforeend', '<p class="hint">Use a square image of at least 512×512 for the sharpest result.</p>');

      var pv = preview();
      pv.frame.style.gap = '16px';
      pv.frame.style.flexWrap = 'wrap';
      pv.frame.style.display = 'flex';
      pv.img.style.maxHeight = '96px';
      var out = api.el('div', 'results');
      host.appendChild(form);
      host.appendChild(pv.frame);
      host.appendChild(out);

      var img = null;

      async function make(size) {
        var c = document.createElement('canvas');
        c.width = c.height = size;
        var ctx = c.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        var s = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
        var blob = await api.canvasToBlob(c, 'image/png');
        return { size: size, blob: blob, buf: await blob.arrayBuffer() };
      }

      async function run() {
        if (!img) { api.renderResults(out, { note: { text: 'Choose a square image to build the icon set.' } }); return; }
        pv.img.src = img.src;
        pv.frame.hidden = false;
        var sizes = [16, 32, 48, 180];
        var made = [];
        for (var i = 0; i < sizes.length; i++) made.push(await make(sizes[i]));
        var ico = icoFromPngs(made.slice(0, 3).map(function (m) { return { size: m.size, buf: m.buf }; }));

        api.renderResults(out, {
          primary: [{ label: 'Icon set ready', value: made.length + ' PNGs + 1 ICO', sub: '16, 32, 48 and 180 px' }],
          rows: made.map(function (m) { return { label: 'favicon-' + m.size + '.png', value: api.bytes(m.blob.size) }; })
        });

        var bar = api.el('div');
        bar.style.display = 'flex';
        bar.style.flexWrap = 'wrap';
        bar.style.gap = '8px';
        made.forEach(function (m) {
          var b = button('PNG ' + m.size);
          b.addEventListener('click', function () { api.downloadBlob(m.blob, 'favicon-' + m.size + '.png'); });
          bar.appendChild(b);
        });
        var icoBtn = button('Download favicon.ico', true);
        icoBtn.addEventListener('click', function () { api.downloadBlob(ico, 'favicon.ico'); });
        bar.appendChild(icoBtn);
        out.appendChild(bar);
      }

      form.addEventListener('change', async function (e) {
        var f = e.target.files && e.target.files[0];
        if (!f) return;
        img = await api.loadImage(f);
        run();
      });
      run();
    }
  };

  /* ---------------- PDF merge ---------------- */

  T['pdf-merge'] = {
    custom: function (host, api) {
      var form = api.el('form', 'tool-form');
      form.noValidate = true;
      form.addEventListener('submit', function (e) { e.preventDefault(); });
      form.appendChild(fileField('pm-file', true, 'application/pdf', 'Choose PDF files'));

      var list = api.el('ul', 'file-list');
      var out = api.el('div', 'results');
      host.appendChild(form);
      host.appendChild(list);
      host.appendChild(out);

      var files = [];

      function draw() {
        list.innerHTML = '';
        if (!files.length) {
          api.renderResults(out, { note: { text: 'Select two or more PDFs. They are merged in your browser and never uploaded.' } });
          return;
        }
        files.forEach(function (f, i) {
          var li = api.el('li');
          li.innerHTML = '<span class="name">' + api.esc(f.name) + '</span><span class="size">' + api.bytes(f.size) + '</span>';
          var up = button('↑'); up.title = 'Move up'; up.setAttribute('aria-label', 'Move ' + f.name + ' up');
          up.addEventListener('click', function () { if (i > 0) { var t = files[i - 1]; files[i - 1] = files[i]; files[i] = t; draw(); } });
          var down = button('↓'); down.title = 'Move down'; down.setAttribute('aria-label', 'Move ' + f.name + ' down');
          down.addEventListener('click', function () { if (i < files.length - 1) { var t = files[i + 1]; files[i + 1] = files[i]; files[i] = t; draw(); } });
          var rm = button('✕'); rm.title = 'Remove'; rm.setAttribute('aria-label', 'Remove ' + f.name);
          rm.addEventListener('click', function () { files.splice(i, 1); draw(); });
          li.appendChild(up); li.appendChild(down); li.appendChild(rm);
          list.appendChild(li);
        });
        var bar = api.el('div');
        bar.style.display = 'flex';
        bar.style.gap = '10px';
        bar.style.marginTop = '8px';
        var merge = button('Merge ' + files.length + (files.length === 1 ? ' PDF' : ' PDFs'), true);
        merge.disabled = files.length < 2;
        merge.addEventListener('click', doMerge);
        bar.appendChild(merge);
        list.appendChild(bar);
        api.renderResults(out, { note: { text: files.length < 2 ? 'Add at least one more PDF to merge.' : 'Ready to merge.' } });
      }

      async function doMerge() {
        if (!root.PDFLib) {
          api.renderResults(out, { note: { text: 'Loading the PDF engine…' } });
          try { await api.loadScript('/assets/vendor/pdf-lib.min.js'); }
          catch (e) { api.renderResults(out, { note: { text: 'Could not load the PDF engine. Check your connection and retry.', warn: true } }); return; }
        }
        api.renderResults(out, { note: { text: 'Merging…' } });
        try {
          var merged = await root.PDFLib.PDFDocument.create();
          for (var i = 0; i < files.length; i++) {
            var bytes = await api.readFile(files[i], 'buffer');
            var doc = await root.PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
            var pages = await merged.copyPages(doc, doc.getPageIndices());
            pages.forEach(function (p) { merged.addPage(p); });
          }
          var outBytes = await merged.save();
          var blob = new Blob([outBytes], { type: 'application/pdf' });
          api.renderResults(out, {
            primary: [{ label: 'Merged PDF', value: api.bytes(blob.size), sub: files.length + ' files · ' + merged.getPageCount() + ' pages' }]
          });
          var dl = button('Download merged.pdf', true);
          dl.addEventListener('click', function () { api.downloadBlob(blob, 'merged.pdf'); });
          out.appendChild(dl);
        } catch (e) {
          api.renderResults(out, { note: { text: 'Could not merge: ' + e.message + '. Encrypted PDFs may need their password removed first.', warn: true } });
        }
      }

      form.addEventListener('change', function (e) {
        var picked = e.target.files;
        for (var i = 0; i < picked.length; i++) files.push(picked[i]);
        e.target.value = '';
        draw();
      });
      draw();
    }
  };

  /* ---- aspect ratio ---- */
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  T['aspect-ratio-calculator'] = {
    fields: [
      { name: 'width', type: 'number', label: 'Width (px)', value: 1920, step: 1, min: 1, half: true },
      { name: 'height', type: 'number', label: 'Height (px)', value: 1080, step: 1, min: 1, half: true },
      {
        name: 'target', type: 'select', label: 'Scale to', value: '16:9',
        options: [
          { value: '1:1', label: '1:1 — square' },
          { value: '4:3', label: '4:3 — classic' },
          { value: '3:2', label: '3:2 — photo' },
          { value: '16:9', label: '16:9 — video/HD' },
          { value: '21:9', label: '21:9 — cinema' },
          { value: '9:16', label: '9:16 — story' }
        ]
      },
      {
        name: 'fit', type: 'select', label: 'How to fit', value: 'fit',
        options: [{ value: 'fit', label: 'Fit (letterbox, keep all pixels)' }, { value: 'crop', label: 'Crop (fill, cut the overflow)' }]
      }
    ],
    compute: function (v) {
      var a = A();
      if (!(v.width > 0) || !(v.height > 0)) return { note: { text: 'Both dimensions must be greater than zero.', warn: true } };
      var g = gcd(v.width, v.height);
      var ratio = (v.width / g) + ':' + (v.height / g);
      var t = v.target.split(':');
      var tw = +t[0], th = +t[1];
      var srcRatio = v.width / v.height, tgtRatio = tw / th;
      // Largest target-ratio rectangle that fits inside the source: keep the full
      // height when the source is wider than the target, the full width otherwise.
      var crop = srcRatio > tgtRatio
        ? [Math.round(v.height * tgtRatio), Math.round(v.height)]
        : [Math.round(v.width), Math.round(v.width / tgtRatio)];
      // Letterbox canvas: keeps every original pixel, padding the short side.
      var pad = srcRatio > tgtRatio
        ? [Math.round(v.width), Math.round(v.width / tgtRatio)]
        : [Math.round(v.height * tgtRatio), Math.round(v.height)];
      var scaled = v.fit === 'crop' ? crop : pad;
      return {
        primary: [{
          label: 'Aspect ratio',
          value: ratio,
          sub: v.width + ' × ' + v.height + ' reduces to ' + ratio + ' (÷ ' + g + ')'
        }],
        rows: [
          { label: (v.fit === 'crop' ? 'Cropped size' : 'Letterbox canvas') + ' for ' + v.target, value: scaled[0] + ' × ' + scaled[1] + ' px' },
          { label: 'Crop to ' + v.target + ' (largest area)', value: crop[0] + ' × ' + crop[1] + ' px' },
          { label: 'Ratio difference', value: a.fmt(Math.abs(srcRatio - tgtRatio), 3) + ' (' + (srcRatio > tgtRatio ? 'wider' : srcRatio < tgtRatio ? 'taller' : 'same') + ' than target)' }
        ],
        note: {
          text: v.fit === 'crop'
            ? 'Crop fills the target ratio by cutting the overflow — pixels are lost on one axis.'
            : 'Fit scales the whole frame into the target ratio — the shorter axis gets letterboxed.'
        }
      };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
