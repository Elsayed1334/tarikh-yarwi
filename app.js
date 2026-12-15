/* التاريخ يروي — app engine (vanilla, hash router) */
(function () {
'use strict';

var VERSION = '1.0.0';
var S = window.STORIES = window.STORIES || [];
var CATS = [
  { id: 'asrar',     n: 'أسرار الحضارات',      d: 'حكايات غامضة من قلب الحضارات: ما رواه الناس وما كشفه البحث.', sub: false },
  { id: 'qadima',    n: 'حضارات قديمة',        d: 'مصر والرافدين واليمن وفارس والإغريق والرومان.',              sub: true  },
  { id: 'islami',    n: 'التاريخ الإسلامي',    d: 'من البعثة إلى الدول الكبرى: أحداث وشخصيات ومصادر.',           sub: false },
  { id: 'wusta',     n: 'العصور الوسطى',       d: 'أوروبا وآسيا وطرق التجارة بين سقوط رومة وفتح القسطنطينية.',   sub: true  },
  { id: 'muluk',     n: 'ملوك وشخصيات',        d: 'قادة ومفكرون ورحّالة غيّروا مجرى الأحداث.',                   sub: false },
  { id: 'hurub',     n: 'حكايات الحروب',       d: 'معارك وحصارات وخطط: لماذا انتهت كما انتهت.',                  sub: false },
  { id: 'hadith',    n: 'التاريخ الحديث',      d: 'من الثورات الكبرى إلى القرن العشرين.',                        sub: true  },
  { id: 'ikhtiraat', n: 'اكتشافات واختراعات',  d: 'كيف غيّرت الأدوات والأفكار حياة الناس.',                      sub: true  },
  { id: 'alam',      n: 'حضارات العالم',       d: 'مصر والرافدين والإغريق والرومان والصين والهند وفارس وأفريقيا والأمريكتان.', sub: true  }
];
var CATMAP = {}; CATS.forEach(function (c) { CATMAP[c.id] = c; });
function catName(id) { return T((CATMAP[id] || {}).n || 'حكايات'); }

/* ---------- question index ---------- */
var QUESTIONS = [], QMAP = {};
S.forEach(function (st) {
  (st.q || []).forEach(function (qq, i) {
    var o = { id: st.id + '-' + (i + 1), story: st.id, storyTitle: st.t, cat: st.cat, era: st.era, q: qq.q, o: qq.o, c: qq.c, s: qq.s };
    QUESTIONS.push(o); QMAP[o.id] = o;
  });
});
var SMAP = {}; S.forEach(function (s) { SMAP[s.id] = s; });
/* redirects: قصص دُمجت في غيرها */
var STORY_ALIAS = { 'al105': 'qa10' };
Object.keys(STORY_ALIAS).forEach(function (k) { if (!SMAP[k] && SMAP[STORY_ALIAS[k]]) SMAP[k] = SMAP[STORY_ALIAS[k]]; });

/* ---------- helpers ---------- */
var app = document.getElementById('app');
var toastEl = document.getElementById('toast');
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function store(k, v) {
  try {
    if (v === undefined) { var raw = localStorage.getItem('ty_' + k); return raw ? JSON.parse(raw) : null; }
    localStorage.setItem('ty_' + k, JSON.stringify(v)); return v;
  } catch (e) { return null; }
}
var toastT = null;
function toast(msg) {
  toastEl.textContent = msg; toastEl.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(function () { toastEl.hidden = true; }, 2200);
}
function num(n) { if (LANG === 'en') return String(n); return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
function fmtTime(sec) { sec = Math.max(0, Math.round(sec || 0)); var m = Math.floor(sec / 60), s = sec % 60; return num(m ? m + ':' + (s < 10 ? '0' : '') + s : s + (LANG === 'en' ? ' s' : ' ث')); }
function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function hashStr(s) { var h = 2166136261 >>> 0; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
function todayKey(d) {
  d = d || new Date();
  var t = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return t.toISOString().slice(0, 10);
}
function dayOffset(k, delta) { var d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + delta); return todayKey(d); }
function dailyIds(key, n) {
  var seed = 'ty-' + key;
  return QUESTIONS.map(function (q) { return { id: q.id, k: hashStr(seed + q.id) }; })
    .sort(function (a, b) { return a.k - b.k; }).slice(0, n).map(function (x) { return x.id; });
}
function pickIds(n) { return shuffle(QUESTIONS.map(function (q) { return q.id; })).slice(0, n); }
function idsFromSeed(seed, n) {
  return QUESTIONS.map(function (q) { return { id: q.id, k: hashStr('duel:' + seed + ':' + q.id) }; })
    .sort(function (a, b) { return a.k - b.k; }).slice(0, n).map(function (x) { return x.id; });
}
function siteUrl() {
  if (location.protocol === 'file:' || location.origin === 'null') return 'https://elsayed1334.github.io/tarikh-yarwi/';
  return location.origin + location.pathname;
}
function parseHashQuery() {
  var h = location.hash || '', qi = h.indexOf('?');
  if (qi < 0) return {};
  var out = {};
  h.slice(qi + 1).split('&').forEach(function (p) {
    var kv = p.split('=');
    if (kv[0]) out[kv[0]] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
  });
  return out;
}

/* ---------- art + cards ---------- */
function card(st, withArt) {
  var en = (window.STORY_EN || {})[st.id];
  var title = (LANG === 'en' && en && en.t) ? en.t : st.t;
  var folk = st.folk ? '<span class="chip warn" style="font-size:.66rem;padding:1px 7px">' + T('رواية شعبية') + '</span>' : '';
  var read = LANG === 'en' ? (st.read + ' min read') : (num(st.read) + ' دقائق قراءة');
  return '<a class="card" href="#/story/' + st.id + '">' +
    (withArt ? '<div class="art ' + st.cat + '"></div>' : '') +
    '<b>' + esc(title) + '</b>' +
    '<div class="meta"><em>' + esc(catName(st.cat)) + '</em><span>' + esc(T(st.era)) + '</span><span>' + read + '</span>' + folk + '</div>' +
    '</a>';
}

/* ---------- top-level chrome ---------- */
function syncTabs() {
  var path = (location.hash || '#/').replace('#/', '').split('/')[0] || 'home';
  var map = { '': 'home', 'cats': 'cats', 'cat': 'cats', 'story': 'cats', 'search': 'cats', 'challenge': 'challenge', 'daily': 'challenge', 'duel': 'challenge', 'board': 'board', 'bank': 'cats', 'podcast': 'podcast', 'kings': 'cats', 'dynasty': 'cats', 'king': 'cats', 'wars': 'cats', 'war': 'cats', 'civs': 'cats', 'civ': 'cats', 'about': 'home' };
  var on = map[path] || 'home';
  Array.prototype.forEach.call(document.querySelectorAll('.tabbar a'), function (a) {
    a.classList.toggle('on', a.getAttribute('data-tab') === on);
  });
}
var timerRef = null;
function stopTimers() { if (timerRef) { clearInterval(timerRef); timerRef = null; } }
function render(html, after) {
  stopTimers();
  app.innerHTML = html;
  window.scrollTo(0, 0);
  syncTabs();
  localizeDOM();
  if (after) after();
}

/* ---------- views ---------- */
function viewHome() {
  var featured = CATS.map(function (c) { return S.filter(function (s) { return s.cat === c.id; })[0]; }).filter(Boolean);
  var latest = S.slice().reverse().slice(0, 6);
  var stats = '<div class="stats"><span>' + num(S.length) + ' حكاية</span><span>' + num(QUESTIONS.length) + ' سؤال</span><span>مصدر لكل معلومة</span><span>يعمل بدون إنترنت</span></div>';
  var catCards = CATS.map(function (c) {
    var n = S.filter(function (s) { return s.cat === c.id; }).length;
    return '<a class="cat-card" href="#/cat/' + c.id + '"><div class="art ' + c.id + '"></div>' +
      '<b>' + esc(c.n) + '</b><span>' + num(n) + ' حكاية' + (c.sub ? ' · قسم فرعي' : '') + '</span></a>';
  }).join('');
  render(
    '<section class="hero">' +
      '<img class="hero-logo" src="./icons/logo-hero.jpg" alt="شعار التاريخ يروي">' +
      '<p class="hero-sub">قصص الماضي بروح الحاضر</p>' + stats +
      '<form class="searchbar" id="hs"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      '<input id="hq" type="search" placeholder="ابحث عن حكاية أو شخصية أو معركة" aria-label="بحث"></form>' +
    '</section>' +
    '<section class="quick">' +
      '<a class="q" href="#/kings">' + T('الملوك') + '</a><a class="q" href="#/wars">' + T('الحروب') + '</a><a class="q" href="#/civs">' + T('الحضارات') + '</a>' +
      
      '<a class="qbtn primary" href="#/challenge">تحدَّ صديقًا<small>كود من ٦ حروف</small></a>' +
      '<a class="qbtn" href="#/daily">تحدي اليوم<small>نفس الأسئلة للجميع</small></a>' +
      '<a class="qbtn" href="#/bank">أسئلة بالتاريخ<small>' + num(QUESTIONS.length) + ' سؤالًا بمصادرها</small></a>' +
    '</section>' +
    '<section class="panel" style="margin-top:14px;border-color:rgba(217,180,108,.4)">' +
      '<h2 style="margin:0 0 6px">تحدي الأصدقاء</h2>' +
      '<p class="small muted" style="margin:0 0 10px">أنشئ كودًا من ٦ حروف، يفتحه صديقك ويلعب نفس الأسئلة العشرة، وتظهر المقارنة فورًا. بلا حساب وبلا إنترنت.</p>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
      '<button class="btn primary" id="homeChallenge">أنشئ تحديًا</button>' +
      '<a class="btn" href="#/challenge">عندي كود</a></div></section>' +
    '<div class="section-head"><h2>حكايات مختارة</h2><a href="#/cats">كل الأقسام</a></div>' +
    '<div class="rail">' + featured.map(function (s) { return card(s, true); }).join('') + '</div>' +
    '<div class="section-head"><h2>الأقسام</h2><a href="#/cats">عرض الكل</a></div>' +
    '<div class="cats">' + catCards + '</div>' +
    '<div class="section-head"><h2>أحدث الحكايات</h2></div>' +
    '<div class="list">' + latest.map(function (s) { return card(s); }).join('') + '</div>' +
    '<section><div class="section-head"><h2>عن الموقع</h2></div>' +
      '<p class="small muted">كل حكاية هنا مكتوبة بمصادر مذكورة في آخرها، ونفصل بوضوح بين ما تؤكده المصادر وما هو رواية شعبية متداولة. ' +
      '<a href="#/about" style="color:var(--gold)">اقرأ منهجية المحتوى</a>.</p>' +
      '<div class="share-row"><a class="btn block" href="#/download">حمّل التطبيق على هاتفك</a></div></section>',
    function () {
      var f = document.getElementById('hs'), q = document.getElementById('hq');
      f.addEventListener('submit', function (e) { e.preventDefault(); location.hash = '#/search/' + encodeURIComponent(q.value.trim()); });
      var hc = document.getElementById('homeChallenge');
      if (hc) hc.addEventListener('click', function () { withName(function () { location.hash = '#/duel/' + MP.code(); }); });
    }
  );
}

function viewCats() {
  var main = CATS.filter(function (c) { return !c.sub; }), sub = CATS.filter(function (c) { return c.sub; });
  function block(list, title) {
    return '<div class="section-head"><h2>' + title + '</h2></div><div class="cats">' + list.map(function (c) {
      var n = S.filter(function (s) { return s.cat === c.id; }).length;
      return '<a class="cat-card" href="#/cat/' + c.id + '"><div class="art ' + c.id + '"></div><b>' + esc(c.n) + '</b><span>' + num(n) + ' حكاية</span></a>';
    }).join('') + '</div>';
  }
  var enc = '<div class="section-head"><h2>' + T('الموسوعات') + '</h2></div>' +
    '<div class="cats">' +
      '<a class="cat-card" href="#/kings"><b>' + T('الملوك والسلالات') + '</b><span>' + num((window.KINGS || []).length) + ' ' + T('ملك') + ' · ' + num((window.DYNASTIES || []).length) + ' ' + T('سلالة') + '</span></a>' +
      '<a class="cat-card" href="#/wars"><b>' + T('ملف الحروب') + '</b><span>' + num((window.WARS || []).length) + ' ' + T('حرب') + '</span></a>' +
      '<a class="cat-card" href="#/civs"><b>' + T('الحضارات') + '</b><span>' + num((window.CIVS || []).length) + ' ' + T('حضارة') + '</span></a>' +
    '</div>';
  render('<h1>' + T('الأقسام') + '</h1><p class="muted small">' + T('ثمانية أقسام للحكايات، وثلاث موسوعات: الملوك والحروب والحضارات.') + '</p>' +
    block(main, T('الأقسام الرئيسية')) + block(sub, T('أقسام فرعية')) + enc);
}

function viewCat(id) {
  var bits = String(id || '').split('/'), sub = bits[1] || '';
  id = bits[0];
  var c = CATMAP[id]; if (!c) return viewCats();
  var list = S.filter(function (s) { return s.cat === id; });
  var groups = (id === 'alam' && window.WORLD_SUBS) ? window.WORLD_SUBS : null;
  if (groups && sub) {
    var g = null; groups.forEach(function (x) { if (x.id === sub) g = x; });
    if (g) list = list.filter(function (s) { return g.ids.indexOf(s.id) !== -1; });
  }
  if (groups) {
    var all = S.filter(function (s) { return s.cat === id; }).length;
    var chips = '<div class="chips" style="margin-bottom:10px"><a class="chip' + (sub ? '' : ' gold') + '" href="#/cat/alam">' + T('كل الحضارات') + ' (' + num(all) + ')</a>' +
      groups.map(function (g) {
        var n = S.filter(function (s) { return s.cat === id && g.ids.indexOf(s.id) !== -1; }).length;
        if (!n) return '';
        return '<a class="chip' + (sub === g.id ? ' gold' : '') + '" href="#/cat/alam/' + g.id + '">' + T(g.n) + ' (' + num(n) + ')</a>';
      }).join('') + '</div>';
    var head = '<h1>' + esc(T(c.n)) + (sub ? ' · ' + esc(T((function () { var q = null; groups.forEach(function (x) { if (x.id === sub) q = x; }); return q ? q.n : ''; })())) : '') + '</h1>' +
      '<p class="muted small">' + esc(T(c.d)) + '</p>' + chips +
      '<div class="chips"><span class="chip gold">' + num(list.length) + ' ' + T('حكاية') + '</span></div>';
    return render(head + '<div class="list">' + list.map(function (s) { return card(s); }).join('') + '</div>');
  }
  var tags = {}; list.forEach(function (s) { (s.tags || []).forEach(function (t) { tags[t] = (tags[t] || 0) + 1; }); });
  render('<h1>' + esc(c.n) + '</h1><p class="muted small">' + esc(c.d) + '</p>' +
    '<div class="chips"><span class="chip gold">' + num(list.length) + ' حكاية</span>' +
    Object.keys(tags).slice(0, 6).map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') + '</div>' +
    '<div class="list">' + list.map(function (s) { return card(s); }).join('') + '</div>');
}

function viewStory(id) {
  var raw = SMAP[id]; if (!raw) return render('<div class="empty">' + T(T('الحكاية غير موجودة.')) + '</div>');
  var L2 = locStory(raw); var st = L2.st;
  var idx = S.indexOf(st), prev = S[idx - 1], next = S[idx + 1];
  var known = st.known || { yes: [], no: [] };
  var folk = st.folk ? '<span class="chip warn">' + T('رواية شعبية — غير مؤكدة تاريخيًا') + '</span>' : '<span class="chip ok">' + T('مبنية على مصادر') + '</span>';
  if (L2.translated === false) folk += '<span class="chip">' + T('الترجمة الإنجليزية قيد الإكمال') + '</span>';
  var body = (st.body || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
  var yes = (known.yes || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
  var no = (known.no || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
  var src = (st.src || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
  var tags = (st.tags || []).map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('');
  render('<article class="story">' +
    '<div class="chips" style="margin-bottom:2px"><span class="chip gold">' + esc(catName(st.cat)) + '</span><span class="chip">' + esc(T(st.era)) + '</span><span class="chip">' + st.read + ' دقائق</span>' + folk + '</div>' +
    '<h1>' + esc(st.t) + '</h1>' +
    '<p class="lead">' + esc(st.intro) + '</p>' +
    '<div class="story-body">' + body + '</div>' +
    '<section class="known"><h2>ما الذي نعرفه فعلًا؟</h2><div class="known-grid">' +
      '<div class="known-box known-yes"><h3>✓ مؤكد في المصادر</h3><ul>' + yes + '</ul></div>' +
      '<div class="known-box known-no"><h3>؟ رواية شعبية أو غير مؤكدة</h3><ul>' + (no || '<li>لا توجد في هذه الحكاية روايات شعبية مؤثرة.</li>') + '</ul></div>' +
    '</div></section>' +
    '<section class="sources"><h2>المصادر</h2><ol>' + src + '</ol>' +
      '<p class="small muted">الاستشهاد هنا بالعمل نفسه (مؤلف وعنوان وسنة)، لا بأرقام صفحات مُدّعاة.</p></section>' +
    '<div class="chips">' + tags + '</div>' +
    '<div class="share-row">' +
      '<button class="btn primary" id="shareBtn">مشاركة الحكاية</button>' +
      '<button class="btn" id="dlBtn">تحميل الحكاية</button>' +
      '<a class="btn" href="#/quiz/' + st.id + '">اختبر نفسك</a>' +
    '</div>' +
    '<nav class="story-nav">' + (prev ? '<a href="#/story/' + prev.id + '">→ ' + esc(localTitle(prev)) + '</a>' : '<span></span>') +
      (next ? '<a href="#/story/' + next.id + '" style="text-align:end">' + esc(localTitle(next)) + ' ←</a>' : '<span></span>') + '</nav>' +
    '</article>', function () {
      document.getElementById('shareBtn').addEventListener('click', function () { share(st.t, 'من موقع التاريخ يروي: ' + st.t); });
      document.getElementById('dlBtn').addEventListener('click', function () { downloadStory(st); });
    });
}

function localTitle(st) {
  var e = (window.STORY_EN || {})[st.id];
  return (LANG === 'en' && e && e.t) ? e.t : st.t;
}

function share(title, text) {
  var url = location.href;
  if (navigator.share) { navigator.share({ title: title, text: text, url: url }).catch(function () {}); return; }
  copy(url); toast(T('تم نسخ الرابط'));
}
function copy(t) {
  if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).catch(function () {}); return; }
  var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta);
}

function viewSearch(q) {
  q = (q || '').trim();
  function hit(qq, hay) { return qq.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; }); }
  var qq = q.toLowerCase();
  var res = q ? S.filter(function (s) {
    var hay = [s.t, s.intro, (s.tags || []).join(' '), catName(s.cat), (s.body || []).join(' ')].join(' ').toLowerCase();
    return hit(qq, hay);
  }) : [];
  var resK = q ? (window.KINGS || []).filter(function (k) {
    var hay = [L(k.name), L(k.intro), LA(k.tags).join(' '), L(k.reign), L(k.place), LA(k.body).join(' ')].join(' ').toLowerCase();
    return hit(qq, hay);
  }) : [];
  var resW = q ? (window.WARS || []).filter(function (w) {
    var hay = [L(w.name), L(w.years), L(w.place), LA(w.parties).join(' '), L(w.cause), L(w.result), LA(w.body).join(' ')].join(' ').toLowerCase();
    return hit(qq, hay);
  }) : [];
  var resC = q ? (window.CIVS || []).filter(function (c) {
    var hay = [L(c.name), L(c.intro), L(c.rise), L(c.fall), LA(c.achievements).join(' '), LA(c.tags).join(' ')].join(' ').toLowerCase();
    return hit(qq, hay);
  }) : [];
  render('<h1>البحث</h1>' +
    '<form class="searchbar" id="sf"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
    '<input id="sq" type="search" value="' + esc(q) + '" placeholder="اكتب كلمة: صلاح الدين، الأندلس، طاعون" aria-label="بحث"></form>' +
    (q ? '<p class="small muted" style="margin-top:12px">' + (res.length ? res.length + ' نتيجة' : T('لا نتائج مطابقة')) + '</p>' : '<p class="small muted" style="margin-top:12px">اكتب كلمة للبحث في ' + S.length + ' حكاية.</p>') +
    '<div class="list">' + res.map(function (s) { return card(s); }).join('') + '</div>' +
    (resK.length ? '<div class="section-head"><h2>' + T('ملوك') + '</h2></div><div class="list">' + resK.map(function (k) {
      return '<a class="card" href="#/king/' + k.id + '"><b>' + esc(L(k.name)) + '</b><div class="meta"><em>' + esc(L(k.reign)) + '</em><span>' + esc(L(k.place)) + '</span></div></a>';
    }).join('') + '</div>' : '') +
    (resW.length ? '<div class="section-head"><h2>' + T('حروب') + '</h2></div><div class="list">' + resW.map(function (w) {
      return '<a class="card" href="#/war/' + w.id + '"><b>' + esc(L(w.name)) + '</b><div class="meta"><em>' + esc(L(w.years)) + '</em><span>' + esc(L(w.place)) + '</span></div></a>';
    }).join('') + '</div>' : '') +
    (resC.length ? '<div class="section-head"><h2>' + T('حضارات') + '</h2></div><div class="list">' + resC.map(function (c) {
      return '<a class="card" href="#/civ/' + c.id + '"><b>' + esc(L(c.name)) + '</b><div class="meta"><em>' + esc(L(c.span)) + '</em><span>' + esc(L(c.region)) + '</span></div></a>';
    }).join('') + '</div>' : ''), function () {
      var f = document.getElementById('sf'), i = document.getElementById('sq');
      f.addEventListener('submit', function (e) { e.preventDefault(); location.hash = '#/search/' + encodeURIComponent(i.value.trim()); });
      i.focus();
    });
}

/* ---------- quiz engine ---------- */
var QZ = null;
function startQuiz(ids, mode, extra) {
  QZ = { ids: ids, i: 0, right: 0, mode: mode, extra: extra || {}, t0: Date.now(), answers: [], locked: false };
  location.hash = '#/quizrun';
}
function viewQuizRun() {
  if (!QZ || !QZ.ids.length) { location.hash = '#/'; return; }
  render('<div id="quizwrap"></div>');
  drawQuestion();
}
function drawQuestion() {
  var q0 = QMAP[QZ.ids[QZ.i]]; var q = locQ(QZ.ids[QZ.i], q0);
  if (!q) return finishQuiz();
  QZ.locked = false;
  var pct = Math.round(QZ.i / QZ.ids.length * 100);
  var qLabel = LANG === 'en' ? 'Question ' : 'سؤال ';
  document.getElementById('quizwrap').innerHTML =
    '<div class="quiz-top"><span class="small muted">' + qLabel + num(QZ.i + 1) + (LANG === 'en' ? ' of ' : ' من ') + num(QZ.ids.length) + '</span>' +
    '<span class="small" id="qtime" style="color:var(--gold)">' + num(30) + '</span></div>' +
    '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
    '<p class="qtext">' + esc(q.q) + '</p>' +
    '<div class="opts" id="opts">' + q.o.map(function (t, i) { return '<button class="opt" data-i="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div>' +
    '<div id="fb"></div>';
  var left = 30, tEl = document.getElementById('qtime');
  stopTimers();
  timerRef = setInterval(function () {
    left--; tEl.textContent = num(left > 0 ? left : 0);
    if (left <= 0) { stopTimers(); answer(-1); }
  }, 1000);
  Array.prototype.forEach.call(document.querySelectorAll('#opts .opt'), function (b) {
    b.addEventListener('click', function () { answer(+b.getAttribute('data-i')); });
  });
}
function answer(pick) {
  if (QZ.locked) return;
  QZ.locked = true; stopTimers();
  var q = locQ(QZ.ids[QZ.i], QMAP[QZ.ids[QZ.i]]);
  var btns = document.querySelectorAll('#opts .opt');
  Array.prototype.forEach.call(btns, function (b) { b.disabled = true; });
  if (pick === q.c) QZ.right++;
  if (pick >= 0) btns[pick].classList.add(pick === q.c ? 'correct' : 'wrong');
  if (pick !== q.c) btns[q.c].classList.add('correct');
  var fb = document.getElementById('fb');
  fb.innerHTML = '<div class="feedback">' + (pick === q.c ? '<b style="color:#a9d8b4">إجابة صحيحة.</b> ' : (pick < 0 ? '<b style="color:#f0c98b">انتهى الوقت.</b> ' : '<b style="color:#f0c98b">الإجابة الصحيحة: ' + esc(q.o[q.c]) + '.</b> ')) +
    esc(q.s || '') + '</div>' +
    '<div style="margin-top:14px"><button class="btn primary block" id="nextQ">' + (QZ.i + 1 < QZ.ids.length ? T('السؤال التالي') : T('عرض النتيجة')) + '</button></div>';
  document.getElementById('nextQ').addEventListener('click', function () {
    QZ.i++;
    if (QZ.i >= QZ.ids.length) finishQuiz(); else drawQuestion();
  });
  localizeDOM();
}
function finishQuiz() {
  var secs = Math.round((Date.now() - QZ.t0) / 1000);
  var score = QZ.right, total = QZ.ids.length;
  var mode = QZ.mode, extra = QZ.extra;
  if (mode === 'daily') return finishDaily(score, total, secs);
  if (mode === 'duel') return finishDuel(score, total, secs, extra);
  var pct = Math.round(score / total * 100);
  var msg = pct === 100 ? 'نتيجة كاملة. أنت تقرأ بعناية.' : pct >= 70 ? 'نتيجة قوية.' : pct >= 40 ? 'بداية جيدة، أعد قراءة الحكايات.' : 'لا بأس، الحكايات هنا قصيرة وواضحة.';
  render('<h1>نتيجة التحدي</h1><div class="score-big">' + num(score) + ' / ' + num(total) + '</div>' +
    '<p class="center muted">' + msg + ' الوقت: ' + fmtTime(secs) + '</p>' +
    '<div class="share-row"><button class="btn primary block" id="again">تحدٍّ جديد</button></div>' +
    '<div class="share-row"><a class="btn block" href="#/challenge">تحدَّ صديقًا بكود</a></div>' +
    '<div class="share-row"><a class="btn block" href="#/">العودة للرئيسية</a></div>', function () {
      document.getElementById('again').addEventListener('click', function () { startQuiz(pickIds(10), 'solo'); });
    });
}

function recordRun(score, total, secs, kind) {
  MP.save({ d: todayKey(), s: score, n: total, t: secs, kind: kind });
}

function finishDaily(score, total, secs) {
  recordRun(score, total, secs, 'daily');
  render('<h1>تحدي اليوم</h1><div class="score-big">' + num(score) + ' / ' + num(total) + '</div>' +
    '<p class="center muted">الوقت: ' + fmtTime(secs) + '</p>' +
    '<div class="panel"><p class="small muted">حُفظت نتيجتك على هذا الجهاز. صفحة «نتائجي» تعرض أفضل نتيجة لكل نوع تحدٍّ، ولا تُرسَل إلى أي سيرفر.</p></div>' +
    '<div class="share-row"><a class="btn primary block" href="#/board">نتائجي</a></div>' +
    '<div class="share-row"><a class="btn block" href="#/challenge">تحدَّ صديقًا بكود</a></div>');
}

function playerBox(name, r, tag) {
  return '<div class="player"><b>' + esc(name || 'لاعب') + '</b><span>' + r.s + ' صحيحة · ' + fmtTime(r.t) + '</span>' +
    (tag ? '<span style="display:block;color:var(--gold)">' + esc(tag) + '</span>' : '') + '</div>';
}

function finishDuel(score, total, secs, extra) {
  var code = extra.code, opp = extra.opp;
  recordRun(score, total, secs, 'duel');
  var me = MP.name() || 'لاعب';
  var link = siteUrl() + '#/duel/' + code + '?s=' + score + '&t=' + secs + '&n=' + encodeURIComponent(me);
  var compare = '';
  if (opp) {
    var verdict = opp.s > score ? T('نتيجة صديقك أعلى هذه المرة.') : (score > opp.s ? T('فزت في التحدي.') : (secs <= opp.t ? T('تعادل في النقاط، وأنت أسرع.') : T('تعادل في النقاط، وصديقك أسرع.')));
    compare = '<div class="versus">' + playerBox(me, { s: score, t: secs }, T('أنت')) + '<div class="vs">ضد</div>' + playerBox(opp.n, opp) + '</div>' +
      '<p class="center" style="font-size:1.02rem">' + verdict + '</p>';
  }
  render('<h1>نتيجة التحدي</h1><div class="score-big">' + num(score) + ' / ' + num(total) + '</div>' +
    '<p class="center muted">الوقت: ' + fmtTime(secs) + '</p>' + compare +
    '<div class="panel"><p class="small muted">أرسل هذا الرابط لصديقك: فيه الكود ونتيجتك، فيلعب نفس الأسئلة العشرة وتظهر المقارنة عنده.</p>' +
    '<button class="btn primary block" id="shareResult">إرسال النتيجة لصديق</button>' +
    '<div style="height:8px"></div><button class="btn block" id="copyResult">انسخ الرابط</button></div>' +
    '<div class="share-row"><a class="btn block" href="#/challenge">تحدٍّ آخر</a></div>', function () {
      document.getElementById('shareResult').addEventListener('click', function () {
        share('تحدي التاريخ يروي', 'كود التحدي ' + code + ' — نتيجتي ' + score + '/' + total + '. العب نفس الأسئلة: ' + link);
      });
      document.getElementById('copyResult').addEventListener('click', function () { copy(link); toast(T('تم نسخ الرابط')); });
    });
}

/* ---------- challenge hub ---------- */
function viewChallenge() {
  var today = MP.day(todayKey());
  var todayLine = today.length ? '<p class="small" style="color:var(--gold)">نتيجتك اليوم: ' + today.map(function (r) { return r.label + ' ' + r.s + '/' + r.n; }).join(' · ') + '</p>' : '';
  render('<h1>التحدي</h1>' +
    '<div class="panel"><h2 style="margin-top:0">تحدي اليوم</h2>' +
      '<p class="small muted">عشرة أسئلة مشتقة من تاريخ اليوم، فيحصل عليها كل من يلعب نفس اليوم بنفس الترتيب، على أي جهاز.</p>' + todayLine +
      '<button class="btn primary block" id="startDaily">ابدأ أسئلة اليوم</button>' +
      '<div style="height:8px"></div><a class="btn block" href="#/board">نتائجي</a></div>' +
    '<div class="panel"><h2 style="margin-top:0">تحدَّ صديقًا</h2>' +
      '<p class="small muted">تنشئ تحديًا فيظهر كود من ٦ حروف. الكود نفسه يحدد الأسئلة العشرة، فيلعب صديقك نفسها بالضبط. أرسل له رابط نتيجتك لتظهر المقارنة.</p>' +
      '<button class="btn primary block" id="createDuel">أنشئ تحديًا وأعطني الكود</button>' +
      '<div class="field" style="margin-top:14px"><label>عندك كود من صديق؟</label>' +
      '<input class="code-input" id="joinCode" maxlength="6" placeholder="ABC123" autocomplete="off"></div>' +
      '<button class="btn block" id="joinDuel">ادخل التحدي</button></div>' +
    '<div class="panel"><h2 style="margin-top:0">كيف يعمل؟</h2><ol class="small muted" style="padding-inline-start:18px;line-height:1.9">' +
      '<li>الأسئلة مؤلفة من حكايات الموقع نفسه، ولكل سؤال مصدره.</li>' +
      '<li>الكود يشفّر بذرة الأسئلة: لا حساب ولا تسجيل، ويعمل بلا إنترنت.</li>' +
      '<li>النتيجة عدد الإجابات الصحيحة، والوقت يفصل عند التعادل.</li>' +
      '<li>نتائجك محفوظة على جهازك فقط، وليست ترتيبًا عامًا بين الزوار.</li></ol></div>');
  document.getElementById('startDaily').addEventListener('click', function () {
    withName(function () { startQuiz(dailyIds(todayKey(), 10), 'daily'); });
  });
  document.getElementById('createDuel').addEventListener('click', function () {
    withName(function () {
      location.hash = '#/duel/' + MP.code();
    });
  });
  document.getElementById('joinDuel').addEventListener('click', function () {
    var c = (document.getElementById('joinCode').value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (c.length !== 6 || MP.seedFromCode(c) === null) return toast(T('الكود ٦ حروف أو أرقام'));
    location.hash = '#/duel/' + c;
  });
}

function withName(cb) {
  var cur = MP.name();
  if (cur) return cb(cur);
  var sheet = document.getElementById('sheet'), inner = document.getElementById('sheet-inner');
  inner.innerHTML = '<h3 style="margin-top:0">اسمك في التحدي</h3><p class="small muted">يظهر لك ولصديقك فقط، ويُحفظ على جهازك. حتى ٢٠ حرفًا.</p>' +
    '<input class="name-input" id="nameIn" maxlength="20" placeholder="مثال: أبو يوسف">' +
    '<div style="height:10px"></div><button class="btn primary block" id="nameOk">متابعة</button>';
  sheet.hidden = false;
  document.getElementById('nameOk').addEventListener('click', function () {
    var v = (document.getElementById('nameIn').value || '').trim();
    if (!v) return toast(T('اكتب اسمًا'));
    MP.setName(v); sheet.hidden = true; cb(v);
  });
  document.getElementById('nameIn').focus();
}

/* ---------- duel (server-free: the code is the seed) ---------- */
function viewDuel(code) {
  code = (code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  var seed = MP.seedFromCode(code);
  if (seed === null || code.length !== 6) {
    return render('<h1>التحدي</h1><div class="empty">كود غير صالح. الكود ٦ حروف أو أرقام.</div>' +
      '<div class="share-row"><a class="btn block" href="#/challenge">رجوع</a></div>');
  }
  var q = parseHashQuery();
  var opp = null;
  if (q.s !== undefined && q.s !== '') {
    var os = parseInt(q.s, 10); if (isNaN(os)) os = 0;
    var ot = parseInt(q.t, 10); if (isNaN(ot)) ot = 0;
    opp = { s: Math.max(0, Math.min(10, os)), t: Math.max(0, ot), n: (q.n || T('صديقك')).slice(0, 20) };
  }
  var ids = idsFromSeed(seed, 10);
  var html = '<h1>تحدي بكود</h1>' +
    '<p class="small muted">هذا الكود يحدد عشرة أسئلة بعينها. أي شخص يفتحه يلعب نفس الأسئلة.</p>' +
    '<div class="code">' + esc(code) + '</div>';
  if (opp) {
    html += '<div class="versus">' + playerBox(opp.n, opp, T('صديقك')) + '<div class="vs">ضد</div>' +
      '<div class="player"><b>أنت</b><span>لم تلعب بعد</span></div></div>';
  }
  html += '<div class="panel"><p class="small muted">' + (opp ? T('العب نفس الأسئلة العشرة وستظهر المقارنة بنتيجتك.') : T('ابدأ أسئلتك، أو أرسل الكود لصديقك ليبدأ هو.')) + '</p>' +
    '<button class="btn primary block" id="playNow">ابدأ أسئلتي (' + ids.length + ' أسئلة)</button>' +
    '<div style="height:8px"></div><button class="btn block" id="copyCode">انسخ الكود</button>' +
    '<div style="height:8px"></div><button class="btn block" id="shareCode">شارك الكود</button></div>' +
    '<div class="share-row"><a class="btn block" href="#/challenge">تحدٍّ آخر</a></div>';
  render(html, function () {
    document.getElementById('playNow').addEventListener('click', function () {
      withName(function () { startQuiz(ids, 'duel', { code: code, opp: opp }); });
    });
    document.getElementById('copyCode').addEventListener('click', function () { copy(code); toast(T('تم نسخ الكود')); });
    document.getElementById('shareCode').addEventListener('click', function () {
      share('تحدي التاريخ يروي', 'كود التحدي: ' + code + ' — العب نفس الأسئلة العشرة: ' + siteUrl() + '#/duel/' + code);
    });
  });
}

/* ---------- results (device only) ---------- */
function viewBoard() {
  var tab = store('boardTab') || 'day';
  var t0 = MP.total();
  render('<h1>نتائجي</h1>' +
    '<p class="small muted">هذه نتائجك على هذا الجهاز فقط. لا حساب ولا إرسال إلى سيرفر، وليست ترتيبًا عامًا بين الزوار.</p>' +
    '<div class="tabs"><button data-t="day">اليوم</button><button data-t="week">آخر ٧ أيام</button></div>' +
    '<div id="boardBody"></div>' +
    '<p class="small muted" style="margin-top:16px">جولات مسجلة: ' + t0.runs + (t0.runs ? ' · أفضل نتيجة: ' + t0.best + '/10' : '') + '</p>', function () {
    function load(t) {
      store('boardTab', t);
      Array.prototype.forEach.call(document.querySelectorAll('.tabs button'), function (b) { b.classList.toggle('on', b.getAttribute('data-t') === t); });
      var rows = t === 'day' ? MP.day(todayKey()) : MP.week();
      var body = document.getElementById('boardBody');
      if (!rows.length) { body.innerHTML = '<div class="empty">لا نتائج بعد. ابدأ تحدي اليوم أو تحدّيًا بكود.</div>'; return; }
      body.innerHTML = '<div class="rows">' + rows.map(function (r, i) {
        return '<div class="row' + (i === 0 && t === 'day' ? ' top1' : '') + '"><div class="rk">' + (i + 1) + '</div>' +
          '<div class="nm">' + esc(r.label) + '</div><div class="sc">' + num(r.s) + '</div><div class="tm">' + fmtTime(r.t) + '</div></div>';
      }).join('') + '</div>' +
        '<p class="small muted" style="margin-top:12px">' + (t === 'day' ? T('أفضل نتيجة لكل نوع تحدٍّ اليوم.') : T('أفضل نتيجة في كل يوم من آخر سبعة أيام.')) + '</p>' +
        '<div class="share-row"><a class="btn block" href="#/challenge">شارك في التحدي</a></div>';
    }
    Array.prototype.forEach.call(document.querySelectorAll('.tabs button'), function (b) {
      b.addEventListener('click', function () { load(b.getAttribute('data-t')); });
    });
    load(tab);
  });
}

/* ---------- question bank ---------- */
function viewBank() {
  var era = '', cat = '', q = '', shown = 40;
  function filtered() {
    return QUESTIONS.filter(function (x) {
      if (era && x.era !== era) return false;
      if (cat && x.cat !== cat) return false;
      if (q) { var h = (x.q + ' ' + x.o.join(' ')).toLowerCase(); if (h.indexOf(q.toLowerCase()) < 0) return false; }
      return true;
    });
  }
  function paint() {
    var list = filtered();
    var body = document.getElementById('bankBody');
    body.innerHTML = (list.length ? list.slice(0, shown).map(function (x) {
      return '<details class="qa"><summary>' + esc(x.q) + '</summary><div class="ans"><b>الإجابة: ' + esc(x.o[x.c]) + '</b>' +
        '<i>' + esc(x.s || '') + ' — من حكاية «' + esc(x.storyTitle) + '»</i>' +
        '<div style="margin-top:6px"><a href="#/story/' + x.story + '" style="color:var(--gold);font-size:.8rem">اقرأ الحكاية</a></div></div></details>';
    }).join('') : '<div class="empty">لا أسئلة مطابقة.</div>') +
      (list.length > shown ? '<div style="margin-top:12px"><button class="btn block" id="moreQ">المزيد (' + (list.length - shown) + ')</button></div>' : '') +
      '<p class="small muted" style="margin-top:14px">' + list.length + ' سؤالًا في هذا الاختيار، من أصل ' + QUESTIONS.length + '.</p>';
    var m = document.getElementById('moreQ');
    if (m) m.addEventListener('click', function () { shown += 40; paint(); });
  }
  render('<h1>أسئلة بالتاريخ</h1>' +
    '<p class="small muted">بنك أسئلة مؤلف من حكايات الموقع. كل سؤال له إجابة ومصدر، ومقسّم بالحقبة والموضوع.</p>' +
    '<div class="filters">' +
      '<select id="fEra"><option value="">كل الحقب</option><option>قديم</option><option>وسيط</option><option>حديث</option><option>معاصر</option></select>' +
      '<select id="fCat"><option value="">كل الأقسام</option>' + CATS.map(function (c) { return '<option value="' + c.id + '">' + esc(c.n) + '</option>'; }).join('') + '</select>' +
      '<input id="fQ" placeholder="كلمة في السؤال">' +
    '</div><div id="bankBody"></div>', function () {
      document.getElementById('fEra').addEventListener('change', function (e) { era = e.target.value; shown = 40; paint(); });
      document.getElementById('fCat').addEventListener('change', function (e) { cat = e.target.value; shown = 40; paint(); });
      document.getElementById('fQ').addEventListener('input', function (e) { q = e.target.value; shown = 40; paint(); });
      paint();
    });
}

/* ---------- download ---------- */
function viewDownload() {
  var apk = 'https://github.com/Elsayed1334/tarikh-yarwi/releases/latest/download/tarikh-yarwi.apk';
  render('<h1>تحميل التطبيق</h1>' +
    '<div class="panel"><h2 style="margin-top:0">أندرويد (APK)</h2>' +
      '<p class="small muted">التطبيق يحمل الحكايات داخله ويعمل بدون إنترنت. التحدي ولوحة الترتيب يحتاجان اتصالًا.</p>' +
      '<a class="btn primary block" href="' + apk + '">تحميل ملف APK</a>' +
      '<div style="height:8px"></div><button class="btn block" id="dlAll">تحميل كل الحكايات كملف نصي</button>' +
      '<p class="small muted" style="margin-top:10px">قد يطلب الهاتف السماح بتثبيت تطبيقات من مصادر غير معروفة، وهو تحذير عادي لأي تطبيق خارج المتجر.</p></div>' +
    '<div class="panel"><h2 style="margin-top:0">آيفون وأي هاتف آخر</h2>' +
      '<ol class="small muted" style="padding-inline-start:18px;line-height:1.95">' +
      '<li>افتح الموقع في سفاري (آيفون) أو كروم (أندرويد).</li>' +
      '<li>اضغط زر المشاركة أو قائمة المتصفح.</li>' +
      '<li>اختر «إضافة إلى الشاشة الرئيسية».</li>' +
      '<li>سيفتح الموقع كتطبيق مستقل، وتبقى الحكايات متاحة بعد أول زيارة.</li></ol></div>' +
    '<div class="panel"><h2 style="margin-top:0">مشاركة الموقع</h2>' +
      '<p class="small muted">أرسل الرابط لمن تحب، أو شارك حكاية بعينها من صفحتها.</p>' +
      '<button class="btn block" id="shareSite">مشاركة رابط الموقع</button></div>', function () {
      document.getElementById('shareSite').addEventListener('click', function () { share('التاريخ يروي', 'حكايات موثقة من تاريخ العالم، لكل معلومة مصدر.'); });
      var da = document.getElementById('dlAll'); if (da) da.addEventListener('click', downloadAll);
    });
}

/* ---------- about ---------- */
/* ---------- موسوعات: الملوك والحروب والحضارات ---------- */
function L(o) { if (o && typeof o === 'object' && !Array.isArray(o)) return (LANG === 'en' ? (o.en || o.ar) : (o.ar || o.en)); return o; }
function LA(o) { if (o && typeof o === 'object' && !Array.isArray(o)) return (LANG === 'en' ? (o.en || o.ar || []) : (o.ar || o.en || [])); return o || []; }
function kingById(id) { return (window.KINGS || []).filter(function (k) { return k.id === id; })[0]; }
function warById(id) { return (window.WARS || []).filter(function (k) { return k.id === id; })[0]; }
function civById(id) { return (window.CIVS || []).filter(function (k) { return k.id === id; })[0]; }
function dynById(id) { return (window.DYNASTIES || []).filter(function (k) { return k.id === id; })[0]; }

function knownBlock(k) {
  var yes = LA(k.known && { ar: k.known.ar && k.known.ar.yes, en: k.known.en && k.known.en.yes });
  var no = LA(k.known && { ar: k.known.ar && k.known.ar.no, en: k.known.en && k.known.en.no });
  return '<section class="known"><h2>' + T('ما الذي نعرفه فعلًا؟') + '</h2><div class="known-grid">' +
    '<div class="known-box known-yes"><h3>✓ ' + T('مؤكد في المصادر') + '</h3><ul>' + yes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
    '<div class="known-box known-no"><h3>؟ ' + T('رواية شعبية أو غير مؤكدة') + '</h3><ul>' + (no.length ? no.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') : '<li>' + T('لا توجد روايات شعبية مؤثرة في هذه المادة.') + '</li>') + '</ul></div></div></section>';
}
function srcBlock(k) {
  var list = LA(k.src);
  return '<section class="sources"><h2>' + T('المصادر') + '</h2><ol>' + list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
    '<p class="small muted">' + T('الاستشهاد هنا بالعمل نفسه (مؤلف وعنوان وسنة)، لا بأرقام صفحات مُدّعاة.') + '</p></section>';
}
function tagsBlock(k) {
  var t = LA(k.tags);
  return t.length ? '<div class="chips">' + t.map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div>' : '';
}
function bodyBlock(k) {
  return LA(k.body).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
}

function viewKings() {
  var dyns = window.DYNASTIES || [];
  var cards = dyns.map(function (d) {
    var n = (window.KINGS || []).filter(function (k) { return k.dyn === d.id; }).length;
    return '<a class="cat-card" href="#/dynasty/' + d.id + '">' +
      '<b>' + esc(L(d)) + '</b><span>' + esc(L(d.span)) + '</span>' +
      '<span class="small muted">' + (n ? num(n) + ' ' + T('ملك في الموسوعة') : T('قيد الإضافة')) + '</span></a>';
  }).join('');
  render('<h1>' + T('الملوك والسلالات') + '</h1>' +
    '<p class="muted small">' + T('ملف لكل سلالة أو حقبة، وحكاية لكل ملك مهم: ما فعله، وما نعرفه عنه فعلًا، ومصادره.') + '</p>' +
    '<div class="chips"><span class="chip gold">' + num((window.KINGS || []).length) + ' ' + T('ملك') + '</span><span class="chip">' + num(dyns.length) + ' ' + T('سلالة') + '</span></div>' +
    '<div class="grid2" style="margin-top:14px">' + cards + '</div>');
}

function viewDynasty(id) {
  var d = dynById(id); if (!d) return render('<div class="empty">' + T('السلالة غير موجودة.') + '</div>');
  var list = (window.KINGS || []).filter(function (k) { return k.dyn === id; });
  var cards = list.map(function (k) {
    return '<a class="card" href="#/king/' + k.id + '"><b>' + esc(L(k.name)) + '</b>' +
      '<div class="meta"><em>' + esc(L(k.reign)) + '</em><span>' + esc(L(k.place)) + '</span></div></a>';
  }).join('');
  render('<h1>' + esc(L(d)) + '</h1><p class="muted small">' + esc(L(d.span)) + ' · ' + esc(L(d.region)) + '</p>' +
    '<div class="chips"><span class="chip gold">' + num(list.length) + ' ' + T('ملك') + '</span></div>' +
    (list.length ? '<div class="list" style="margin-top:14px">' + cards + '</div>' : '<div class="empty">' + T('الملوك في هذه السلالة قيد الإضافة.') + '</div>'));
}

function viewKing(id) {
  var k = kingById(id); if (!k) return render('<div class="empty">' + T('الملك غير موجود.') + '</div>');
  var d = dynById(k.dyn);
  render('<article class="story">' +
    '<div class="chips"><a class="chip gold" href="#/dynasty/' + k.dyn + '">' + esc(L(d)) + '</a>' +
      '<span class="chip">' + esc(L(k.reign)) + '</span><span class="chip">' + esc(L(k.place)) + '</span></div>' +
    '<h1>' + esc(L(k.name)) + '</h1>' +
    '<p class="lead">' + esc(L(k.intro)) + '</p>' +
    '<div class="story-body">' + bodyBlock(k) + '</div>' +
    knownBlock(k) + srcBlock(k) + tagsBlock(k) + '</article>');
}

function timelineBlock(w) {
  var tl = w.timeline ? LA(w.timeline) : [];
  if (!tl.length) return '';
  return '<section class="timeline"><h2>' + T('سنة بسنة') + '</h2><ol>' + tl.map(function (r) {
    return '<li><b>' + esc(r.y) + '</b><span>' + esc(r.t) + '</span></li>';
  }).join('') + '</ol></section>';
}

function viewWars() {
  var list = window.WARS || [];
  var cards = list.map(function (w) {
    return '<a class="card" href="#/war/' + w.id + '"><b>' + esc(L(w.name)) + '</b>' +
      '<div class="meta"><em>' + esc(L(w.years)) + '</em><span>' + esc(L(w.place)) + '</span></div></a>';
  }).join('');
  render('<h1>' + T('ملف الحروب') + '</h1>' +
    '<p class="muted small">' + T('لكل حرب كبرى: الأطراف، والسنة، والسبب، والنتيجة، والمكان.') + '</p>' +
    '<div class="chips"><span class="chip gold">' + num(list.length) + ' ' + T('حرب') + '</span></div>' +
    '<div class="list" style="margin-top:14px">' + cards + '</div>');
}

function viewWar(id) {
  var w = warById(id); if (!w) return render('<div class="empty">' + T('الحرب غير موجودة.') + '</div>');
  var parties = LA(w.parties).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
  var facts = '<div class="facts">' +
    '<div><span>' + T('السنة') + '</span><b>' + esc(L(w.years)) + '</b></div>' +
    '<div><span>' + T('المكان') + '</span><b>' + esc(L(w.place)) + '</b></div>' +
    '<div><span>' + T('الأطراف') + '</span><ul>' + parties + '</ul></div>' +
    '<div><span>' + T('السبب') + '</span><b>' + esc(L(w.cause)) + '</b></div>' +
    '<div><span>' + T('النتيجة') + '</span><b>' + esc(L(w.result)) + '</b></div>' +
    (w.losses ? '<div><span>' + T('الخسائر') + '</span><b>' + esc(L(w.losses)) + '</b></div>' : '') +
    '</div>';
  render('<article class="story">' +
    '<div class="chips"><span class="chip gold">' + T('حرب') + '</span><span class="chip">' + esc(L(w.years)) + '</span></div>' +
    '<h1>' + esc(L(w.name)) + '</h1>' + facts +
    timelineBlock(w) +
    '<div class="story-body">' + bodyBlock(w) + '</div>' +
    knownBlock(w) + srcBlock(w) + tagsBlock(w) + '</article>');
}

function viewCivs() {
  var list = window.CIVS || [];
  var cards = list.map(function (c) {
    return '<a class="card" href="#/civ/' + c.id + '"><b>' + esc(L(c.name)) + '</b>' +
      '<div class="meta"><em>' + esc(L(c.span)) + '</em><span>' + esc(L(c.region)) + '</span></div></a>';
  }).join('');
  render('<h1>' + T('الحضارات') + '</h1>' +
    '<p class="muted small">' + T('لكل حضارة: النشأة، والإنجازات، والسقوط.') + '</p>' +
    '<div class="chips"><span class="chip gold">' + num(list.length) + ' ' + T('حضارة') + '</span></div>' +
    '<div class="list" style="margin-top:14px">' + cards + '</div>');
}

function viewCiv(id) {
  var c = civById(id); if (!c) return render('<div class="empty">' + T('الحضارة غير موجودة.') + '</div>');
  var ach = LA(c.achievements).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
  render('<article class="story">' +
    '<div class="chips"><span class="chip gold">' + T('حضارة') + '</span><span class="chip">' + esc(L(c.span)) + '</span><span class="chip">' + esc(L(c.region)) + '</span></div>' +
    '<h1>' + esc(L(c.name)) + '</h1>' +
    '<p class="lead">' + esc(L(c.intro)) + '</p>' +
    '<section class="civ-parts">' +
      '<h2>' + T('النشأة') + '</h2><p>' + esc(L(c.rise)) + '</p>' +
      '<h2>' + T('الإنجازات') + '</h2><ul>' + ach + '</ul>' +
      '<h2>' + T('السقوط') + '</h2><p>' + esc(L(c.fall)) + '</p>' +
    '</section>' +
    knownBlock(c) + srcBlock(c) + tagsBlock(c) + '</article>');
}

function viewPodcast() {
  var eps = (window.PODCAST || []);
  var items = eps.map(function (ep) {
    var st = SMAP[ep.story];
    var title = (LANG === 'en' && ep.te) ? ep.te : ep.t;
    var desc = (LANG === 'en' && ep.de) ? ep.de : ep.d;
    var has = !!ep.audio;
    return '<div class="ep" data-ep="' + ep.id + '">' +
      '<div class="ep-num">' + num(eps.indexOf(ep) + 1) + '</div>' +
      '<div class="ep-main"><b>' + esc(title) + '</b>' +
      '<p class="small muted">' + esc(desc) + '</p>' +
      '<div class="chips"><span class="chip">' + mmss(ep.dur || ep.mins * 60) + '</span>' +
      '<span class="chip ' + (has ? 'ok' : '') + '">' + (has ? T('ملف صوتي') : T('قريبًا')) + '</span>' +
      (st ? '<a class="chip" href="#/story/' + st.id + '">' + T('اقرأ الحكاية') + '</a>' : '') + '</div></div>' +
      '<button class="btn primary ep-play" data-play="' + ep.id + '">' + T('استمع') + '</button>' +
      '</div>';
  }).join('');
  render('<h1>' + T('بودكاست التاريخ يروي') + '</h1>' +
    '<p class="muted small">' + T('حلقات صوتية من حكايات الموقع: نفس المحتوى الموثّق، مسموع بدل ما يكون مقروء.') + '</p>' +
    '<div class="subs" style="margin:6px 0 14px">' +
      '<a class="btn primary" href="./podcast/">' + T('صفحة البودكاست') + '</a>' +
      '<a class="btn" href="./feed.xml" target="_blank" rel="noopener">' + T('رابط RSS') + '</a>' +
    '</div>' +
    '<div class="ep-list">' + items + '</div>' +
    '<p class="small muted">' + T('الحلقات صوت مسجَّل بيشتغل من غير إنترنت بعد أول تشغيل، وتقدر تسرّع الصوت أو ترجّع للحظة معينة من الشريط.') + '</p>', function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-play]'), function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-play');
        var ep = (window.PODCAST || []).filter(function (x) { return x.id === id; })[0];
        if (!ep) return;
        playEpisode(ep, SMAP[ep.story]);
      });
    });
  });
}

