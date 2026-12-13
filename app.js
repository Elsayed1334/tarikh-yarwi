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
  { id: 'ikhtiraat', n: 'اكتشافات واختراعات',  d: 'كيف غيّرت الأدوات والأفكار حياة الناس.',                      sub: true  }
];
var CATMAP = {}; CATS.forEach(function (c) { CATMAP[c.id] = c; });
function catName(id) { return (CATMAP[id] || {}).n || 'حكايات'; }

/* ---------- question index ---------- */
var QUESTIONS = [], QMAP = {};
S.forEach(function (st) {
  (st.q || []).forEach(function (qq, i) {
    var o = { id: st.id + '-' + (i + 1), story: st.id, storyTitle: st.t, cat: st.cat, era: st.era, q: qq.q, o: qq.o, c: qq.c, s: qq.s };
    QUESTIONS.push(o); QMAP[o.id] = o;
  });
});
var SMAP = {}; S.forEach(function (s) { SMAP[s.id] = s; });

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
function fmtTime(sec) { sec = Math.max(0, Math.round(sec || 0)); var m = Math.floor(sec / 60), s = sec % 60; return m ? m + ':' + (s < 10 ? '0' : '') + s : s + ' ث'; }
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

/* ---------- art + cards ---------- */
function card(st, withArt) {
  var folk = st.folk ? '<span class="chip warn" style="font-size:.66rem;padding:1px 7px">رواية شعبية</span>' : '';
  return '<a class="card" href="#/story/' + st.id + '">' +
    (withArt ? '<div class="art ' + st.cat + '"></div>' : '') +
    '<b>' + esc(st.t) + '</b>' +
    '<div class="meta"><em>' + esc(catName(st.cat)) + '</em><span>' + esc(st.era) + '</span><span>' + st.read + ' دقائق قراءة</span>' + folk + '</div>' +
    '</a>';
}

/* ---------- top-level chrome ---------- */
function syncTabs() {
  var path = (location.hash || '#/').replace('#/', '').split('/')[0] || 'home';
  var map = { '': 'home', 'cats': 'cats', 'cat': 'cats', 'story': 'cats', 'search': 'cats', 'challenge': 'challenge', 'daily': 'challenge', 'duel': 'challenge', 'board': 'board', 'bank': 'cats', 'about': 'home' };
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
  if (after) after();
}

/* ---------- views ---------- */
function viewHome() {
  var featured = CATS.map(function (c) { return S.filter(function (s) { return s.cat === c.id; })[0]; }).filter(Boolean);
  var latest = S.slice().reverse().slice(0, 6);
  var stats = '<div class="stats"><span>' + S.length + ' حكاية</span><span>' + QUESTIONS.length + ' سؤال</span><span>مصدر لكل معلومة</span><span>يعمل بدون إنترنت</span></div>';
  var catCards = CATS.map(function (c) {
    var n = S.filter(function (s) { return s.cat === c.id; }).length;
    return '<a class="cat-card" href="#/cat/' + c.id + '"><div class="art ' + c.id + '"></div>' +
      '<b>' + esc(c.n) + '</b><span>' + n + ' حكاية' + (c.sub ? ' · قسم فرعي' : '') + '</span></a>';
  }).join('');
  render(
    '<section class="hero">' +
      '<img class="hero-logo" src="./icons/logo-hero.jpg" alt="شعار التاريخ يروي">' +
      '<p class="hero-sub">قصص الماضي بروح الحاضر</p>' + stats +
      '<form class="searchbar" id="hs"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      '<input id="hq" type="search" placeholder="ابحث عن حكاية أو شخصية أو معركة" aria-label="بحث"></form>' +
    '</section>' +
    '<section class="quick">' +
      '<a class="qbtn primary" href="#/challenge">تحدَّ صديقًا<small>كود من ٦ حروف</small></a>' +
      '<a class="qbtn" href="#/daily">تحدي اليوم<small>نفس الأسئلة للجميع</small></a>' +
      '<a class="qbtn" href="#/bank">أسئلة بالتاريخ<small>' + QUESTIONS.length + ' سؤالًا بمصادرها</small></a>' +
    '</section>' +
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
    }
  );
}

