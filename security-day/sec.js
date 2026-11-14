/* ==========================================================================
   Security Day: shared helpers for the deck
   - Schemas: <b class="wire" data-from="a" data-to="b" data-id="w1"> inside a .schema becomes an SVG
     arrow between the nodes with those ids (it keeps data-step / data-on). A node that has a
     .dev__ico child is measured by that icon, so wires touch the icon and not the label.
   - Sec.send(schema, wireId, {text, kind, dur, rev, keep}): a packet rides along a wire (Web Animations).
   - Sec.scene(slideId, {steps:{n: async fn}, reset, back}): plays an animation when a step is reached
     going forward. Persistent states (lit nodes, owned machines) belong to data-on, not here.
   - Sec.ticker(slideId, el, make, ms): a log that scrolls while the slide is open.
   Classic script, works from file://. Load it after deck.js and call Sec.init() before Deck.init().
   ========================================================================== */
(function () {
  'use strict';

  var SVGNS = 'http://www.w3.org/2000/svg';
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var Sec = window.Sec = {};

  Sec.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  Sec.sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  Sec.replay = function (el, cls) { cls = cls || 'go'; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  Sec.pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };

  /* ---------- schemas ---------- */
  function geo(el) { return $(':scope > .dev__ico', el) || el; }
  function posIn(el, root) {
    var x = 0, y = 0, n = el;
    while (n && n !== root) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight };
  }
  // a wire that leaves or enters a device from below passes under its name, not through it
  function anchor(box, side, full) {
    full = full || box;
    if (side === 't') return { x: box.x + box.w / 2, y: box.y, dx: 0, dy: -1 };
    if (side === 'b') return { x: box.x + box.w / 2, y: full.y + full.h, dx: 0, dy: 1 };
    if (side === 'l') return { x: box.x, y: box.y + box.h / 2, dx: -1, dy: 0 };
    return { x: box.x + box.w, y: box.y + box.h / 2, dx: 1, dy: 0 };
  }
  function autoSides(a, b) {
    var dx = (b.x + b.w / 2) - (a.x + a.w / 2), dy = (b.y + b.h / 2) - (a.y + a.h / 2);
    if (Math.abs(dy) > Math.abs(dx) * 0.55) return dy > 0 ? ['b', 't'] : ['t', 'b'];
    return dx > 0 ? ['r', 'l'] : ['l', 'r'];
  }
  function bez(p0, p1, p2, p3, t) {
    var u = 1 - t;
    return {
      x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
      y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y
    };
  }

  function buildSchema(schema) {
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('class', 'wires');
    svg.setAttribute('aria-hidden', 'true');
    schema.insertBefore(svg, schema.firstChild);
    schema._wires = $$('.wire', schema).map(function (spec) {
      var path = document.createElementNS(SVGNS, 'path');
      var head = document.createElementNS(SVGNS, 'path');
      var cls = (spec.getAttribute('class') || '').replace(/\bwire\b/, '').trim();
      var dashed = /\bis-dash\b/.test(cls);
      path.setAttribute('class', cls);
      // pathLength 1 lets the draw effect work for any length; dashed wires keep real pixel dashes
      if (!dashed) path.setAttribute('pathLength', '1');
      head.setAttribute('class', ('wire-head ' + cls).trim());
      ['data-step', 'data-on'].forEach(function (a) {
        if (spec.hasAttribute(a)) { path.setAttribute(a, spec.getAttribute(a)); head.setAttribute(a, spec.getAttribute(a)); }
      });
      if (spec.hasAttribute('data-step') && !dashed) path.setAttribute('data-fx', spec.getAttribute('data-fx') || 'draw');
      svg.appendChild(path);
      if (!spec.hasAttribute('data-nohead')) svg.appendChild(head);
      var label = null;
      if (spec.getAttribute('data-label')) {
        label = document.createElementNS(SVGNS, 'text');
        label.setAttribute('class', 'wire-label' + (cls ? ' ' + cls : ''));
        label.textContent = spec.getAttribute('data-label');
        if (spec.hasAttribute('data-step')) label.setAttribute('data-step', spec.getAttribute('data-step'));
        svg.appendChild(label);
      }
      var w = {
        id: spec.getAttribute('data-id') || '', from: spec.getAttribute('data-from'), to: spec.getAttribute('data-to'),
        sides: (spec.getAttribute('data-sides') || '').split(/\s+/).filter(Boolean),
        bend: Number(spec.getAttribute('data-bend') || 0.5), gap: Number(spec.getAttribute('data-gap') || 8),
        nohead: spec.hasAttribute('data-nohead'), path: path, head: head, label: label, route: spec.getAttribute('data-route'),
        lx: Number(spec.getAttribute('data-lx') || 0), ly: Number(spec.getAttribute('data-ly') || -10)
      };
      spec.parentNode.removeChild(spec);
      return w;
    });
  }

  function layoutSchema(schema) {
    var svg = $('svg.wires', schema);
    if (!svg) return;
    svg.setAttribute('width', schema.offsetWidth);
    svg.setAttribute('height', schema.offsetHeight);
    (schema._wires || []).forEach(function (w) {
      var a = document.getElementById(w.from), b = document.getElementById(w.to);
      if (!a || !b) return;
      var A = posIn(geo(a), schema), B = posIn(geo(b), schema);
      var Af = posIn(a, schema), Bf = posIn(b, schema);
      var preset = (schema.getAttribute('data-wire-sides') || '').split(/\s+/).filter(Boolean);
      var sides = w.sides.length === 2 ? w.sides : preset.length === 2 ? preset : autoSides(A, B);
      var p0 = anchor(A, sides[0], Af), p3 = anchor(B, sides[1], Bf);
      var gap = w.gap, endGap = w.nohead ? gap : gap + 12;
      p0 = { x: p0.x + p0.dx * gap, y: p0.y + p0.dy * gap, dx: p0.dx, dy: p0.dy };
      p3 = { x: p3.x + p3.dx * endGap, y: p3.y + p3.dy * endGap, dx: p3.dx, dy: p3.dy };
      var along = p0.dx ? Math.abs(p3.x - p0.x) : Math.abs(p3.y - p0.y);
      var dist = Math.max(30, along * w.bend);
      var p1 = { x: p0.x + p0.dx * dist, y: p0.y + p0.dy * dist };
      var p2 = { x: p3.x + p3.dx * dist, y: p3.y + p3.dy * dist };
      var route = w.route || schema.getAttribute('data-wire-route') || 'curve';
      var f = function (n) { return n.toFixed(1); };
      var d;
      if (route === 'straight' || (Math.abs(p3.x - p0.x) < 1.5 || Math.abs(p3.y - p0.y) < 1.5)) {
        d = 'M' + f(p0.x) + ' ' + f(p0.y) + ' L' + f(p3.x) + ' ' + f(p3.y);
        p1 = p0; p2 = p3;
      } else if (route === 'elbow' && !p0.dx && !p3.dx) {
        var ym = (p0.y + p3.y) / 2, r = Math.min(14, Math.abs(p3.x - p0.x) / 2, Math.abs(p3.y - p0.y) / 4);
        var sx = p3.x > p0.x ? 1 : -1, sy = p3.y > p0.y ? 1 : -1;
        d = 'M' + f(p0.x) + ' ' + f(p0.y) + ' V' + f(ym - sy * r) + ' Q' + f(p0.x) + ' ' + f(ym) + ' ' + f(p0.x + sx * r) + ' ' + f(ym) +
          ' H' + f(p3.x - sx * r) + ' Q' + f(p3.x) + ' ' + f(ym) + ' ' + f(p3.x) + ' ' + f(ym + sy * r) + ' V' + f(p3.y);
        p1 = { x: p0.x, y: ym }; p2 = { x: p3.x, y: ym };
      } else {
        d = 'M' + f(p0.x) + ' ' + f(p0.y) + ' C' + f(p1.x) + ' ' + f(p1.y) + ' ' + f(p2.x) + ' ' + f(p2.y) + ' ' + f(p3.x) + ' ' + f(p3.y);
      }
      w.path.setAttribute('d', d);
      w.d = d;
      if (!w.nohead) {
        var tip = { x: p3.x - p3.dx * 12, y: p3.y - p3.dy * 12 };
        var ux = -p3.dx, uy = -p3.dy, px = -uy, py = ux;
        w.head.setAttribute('d', 'M' + tip.x + ' ' + tip.y + ' L' + (p3.x + px * 8) + ' ' + (p3.y + py * 8) + ' L' + (p3.x - px * 8) + ' ' + (p3.y - py * 8) + ' Z');
      }
      if (w.label) {
        var m = bez(p0, p1, p2, p3, 0.5);
        w.label.setAttribute('x', (m.x + w.lx).toFixed(1));
        w.label.setAttribute('y', (m.y + w.ly).toFixed(1));
        w.label.setAttribute('text-anchor', 'middle');
      }
    });
  }

  Sec.layout = function () { $$('.schema').forEach(layoutSchema); };
  Sec.init = function () {
    $$('.schema').forEach(buildSchema);
    Sec.layout();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(Sec.layout);
    window.addEventListener('load', Sec.layout);
  };
  Sec.wire = function (schema, id) { return (schema._wires || []).filter(function (w) { return w.id === id; })[0]; };

  /* ---------- packets ---------- */
  Sec.send = function (schema, wireId, o) {
    o = o || {};
    var w = Sec.wire(schema, wireId);
    if (!w || !w.d) return Promise.resolve(false);
    var el = document.createElement('div');
    el.className = 'pkt' + (o.kind ? ' is-' + o.kind : '') + (o.cls ? ' ' + o.cls : '');
    el.innerHTML = (o.icon ? Deck.icon(o.icon) : '') + (o.text ? '<span>' + (o.html ? o.text : Sec.esc(o.text)) + '</span>' : '');
    el.style.offsetPath = "path('" + w.d + "')";
    schema.appendChild(el);
    var from = o.rev ? '100%' : '0%', to = o.rev ? '0%' : '100%';
    var frames = [
      { offsetDistance: from, opacity: 0 },
      { offsetDistance: o.rev ? '92%' : '8%', opacity: 1, offset: 0.08 },
      { offsetDistance: o.rev ? '8%' : '92%', opacity: 1, offset: 0.92 },
      { offsetDistance: to, opacity: o.keep ? 1 : 0 }
    ];
    var anim = el.animate(frames, { duration: o.dur || 1400, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'forwards', delay: o.delay || 0 });
    (schema._live = schema._live || []).push(el);
    return anim.finished.then(function () {
      if (!o.keep) el.remove();
      return true;
    }, function () { el.remove(); return false; });
  };
  Sec.clear = function (schema) {
    if (!schema) return;
    (schema._live || []).forEach(function (el) { try { el.getAnimations().forEach(function (a) { a.cancel(); }); } catch (e) { /* ignore */ } el.remove(); });
    schema._live = [];
  };

  /* ---------- scenes: animations that play when a step is reached going forward ---------- */
  Sec.scene = function (slideId, cfg) {
    var slide = document.getElementById(slideId);
    var schema = cfg.schema ? $(cfg.schema, slide) : $('.schema', slide);
    var token = 0, last = 0;
    function ctx(my) {
      var c = {
        schema: schema,
        alive: function () { return my === token; },
        send: function (wire, o) { return my === token ? Sec.send(schema, wire, o).then(function (ok) { return ok && my === token; }) : Promise.resolve(false); },
        wait: function (ms) { return new Promise(function (r) { setTimeout(function () { r(my === token); }, ms); }); },
        el: function (id) { return document.getElementById(id); },
        cls: function (id, add, remove) {
          var e = document.getElementById(id); if (!e) return;
          (remove || '').split(/\s+/).filter(Boolean).forEach(function (k) { e.classList.remove(k); });
          (add || '').split(/\s+/).filter(Boolean).forEach(function (k) { e.classList.add(k); });
        }
      };
      return c;
    }
    function stop() { token++; Sec.clear(schema); }
    Deck.onSlide(slideId, {
      enter: function () { last = 0; stop(); if (cfg.reset) cfg.reset(ctx(token)); },
      leave: function () { stop(); if (cfg.reset) cfg.reset(ctx(token)); },
      step: function (s, n) {
        if (n > last) {
          stop();
          var c = ctx(token);
          // arriving more than one step ahead (going back into a slide): set the earlier states first
          if (cfg.back && n - last > 1) cfg.back(n - 1, c);
          if (cfg.steps && cfg.steps[n]) cfg.steps[n](c);
        } else if (n < last) { stop(); if (cfg.reset) cfg.reset(ctx(token)); if (cfg.back) cfg.back(n, ctx(token)); }
        last = n;
      }
    });
    return { ctx: function () { return ctx(token); }, stop: stop };
  };

  /* a log that keeps scrolling while its slide is open. make() returns {text, kind}; seed lines are shown at once */
  Sec.ticker = function (slideId, el, make, ms, seed) {
    var t = null;
    function add(l) {
      var row = document.createElement('div');
      row.className = 'logfeed__line' + (l.kind ? ' is-' + l.kind : '');
      row.innerHTML = l.html || Sec.esc(l.text);
      el.appendChild(row);
      while (el.children.length > (Number(el.getAttribute('data-max')) || 16)) el.removeChild(el.firstChild);
    }
    Deck.onSlide(slideId, {
      enter: function () {
        el.innerHTML = '';
        (seed || []).forEach(add);
        clearInterval(t);
        t = setInterval(function () { add(make()); }, ms || 700);
      },
      leave: function () { clearInterval(t); t = null; }
    });
  };

  /* ---------- AI: copy a CRAFT prompt ---------- */
  Sec.copy = function (text, btn, msg) {
    function done() {
      if (btn) {
        btn.classList.add('is-done');
        btn.innerHTML = Deck.icon('check') + 'Copied';
        setTimeout(function () { btn.classList.remove('is-done'); btn.innerHTML = Deck.icon('copy') + 'Copy'; }, 2200);
      }
      Deck.toast(msg || 'Prompt copied. Paste it into your AI tool.');
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { if (document.execCommand('copy')) done(); else Deck.toast('Copy failed. Select the prompt and press Ctrl+C.'); }
      catch (e) { Deck.toast('Copy failed. Select the prompt and press Ctrl+C.'); }
      ta.remove();
    }
    try {
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    } catch (e) { fallback(); }
  };
  Sec.craftText = function (box) {
    var parts = $$('.craft__part', box);
    if (parts.length) return parts.map(function (p) { return p.getAttribute('data-label') + '\n' + $('.craft__text', p).textContent.trim(); }).join('\n\n');
    var short = $('.craft__short', box);
    return short ? short.textContent.replace(/\s+/g, ' ').trim() : '';
  };
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-craft-copy]');
    if (!btn) return;
    e.stopPropagation();
    Sec.copy(Sec.craftText(btn.closest('.craft')), btn);
  });
})();