function viewAbout() {
  render('<h1>عن التاريخ يروي</h1>' +
    '<p>موقع عربي لحكايات التاريخ، مكتوب ليكون مفهومًا على الهاتف، وكل حكاية فيه تحمل مصادرها في آخرها.</p>' +
    '<section class="panel"><h2 style="margin-top:0">منهجية المحتوى</h2><ul class="small" style="padding-inline-start:18px;line-height:1.95">' +
      '<li>لا تُكتب معلومة تاريخية بلا مصدر. المصادر كتب تاريخ أكاديمية وموسوعات وأرشيفات، وتُذكر بالعمل نفسه: المؤلف والعنوان والسنة.</li>' +
      '<li>كل حكاية فيها قسم «ما الذي نعرفه فعلًا؟» يفصل بين ما تؤكده المصادر وما هو رواية شعبية أو موضع خلاف بين الباحثين.</li>' +
      '<li>الحكاية الأسطورية أو الشعبية تحمل وسم «رواية شعبية — غير مؤكدة تاريخيًا» من أولها، وتُروى على أنها رواية لا خبرًا.</li>' +
      '<li>لا تُلفَّق تواريخ ولا أسماء. عند اختلاف المصادر نذكر الخلاف بدل اختيار رقم مريح.</li>' +
      '<li>الأسئلة مؤلفة من نص الحكايات نفسها، وكل سؤال مرفق بمصدره.</li></ul></section>' +
    '<section class="panel"><h2 style="margin-top:0">الخصوصية</h2><p class="small muted">لا حسابات ولا تسجيل ولا إرسال بياناتك إلى سيرفر. اسمك في التحدي ونتائجك يُحفظان في متصفحك أو تطبيقك فقط، ولا يجمع الموقع أرقام هواتف ولا بريدًا إلكترونيًا.</p></section>' +
    '<section class="panel"><h2 style="margin-top:0">تثبيت التطبيق على الهاتف</h2>' +
      '<p class="small muted">الموقع يعمل كتطبيق: من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية». على أندرويد يمكن تحميل ملف APK من صفحة التحميل.</p>' +
      '<a class="btn block" href="#/download">صفحة التحميل</a></section>' +
    '<section class="panel"><h2 style="margin-top:0">دعم الموقع</h2>' +
      '<p class="small">الموقع مجاني بالكامل. الدعم تطوعي لتطوير الموقع وإضافة حكايات جديدة.</p>' +
      '<div class="copy-row"><div><span>اسم المستفيد</span><br><b>السيد ابراهيم السيد اسماعيل</b></div></div>' +
      '<div class="copy-row"><div><span>البنك</span><br><b>مصرف الراجحي</b></div></div>' +
      '<div class="copy-row"><div><span>رقم الحساب</span><br><b>077010010006080450838</b></div><button data-copy="077010010006080450838">نسخ</button></div>' +
      '<div class="copy-row"><div><span>الآيبان (IBAN)</span><br><b>SA62 8000 0856 6080 1045 0838</b></div><button data-copy="SA6280000856608010450838">نسخ</button></div>' +
      '<div class="copy-row"><div><span>السويفت (SWIFT)</span><br><b>RJHISARI</b></div><button data-copy="RJHISARI">نسخ</button></div>' +
    '</section>' +
    '<p class="small muted center" style="margin-top:24px">التاريخ يروي · الإصدار ' + VERSION + ' · ' + S.length + ' حكاية و' + QUESTIONS.length + ' سؤالًا</p>', function () {
      Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (b) {
        b.addEventListener('click', function () { copy(b.getAttribute('data-copy')); toast(T('تم النسخ')); });
      });
    });
}