function viewCats() {
  var main = CATS.filter(function (c) { return !c.sub; }), sub = CATS.filter(function (c) { return c.sub; });
  function block(list, title) {
    return '<div class="section-head"><h2>' + title + '</h2></div><div class="cats">' + list.map(function (c) {
      var n = S.filter(function (s) { return s.cat === c.id; }).length;
      return '<a class="cat-card" href="#/cat/' + c.id + '"><div class="art ' + c.id + '"></div><b>' + esc(c.n) + '</b><span>' + n + ' حكاية</span></a>';
    }).join('') + '</div>';
  }
  render('<h1>الأقسام</h1><p class="muted small">ثمانية أقسام: أربعة رئيسية وأربعة فرعية.</p>' +
    block(main, 'الأقسام الرئيسية') + block(sub, 'أقسام فرعية'));
}

function viewCat(id) {
  var c = CATMAP[id]; if (!c) return viewCats();
  var list = S.filter(function (s) { return s.cat === id; });
  var tags = {}; list.forEach(function (s) { (s.tags || []).forEach(function (t) { tags[t] = (tags[t] || 0) + 1; }); });
  render('<h1>' + esc(c.n) + '</h1><p class="muted small">' + esc(c.d) + '</p>' +
    '<div class="chips"><span class="chip gold">' + list.length + ' حكاية</span>' +
    Object.keys(tags).slice(0, 6).map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') + '</div>' +
    '<div class="list">' + list.map(function (s) { return card(s); }).join('') + '</div>');
}

