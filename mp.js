/* التاريخ يروي — multiplayer layer (Firestore REST, no SDK)
   Uses the same Firebase project as the user's other apps, with namespaced ids:
   daily docs  ->  daily/tr-YYYY-MM-DD/entries/{uid}
   duels       ->  duels/tr{CODE}
*/
(function (root) {
'use strict';
var PID = 'itqan-ifrs', KEY = 'AIzaSyCWFxI-jWaO6XjdHCC8AAb780wjeWThg8U';
var BASE = 'https://firestore.googleapis.com/v1/projects/' + PID + '/databases/(default)/documents';
var LS = root.localStorage;
var NK = 'ty-anon';
var N = null;
try { N = JSON.parse(LS.getItem(NK) || 'null'); } catch (e) { N = null; }

function enc(v) {
  if (typeof v === 'string') return { stringValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(enc) } };
  if (v && typeof v === 'object') return { mapValue: { fields: encF(v) } };
  return { nullValue: null };
}
function encF(o) { var f = {}; for (var k in o) if (o[k] !== undefined) f[k] = enc(o[k]); return f; }
function dec(v) {
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return +v.integerValue;
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(dec);
  if ('mapValue' in v) return decF(v.mapValue.fields || {});
  return null;
}
function decF(f) { var o = {}; for (var k in f) o[k] = dec(f[k]); return o; }
function docOut(d) { return d && d.fields ? decF(d.fields) : null; }

function req(url, opt) {
  var c = typeof AbortController !== 'undefined' ? new AbortController() : null;
  var to = c && setTimeout(function () { c.abort(); }, 15000);
  return fetch(url, Object.assign({ signal: c && c.signal }, opt)).then(function (r) {
    return r.text().then(function (txt) {
      var j = null; try { j = JSON.parse(txt); } catch (e) { j = null; }
      return { ok: r.ok, status: r.status, j: j };
    });
  }).finally(function () { if (to) clearTimeout(to); });
}

function anon() {
  if (N && N.uid) {
    if (Date.now() < N.exp) return Promise.resolve(N);
    return req('https://securetoken.googleapis.com/v1/token?key=' + KEY, {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(N.rt)
    }).then(function (r) {
      if (r.ok) { N.tok = r.j.id_token; N.rt = r.j.refresh_token || N.rt; N.exp = Date.now() + (+r.j.expires_in || 3600) * 1000 - 60000; LS.setItem(NK, JSON.stringify(N)); return N; }
      N = null; return anon();
    }).catch(function () { N = null; return anon(); });
  }
  return req('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + KEY, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ returnSecureToken: true })
  }).then(function (r) {
    if (!r.ok) throw new Error('AUTH');
    N = { uid: r.j.localId, tok: r.j.idToken, rt: r.j.refreshToken, exp: Date.now() + (+r.j.expiresIn || 3600) * 1000 - 60000 };
    LS.setItem(NK, JSON.stringify(N));
    return N;
  });
}
function who() { return anon(); }
function api(method, path, body, qs) {
  return who().then(function (w) {
    return req(BASE + '/' + path + (qs ? '?' + qs : ''), {
      method: method,
      headers: { Authorization: 'Bearer ' + w.tok, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) { r.uid = w.uid; return r; });
  });
}

function dayId(key) { return 'tr-' + key; }
function duelId(code) { return 'tr' + String(code).toUpperCase(); }

/* ---- cache (60s) ---- */
function cacheGet(k) {
  try { var o = JSON.parse(LS.getItem('tyc_' + k) || 'null'); if (o && Date.now() - o.t < 60000) return o.v; } catch (e) {}
  return null;
}
function cacheSet(k, v) { try { LS.setItem('tyc_' + k, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {} }

var MP = {
  uid: function () { return who().then(function (w) { return w.uid; }); },

  board: function (key) {
    var ck = 'b' + key, hit = cacheGet(ck);
    if (hit) return Promise.resolve(hit);
    return api('GET', 'daily/' + dayId(key) + '/entries', null, 'pageSize=300').then(function (r) {
      if (r.status === 404) return [];
      if (!r.ok) throw new Error('E' + r.status);
      var rows = ((r.j && r.j.documents) || []).map(function (d) {
        var o = docOut(d); o.uid = d.name.split('/').pop(); return o;
      });
      rows.sort(function (x, y) { return y.s - x.s || x.t - y.t || x.ts - y.ts; });
      cacheSet(ck, rows);
      return rows;
    });
  },

  submitDaily: function (key, name, s, n, t) {
    return who().then(function (w) {
      return api('PATCH', 'daily/' + dayId(key) + '/entries/' + w.uid,
        { fields: encF({ name: String(name).slice(0, 20), s: Math.max(0, Math.min(20, s | 0)), n: Math.max(5, Math.min(20, n | 0)), t: Math.max(0, Math.round(t)), ts: Date.now() }) },
        'currentDocument.exists=false').then(function (r) {
          cacheSet('b' + key, null);
          if (r.ok) return 'ok';
          if (r.status === 409 || r.status === 403) return 'dup';
          return 'off';
        });
    }).catch(function () { return 'off'; });
  },

  weekBoard: function () {
    var today = new Date(), keys = [];
    for (var i = 0; i < 7; i++) {
      var d = new Date(today.getTime() - i * 86400000);
      keys.push(new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
    }
    var ck = 'w' + keys[0], hit = cacheGet(ck);
    if (hit) return Promise.resolve(hit);
    return Promise.all(keys.map(function (k) { return MP.board(k).catch(function () { return []; }); })).then(function (all) {
      var agg = {};
      all.forEach(function (rows) {
        rows.forEach(function (r) {
          var e = agg[r.uid] || (agg[r.uid] = { uid: r.uid, name: r.name, s: 0, t: 0 });
          e.s += r.s; e.t += r.t; e.name = r.name;
        });
      });
      var out = Object.keys(agg).map(function (k) { return agg[k]; });
      out.sort(function (x, y) { return y.s - x.s || x.t - y.t; });
      cacheSet(ck, out);
      return out;
    });
  },

  createDuel: function (name, qids) {
    var A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
    var attempt = function (left) {
      if (left <= 0) return Promise.reject(new Error('E409'));
      var b = new Uint8Array(6); (root.crypto || { getRandomValues: function (x) { for (var i = 0; i < x.length; i++) x[i] = Math.random() * 256; } }).getRandomValues(b);
      var code = ''; for (var i = 0; i < 6; i++) code += A[b[i] % A.length];
      return who().then(function (w) {
        return api('PATCH', 'duels/' + duelId(code),
          { fields: encF({ a: { uid: w.uid, name: String(name).slice(0, 20), s: -1, t: 0 }, q: qids, ver: 1, ts: Date.now() }) },
          'currentDocument.exists=false').then(function (r) {
            if (r.ok) return code;
            if (r.status === 409) return attempt(left - 1);
            throw new Error('E' + r.status);
          });
      });
    };
    return attempt(4);
  },

  getDuel: function (code) {
    return api('GET', 'duels/' + duelId(code)).then(function (r) {
      if (r.status === 404) return null;
      if (!r.ok) throw new Error('E' + r.status);
      return docOut(r.j);
    });
  },

  joinDuel: function (code, name) {
    return who().then(function (w) {
      return api('PATCH', 'duels/' + duelId(code),
        { fields: { b: enc({ uid: w.uid, name: String(name).slice(0, 20), s: -1, t: 0 }) } },
        'updateMask.fieldPaths=b&currentDocument.exists=true').then(function (r) {
          if (!r.ok) throw new Error('E' + r.status);
          return true;
        });
    });
  },

  postScore: function (code, side, name, s, t) {
    return who().then(function (w) {
      var body = { fields: {} };
      body.fields[side] = enc({ uid: w.uid, name: String(name).slice(0, 20), s: s | 0, t: Math.max(0, Math.round(t)) });
      return api('PATCH', 'duels/' + duelId(code), body, 'updateMask.fieldPaths=' + side + '&currentDocument.exists=true').then(function (r) {
        if (!r.ok) throw new Error('E' + r.status);
        return true;
      });
    });
  }
};

root.MP = MP;
})(window);