/* ---------- language ---------- */
var LANG = 'ar';
try { var _l = localStorage.getItem('ty_lang'); if (_l === 'en') LANG = 'en'; } catch (e) {}
function T(s) { return (LANG === 'en' && window.UI_EN && window.UI_EN[s]) || s; }
function restoreStaticDOM() {
  var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
  while ((n = w.nextNode())) { if (n.__ar !== undefined) n.nodeValue = n.__ar; }
}

function setLang(l) {
  LANG = l;
  try { localStorage.setItem('ty_lang', l); } catch (e) {}
  document.documentElement.setAttribute('lang', l === 'en' ? 'en' : 'ar');
  document.documentElement.setAttribute('dir', l === 'en' ? 'ltr' : 'rtl');
  var b = document.getElementById('langLabel');
  if (b) b.textContent = l === 'en' ? 'ع' : 'EN';
  if (l !== 'en') restoreStaticDOM();
  route();
}
function initLang() {
  var b = document.getElementById('langBtn');
  if (!b || b.__wired) return;
  b.__wired = true;
  b.addEventListener('click', function () { setLang(LANG === 'en' ? 'ar' : 'en'); });
  document.documentElement.setAttribute('lang', LANG === 'en' ? 'en' : 'ar');
  document.documentElement.setAttribute('dir', LANG === 'en' ? 'ltr' : 'rtl');
  var l = document.getElementById('langLabel');
  if (l) l.textContent = LANG === 'en' ? 'ع' : 'EN';
}
function locStory(st) {
  if (LANG !== 'en') return { st: st, translated: true };
  var e = (window.STORY_EN || {})[st.id];
  if (!e) return { st: st, translated: false };
  var o = Object.assign({}, st, { t: e.t || st.t, intro: e.intro || st.intro, body: e.body || st.body, known: e.known || st.known, tags: e.tags || st.tags, src: e.src || st.src });
  return { st: o, translated: true };
}
function locQ(qid, q) {
  if (LANG !== 'en') return q;
  var e = (window.Q_EN || {})[qid];
  if (!e) return q;
  return Object.assign({}, q, { q: e.q || q.q, o: e.o || q.o, s: e.s || q.s });
}


