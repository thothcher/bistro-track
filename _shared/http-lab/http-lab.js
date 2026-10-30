/* ==========================================================================
   HTTP Lab: the four HTTP methods, seen from the inside.
   A rotating drum picks GET, POST, PUT or DELETE. Under it: the database and the server on the left, the
   browser (PC or phone) on the right, and the road between them where the request and the response travel.
   Everything is read from a Swagger / OpenAPI document: which operations exist, what a body looks like,
   which ones are locked, which status code the document promises. Nothing is ever sent to the server:
   the animation is a simulation.
   Plain script, no dependencies, works from file://.
   Pure part (parser, samples) is testable in Node: require("./http-lab.js").
   ========================================================================== */
(function (global) {
  'use strict';

  /* ===================================================================== */
  /* 1. The pure part: reading a Swagger / OpenAPI document                  */
  /* ===================================================================== */

  var METHODS = ['GET', 'POST', 'PUT', 'DELETE'];

  function lookup(doc, ref) {
    var parts = String(ref).replace(/^#\//, '').split('/');
    var cur = doc;
    for (var i = 0; i < parts.length && cur; i++) cur = cur[decodeURIComponent(parts[i]).replace(/~1/g, '/').replace(/~0/g, '~')];
    return cur;
  }
  function deref(doc, node) {
    var guard = 0;
    while (node && node.$ref && guard++ < 20) node = lookup(doc, node.$ref);
    return node || {};
  }
  function hostOf(doc, meta) {
    try {
      if (meta && meta.url) return new URL(meta.url).host;
      if (doc.servers && doc.servers[0] && /^https?:/.test(doc.servers[0].url)) return new URL(doc.servers[0].url).host;
      if (doc.host) return doc.host;
    } catch (e) { /* fall through */ }
    return 'api.example.com';
  }

  /* "🔐 Admin. Soft delete — returns the deleted resource. TRAP: …"  ->  "Soft delete — returns the deleted resource." */
  function cleanText(text) {
    var t = String(text || '').replace(/\s+/g, ' ').trim();
    t = t.replace(/^(🔐|🔓)\s*[^.]*\.\s*/, '');
    t = t.replace(/\s*TRAP\b.*$/i, '').trim();
    if (t.length > 150) t = t.slice(0, 147).replace(/\s+\S*$/, '') + '…';
    return t;
  }
  function lastSegment(path) { var s = path.split('/').filter(Boolean); return s[s.length - 1] || ''; }
  function isItemPath(path) { return /^\{.+\}$/.test(lastSegment(path)); }
  function resKey(path) { return isItemPath(path) ? path.replace(/\/[^/]+$/, '') : path; }

  var ACTION_WORDS = /login|logout|register|refresh|sync|reset|validate|upload|token|checkout|crash|seed|password/i;
  function effectOf(method, path) {
    var item = isItemPath(path);
    if (method === 'GET') return item ? 'read-one' : 'read-list';
    if (method === 'POST') return item ? 'update' : (ACTION_WORDS.test(lastSegment(path)) ? 'action' : 'create');
    if (method === 'PUT' || method === 'PATCH') return 'update';
    return 'delete';
  }

  function buildOp(doc, v2, path, method, op, shared) {
    var text = (op.summary || '') + ' ' + (op.description || '');
    var params = (shared || []).concat(op.parameters || []).map(function (p) { return deref(doc, p); });
    var body = null;
    if (v2) { var bp = params.filter(function (p) { return p.in === 'body'; })[0]; body = bp ? (bp.schema || {}) : null; }
    else if (op.requestBody) {
      var rb = deref(doc, op.requestBody), c = rb.content || {};
      var ct = c['application/json'] ? 'application/json' : Object.keys(c)[0];
      if (ct) body = c[ct].schema || {};
    }
    var codes = Object.keys(op.responses || {});
    var ok2 = codes.filter(function (k) { return /^2/.test(k); })[0], documented = !!ok2;
    var ok = ok2 || (method === 'POST' && !isItemPath(path) && !ACTION_WORDS.test(lastSegment(path)) ? '201' : '200');
    var r = deref(doc, (op.responses || {})[ok2 || '']);
    var rs = v2 ? r.schema : ((r.content && (r.content['application/json'] || r.content[Object.keys(r.content)[0]])) || {}).schema;
    var locked, role = null;
    if (/🔐/.test(text)) { locked = true; var m = text.match(/🔐\s*([^.:(]+)/); role = m ? m[1].trim() : null; }
    else if (/🔓/.test(text)) locked = false;
    else if (op.security) locked = op.security.length > 0;
    else locked = !!(doc.security && doc.security.length);
    if (role && /^jwt$/i.test(role)) role = 'any signed-in user';
    return {
      method: method, path: path, effect: effectOf(method, path), key: resKey(path),
      summary: cleanText(op.summary || op.description || ''), locked: locked, role: role,
      params: params.filter(function (p) { return p.in === 'query' || p.in === 'path' || p.in === 'header'; }),
      body: body, okCode: ok, documented: documented, okSchema: rs || null, tag: (op.tags || [])[0] || ''
    };
  }

  function baseOf(doc) {
    try {
      if (doc.swagger) return (doc.basePath && doc.basePath !== '/') ? doc.basePath.replace(/\/$/, '') : '';
      var u = doc.servers && doc.servers[0] && doc.servers[0].url; if (!u) return '';
      if (u.charAt(0) === '/') return u.replace(/\/$/, '');
      var p = new URL(u).pathname; return p === '/' ? '' : p.replace(/\/$/, '');
    } catch (e) { return ''; }
  }
  function parseSpec(doc, meta) {
    if (!doc || typeof doc !== 'object' || !doc.paths || typeof doc.paths !== 'object') {
      throw new Error('This does not look like a Swagger / OpenAPI document (it has no "paths").');
    }
    var v2 = !!doc.swagger, ops = [];
    Object.keys(doc.paths).forEach(function (path) {
      var item = doc.paths[path] || {};
      ['get', 'post', 'put', 'patch', 'delete'].forEach(function (m) {
        if (item[m]) ops.push(buildOp(doc, v2, path, m.toUpperCase(), item[m], item.parameters));
      });
    });
    if (!ops.length) throw new Error('The document has no GET, POST, PUT, PATCH or DELETE operations.');
    return { title: (doc.info && doc.info.title) || 'API', version: (doc.info && doc.info.version) || '', host: hostOf(doc, meta), base: baseOf(doc), v2: v2, doc: doc, ops: ops, builtin: !!(meta && meta.builtin) };
  }

  /* operations for one drum face: PATCH belongs to PUT */
  function opsFor(spec, method) {
    return spec.ops.filter(function (o) { return o.method === method || (method === 'PUT' && o.method === 'PATCH'); });
  }

  /* the resource that has the most methods: that is the story we tell */
  var NICE = /dish|product|pet|user|item|todo|post|book|article|order|menu|customer|task|movie|recipe/i;
  function pickDefaults(spec) {
    var groups = {};
    spec.ops.forEach(function (o) { (groups[o.key] = groups[o.key] || []).push(o); });
    var best = null, bestScore = -1;
    Object.keys(groups).forEach(function (k) {
      var g = groups[k], seen = {};
      g.forEach(function (o) { seen[o.method === 'PATCH' ? 'PUT' : o.method] = 1; });
      var score = Object.keys(seen).filter(function (m) { return METHODS.indexOf(m) > -1; }).length * 10;
      if (NICE.test(lastSegment(k))) score += 6;
      if (/auth|login|admin|seed|system|analytics|profile|learning/i.test(k)) score -= 3;
      if (score > bestScore) { best = k; bestScore = score; }
    });
    var g = groups[best] || spec.ops, pick = {};
    METHODS.forEach(function (m) {
      var cand = g.filter(function (o) { return o.method === m || (m === 'PUT' && o.method === 'PATCH'); });
      if (m === 'GET') cand = cand.sort(function (a, b) { return (a.effect === 'read-list' ? 0 : 1) - (b.effect === 'read-list' ? 0 : 1); });
      pick[m] = cand[0] || opsFor(spec, m)[0] || null;
    });
    return { key: best, ops: pick };
  }

  /* ---- sample values ------------------------------------------------- */
  function strHint(hint, format) {
    var h = String(hint || '').toLowerCase();
    if (format === 'date-time' || /(^|_)at$|timestamp/.test(h)) return '2026-10-29T10:00:00Z';
    if (format === 'date') return '2026-10-29';
    if (format === 'uuid') return '3fa85f64-5717-4562-b3fc-2c963f66afa6';
    if (format === 'email' || /email/.test(h)) return 'maria@example.com';
    if (/url|link|photo/.test(h)) return 'https://example.com/photo.jpg';
    if (/password/.test(h)) return '••••••••';
    if (/token/.test(h)) return 'eyJhbGciOiJIUzI1NiIs…';
    if (/status/.test(h)) return 'available';
    if (/desc/.test(h)) return 'A short description';
    if (/name|title/.test(h)) return 'Example name';
    return 'string';
  }
  function numHint(hint, type) {
    var h = String(hint || '').toLowerCase();
    if (/price|amount|total|cost/.test(h)) return 12.5;
    if (/quantity|count|qty/.test(h)) return 2;
    if (/expires/.test(h)) return 120;
    return type === 'integer' ? 1 : 1.5;
  }
  function sample(doc, schema, hint, depth) {
    depth = depth || 0;
    if (depth > 4) return null;
    schema = deref(doc, schema);
    if (schema.example !== undefined) return schema.example;
    if (schema.default !== undefined && typeof schema.default !== 'object') return schema.default;
    if (schema.enum && schema.enum.length) return schema.enum[0];
    if (schema.allOf) { var merged = {}; schema.allOf.forEach(function (s) { var v = sample(doc, s, hint, depth + 1); if (v && typeof v === 'object') Object.keys(v).forEach(function (k) { merged[k] = v[k]; }); }); return merged; }
    if (schema.oneOf || schema.anyOf) return sample(doc, (schema.oneOf || schema.anyOf)[0], hint, depth + 1);
    var type = schema.type || (schema.properties ? 'object' : (schema.items ? 'array' : 'string'));
    if (type === 'object') {
      var o = {}, props = schema.properties || {};
      Object.keys(props).slice(0, 9).forEach(function (k) { o[k] = sample(doc, props[k], k, depth + 1); });
      return o;
    }
    if (type === 'array') return [sample(doc, schema.items || {}, hint, depth + 1)];
    if (type === 'integer' || type === 'number') return numHint(hint, type);
    if (type === 'boolean') return true;
    return strHint(hint, schema.format);
  }

  /* ---- the table (the "database") ------------------------------------ */
  function scalarProp(doc, p) { var t = deref(doc, p).type; return t === 'string' || t === 'integer' || t === 'number' || t === 'boolean' || !t; }
  function itemSchemaOf(doc, schema) {
    var s = deref(doc, schema);
    if (!s || (!s.type && !s.properties && !s.items)) return null;
    if (s.type === 'array') return s.items || null;
    if (s.properties) {
      var arrKey = Object.keys(s.properties).filter(function (k) { return deref(doc, s.properties[k]).type === 'array'; })[0];
      if (arrKey && /items|data|results|content|list|records/i.test(arrKey)) return deref(doc, s.properties[arrKey]).items || null;
    }
    return s;
  }
  function rowSchemaFor(spec, key) {
    var doc = spec.doc, g = spec.ops.filter(function (o) { return o.key === key; });
    var tries = [
      g.filter(function (o) { return o.method === 'GET' && o.effect === 'read-list'; })[0],
      g.filter(function (o) { return o.method === 'GET'; })[0],
      g.filter(function (o) { return o.method === 'POST' || o.method === 'PUT'; })[0]
    ];
    for (var i = 0; i < tries.length; i++) {
      var t = tries[i]; if (!t) continue;
      var sch = i < 2 ? (t.okSchema && itemSchemaOf(doc, t.okSchema)) : t.body;
      if (sch && Object.keys(deref(doc, sch).properties || {}).length) return sch;
    }
    return null;
  }
  function pickColumns(doc, schema) {
    var props = deref(doc, schema).properties || {};
    var keys = Object.keys(props).filter(function (k) { return scalarProp(doc, props[k]) && !/desc|note|comment|image|photo|url|token|password/i.test(k); });
    var rank = function (k) { return /^id$/i.test(k) ? 0 : /name|title/i.test(k) ? 1 : /price|amount|total/i.test(k) ? 2 : /status|category/i.test(k) ? 3 : 4; };
    keys = keys.map(function (k, i) { return [k, i]; }).sort(function (a, b) { return rank(a[0]) - rank(b[0]) || a[1] - b[1]; }).map(function (x) { return x[0]; });
    return keys.slice(0, 4);
  }
  function singular(w) { return /ies$/i.test(w) ? w.replace(/ies$/i, 'y') : /(sh|ch|x|ss)es$/i.test(w) ? w.replace(/es$/i, '') : w.replace(/s$/i, ''); }
  var WORDS = ['Alpha', 'Bravo', 'Charlie', 'Delta', 'Echo', 'Foxtrot', 'Golf', 'Hotel'];
  function makeRows(spec, key, n) {
    var doc = spec.doc, sch = rowSchemaFor(spec, key);
    var noun = singular(lastSegment(key)).replace(/^./, function (c) { return c.toUpperCase(); }) || 'Item';
    if (!sch) { var cols0 = ['id', 'name']; var rows0 = []; for (var a = 0; a < n; a++) rows0.push({ id: a + 1, name: noun + ' ' + WORDS[a] }); return { cols: cols0, rows: rows0, schema: null, noun: noun }; }
    var cols = pickColumns(doc, sch), base = sample(doc, sch), rows = [];
    for (var i = 0; i < n; i++) {
      var r = JSON.parse(JSON.stringify(base || {}));
      cols.forEach(function (c, ci) {
        var v = r[c];
        if (/^id$/i.test(c) && typeof v === 'number') r[c] = i + 1;
        else if (/name|title/i.test(c) && typeof v === 'string') r[c] = noun + ' ' + WORDS[i % WORDS.length];
        else if (typeof v === 'number') r[c] = Math.round(v * (1 + i * 0.2) * 100) / 100;
        else if (typeof v === 'boolean') r[c] = i % 3 !== 2;
        else if (typeof v === 'string' && spec.doc && ((deref(doc, deref(doc, sch).properties[c]) || {}).enum)) { var en = deref(doc, deref(doc, sch).properties[c]).enum; r[c] = en[i % en.length]; }
        else if (typeof v === 'string' && v === 'string') r[c] = c + ' ' + (i + 1);
      });
      rows.push(r);
    }
    return { cols: cols, rows: rows, schema: sch, noun: noun };
  }

  var core = {
    METHODS: METHODS, parseSpec: parseSpec, opsFor: opsFor, pickDefaults: pickDefaults, sample: sample, deref: deref,
    makeRows: makeRows, effectOf: effectOf, cleanText: cleanText, resKey: resKey, rowSchemaFor: rowSchemaFor, pickColumns: pickColumns
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof document === 'undefined') return;

  /* ===================================================================== */
  /* 2. The visual part                                                      */
  /* ===================================================================== */

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var MM = {
    GET: { cls: 'get', word: 'READ', say: 'Ask the server for data. Nothing changes.', facts: [['Body', 'none', 0], ['Safe', 'yes', 1], ['Repeat', 'same result', 1]], sql: 'SELECT' },
    POST: { cls: 'post', word: 'CREATE', say: 'Send something new. The server makes a new item.', facts: [['Body', 'yes', 1], ['Safe', 'no', 0], ['Repeat', 'a new item', 0]], sql: 'INSERT' },
    PUT: { cls: 'put', word: 'REPLACE', say: 'Send the whole item again. It replaces the old one.', facts: [['Body', 'yes', 1], ['Safe', 'no', 0], ['Repeat', 'same result', 1]], sql: 'UPDATE' },
    DELETE: { cls: 'delete', word: 'REMOVE', say: 'Ask the server to remove one item.', facts: [['Body', 'none', 0], ['Safe', 'no', 0], ['Repeat', 'same result', 1]], sql: 'DELETE' }
  };
  var STATUS = { 200: 'OK', 201: 'Created', 202: 'Accepted', 204: 'No Content', 401: 'Unauthorized', 403: 'Forbidden', 404: 'Not Found' };
  var PHASE_NAMES = ['Ready', 'The browser builds it', 'The request travels', 'The server works', 'The answer is built', 'The response travels', 'The page updates'];
  var STEP_NAMES = ['Route', 'Token', 'Validate', 'Database', 'Respond'];

  var ICON = {
    db: '<svg viewBox="0 0 64 72" aria-hidden="true"><path d="M8 14v44c0 6 11 10 24 10s24-4 24-10V14" class="b"/><ellipse cx="32" cy="14" rx="24" ry="9" class="t"/><path d="M8 30c0 6 11 10 24 10s24-4 24-10M8 46c0 6 11 10 24 10s24-4 24-10" class="l"/></svg>',
    rack: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="6" width="48" height="16" rx="4" class="b"/><rect x="8" y="26" width="48" height="16" rx="4" class="b"/><rect x="8" y="46" width="48" height="12" rx="4" class="b"/><circle cx="18" cy="14" r="2.5" class="led"/><circle cx="18" cy="34" r="2.5" class="led"/><circle cx="18" cy="52" r="2.5" class="led"/><path d="M30 14h18M30 34h18M30 52h14" class="l"/></svg>',
    pc: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="7" width="38" height="25" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M17 41h14M24 32v9" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    phone: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="13" y="4" width="22" height="40" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M21 38h6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h4v16H7zM13 4h4v16h-4z" fill="currentColor"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 5L8 12l9 7V5zM6 5h2v14H6z" fill="currentColor"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l9 7-9 7V5zM16 5h2v14h-2z" fill="currentColor"/></svg>',
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-7 6 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 7 6-7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    pen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
    reload: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 8a8 8 0 1 0 1 6M19 3v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cross: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'
  };

  /* ---- the built-in dish data (for the Bistro spec) ------------------- */
  var FALLBACK_DISHES = [
    { id: 4, name: 'Quiche Lorraine', price: 15, categoryName: 'Starters', imageUrl: '/images/quiche-lorraine.jpg' },
    { id: 5, name: 'Coq au Vin', price: 32, categoryName: 'Main Courses', imageUrl: '/images/coq-au-vin.jpg' },
    { id: 14, name: 'Baguette Tradition', price: 5, categoryName: 'Bakery & Pastries', imageUrl: '/images/baguette.jpg' },
    { id: 15, name: 'Crème Brûlée', price: 13, categoryName: 'Desserts', imageUrl: '/images/creme-brulee.jpg' },
    { id: 26, name: 'Citron Pressé', price: 8, categoryName: 'Drinks', imageUrl: '/images/citron-presse.jpg' },
    { id: 24, name: 'Café au Lait', price: 7, categoryName: 'Drinks', imageUrl: '/images/cafe-au-lait.jpg' }
  ];
  function bistroRows(limit) {
    var all = (global.BISTRO && global.BISTRO.dishes) || FALLBACK_DISHES;
    var ids = [4, 5, 14, 15, 26, 24];
    var rows = ids.map(function (id) { return all.filter(function (d) { return d.id === id; })[0] || FALLBACK_DISHES.filter(function (d) { return d.id === id; })[0]; }).filter(Boolean);
    return rows.slice(0, limit || 6).map(function (d) { return { id: d.id, name: d.name, price: d.price, category: d.categoryName, imageUrl: d.imageUrl }; });
  }

  var ERR = {
    bistro: {
      401: { status: 401, error: 'UNAUTHORIZED', message: 'This endpoint requires a valid Bearer token. Log in at POST /api/v1/auth/login.', details: null, traceId: '0HNN…' },
      403: { status: 403, error: 'FORBIDDEN', message: 'Your token is valid, but your role is not allowed to access this endpoint.', details: null, traceId: '0HNN…' }
    },
    generic: { 401: { code: 401, message: 'Unauthorized' }, 403: { code: 403, message: 'Forbidden' } }
  };

  /* ---- small helpers --------------------------------------------------- */
  function bytes(o) { try { return new TextEncoder().encode(typeof o === 'string' ? o : JSON.stringify(o)).length; } catch (e) { return JSON.stringify(o).length; } }
  function json(o, indent) { return JSON.stringify(o, null, indent == null ? 2 : indent); }
  function price(n) { return '$' + (Number.isInteger(n) ? n : Number(n).toFixed(2)); }
  function cap(s) { return String(s).charAt(0).toUpperCase() + String(s).slice(1); }
  function shortPath(p) { var parts = p.split('/').filter(Boolean); return '/' + (parts.length > 2 ? parts.slice(-2).join('/') : parts.join('/')); }

  /* ===================================================================== */
  /* 3. mount()                                                              */
  /* ===================================================================== */
  function mount(rootEl, opts) {
    opts = opts || {};
    var imgBase = opts.imgBase == null ? '../../_shared/img/dishes/' : opts.imgBase;
    var spec = null, def = null, view = null; // view: the current resource (table, cards, ops)
    var st = { m: 0, p: 0, turn: 0, out: 'ok', dev: opts.device || 'pc', speed: 1, playing: false, opIdx: { GET: 0, POST: 0, PUT: 0, DELETE: 0 } };
    var timers = [], fxTimers = [], typeToken = 0, playToken = 0;

    rootEl.classList.add('hlab');
    rootEl.classList.add('no-swipe');
    if (opts.buttons === false) rootEl.classList.add('hlab--nobtn'); // no arrows, no method tabs: roll the drum itself
    rootEl.innerHTML = template();
    var el = {
      cyl: $('.hlab__cyl', rootEl), drum: $('.hlab__drum', rootEl), tabs: $$('.hlab__tab', rootEl),
      server: $('.hlab__host', rootEl), sql: $('.hlab__sql', rootEl), table: $('.hlab__table', rootEl), steps: $('.hlab__steps', rootEl),
      reqLane: $('.hlab__lane--req', rootEl), resLane: $('.hlab__lane--res', rootEl), pkReq: $('.hlab__pk--req', rootEl), pkRes: $('.hlab__pk--res', rootEl),
      inspector: $('.hlab__insp', rootEl), inspTitle: $('.hlab__insp-title', rootEl),
      device: $('.hlab__device', rootEl), url: $('.hlab__url', rootEl), connect: $('.hlab__connect', rootEl), status: $('.hlab__status', rootEl),
      toolbar: $('.hlab__toolbar', rootEl), cards: $('.hlab__cards', rootEl), detail: $('.hlab__detail', rootEl), toast: $('.hlab__toast', rootEl), pageTitle: $('.hlab__ptitle', rootEl),
      select: $('.hlab__select', rootEl), outcome: $('.hlab__outcome', rootEl), caption: $('.hlab__cap-text', rootEl), capNum: $('.hlab__cap-num', rootEl),
      dots: $('.hlab__dots', rootEl), play: $('.hlab__btn--play', rootEl), file: $('.hlab__file', rootEl)
    };

    /* ---------------- template ---------------- */
    function template() {
      var faces = METHODS.map(function (m, i) {
        var d = MM[m];
        return '<div class="hlab__face hlab__face--' + d.cls + '" data-i="' + i + '"><div class="hlab__fm">' + m + '</div><div class="hlab__fx"><p class="hlab__fw">' + d.word + '</p><p class="hlab__fs">' + d.say + '</p></div><ul class="hlab__ff">' +
          d.facts.map(function (f) { return '<li class="' + (f[2] ? 'is-yes' : 'is-no') + '"><b>' + f[0] + '</b><span>' + f[1] + '</span></li>'; }).join('') + '</ul></div>';
      }).join('');
      var tabs = METHODS.map(function (m, i) { return '<button type="button" class="hlab__tab hlab__tab--' + MM[m].cls + '" data-i="' + i + '">' + m + '</button>'; }).join('');
      var pills = STEP_NAMES.map(function (n, i) { return '<li class="hlab__pill" style="--i:' + i + '"><i>' + (i + 1) + '</i>' + n + '</li>'; }).join('');
      var dots = PHASE_NAMES.map(function (n, i) { return '<button type="button" class="hlab__dot" data-p="' + i + '" title="' + n + '"><i></i></button>'; }).join('');
      return '' +
        '<div class="hlab__top">' +
        '<div class="hlab__arrows"><button type="button" class="hlab__rot" data-dir="-1" aria-label="Previous method">' + ICON.up + '</button><button type="button" class="hlab__rot" data-dir="1" aria-label="Next method">' + ICON.down + '</button></div>' +
        '<div class="hlab__drumwrap"><i class="hlab__bracket hlab__bracket--l"></i><div class="hlab__drum" aria-live="polite"><div class="hlab__cyl">' + faces + '</div><i class="hlab__shade"></i></div><i class="hlab__bracket hlab__bracket--r"></i></div>' +
        '<div class="hlab__tabs">' + tabs + '</div>' +
        '</div>' +
        '<div class="hlab__stage">' +
        '<section class="hlab__server"><header><span class="hlab__ico hlab__ico--rack">' + ICON.rack + '</span><div><p class="hlab__lbl">Server</p><p class="hlab__host">api.example.com</p></div><i class="hlab__led"></i></header>' +
        '<div class="hlab__dbrow"><span class="hlab__ico hlab__ico--db">' + ICON.db + '</span><div class="hlab__sqlbox"><p class="hlab__lbl">Database · SQL <em>(illustration)</em></p><code class="hlab__sql">SELECT * FROM dishes</code></div></div>' +
        '<div class="hlab__table" role="table"></div><ol class="hlab__steps">' + pills + '</ol></section>' +
        '<section class="hlab__pipe"><div class="hlab__lane hlab__lane--req"><span class="hlab__lane-t">REQUEST<b>←</b></span><i class="hlab__flow"></i><div class="hlab__pk hlab__pk--req"></div></div>' +
        '<div class="hlab__inspector"><p class="hlab__insp-title">Inside the packet</p><div class="hlab__insp"></div></div>' +
        '<div class="hlab__lane hlab__lane--res"><span class="hlab__lane-t">RESPONSE<b>→</b></span><i class="hlab__flow"></i><div class="hlab__pk hlab__pk--res"></div></div></section>' +
        '<section class="hlab__client"><div class="hlab__switch" role="group" aria-label="Device"><button type="button" data-dev="pc" aria-label="Computer">' + ICON.pc + '</button><button type="button" data-dev="phone" aria-label="Phone">' + ICON.phone + '</button></div>' +
        '<div class="hlab__device"><div class="hlab__screen"><div class="hlab__bar"><span class="hlab__lock">' + ICON.link + '</span><input class="hlab__url" type="text" spellcheck="false" autocomplete="off" aria-label="Swagger URL" placeholder="Paste a Swagger / OpenAPI link" value=""><button type="button" class="hlab__connect">Connect</button></div>' +
        '<p class="hlab__status"></p><div class="hlab__page"><div class="hlab__phead"><b class="hlab__ptitle">Le Bistro</b><div class="hlab__toolbar"></div></div><div class="hlab__cards"></div><div class="hlab__detail"></div><div class="hlab__toast"></div></div></div><i class="hlab__stand"></i></div>' +
        '<input class="hlab__file" type="file" accept=".json,application/json" hidden></section>' +
        '</div>' +
        '<div class="hlab__foot"><div class="hlab__ctl"><button type="button" class="hlab__btn hlab__btn--prev" aria-label="Back one step">' + ICON.prev + '</button><button type="button" class="hlab__btn hlab__btn--play" aria-label="Play">' + ICON.play + '<span>Play</span></button><button type="button" class="hlab__btn hlab__btn--next" aria-label="Next step">' + ICON.next + '</button>' +
        '<div class="hlab__speed" role="group" aria-label="Speed"><button type="button" data-s="0.6">0.5×</button><button type="button" data-s="1" class="is-on">1×</button><button type="button" data-s="1.8">2×</button></div>' +
        '<label class="hlab__pick">Endpoint <select class="hlab__select" aria-label="Endpoint"></select></label>' +
        '<div class="hlab__outcome" role="group" aria-label="What if"><span>What if</span><button type="button" data-o="ok" class="is-on">All good</button><button type="button" data-o="401">No token</button><button type="button" data-o="403">Wrong role</button></div></div>' +
        '<div class="hlab__cap"><span class="hlab__cap-num">0</span><p class="hlab__cap-text"></p><div class="hlab__dots">' + dots + '</div></div></div>';
    }

    /* ---------------- spec and resource ---------------- */
    function setSpec(sp, note) {
      spec = sp; def = pickDefaults(sp);
      el.server.textContent = sp.host;
      st.opIdx = { GET: 0, POST: 0, PUT: 0, DELETE: 0 };
      METHODS.forEach(function (m) {
        var list = opsFor(sp, m), idx = Math.max(0, list.indexOf(def.ops[m]));
        st.opIdx[m] = idx;
      });
      el.status.className = 'hlab__status is-ok';
      el.status.textContent = (note ? note + ' ' : '') + sp.title + (sp.version ? ' ' + sp.version : '') + ' · ' + sp.ops.length + ' operations';
      st.p = 0;
      buildView(curOp().key);
      fillSelect();
      render({ instant: true });
    }
    function curOp(m) { m = m == null ? METHODS[st.m] : m; var l = opsFor(spec, m); return l[st.opIdx[m]] || l[0] || null; }
    function isBistroDishes(key) { return spec.builtin && /\/dishes$/.test(key); }

    function buildView(key) {
      var rows, cols, noun;
      if (isBistroDishes(key)) { rows = bistroRows(6); cols = ['id', 'name', 'price', 'category']; noun = 'dish'; }
      else { var mk = makeRows(spec, key, 6); rows = mk.rows; cols = mk.cols; noun = mk.noun.toLowerCase(); }
      view = { key: key, table: lastSegment(key) || 'items', noun: noun, cols: cols, rows: rows, bistro: isBistroDishes(key), nameCol: pickNameCol(cols), newRow: null, updated: null };
      view.targetIds = { 'read-one': rows[4].id, update: rows[1].id, delete: rows[3].id };
      // the new row for POST, and the changed values for PUT
      var maxId = view.bistro ? 30 : Math.max.apply(null, rows.map(function (r) { return Number(r.id) || 0; }));
      var nr = JSON.parse(JSON.stringify(rows[0])); nr.id = maxId + 1;
      if (view.bistro) { nr.name = 'Fish Soup of the Day'; nr.price = 28; nr.category = 'Main Courses'; nr.imageUrl = '/images/bouillabaisse.jpg'; }
      else { cols.forEach(function (c) { if (/name|title/i.test(c)) nr[c] = 'New ' + noun; }); }
      view.newRow = nr;
      var tr = rows.filter(function (r) { return r.id === view.targetIds.update; })[0];
      var up = JSON.parse(JSON.stringify(tr));
      var numCol = cols.filter(function (c) { return typeof tr[c] === 'number' && !/^id$/i.test(c); })[0];
      if (numCol) up[numCol] = Math.round(tr[numCol] * 1.1 * 100) / 100 + (view.bistro ? 0 : 0);
      else { var strCol = cols.filter(function (c) { return typeof tr[c] === 'string'; })[0]; if (strCol) up[strCol] = tr[strCol] + ' (edited)'; }
      if (view.bistro) up.price = tr.price + 2;
      view.updated = up; view.changedCol = numCol || cols.filter(function (c) { return typeof tr[c] === 'string'; })[0];
      renderResource();
    }
    function pickNameCol(cols) { return cols.filter(function (c) { return /name|title/i.test(c); })[0] || cols.filter(function (c) { return !/^id$/i.test(c); })[0] || cols[0]; }
    function rowById(id) { var k = String(id); return view.rows.filter(function (r) { return String(r.id) === k; })[0] || (String(view.newRow.id) === k ? view.newRow : null); }
    function cellRaw(r, c) { var v = r[c]; return v == null ? '' : String(v); }
    function cellText(r, c) { var v = r[c]; if (v == null) return ''; if (/price|amount|total/i.test(c) && typeof v === 'number' && view.bistro) return price(v); return String(v); }

    function renderResource() {
      // the table
      var head = '<div class="hlab__tr hlab__tr--h">' + view.cols.map(function (c) { return '<span class="c-' + esc(c) + '">' + esc(c) + '</span>'; }).join('') + '</div>';
      var all = view.rows.concat([view.newRow]);
      el.table.setAttribute('data-name', view.table);
      el.table.style.setProperty('--tpl', view.cols.map(function (c) { return /name|title/i.test(c) ? 'minmax(0,1fr)' : 'max-content'; }).join(' '));
      el.table.innerHTML = '<p class="hlab__tname"><i></i>' + esc(view.table) + ' <em>' + view.rows.length + ' rows</em></p>' + head + all.map(function (r, i) {
        return '<div class="hlab__tr' + (i === all.length - 1 ? ' is-new' : '') + '" data-id="' + esc(r.id) + '" style="--i:' + i + '">' + view.cols.map(function (c) { return '<span class="c-' + esc(c) + '" data-c="' + esc(c) + '">' + esc(cellRaw(r, c)) + '</span>'; }).join('') + '</div>';
      }).join('');
      // the cards (the page)
      el.cards.innerHTML = all.map(function (r, i) { return cardHtml(r, i === all.length - 1, i); }).join('') + '<div class="hlab__skel"><i></i><i></i><i></i><i></i><i></i><i></i></div>';
      el.pageTitle.textContent = view.bistro ? 'Le Bistro' : cap(view.table);
    }
    function cardText(r) {
      var sub = view.cols.filter(function (c) { return c !== view.nameCol && !/^id$/i.test(c); });
      var pr = sub.filter(function (c) { return /price|amount|total/i.test(c); })[0], rest = sub.filter(function (c) { return c !== pr; })[0];
      return { small: rest ? cellText(r, rest) : '#' + r.id, em: pr ? cellText(r, pr) : '#' + r.id };
    }
    function cardHtml(r, isNew, idx) {
      var name = r[view.nameCol], tx = cardText(r);
      var img = r.imageUrl ? '<img src="' + esc(imgBase + String(r.imageUrl).split('/').pop()) + '" alt="" loading="lazy">' : '<i class="hlab__letter">' + esc(String(name || '?').charAt(0)) + '</i>';
      return '<article class="hlab__card' + (isNew ? ' is-new' : '') + '" data-id="' + esc(r.id) + '" style="--ci:' + idx + '"><span class="hlab__thumb">' + img + '</span><div><b>' + esc(name) + '</b><small>' + esc(tx.small) + '</small></div><em>' + esc(tx.em) + '</em></article>';
    }

    function fillSelect() {
      var m = METHODS[st.m], list = opsFor(spec, m);
      el.select.innerHTML = list.map(function (o, i) { return '<option value="' + i + '"' + (i === st.opIdx[m] ? ' selected' : '') + '>' + esc(o.method + ' ' + o.path) + '</option>'; }).join('');
      el.select.disabled = list.length < 2;
    }

    /* ---------------- derived facts for the current moment ---------------- */
    function ctx() {
      var m = METHODS[st.m], op = curOp(m), eff = op ? op.effect : 'read-list';
      var target = view.targetIds[eff === 'read-one' ? 'read-one' : eff === 'update' ? 'update' : 'delete'];
      var out = op && op.locked ? st.out : 'ok';
      var code = out === 'ok' ? String(op ? op.okCode : 200) : out;
      var path = op ? spec.base + op.path.replace(/\{[^}]+\}/, eff === 'create' || eff === 'read-list' || eff === 'action' ? '$&' : String(target)) : '/';
      if (op && eff === 'update' && !/\{[^}]+\}/.test(op.path)) path = spec.base + op.path; // PUT /pet: the id is in the body
      var body = null;
      if (op && op.body) { body = sample(spec.doc, op.body); body = fitBody(op, eff, body); }
      var resp = null;
      if (out === 'ok') resp = respBody(op, eff, target);
      else resp = (spec.builtin ? ERR.bistro : ERR.generic)[out];
      return { m: m, op: op, eff: eff, target: target, out: out, code: code, path: path, body: body, resp: resp, role: op && op.role, locked: !!(op && op.locked) };
    }
    function fitBody(op, eff, body) {
      if (!body || typeof body !== 'object') return body;
      if (view.bistro && /dishes/.test(op.path)) {
        var src = eff === 'create' ? view.newRow : view.updated;
        return { name: src.name, description: eff === 'create' ? 'Fish stew from Marseille.' : 'Chicken braised slowly in red wine.', price: src.price, categoryId: eff === 'create' ? 2 : 2, imageFileName: String(src.imageUrl || '').split('/').pop(), isAvailable: true };
      }
      var o = JSON.parse(JSON.stringify(body));
      var src2 = eff === 'create' ? view.newRow : view.updated;
      Object.keys(o).forEach(function (k) { if (src2 && src2[k] !== undefined && typeof src2[k] === typeof o[k]) o[k] = src2[k]; });
      if (eff === 'create') { Object.keys(o).forEach(function (k) { if (/^id$/i.test(k)) delete o[k]; }); }
      return o;
    }
    function respBody(op, eff, target) {
      var s = op && op.okSchema ? sample(spec.doc, op.okSchema) : null;
      if (eff === 'read-list') { var rows = view.rows.map(function (r) { return rowOut(r); }); return Array.isArray(s) || !s || s.items === undefined ? rows : (function () { var o = JSON.parse(JSON.stringify(s)); if (Array.isArray(o.items)) o.items = rows; if (o.totalCount !== undefined) o.totalCount = rows.length; if (o.count !== undefined) o.count = rows.length; return o; })(); }
      if (eff === 'read-one') return rowOut(rowById(target));
      if (eff === 'create') return rowOut(view.newRow);
      if (eff === 'update') return rowOut(view.updated);
      if (eff === 'delete') return view.bistro || (s && typeof s === 'object') ? rowOut(rowById(target)) : '';
      return s == null ? { ok: true } : s;
    }
    function rowOut(r) { if (!r) return {}; var o = {}; view.cols.forEach(function (k) { if (k === 'category') o.categoryName = r[k]; else o[k] = r[k]; }); return o; }
    function sqlFor(c) {
      var t = view.table, id = c.target;
      if (c.eff === 'read-list') return 'SELECT * FROM ' + t;
      if (c.eff === 'read-one') return 'SELECT * FROM ' + t + ' WHERE id = ' + id;
      if (c.eff === 'create') return 'INSERT INTO ' + t + ' (…) VALUES (…)';
      if (c.eff === 'update') return 'UPDATE ' + t + ' SET ' + (view.changedCol || 'name') + ' = … WHERE id = ' + id;
      if (c.eff === 'delete') return (c.op && /soft/i.test(c.op.summary)) ? 'UPDATE ' + t + ' SET deleted = true WHERE id = ' + id : 'DELETE FROM ' + t + ' WHERE id = ' + id;
      return 'SELECT … FROM users WHERE …';
    }

    /* ---------------- captions ---------------- */
    function caption(c, p) {
      var name = view.bistro ? '“' + (rowById(c.target) || {})[view.nameCol] + '”' : view.noun + ' ' + c.target, who = c.role || (c.locked ? 'a signed-in user' : '');
      var host = spec.host, ok = c.out === 'ok', sum = c.op && c.op.summary ? ' Swagger says: “' + c.op.summary + '”' : '';
      var T = {
        'read-list': ['GET reads. Nothing on the server changes, and you can repeat it as often as you like.', 'The page opens. The browser has no data yet, so it draws grey cards and builds a GET request.', 'The request travels to ' + host + '. Look inside: a start line and headers. No body: a GET only asks.', ok ? 'The server finds the route' + (c.locked ? ', checks the token' + (who ? ' (' + who + ')' : '') : '') + ', and asks the database: SELECT. Every row is read, none is changed.' : denial(c, who), ok ? 'The server wraps the rows into JSON: status ' + c.code + ' and the whole list.' : 'The server answers with the error and stops. The database was never touched.', 'The response travels back: a status code first, then the JSON.', ok ? 'The page replaces the grey cards with real ones. This is setState in React: the data arrived, so draw again.' : 'The page can’t draw data it did not get. It shows an error message.'],
        'read-one': ['GET with an id reads one item. The id is part of the address.', 'The guest opens ' + name + '. The browser builds GET with the id in the path.', 'The request travels to the server. The address now ends with the id: ' + c.path + '.', ok ? 'The server reads the id from the address and asks the database for exactly one row: WHERE id = ' + c.target + '.' : denial(c, who), ok ? 'Answer: ' + c.code + ' and one JSON object: the row.' : 'The server answers with the error. No row was read.', 'The response travels back with a single object.', ok ? 'The page shows that one item in detail.' : 'The page shows an error.'],
        create: ['POST creates. You send a body, and the server makes a new item and chooses its id.', 'The user fills in the form and presses Add. The browser puts the form into a JSON body and builds a POST.', 'The request travels to the server. This time it carries a body, and a Content-Type header that says it is JSON.', ok ? 'The server' + (c.locked ? ' checks the token' + (who ? ' (' + who + ')' : '') + ',' : '') + ' validates the body, and asks the database to INSERT a new row. It chooses the id: ' + view.newRow.id + '.' : denial(c, who), ok ? (c.op && c.op.documented ? 'Swagger promises status ' + c.code + '. ' : 'The server answers ' + c.code + '. ') + 'It sends back the new item, with its new id.' : 'The server answers with the error. Nothing was created.', 'The response travels back with the new item.', ok ? 'The page adds the new card to the list. No reload.' : 'The page shows an error. The list stays as it was.'],
        update: ['PUT sends the whole item again, and it replaces the old one. Repeat it: same result.', 'The user edits ' + name + ' and presses Save. The browser builds a PUT with the full new item in the body.', 'The request travels to the server. The id is in the address, the new values are in the body.', ok ? 'The server' + (c.locked ? ' checks the token' + (who ? ' (' + who + ')' : '') + ',' : '') + ' validates the body, and asks the database to UPDATE row ' + c.target + '.' : denial(c, who), ok ? 'Answer: ' + c.code + ' and the item as it is now.' : 'The server answers with the error. The row did not change.', 'The response travels back with the updated item.', ok ? 'The page updates that one card. The rest of the list is untouched.' : 'The page shows an error and keeps the old values.'],
        delete: ['DELETE removes. The address says what: only an id. There is no body.', 'The user presses the bin on ' + name + '. The browser builds a DELETE request: an address with the id' + (c.locked ? ' and the token' : '') + '. No body.', 'The request travels to the server. Look inside: no body at all.', ok ? 'The server finds the route' + (c.locked ? ', checks the token' + (who ? ' (' + who + ')' : '') : '') + ', and tells the database to remove row ' + c.target + '.' + sum : denial(c, who), ok ? 'The server answers ' + c.code + (view.bistro ? ' and the deleted dish.' : '.') : 'The server answers with the error. The row is still there.', 'The response travels back.', ok ? 'The page removes the card. No reload: only the list changes.' : 'The page shows an error. The card stays.'],
        action: ['This POST does not create a row. It asks the server to do something.' + sum, 'The user presses the button. The browser builds a POST with the details in the body.', 'The request travels to the server.', ok ? 'The server does the work' + (c.locked ? ' (it checks the token first)' : '') + '.' : denial(c, who), ok ? 'The server answers ' + c.code + ' with the result.' : 'The server answers with the error.', 'The response travels back.', ok ? 'The page shows the result.' : 'The page shows an error.']
      };
      var arr = T[c.eff] || T['read-list'];
      return arr[p];
    }
    function denial(c, who) {
      if (c.out === '401') return 'The server looks for a token. There is none. It stops here, and the database is never touched.';
      return 'The server finds a valid token, but its role is “Student”, and this operation needs ' + (who || 'another role') + '. It stops here.';
    }

    /* ---------------- the packets and the inspector ---------------- */
    function reqLines(c) {
      var lines = [], q = '';
      var start = c.m + ' ' + c.path + q + ' HTTP/1.1';
      var h = [['Host', spec.host], ['Accept', 'application/json']];
      if (c.locked && c.out !== '401') h.push(['Authorization', 'Bearer eyJhbGciOiJIUzI1NiIs…' + (c.out === '403' ? ' (Student)' : '')]);
      if (c.body != null) { h.push(['Content-Type', 'application/json']); h.push(['Content-Length', String(bytes(c.body))]); }
      return { start: start, headers: h, body: c.body != null ? json(c.body, 2) : null };
    }
    function resLines(c) {
      var h = [['Content-Type', 'application/json; charset=utf-8']];
      var body = c.resp === '' || c.resp == null ? null : (Array.isArray(c.resp) ? listBody(c.resp) : json(c.resp, 2));
      if (body) h.push(['Content-Length', String(bytes(c.resp))]);
      return { start: 'HTTP/1.1 ' + c.code + ' ' + (STATUS[c.code] || ''), headers: h, body: body };
    }
    function truncBody(b) { if (!b) return b; var ls = b.split('\n'); if (ls.length > 10) { ls = ls.slice(0, 8).concat(['  …']); ls.push(/^\s*\[/.test(ls[0]) ? ']' : '}'); } return ls.join('\n'); }
    function listBody(a) { if (!Array.isArray(a) || a.length < 2) return json(a, 2); var first = json(a[0], 2).split('\n').map(function (l) { return '  ' + l; }).join('\n'); return '[\n' + first + ',\n  … ' + (a.length - 1) + ' more\n]'; }
    function inspHtml(msg, kind, upto) {
      var n = 0, rows = [];
      function row(cls, txt) { n++; if (upto != null && n > upto) return; rows.push('<div class="hlab__ln hlab__ln--' + cls + '">' + txt + '</div>'); }
      var sp = msg.start.split(' ');
      if (kind === 'req') row('start', '<b class="hl-m hl-m--' + MM[sp[0]].cls + '">' + esc(sp[0]) + '</b> ' + esc(sp.slice(1, -1).join(' ')) + ' <span class="hl-v">' + esc(sp[sp.length - 1]) + '</span>');
      else row('start', '<span class="hl-v">' + esc(sp[0]) + '</span> <b class="hl-code hl-code--' + (/^2/.test(sp[1]) ? 'ok' : 'bad') + '">' + esc(sp[1]) + ' ' + esc(sp.slice(2).join(' ')) + '</b>');
      msg.headers.forEach(function (h) { row('head', '<span class="hl-k">' + esc(h[0]) + ':</span> ' + esc(h[1])); });
      if (msg.body) { row('gap', ''); truncBody(msg.body).split('\n').forEach(function (l) { row('body', colorJson(l)); }); }
      else if (kind === 'req') { row('gap', ''); row('none', '<em>(no body)</em>'); }
      return { html: rows.join(''), total: n };
    }
    function colorJson(l) { return esc(l).replace(/^(\s*)(&quot;[^&]*?&quot;)(:)/, '$1<span class="hl-jk">$2</span>$3').replace(/: (&quot;.*?&quot;)(,?)$/, ': <span class="hl-js">$1</span>$2').replace(/: (-?\d[\d.]*|true|false|null)(,?)$/, ': <span class="hl-jn">$1</span>$2'); }

    function renderPackets(c) {
      var rq = reqLines(c), rs = resLines(c), hasBody = c.body != null;
      el.pkReq.className = 'hlab__pk hlab__pk--req hlab__pk--' + MM[c.m].cls;
      el.pkReq.innerHTML = '<div class="hlab__pk-top"><b class="hlab__pm">' + c.m + '</b>' + (c.locked && c.out !== '401' ? '<span class="hlab__pk-lock" title="Token">' + ICON.lock + '</span>' : '') + '</div><p class="hlab__pk-path">' + esc(shortPath(c.path)) + '</p><div class="hlab__pk-chips">' + (c.locked && c.out !== '401' ? '<em>Bearer</em>' : '') + (hasBody ? '<em>{ } ' + bytes(c.body) + ' B</em>' : '<em class="is-dim">no body</em>') + '</div>';
      var ok = /^2/.test(c.code);
      el.pkRes.className = 'hlab__pk hlab__pk--res ' + (ok ? 'is-ok' : 'is-bad');
      el.pkRes.innerHTML = '<div class="hlab__pk-top"><b class="hlab__pcode">' + esc(c.code) + '</b><span>' + esc(STATUS[c.code] || '') + '</span></div><p class="hlab__pk-path">application/json</p><div class="hlab__pk-chips">' + (rs.body ? '<em>{ } ' + bytes(c.resp) + ' B</em>' : '<em class="is-dim">no body</em>') + '</div>';
    }
    function showInspector(c, p, animate) {
      var token = ++typeToken, kind = (p >= 1 && p <= 3) ? 'req' : (p >= 4 ? 'res' : null);
      if (!kind) { el.inspTitle.textContent = 'Inside the packet'; el.insp.innerHTML = '<p class="hlab__hint">Nothing is travelling yet. Press <b>Next</b> or <b>Play</b>.</p>'; return; }
      var msg = kind === 'req' ? reqLines(c) : resLines(c);
      el.inspTitle.innerHTML = kind === 'req' ? '<i class="hl-rq"></i>The request: what the browser sends' : '<i class="hl-rs"></i>The response: what the server sends back';
      var full = inspHtml(msg, kind);
      var typing = animate && !reduce && (p === 2 || p === 5);
      if (!typing) { el.insp.innerHTML = full.html; return; }
      el.insp.innerHTML = '';
      (function step(i) {
        if (token !== typeToken || i > full.total) return;
        el.insp.innerHTML = inspHtml(msg, kind, i).html;
        fxTimers.push(setTimeout(function () { step(i + 1); }, Math.max(35, 70 / st.speed)));
      })(1);
    }
    el.insp = el.inspector;

    /* ---------------- the client (device) ---------------- */
    function renderToolbar(c) {
      var tb = '', nm = rowById(c.target) || {};
      var label = c.op ? c.op.summary || '' : '';
      if (c.eff === 'read-list') tb = '<span class="hlab__tbtn is-ghost">' + ICON.reload + 'Load</span>';
      else if (c.eff === 'read-one') tb = '<span class="hlab__tbtn">' + ICON.link + 'Open #' + esc(c.target) + '</span>';
      else if (c.eff === 'create') tb = '<span class="hlab__field">' + esc(view.newRow[view.nameCol]) + '</span><span class="hlab__tbtn is-post">' + ICON.plus + 'Add</span>';
      else if (c.eff === 'update') tb = '<span class="hlab__field is-edit">' + esc(view.changedCol || '') + ': ' + esc(cellText(view.updated, view.changedCol)) + '</span><span class="hlab__tbtn is-put">' + ICON.pen + 'Save</span>';
      else if (c.eff === 'delete') tb = '<span class="hlab__tbtn is-del">' + ICON.trash + 'Delete #' + esc(c.target) + '</span>';
      else tb = '<span class="hlab__tbtn is-post">' + ICON.play + esc(shortPath(c.path).slice(0, 14)) + '</span>';
      el.toolbar.innerHTML = tb;
    }

    /* ---------------- the state -> the DOM ---------------- */
    function cylT(deg) { return 'translateZ(-56px) rotateX(' + deg + 'deg)'; }
  function render(o) {
      o = o || {};
      fxTimers.forEach(clearTimeout); fxTimers = [];
      var c = ctx(), m = st.m, p = st.p, ok = c.out === 'ok';
      rootEl.setAttribute('data-m', MM[c.m].cls); rootEl.setAttribute('data-p', p); rootEl.setAttribute('data-out', c.out); rootEl.setAttribute('data-dev', st.dev); rootEl.setAttribute('data-eff', c.eff);
      if (o.instant) rootEl.classList.add('is-instant');
      // drum
      el.cyl.style.transform = cylT(st.turn * 90);
      el.tabs.forEach(function (b, i) { b.classList.toggle('is-on', i === m); });
      $$('.hlab__face', rootEl).forEach(function (f, i) { f.classList.toggle('is-front', i === m); });
      // pickers
      el.outcome.style.visibility = c.locked ? 'visible' : 'hidden';
      $$('button', el.outcome).forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-o') === st.out && c.locked); });
      $$('.hlab__switch button', rootEl).forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-dev') === st.dev); });
      // server
      el.sql.textContent = sqlFor(c);
      renderPackets(c);
      renderToolbar(c);
      applyData(c, p, ok, o);
      applySteps(c, p, ok);
      showInspector(c, p, o.animate);
      // captions and dots
      el.capNum.textContent = p;
      el.caption.innerHTML = esc(caption(c, p));
      $$('.hlab__dot', rootEl).forEach(function (d, i) { d.classList.toggle('is-on', i === p); d.classList.toggle('is-done', i < p); });
      // lanes glow while a packet is in them
      el.reqLane.classList.toggle('is-hot', p === 2); el.resLane.classList.toggle('is-hot', p === 5);
      if (o.instant) { void rootEl.offsetWidth; requestAnimationFrame(function () { rootEl.classList.remove('is-instant'); }); }
      if (opts.onChange) opts.onChange({ m: st.m, p: st.p, step: st.m * 7 + st.p });
    }

    function snapshot() { var m = {}; $$('.hlab__card', el.cards).forEach(function (cd) { if (cd.offsetParent !== null) m[cd.getAttribute('data-id')] = cd.getBoundingClientRect(); }); return m; }
    function flip(before) {
      var k = rootEl.getBoundingClientRect().width / rootEl.offsetWidth || 1;
      $$('.hlab__card', el.cards).forEach(function (cd) {
        var b = before[cd.getAttribute('data-id')]; if (!b || cd.offsetParent === null || !cd.animate) return;
        var a = cd.getBoundingClientRect(), dx = (b.left - a.left) / k, dy = (b.top - a.top) / k;
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
        cd.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: 520 / st.speed, easing: 'cubic-bezier(.3,1.1,.4,1)' });
      });
    }
    function applyData(c, p, ok, o) {
      o = o || {};
      var before = o.animate && !reduce ? snapshot() : null, pending = false;
      var eff = c.eff, rows = $$('.hlab__tr:not(.hlab__tr--h)', el.table), cards = $$('.hlab__card', el.cards);
      var server = p >= 3, done = p >= 6;
      rows.forEach(function (r, i) {
        var id = r.getAttribute('data-id'), isNew = r.classList.contains('is-new'), isT = String(id) === String(c.target);
        r.className = 'hlab__tr' + (isNew ? ' is-new' : '');
        r.style.setProperty('--i', i);
        if (eff === 'read-list' && p === 3) r.classList.add('is-scan');
        if (eff === 'read-one' && p >= 3 && isT) r.classList.add('is-hit');
        if (eff === 'update' && isT && p >= 3) { r.classList.add(ok ? 'is-upd' : 'is-hit'); }
        if (eff === 'delete' && isT && p >= 3) r.classList.add(ok ? 'is-del' : 'is-hit');
        if (eff === 'create' && isNew && server && ok) r.classList.add('is-in');
        var cc = view.changedCol && r.querySelector('[data-c="' + view.changedCol + '"]'); if (cc) cc.textContent = cellRaw((eff === 'update' && isT && server && ok) ? view.updated : rowById(id), view.changedCol);
      });
      var cnt = view.rows.length + (eff === 'create' && server && ok ? 1 : 0) - (eff === 'delete' && server && ok ? 1 : 0);
      var tn = $('.hlab__tname em', el.table); if (tn) tn.textContent = cnt + ' rows';
      cards.forEach(function (cd) {
        var id = cd.getAttribute('data-id'), isNew = cd.classList.contains('is-new'), isT = String(id) === String(c.target);
        var wasGone = cd.classList.contains('is-gone');
        cd.className = 'hlab__card' + (isNew ? ' is-new' : '');
        if (eff === 'read-list') { cd.classList.add(done && ok ? 'is-show' : 'is-hide'); }
        if (eff === 'read-one') { cd.classList.add('is-show'); if (isT) cd.classList.toggle('is-armed', p >= 1); if (isT && done && ok) cd.classList.add('is-open'); }
        if (eff === 'create' && isNew) { cd.classList.add(done && ok ? 'is-in' : 'is-hide'); }
        if (eff === 'update' && isT) { cd.classList.toggle('is-armed', p >= 1 && p < 6); if (done && ok) cd.classList.add('is-upd'); if (done && !ok) cd.classList.add('is-bad'); }
        if (eff === 'delete' && isT) {
          cd.classList.toggle('is-armed', p >= 1 && !(done && ok));
          if (done && ok) {
            if (before && !wasGone) { cd.classList.add('is-vanish'); pending = true; fxTimers.push(setTimeout(function () { var b2 = snapshot(); cd.classList.remove('is-vanish'); cd.classList.add('is-gone'); flip(b2); }, 460 / st.speed)); }
            else cd.classList.add('is-gone');
          }
          if (done && !ok) cd.classList.add('is-bad');
        }
        if (eff === 'action') cd.classList.add('is-show');
        var src = (eff === 'update' && isT && done && ok) ? view.updated : rowById(id), tx = cardText(src);
        cd.querySelector('small').textContent = tx.small; cd.querySelector('em').textContent = tx.em; if (src) cd.querySelector('b').textContent = src[view.nameCol];
      });
      if (before && !pending) flip(before);
      if (st.dev === 'phone') { var want = (eff === 'create' && done && ok) ? 9999 : 0; if (el.cards.scrollTo && !reduce && o.animate) el.cards.scrollTo({ top: want, behavior: 'smooth' }); else el.cards.scrollTop = want; }
      el.cards.classList.toggle('is-loading', eff === 'read-list' && p >= 1 && p <= 5);
      el.cards.classList.toggle('is-blank', eff === 'read-list' && p === 0);
      // the toolbar button is "pressed" when the request is built
      el.toolbar.classList.toggle('is-press', p === 1);
      // detail panel and toast
      var showDetail = (done && ok && (eff === 'read-one' || eff === 'action'));
      el.detail.classList.toggle('is-on', showDetail);
      if (showDetail) { var rb = c.resp && typeof c.resp === 'object' ? c.resp : {}; var ks = Object.keys(rb).slice(0, 4); el.detail.innerHTML = ks.map(function (k) { return '<p><b>' + esc(k) + '</b><span>' + esc(typeof rb[k] === 'object' ? '{ … }' : rb[k]) + '</span></p>'; }).join(''); }
      var toast = '';
      if (done) toast = ok ? '<i class="ok">' + ICON.check + '</i>' + esc(c.code + ' ' + (STATUS[c.code] || '') + (eff === 'delete' ? ' · removed' : eff === 'create' ? ' · created' : eff === 'update' ? ' · saved' : '')) : '<i class="bad">' + ICON.cross + '</i>' + esc(c.code + ' ' + (STATUS[c.code] || ''));
      el.toast.className = 'hlab__toast' + (toast ? ' is-on ' + (ok ? 'is-ok' : 'is-bad') : ''); el.toast.innerHTML = toast;
      // the server LED
      rootEl.querySelector('.hlab__led').classList.toggle('is-busy', p === 3 || p === 4);
    }

    function applySteps(c, p, ok) {
      var pills = $$('.hlab__pill', el.steps);
      var failAt = ok ? -1 : 1; // the token check is the second step
      pills.forEach(function (pl, i) {
        var skip = (i === 1 && !c.locked);
        pl.className = 'hlab__pill';
        if (skip) pl.classList.add('is-skip');
        if (p >= 4) { if (failAt >= 0 && i === failAt) pl.classList.add('is-fail'); else if (failAt >= 0 && i > failAt) pl.classList.add('is-off'); else pl.classList.add('is-done'); }
        else if (p === 3) { pl.classList.add('is-run'); if (failAt >= 0 && i > failAt) pl.classList.add('is-off'); if (failAt >= 0 && i === failAt) pl.classList.add('is-failrun'); }
        pl.setAttribute('aria-label', STEP_NAMES[i] + (skip ? ' (not needed: public)' : ''));
      });
    }

    /* ---------------- movement ---------------- */
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function go(m, p, o) {
      o = o || {};
      if (m !== st.m) {
        var d = ((m - st.m) % 4 + 4) % 4; if (d > 2) d -= 4; st.turn += d; st.m = m;
        fillSelect();
      }
      st.p = Math.max(0, Math.min(6, p));
      render(o);
    }
    function gotoStep(n, o) { n = Math.max(0, Math.min(27, n | 0)); go(Math.floor(n / 7), n % 7, o || { animate: true }); }
    function next(o) { var s = st.m * 7 + st.p; if (s >= 27) return false; gotoStep(s + 1, o || { animate: true }); return true; }
    function prev() { var s = st.m * 7 + st.p; if (s <= 0) return; gotoStep(s - 1, { animate: false }); }
    function setMethod(m) { if (m === st.m) { go(m, 0, { animate: false }); return; } go(m, 0, { animate: true }); }

    var DUR = [0, 900, 1500, 2200, 1000, 1500, 2000]; // how long each phase is shown while playing
    function play() {
      if (st.playing) { pause(); return; }
      st.playing = true; el.play.classList.add('is-on'); el.play.innerHTML = ICON.pause + '<span>Pause</span>';
      var token = ++playToken;
      (function tick() {
        if (token !== playToken || !st.playing) return;
        var s = st.m * 7 + st.p;
        if (s >= 27) { // loop: rotate back to GET
          timers.push(setTimeout(function () { if (token !== playToken) return; go(0, 0, { animate: true }); timers.push(setTimeout(tick, 900 / st.speed)); }, 1400 / st.speed)); return;
        }
        var cur = st.p, hold = (cur === 6 ? 1500 : (DUR[cur] || 900)) / st.speed;
        if (cur === 0) hold = 1250 / st.speed;
        timers.push(setTimeout(function () { if (token !== playToken || !st.playing) return; next({ animate: true }); tick(); }, hold));
      })();
    }
    function pause() { st.playing = false; playToken++; el.play.classList.remove('is-on'); el.play.innerHTML = ICON.play + '<span>Play</span>'; clearTimers(); }

    /* ---------------- loading a Swagger ---------------- */
    function setStatus(txt, cls) { el.status.className = 'hlab__status ' + (cls || ''); el.status.textContent = txt; }
    function useDoc(doc, meta, note) {
      try { setSpec(parseSpec(doc, meta), note); return true; }
      catch (e) { setStatus(e.message, 'is-bad'); return false; }
    }
    function candidates(raw) {
      var u; try { u = new URL(/^https?:/i.test(raw) ? raw : 'https://' + raw); } catch (e) { return []; }
      if (/\.json(\?.*)?$/i.test(u.pathname) || /api-docs|openapi/i.test(u.pathname)) return [u.href];
      var o = u.origin, base = u.pathname.replace(/\/(index\.html)?$/i, '').replace(/\/swagger.*$/i, '');
      return [o + base + '/swagger/v1/swagger.json', o + '/swagger/v1/swagger.json', o + base + '/swagger.json', o + '/openapi.json', o + '/api/v3/openapi.json', o + '/v3/api-docs', o + '/v2/swagger.json', o + '/v2/api-docs', o + '/api-docs', o + '/swagger/doc.json'].filter(function (x, i, a) { return a.indexOf(x) === i; });
    }
    function connect() {
      var raw = el.url.value.trim();
      if (!raw) { useBuiltin('Le Bistro'); return; }
      if (raw.charAt(0) === '{') { try { useDoc(JSON.parse(raw), { url: '' }, 'Pasted JSON ·'); } catch (e) { setStatus('That is not valid JSON.', 'is-bad'); } return; }
      var list = candidates(raw);
      if (!list.length) { setStatus('That does not look like a web address.', 'is-bad'); return; }
      setStatus('Asking ' + list[0].replace(/^https?:\/\//, '').split('/')[0] + ' …', 'is-wait');
      if (/stepacademy.ge$/i.test((function () { try { return new URL(list[0]).host; } catch (e) { return ''; } })()) && global.HTTP_LAB_SPECS && global.HTTP_LAB_SPECS.bistro) list = list.slice(0, 1); // its Swagger is known to block other sites: one try, then the built-in copy
      el.connect.disabled = true;
      (function tryNext(i, sawNetwork) {
        if (i >= list.length) {
          el.connect.disabled = false;
          var host = ''; try { host = new URL(list[0]).host; } catch (e) { /* ignore */ }
          if (spec && /stepacademy\.ge$/.test(host) && global.HTTP_LAB_SPECS && global.HTTP_LAB_SPECS.bistro) { useBuiltin('The browser blocked the real file (CORS: the server did not allow this page). Using the built-in copy of the Swagger.', true); return; }
          setStatus(sawNetwork ? 'The browser could not read it: CORS, a wrong address, or you are offline. Try a file (Open file) or paste the JSON here.' : 'No Swagger document found at that address.', 'is-bad');
          return;
        }
        var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 9000);
        fetch(list[i], { mode: 'cors', signal: ctl ? ctl.signal : undefined }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(function (doc) {
          clearTimeout(to); el.connect.disabled = false; pause(); useDoc(doc, { url: list[i] }, 'Connected ·');
        }).catch(function (err) { clearTimeout(to); tryNext(i + 1, sawNetwork || err instanceof TypeError || (err && err.name === 'AbortError')); });
      })(0, false);
    }
    function useBuiltin(msg, blocked) {
      var b = global.HTTP_LAB_SPECS && global.HTTP_LAB_SPECS.bistro; if (!b) { setStatus('No built-in Swagger found.', 'is-bad'); return; }
      pause();
      var sp = parseSpec(b, { url: 'https://srmsapi.stepacademy.ge/swagger/v1/swagger.json', builtin: true });
      sp.builtin = true; setSpec(sp, blocked ? '' : '');
      if (blocked) { setStatus(msg, 'is-warn'); } else if (msg === 'Le Bistro') { /* keep the normal status */ }
      el.url.value = 'https://srmsapi.stepacademy.ge/swagger/index.html';
    }

    /* ---------------- events ---------------- */
    rootEl.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (opts.deck) t.blur(); // keep the arrow keys for the slides
      if (t.classList.contains('hlab__tab')) { pause(); setMethod(Number(t.getAttribute('data-i'))); return; }
      if (t.classList.contains('hlab__rot')) { pause(); var d = Number(t.getAttribute('data-dir')); setMethod(((st.m + d) % 4 + 4) % 4); return; }
      if (t.classList.contains('hlab__btn--next')) { pause(); next(); return; }
      if (t.classList.contains('hlab__btn--prev')) { pause(); prev(); return; }
      if (t.classList.contains('hlab__btn--play')) { play(); return; }
      if (t.classList.contains('hlab__dot')) { pause(); go(st.m, Number(t.getAttribute('data-p')), { animate: false }); return; }
      if (t.closest('.hlab__speed')) { st.speed = Number(t.getAttribute('data-s')); $$('.hlab__speed button', rootEl).forEach(function (b) { b.classList.toggle('is-on', b === t); }); rootEl.style.setProperty('--hl-speed', String(1 / st.speed)); return; }
      if (t.closest('.hlab__outcome')) { st.out = t.getAttribute('data-o'); pause(); go(st.m, st.p > 0 ? st.p : 0, { animate: false }); return; }
      if (t.closest('.hlab__switch')) { st.dev = t.getAttribute('data-dev'); render({ instant: true }); return; }
      if (t.classList.contains('hlab__connect')) { connect(); return; }
    });
    el.drum.addEventListener('click', function (e) { var f = e.target.closest('.hlab__face'); if (f) { var i = Number(f.getAttribute('data-i')); if (i !== st.m) { pause(); setMethod(i); } } });
    el.select.addEventListener('change', function () {
      var m = METHODS[st.m]; st.opIdx[m] = Number(el.select.value); pause();
      var op = curOp(m); if (op.key !== view.key) buildView(op.key);
      go(st.m, 0, { animate: false });
    });
    el.url.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); connect(); } });
    el.url.addEventListener('keyup', function (e) { e.stopPropagation(); });
    // drag the drum: dragging up rolls the next face up from below
    (function drag() {
      var y0 = null, base = 0, moved = false;
      el.drum.addEventListener('pointerdown', function (e) { y0 = e.clientY; base = st.turn; moved = false; el.cyl.style.transition = 'none'; try { el.drum.setPointerCapture(e.pointerId); } catch (x) { /* old browsers */ } });
      el.drum.addEventListener('pointermove', function (e) { if (y0 == null) return; var dy = e.clientY - y0; if (Math.abs(dy) > 4) moved = true; el.cyl.style.transform = cylT(base * 90 - dy * 0.6); });
      function up(e) {
        if (y0 == null) return; var dy = e.clientY - y0; y0 = null; el.cyl.style.transition = '';
        var n = Math.round(-dy * 0.6 / 90); if (n === 0 && Math.abs(dy) > 20) n = dy < 0 ? 1 : -1;
        if (!moved || n === 0) { el.cyl.style.transform = cylT(st.turn * 90); return; }
        pause(); setMethod((((st.m + n) % 4) + 4) % 4);
      }
      el.drum.addEventListener('pointerup', up); el.drum.addEventListener('pointercancel', up);
      el.drum.addEventListener('wheel', function (e) { e.preventDefault(); if (Math.abs(e.deltaY) < 6) return; pause(); setMethod(((st.m + (e.deltaY > 0 ? 1 : -1)) % 4 + 4) % 4); }, { passive: false });
    })();
    // a file instead of a link
    ['dragover', 'drop'].forEach(function (ev) {
      el.device.addEventListener(ev, function (e) {
        e.preventDefault(); if (ev !== 'drop') return;
        var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if (!f) return;
        f.text().then(function (t) { try { pause(); useDoc(JSON.parse(t), { url: '' }, f.name + ' ·'); } catch (x) { setStatus('That file is not valid JSON.', 'is-bad'); } });
      });
    });
    el.status.addEventListener('click', function () { if (/Open file/.test(el.status.textContent)) el.file.click(); });
    el.file.addEventListener('change', function () { var f = el.file.files[0]; if (!f) return; f.text().then(function (t) { try { pause(); useDoc(JSON.parse(t), { url: '' }, f.name + ' ·'); } catch (x) { setStatus('That file is not valid JSON.', 'is-bad'); } }); });

    if (opts.keys) {
      document.addEventListener('keydown', function (e) {
        if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, select, textarea')) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); pause(); next(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); pause(); prev(); }
        else if (e.key === ' ') { e.preventDefault(); play(); }
        else if (/^[1-4]$/.test(e.key)) { pause(); setMethod(Number(e.key) - 1); }
      });
    }

    /* ---------------- fit to the space (used by the standalone page) ---------------- */
    function fit() {
      if (!opts.fit) return;
      var s = Math.min(opts.maxScale || 1.8, (rootEl.parentNode.clientWidth || innerWidth) / 1632, (innerHeight - 20) / 880);
      rootEl.style.transformOrigin = '0 0'; rootEl.style.transform = 'scale(' + s + ')';
      rootEl.parentNode.style.height = Math.round(880 * s) + 'px';
    }
    if (opts.fit) { global.addEventListener('resize', fit); fit(); }

    /* ---------------- start ---------------- */
    var first = opts.spec || (global.HTTP_LAB_SPECS && global.HTTP_LAB_SPECS.bistro);
    if (!first) { setStatus('No Swagger given.', 'is-bad'); }
    else {
      var sp0 = parseSpec(first, { url: opts.specUrl || 'https://srmsapi.stepacademy.ge/swagger/v1/swagger.json', builtin: !opts.spec });
      sp0.builtin = !opts.spec; setSpec(sp0, '');
      el.url.value = opts.spec ? '' : 'https://srmsapi.stepacademy.ge/swagger/index.html';
    }
    if (opts.autoplay) play();

    return {
      el: rootEl, state: st, gotoStep: gotoStep, next: next, prev: prev, play: play, pause: pause, setMethod: setMethod,
      loadDoc: function (doc, meta) { return useDoc(doc, meta || {}, 'Loaded ·'); }, connect: connect, ctx: ctx, fit: fit,
      destroy: function () { pause(); clearTimers(); rootEl.innerHTML = ''; }
    };
  }

  global.HttpLab = { mount: mount, parseSpec: parseSpec, pickDefaults: pickDefaults, sample: sample, makeRows: makeRows, opsFor: opsFor, METHODS: METHODS };
})(typeof window !== 'undefined' ? window : this);
