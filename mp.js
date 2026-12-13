/* التاريخ يروي — طبقة التحدي المحلية.
   لا سيرفر ولا حساب: كود التحدي يشفّر بذرة الأسئلة، والنتائج تُحفظ على الجهاز فقط.
   (الترتيب العام بين الزوار يحتاج خدمة منفصلة آمنة، ولم يُشغّل في هذه النسخة.)
*/
(function (root) {
'use strict';
var LS = root.localStorage;
var ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // 31 حرفًا: بلا I و L و O و 0 و 1
var BASE = ALPHA.length;

function read(k, d) { try { var v = LS.getItem('ty_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
function write(k, v) { try { LS.setItem('ty_' + k, JSON.stringify(v)); } catch (e) {} }
function todayKey() {
  var d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
function dayOffset(key, delta) {
  var d = new Date(key + 'T12:00:00');
  d.setDate(d.getDate() + delta);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

var MP = {
  name: function () { return read('name', ''); },
  setName: function (n) { write('name', String(n || '').slice(0, 20)); return MP.name(); },

  code: function () {
    var n = Math.floor(Math.random() * Math.pow(BASE, 6));
    return MP.codeFromSeed(n);
  },
  codeFromSeed: function (seed) {
    var n = Math.abs(Math.floor(seed)) % Math.pow(BASE, 6), out = '';
    for (var i = 0; i < 6; i++) { out = ALPHA[n % BASE] + out; n = Math.floor(n / BASE); }
    return out;
  },
  seedFromCode: function (code) {
    code = String(code || '').toUpperCase();
    if (code.length !== 6) return null;
    var n = 0;
    for (var i = 0; i < 6; i++) {
      var idx = ALPHA.indexOf(code[i]);
      if (idx < 0) return null;
      n = n * BASE + idx;
    }
    return n;
  },

  save: function (o) {
    var a = read('scores', []);
    a.push({ d: o.d || todayKey(), s: Math.max(0, o.s | 0), n: Math.max(1, o.n | 0), t: Math.max(0, Math.round(o.t || 0)), kind: o.kind || 'solo', ts: Date.now() });
    if (a.length > 600) a = a.slice(-600);
    write('scores', a);
  },
  scores: function () { return read('scores', []); },

  /* أفضل نتيجة لكل نوع تحدٍّ في يوم معيّن */
  day: function (key) {
    var groups = {};
    MP.scores().forEach(function (r) {
      if (r.d !== key) return;
      var g = groups[r.kind] || (groups[r.kind] = { s: -1, t: 1e9, n: 0 });
      if (r.s > g.s || (r.s === g.s && r.t < g.t)) { g.s = r.s; g.t = r.t; g.n = r.n; }
    });
    var labels = { daily: 'تحدي اليوم', duel: 'تحدٍّ بكود', solo: 'كويز فردي' };
    var rows = Object.keys(groups).map(function (k) {
      return { label: labels[k] || k, s: groups[k].s, t: groups[k].t, n: groups[k].n };
    });
    rows.sort(function (a, b) { return b.s - a.s || a.t - b.t; });
    return rows;
  },

  /* أفضل نتيجة في كل يوم من آخر سبعة أيام */
  week: function () {
    var rows = [], key = todayKey();
    for (var i = 0; i < 7; i++) {
      var k = dayOffset(key, -i), best = null;
      MP.scores().forEach(function (r) {
        if (r.d !== k) return;
        if (!best || r.s > best.s || (r.s === best.s && r.t < best.t)) best = r;
      });
      if (best) rows.push({ label: k.split('-').reverse().slice(0, 2).join('/'), s: best.s, t: best.t, n: best.n, key: k });
    }
    return rows;
  },

  total: function () {
    var sc = MP.scores();
    return { runs: sc.length, best: sc.reduce(function (m, r) { return Math.max(m, r.s); }, 0) };
  }
};

root.MP = MP;
})(window);