function localizeDOM() {
  if (LANG !== 'en' || !window.UI_EN) return;
  var keys = Object.keys(window.UI_EN).filter(function (k) {
    return k.length >= 4 || k.charAt(0) === ' ' || k.charAt(k.length - 1) === ' ';
  }).sort(function (x, y) { return y.length - x.length; });
  function fix(txt) {
    for (var i = 0; i < keys.length; i++) {
      if (txt.indexOf(keys[i]) >= 0) txt = txt.split(keys[i]).join(window.UI_EN[keys[i]]);
    }
    txt = txt.replace(/\u061F/g, '?');
    txt = txt.replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); });
    return txt;
  }
  var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  var nodes = [], n;
  while ((n = w.nextNode())) { if (n.nodeValue && /[\u0600-\u06FF\u0660-\u0669]/.test(n.nodeValue)) nodes.push(n); }
  nodes.forEach(function (t) { if (t.__ar === undefined) t.__ar = t.nodeValue; t.nodeValue = fix(t.nodeValue); });
  Array.prototype.forEach.call(document.querySelectorAll('[placeholder],[title],[aria-label]'), function (e) {
    ['placeholder', 'title', 'aria-label'].forEach(function (at) {
      var v = e.getAttribute(at);
      if (v && /[\u0600-\u06FF]/.test(v)) e.setAttribute(at, fix(v));
    });
  });
}