function viewStory(id) {
  var st = SMAP[id]; if (!st) return render('<div class="empty">الحكاية غير موجودة.</div>');
  var idx = S.indexOf(st), prev = S[idx - 1], next = S[idx + 1];
  var known = st.known || { yes: [], no: [] };
  var folk = st.folk ? '<span class="chip warn">رواية شعبية — غير مؤكدة تاريخيًا</span>' : '<span class="chip ok">مبنية على مصادر</span>';
  var body = (st.body || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
  var yes = (known.yes || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
  var no = (known.no || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
  var src = (st.src || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
  var tags = (st.tags || []).map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('');
  render('<article class="story">' +
    '<div class="chips" style="margin-bottom:2px"><span class="chip gold">' + esc(catName(st.cat)) + '</span><span class="chip">' + esc(st.era) + '</span><span class="chip">' + st.read + ' دقائق</span>' + folk + '</div>' +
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
      '<a class="btn" href="#/quiz/' + st.id + '">اختبر نفسك في هذه الحكاية</a>' +
    '</div>' +
    '<nav class="story-nav">' + (prev ? '<a href="#/story/' + prev.id + '">→ ' + esc(prev.t) + '</a>' : '<span></span>') +
      (next ? '<a href="#/story/' + next.id + '" style="text-align:end">' + esc(next.t) + ' ←</a>' : '<span></span>') + '</nav>' +
    '</article>', function () {
      document.getElementById('shareBtn').addEventListener('click', function () { share(st.t, 'من موقع التاريخ يروي: ' + st.t); });
    });
}

function share(title, text) {
  var url = location.href;
  if (navigator.share) { navigator.share({ title: title, text: text, url: url }).catch(function () {}); return; }
  copy(url); toast('تم نسخ الرابط');
}
function copy(t) {
  if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).catch(function () {}); return; }
  var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta);
}

function viewSearch(q) {
  q = (q || '').trim();
  var res = q ? S.filter(function (s) {
    var hay = [s.t, s.intro, (s.tags || []).join(' '), catName(s.cat), (s.body || []).join(' ')].join(' ').toLowerCase();
    return q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
  }) : [];
  render('<h1>البحث</h1>' +
    '<form class="searchbar" id="sf"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
    '<input id="sq" type="search" value="' + esc(q) + '" placeholder="اكتب كلمة: صلاح الدين، الأندلس، طاعون" aria-label="بحث"></form>' +
    (q ? '<p class="small muted" style="margin-top:12px">' + (res.length ? res.length + ' نتيجة' : 'لا نتائج مطابقة') + '</p>' : '<p class="small muted" style="margin-top:12px">اكتب كلمة للبحث في ' + S.length + ' حكاية.</p>') +
    '<div class="list">' + res.map(function (s) { return card(s); }).join('') + '</div>', function () {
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
  var q = QMAP[QZ.ids[QZ.i]];
  if (!q) return finishQuiz();
  QZ.locked = false;
  var pct = Math.round(QZ.i / QZ.ids.length * 100);
  document.getElementById('quizwrap').innerHTML =
    '<div class="quiz-top"><span class="small muted">سؤال ' + (QZ.i + 1) + ' من ' + QZ.ids.length + '</span>' +
    '<span class="small" id="qtime" style="color:var(--gold)">٣٠</span></div>' +
    '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
    '<p class="qtext">' + esc(q.q) + '</p>' +
    '<div class="opts" id="opts">' + q.o.map(function (t, i) { return '<button class="opt" data-i="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div>' +
    '<div id="fb"></div>';
  var left = 30, tEl = document.getElementById('qtime');
  stopTimers();
  timerRef = setInterval(function () {
    left--; tEl.textContent = left > 0 ? String(left) : '٠';
    if (left <= 0) { stopTimers(); answer(-1); }
  }, 1000);
  Array.prototype.forEach.call(document.querySelectorAll('#opts .opt'), function (b) {
    b.addEventListener('click', function () { answer(+b.getAttribute('data-i')); });
  });
}
function answer(pick) {
  if (QZ.locked) return;
  QZ.locked = true; stopTimers();
  var q = QMAP[QZ.ids[QZ.i]];
  var btns = document.querySelectorAll('#opts .opt');
  Array.prototype.forEach.call(btns, function (b) { b.disabled = true; });
  if (pick === q.c) QZ.right++;
  if (pick >= 0) btns[pick].classList.add(pick === q.c ? 'correct' : 'wrong');
  if (pick !== q.c) btns[q.c].classList.add('correct');
  var fb = document.getElementById('fb');
  fb.innerHTML = '<div class="feedback">' + (pick === q.c ? '<b style="color:#a9d8b4">إجابة صحيحة.</b> ' : (pick < 0 ? '<b style="color:#f0c98b">انتهى الوقت.</b> ' : '<b style="color:#f0c98b">الإجابة الصحيحة: ' + esc(q.o[q.c]) + '.</b> ')) +
    esc(q.s || '') + '</div>' +
    '<div style="margin-top:14px"><button class="btn primary block" id="nextQ">' + (QZ.i + 1 < QZ.ids.length ? 'السؤال التالي' : 'عرض النتيجة') + '</button></div>';
  document.getElementById('nextQ').addEventListener('click', function () {
    QZ.i++;
    if (QZ.i >= QZ.ids.length) finishQuiz(); else drawQuestion();
  });
}
function finishQuiz() {
  var secs = Math.round((Date.now() - QZ.t0) / 1000);
  var score = QZ.right, total = QZ.ids.length;
  var mode = QZ.mode, extra = QZ.extra;
  if (mode === 'daily') return finishDaily(score, total, secs);
  if (mode === 'duel') return finishDuel(score, total, secs);
  var pct = Math.round(score / total * 100);
  var msg = pct === 100 ? 'نتيجة كاملة. أنت تقرأ بعناية.' : pct >= 70 ? 'نتيجة قوية.' : pct >= 40 ? 'بداية جيدة، أعد قراءة الحكايات.' : 'لا بأس، الحكايات هنا قصيرة وواضحة.';
  render('<h1>نتيجة التحدي</h1><div class="score-big">' + score + ' / ' + total + '</div>' +
    '<p class="center muted">' + msg + ' الوقت: ' + fmtTime(secs) + '</p>' +
    '<div class="share-row"><button class="btn primary block" id="again">تحدٍّ جديد</button></div>' +
    '<div class="share-row"><a class="btn block" href="#/challenge">تحدَّ صديقًا بكود</a></div>' +
    '<div class="share-row"><a class="btn block" href="#/">العودة للرئيسية</a></div>', function () {
      document.getElementById('again').addEventListener('click', function () { startQuiz(pickIds(10), 'solo'); });
    });
}

function finishDaily(score, total, secs) {
  var key = todayKey();
  render('<h1>تحدي اليوم</h1><div class="score-big">' + score + ' / ' + total + '</div>' +
    '<p class="center muted">الوقت: ' + fmtTime(secs) + '</p>' +
    '<div class="panel" id="submitPanel"><p class="small muted">أضف اسمك للوحة ترتيب اليوم. النتيجة تُسجَّل مرة واحدة في اليوم.</p>' +
    '<div class="field"><label>اسم يظهر في الترتيب</label><input class="name-input" id="nick" maxlength="20" value="' + esc(store('name') || '') + '" placeholder="مثال: أبو يوسف"></div>' +
    '<button class="btn primary block" id="sendScore">سجّل نتيجتي</button></div>' +
    '<div class="share-row"><a class="btn block" href="#/board">لوحة الترتيب</a></div>', function () {
      document.getElementById('sendScore').addEventListener('click', function () {
        var nm = (document.getElementById('nick').value || '').trim();
        if (!nm) return toast('اكتب اسمًا أولًا');
        store('name', nm);
        var btn = document.getElementById('sendScore'); btn.disabled = true; btn.textContent = 'جارٍ التسجيل...';
        MP.submitDaily(key, nm, score, total, secs).then(function (r) {
          if (r === 'ok') { toast('تم تسجيل نتيجتك'); location.hash = '#/board'; }
          else if (r === 'dup') { toast('سجّلت نتيجة اليوم بالفعل'); location.hash = '#/board'; }
          else { toast('تعذّر الاتصال، النتيجة محفوظة على جهازك'); btn.disabled = false; btn.textContent = 'حاول مرة أخرى'; }
        });
      });
    });
}

function finishDuel(score, total, secs) {
  var code = QZ.extra.code, side = QZ.extra.side, name = store('name') || 'لاعب';
  MP.postScore(code, side, name, score, secs).then(function () {
    location.hash = '#/duel/' + code;
  }).catch(function () {
    render('<div class="empty">تعذّر إرسال النتيجة. تحقق من الاتصال وحاول من صفحة التحدي.</div>');
  });
}

/* ---------- challenge hub ---------- */
function viewChallenge() {
  render('<h1>التحدي</h1>' +
    '<div class="panel"><h2 style="margin-top:0">تحدي اليوم</h2>' +
      '<p class="small muted">عشرة أسئلة، نفسها لكل الزوار اليوم. لوحة ترتيب يومية وأسبوعية.</p>' +
      '<button class="btn primary block" id="startDaily">ابدأ أسئلة اليوم</button>' +
      '<div style="height:8px"></div><a class="btn block" href="#/board">لوحة الترتيب</a></div>' +
    '<div class="panel"><h2 style="margin-top:0">تحدَّ صديقًا</h2>' +
      '<p class="small muted">تنشئ تحديًا فيظهر كود من ٦ حروف. يفتحه صديقك ويلعب نفس الأسئلة العشرة، ثم تظهر النتيجتان.</p>' +
      '<button class="btn primary block" id="createDuel">أنشئ تحديًا وأعطني الكود</button>' +
      '<div class="field" style="margin-top:14px"><label>عندك كود من صديق؟</label>' +
      '<input class="code-input" id="joinCode" maxlength="6" placeholder="ABC123" autocomplete="off"></div>' +
      '<button class="btn block" id="joinDuel">ادخل التحدي</button></div>' +
    '<div class="panel"><h2 style="margin-top:0">كيف يعمل؟</h2><ol class="small muted" style="padding-inline-start:18px;line-height:1.9">' +
      '<li>الأسئلة مؤلفة من حكايات الموقع نفسها، ولكل سؤال مصدره.</li>' +
      '<li>النتيجة عدد الإجابات الصحيحة، والوقت يفصل عند التعادل.</li>' +
      '<li>الترتيب اليومي يجمع نتيجة كل يوم، والأسبوعي يجمع آخر ٧ أيام.</li>' +
      '<li>النتائج تُرسَل من التطبيق، فهي للمتعة والتشجيع لا لجوائز.</li></ol></div>');
  document.getElementById('startDaily').addEventListener('click', function () {
    startQuiz(dailyIds(todayKey(), 10), 'daily');
  });
  document.getElementById('createDuel').addEventListener('click', function () {
    withName(function (nm) {
      var btn = document.getElementById('createDuel'); btn.disabled = true; btn.textContent = 'جارٍ الإنشاء...';
      MP.createDuel(nm, pickIds(10)).then(function (code) {
        location.hash = '#/duel/' + code;
      }).catch(function () { btn.disabled = false; btn.textContent = 'أنشئ تحديًا وأعطني الكود'; toast('تعذّر الإنشاء، تحقق من الاتصال'); });
    });
  });
  document.getElementById('joinDuel').addEventListener('click', function () {
    var c = (document.getElementById('joinCode').value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (c.length !== 6) return toast('الكود ٦ حروف');
    location.hash = '#/duel/' + c;
  });
}
function withName(cb) {
  var cur = store('name');
  if (cur) return cb(cur);
  var sheet = document.getElementById('sheet'), inner = document.getElementById('sheet-inner');
  inner.innerHTML = '<h3 style="margin-top:0">اسمك في التحدي</h3><p class="small muted">يظهر لصديقك وفي لوحة الترتيب. حتى ٢٠ حرفًا.</p>' +
    '<input class="name-input" id="nameIn" maxlength="20" placeholder="مثال: أبو يوسف">' +
    '<div style="height:10px"></div><button class="btn primary block" id="nameOk">متابعة</button>';
  sheet.hidden = false;
  document.getElementById('nameOk').addEventListener('click', function () {
    var v = (document.getElementById('nameIn').value || '').trim();
    if (!v) return toast('اكتب اسمًا');
    store('name', v); sheet.hidden = true; cb(v);
  });
  document.getElementById('nameIn').focus();
}

/* ---------- duel ---------- */
function viewDuel(code) {
  code = (code || '').toUpperCase();
  render('<h1>التحدي</h1><p class="small muted">جارٍ فتح الكود...</p>');
  var uidP = MP.uid();
  var paint = function (d, uid) {
    if (!d) return render('<h1>التحدي</h1><div class="empty">لا يوجد تحدٍّ بهذا الكود. تأكد من الحروف الستة.</div><div class="share-row"><a class="btn block" href="#/challenge">رجوع</a></div>');
    var a = d.a || {}, b = d.b || {};
    var iAmA = a.uid === uid, iAmB = b && b.uid === uid;
    var joined = iAmA || iAmB;
    var mySide = iAmA ? 'a' : (iAmB ? 'b' : null);
    var myScore = mySide ? (mySide === 'a' ? a.s : b.s) : -1;
    var bothDone = a.s >= 0 && b && b.s >= 0;
    var win = bothDone ? (a.s > b.s ? 'a' : b.s > a.s ? 'b' : (a.t <= b.t ? 'a' : 'b')) : null;
    var html = '<div class="chips"><span class="chip gold">كود التحدي</span></div>' +
      '<div class="code">' + esc(code) + '</div>' +
      '<div class="versus">' +
        '<div class="player' + (win === 'a' ? ' win' : '') + '"><b>' + esc(a.name || 'لاعب') + '</b><span>' + (a.s >= 0 ? a.s + ' صحيحة · ' + fmtTime(a.t) : 'لم يلعب بعد') + '</span></div>' +
        '<div class="vs">ضد</div>' +
        '<div class="player' + (win === 'b' ? ' win' : '') + '"><b>' + esc(b && b.name ? b.name : 'بانتظار صديق') + '</b><span>' + (b && b.s >= 0 ? b.s + ' صحيحة · ' + fmtTime(b.t) : 'لم يلعب بعد') + '</span></div>' +
      '</div>';
    if (!b) {
      html += '<div class="panel"><p class="small muted">أرسل الكود لصديقك. حين يفتحه ويلعب، تظهر نتيجته هنا.</p>' +
        '<button class="btn block" id="copyCode">انسخ الكود</button>' +
        '<div style="height:8px"></div><button class="btn primary block" id="shareCode">شارك رابط التحدي</button></div>';
    }
    if (!joined) {
      html += '<div class="panel"><p class="small">هذا التحدي جاهز. انضم وستلعب نفس الأسئلة العشرة.</p>' +
        '<button class="btn primary block" id="joinNow">انضم وابدأ</button></div>';
    } else if (myScore < 0) {
      html += '<div class="panel"><p class="small">دورك الآن: عشرة أسئلة، ٣٠ ثانية لكل سؤال.</p>' +
        '<button class="btn primary block" id="playNow">ابدأ أسئلتي</button></div>';
    } else if (!bothDone) {
      html += '<div class="panel"><p class="small muted">سجّلنا نتيجتك: ' + myScore + ' من ' + (d.q ? d.q.length : 10) + '. بانتظار الطرف الآخر...</p></div>';
    } else {
      html += '<div class="panel"><p class="center" style="font-size:1.05rem">' +
        (win === 'tie' ? 'تعادل.' : (win === mySide ? 'فزت في التحدي.' : 'خسرت هذه المرة، والحكايات هي الفائز.')) + '</p></div>';
    }
    html += '<div class="share-row"><a class="btn block" href="#/challenge">تحدٍّ آخر</a></div>';
    render(html, function () {
      var cc = document.getElementById('copyCode'); if (cc) cc.addEventListener('click', function () { copy(code); toast('تم نسخ الكود'); });
      var sc = document.getElementById('shareCode');
      if (sc) sc.addEventListener('click', function () { share('تحدي التاريخ يروي', 'كود التحدي: ' + code + ' — ' + location.href); });
      var jn = document.getElementById('joinNow');
      if (jn) jn.addEventListener('click', function () {
        withName(function (nm) {
          jn.disabled = true; jn.textContent = 'جارٍ الانضمام...';
          MP.joinDuel(code, nm).then(function () { startQuiz(d.q, 'duel', { code: code, side: 'b' }); })
            .catch(function () { toast('تعذّر الانضمام'); jn.disabled = false; });
        });
      });
      var pn = document.getElementById('playNow');
      if (pn) pn.addEventListener('click', function () { startQuiz(d.q, 'duel', { code: code, side: mySide }); });
      if (joined && !bothDone && !(myScore < 0)) {
        stopTimers();
        timerRef = setInterval(function () {
          MP.getDuel(code).then(function (nd) { if (nd && nd.b && nd.b.s >= 0) { stopTimers(); paint(nd, uid); } }).catch(function () {});
        }, 7000);
      }
    });
  };
  Promise.all([MP.getDuel(code), uidP]).then(function (r) { paint(r[0], r[1]); })
    .catch(function () { render('<h1>التحدي</h1><div class="empty">تعذّر الاتصال. التحدي بين الزوار يحتاج إنترنت.</div>'); });
}

/* ---------- leaderboard ---------- */
function viewBoard() {
  var tab = store('boardTab') || 'day';
  render('<h1>لوحة الترتيب</h1>' +
    '<div class="tabs"><button data-t="day">اليوم</button><button data-t="week">الأسبوع</button></div>' +
    '<div id="boardBody"><div class="empty">جارٍ التحميل...</div></div>', function () {
    function load(t) {
      store('boardTab', t);
      Array.prototype.forEach.call(document.querySelectorAll('.tabs button'), function (b) { b.classList.toggle('on', b.getAttribute('data-t') === t); });
      var body = document.getElementById('boardBody');
      body.innerHTML = '<div class="empty">جارٍ التحميل...</div>';
      var p = t === 'day' ? MP.board(todayKey()) : MP.weekBoard();
      p.then(function (rows) {
        if (!rows || !rows.length) { body.innerHTML = '<div class="empty">لا نتائج بعد. كن أول من يلعب اليوم.</div>'; return; }
        var me = store('name');
        body.innerHTML = '<div class="rows">' + rows.map(function (r, i) {
          var cls = 'row' + (i === 0 ? ' top1' : i === 1 ? ' top2' : i === 2 ? ' top3' : '') + (me && r.name === me ? ' me' : '');
          return '<div class="' + cls + '"><div class="rk">' + (i + 1) + '</div><div class="nm">' + esc(r.name) + '</div>' +
            '<div class="sc">' + r.s + '</div><div class="tm">' + fmtTime(r.t) + '</div></div>';
        }).join('') + '</div>' +
          '<p class="small muted" style="margin-top:12px">' + (t === 'day' ? 'ترتيب اليوم الحالي' : 'مجموع آخر ٧ أيام') + ' · الترتيب بعدد الإجابات الصحيحة ثم الأسرع.</p>' +
          '<div class="share-row"><a class="btn block" href="#/challenge">شارك في التحدي</a></div>';
      }).catch(function () {
        body.innerHTML = '<div class="empty">تعذّر تحميل الترتيب. تحقق من الاتصال.</div>';
      });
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
    });
}

/* ---------- about ---------- */
function viewAbout() {
  render('<h1>عن التاريخ يروي</h1>' +
    '<p>موقع عربي لحكايات التاريخ، مكتوب ليكون مفهومًا على الهاتف، وكل حكاية فيه تحمل مصادرها في آخرها.</p>' +
    '<section class="panel"><h2 style="margin-top:0">منهجية المحتوى</h2><ul class="small" style="padding-inline-start:18px;line-height:1.95">' +
      '<li>لا تُكتب معلومة تاريخية بلا مصدر. المصادر كتب تاريخ أكاديمية وموسوعات وأرشيفات، وتُذكر بالعمل نفسه: المؤلف والعنوان والسنة.</li>' +
      '<li>كل حكاية فيها قسم «ما الذي نعرفه فعلًا؟» يفصل بين ما تؤكده المصادر وما هو رواية شعبية أو موضع خلاف بين الباحثين.</li>' +
      '<li>الحكاية الأسطورية أو الشعبية تحمل وسم «رواية شعبية — غير مؤكدة تاريخيًا» من أولها، وتُروى على أنها رواية لا خبرًا.</li>' +
      '<li>لا تُلفَّق تواريخ ولا أسماء. عند اختلاف المصادر نذكر الخلاف بدل اختيار رقم مريح.</li>' +
      '<li>الأسئلة مؤلفة من نص الحكايات نفسها، وكل سؤال مرفق بمصدره.</li></ul></section>' +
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
        b.addEventListener('click', function () { copy(b.getAttribute('data-copy')); toast('تم النسخ'); });
      });
    });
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
    case 'about': return viewAbout();
    default: return viewHome();
  }
}

window.addEventListener('hashchange', route);
document.addEventListener('DOMContentLoaded', route);
if (document.readyState !== 'loading') route();

/* close sheet on backdrop */
document.getElementById('sheet').addEventListener('click', function (e) {
  if (e.target.id === 'sheet') e.target.hidden = true;
});
})();