/* ---------- audio player (حلقات البودكاست) ---------- */
var NR = { active: false, rate: 1, title: '', audio: null };

function mmss(sec) {
  sec = Math.max(0, Math.round(sec || 0));
  var m = Math.floor(sec / 60), x = sec % 60;
  return m + ':' + (x < 10 ? '0' : '') + x;
}

function narratorBar() {
  var bar = document.getElementById('narr');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'narr';
    bar.className = 'narr';
    bar.hidden = true;
    bar.innerHTML = '<div class="narr-title" id="narrTitle"></div>' +
      '<div class="narr-row">' +
        '<button class="narr-btn" id="narrPlay" aria-label="إيقاف مؤقت">⏸</button>' +
        '<button class="narr-btn" id="narrStop" aria-label="إيقاف">✕</button>' +
        '<button class="narr-btn" id="narrRate" aria-label="السرعة">1×</button>' +
        '<input class="narr-seek" id="narrSeek" type="range" min="0" max="1000" value="0" aria-label="موضع التشغيل">' +
        '<span class="narr-progress" id="narrProg"></span>' +
      '</div>';
    document.body.appendChild(bar);
    document.getElementById('narrPlay').addEventListener('click', function () { nrToggle(); });
    document.getElementById('narrStop').addEventListener('click', function () { nrStop(); });
    document.getElementById('narrRate').addEventListener('click', function () { nrRate(); });
    document.getElementById('narrSeek').addEventListener('input', function (e) {
      if (!NR.audio || !NR.audio.duration) return;
      NR.audio.currentTime = (e.target.value / 1000) * NR.audio.duration;
    });
  }
  return bar;
}

function nrShow(title) {
  var bar = narratorBar();
  bar.hidden = false;
  document.getElementById('narrTitle').textContent = title || '';
  document.getElementById('narrPlay').textContent = '⏸';
  document.getElementById('narrRate').textContent = NR.rate + '×';
}

function nrProgress() {
  var p = document.getElementById('narrProg'), sk = document.getElementById('narrSeek');
  if (!p || !NR.audio) return;
  var d = NR.audio.duration || 0, c = NR.audio.currentTime || 0;
  p.textContent = d ? mmss(c) + ' / ' + mmss(d) : '';
  if (sk && d && document.activeElement !== sk) sk.value = Math.round((c / d) * 1000);
}

function nrStop() {
  NR.active = false;
  if (NR.audio) { try { NR.audio.pause(); } catch (e) {} NR.audio = null; }
  var bar = document.getElementById('narr');
  if (bar) bar.hidden = true;
  Array.prototype.forEach.call(document.querySelectorAll('[data-play]'), function (b) { b.textContent = T('استمع'); });
}

function nrToggle() {
  if (!NR.audio) return;
  if (NR.audio.paused) { NR.audio.play(); document.getElementById('narrPlay').textContent = '⏸'; }
  else { NR.audio.pause(); document.getElementById('narrPlay').textContent = '▶'; }
}

function nrRate() {
  NR.rate = NR.rate >= 1.5 ? 0.75 : (NR.rate === 0.75 ? 1 : (NR.rate === 1 ? 1.25 : 1.5));
  document.getElementById('narrRate').textContent = NR.rate + '×';
  if (NR.audio) NR.audio.playbackRate = NR.rate;
}

function playEpisode(ep, st) {
  if (!ep || !ep.audio) { toast(T('الحلقة دي لسه من غير ملف صوتي.')); return; }
  nrStop();
  var a = new Audio(ep.audio);
  a.preload = 'auto';
  a.playbackRate = NR.rate;
  NR.audio = a; NR.active = true; NR.title = ep.t;
  nrShow(ep.t);
  a.addEventListener('timeupdate', nrProgress);
  a.addEventListener('loadedmetadata', nrProgress);
  a.addEventListener('ended', nrStop);
  a.play().then(function () {
    var b = document.querySelector('[data-play="' + ep.id + '"]');
    if (b) b.textContent = T('شغّال الآن');
  }).catch(function () { toast(T('تعذّر تشغيل ملف الحلقة.')); nrStop(); });
}

/* ---------- theme ---------- */
function applyTheme(t) {
  if (t === 'light') document.documentElement.setAttribute('data-theme', 'light');
  else document.documentElement.removeAttribute('data-theme');
  try { localStorage.setItem('ty_theme', t); } catch (e) {}
}
function initThemeBtn() {
  var b = document.getElementById('themeBtn');
  if (!b || b.__wired) return;
  b.__wired = true;
  b.addEventListener('click', function () {
    var isLight = document.documentElement.getAttribute('data-theme') === 'light';
    applyTheme(isLight ? 'dark' : 'light');
    toast(isLight ? T('الوضع الليلي') : T('الوضع النهاري'));
  });
}

/* ---------- download ---------- */
function storyText(st) {
  var L = [];
  L.push('التاريخ يروي — ' + st.t);
  L.push(catName(st.cat) + ' · ' + st.era + ' · ' + num(st.read) + ' دقائق قراءة');
  if (st.folk) L.push('وسم: رواية شعبية — غير مؤكدة تاريخيًا');
  L.push(siteUrl() + '#/story/' + st.id);
  L.push('');
  L.push(st.intro || '');
  L.push('');
  (st.body || []).forEach(function (p) { L.push(p); L.push(''); });
  var k = st.known || {};
  L.push(T('ما الذي نعرفه فعلًا؟'));
  L.push('مؤكد في المصادر:');
  (k.yes || []).forEach(function (x) { L.push('  - ' + x); });
  L.push('رواية شعبية أو غير مؤكدة:');
  (k.no || []).forEach(function (x) { L.push('  - ' + x); });
  L.push('');
  L.push('المصادر:');
  (st.src || []).forEach(function (x, i) { L.push('  ' + num(i + 1) + '. ' + x); });
  L.push('');
  L.push('المصادر مذكورة بالعمل نفسه (مؤلف وعنوان وسنة)، والموقع يفصل بين المؤكد والرواية الشعبية.');
  return L.join('\n');
}
function saveText(filename, text) {
  try {
    var blob = new Blob(['\ufeff' + text], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename; a.rel = 'noopener';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 4000);
    return true;
  } catch (e) { return false; }
}
function downloadStory(st) {
  if (location.protocol === 'file:') { toast(T('الحكاية محفوظة داخل التطبيق وتُقرأ بدون إنترنت')); return; }
  var ok = saveText('tarikh-yarwi-' + st.id + '.txt', storyText(st));
  toast(ok ? T('تم تحميل الحكاية') : T('تعذّر التحميل على هذا المتصفح'));
}
function downloadAll() {
  if (location.protocol === 'file:') { toast(T('كل الحكايات محفوظة داخل التطبيق')); return; }
  var txt = S.map(function (st) { return storyText(st) + '\n\n' + new Array(60).join('=') + '\n\n'; }).join('');
  var ok = saveText('tarikh-yarwi-all-stories.txt', 'التاريخ يروي — ' + num(S.length) + ' حكاية\n\n' + txt);
  toast(ok ? T('جارٍ تحميل كل الحكايات') : T('تعذّر التحميل'));
}

/* ---------- router ---------- */
function route() {
  var parts = (location.hash || '#/').replace(/^#/, '').split('/').filter(Boolean);
  var v = parts[0] || '';
  var arg = parts[1] ? decodeURIComponent(parts.slice(1).join('/')) : '';
  switch (v) {
    case '': return viewHome();
    case 'cats': return viewCats();
    case 'cat': return viewCat(arg);
    case 'story': return viewStory(arg);
    case 'search': return viewSearch(arg);
    case 'quiz': { var st = SMAP[arg]; return st ? startQuiz((st.q || []).map(function (_, i) { return st.id + '-' + (i + 1); }), 'solo') : viewHome(); }
    case 'quizrun': return viewQuizRun();
    case 'challenge': return viewChallenge();
    case 'daily': startQuiz(dailyIds(todayKey(), 10), 'daily'); return;
    case 'duel': return viewDuel(arg);
    case 'board': return viewBoard();
    case 'bank': return viewBank();
    case 'download': return viewDownload();
    case 'podcast': return viewPodcast();
    case 'kings': return viewKings();
    case 'dynasty': return viewDynasty(arg);
    case 'king': return viewKing(arg);
    case 'wars': return viewWars();
    case 'war': return viewWar(arg);
    case 'civs': return viewCivs();
    case 'civ': return viewCiv(arg);
    case 'about': return viewAbout();
    default: return viewHome();
  }
}

window.addEventListener('hashchange', route);
document.addEventListener('DOMContentLoaded', function () { initLang(); initThemeBtn(); route(); });
if (document.readyState !== 'loading') { initLang(); initThemeBtn(); route(); }

/* close sheet on backdrop */
document.getElementById('sheet').addEventListener('click', function (e) {
  if (e.target.id === 'sheet') e.target.hidden = true;
});
})();
