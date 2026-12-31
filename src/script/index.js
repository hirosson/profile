import '../style/main.sass';
import release from '../config/release';
import gigs from '../config/gigs';

var RELEASE_AT = new Date(release.releaseAt).getTime();
var STORES_AT = new Date(release.storesAt).getTime();
// 1/1 以降のタブタイトル（静的な title / OGP は変えない）
var OUT_TITLE = 'Hirosson – RAW DANCE (1st EP) | Out now on all stores';

// テスト用: ?now=2026-12-16T20:00 で現在時刻を上書きできる（タイムゾーン省略時は日本時間）
function getOffset() {
  var m = /[?&]now=([^&]+)/.exec(window.location.search);
  if (!m) return 0;
  var v = decodeURIComponent(m[1]).replace(' ', '+');
  if (/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2})?)?$/.test(v)) {
    v = (v.length === 10 ? v + 'T00:00' : v) + '+09:00';
  }
  var t = new Date(v).getTime();
  return isNaN(t) ? 0 : t - Date.now();
}
var offset = getOffset();
function now() {
  return Date.now() + offset;
}

function pad(n) {
  return n < 10 ? '0' + n : String(n);
}

function storeLinks(container, items) {
  container.innerHTML = '';
  items
    .filter(function (s) {
      return s.url;
    })
    .forEach(function (s) {
      var a = document.createElement('a');
      a.className = 'store';
      a.href = s.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = s.name + ' ↗';
      container.appendChild(a);
    });
  container.hidden = !container.children.length;
}

function initRelease() {
  var root = document.querySelector('[data-release]');
  if (!root) return;
  var pre = root.querySelector('[data-pre]');
  var post = root.querySelector('[data-post]');
  var el = {
    d: root.querySelector('[data-d]'),
    h: root.querySelector('[data-h]'),
    m: root.querySelector('[data-m]'),
    s: root.querySelector('[data-s]'),
  };

  var stores = root.querySelector('[data-stores]');
  var storesNote = root.querySelector('[data-stores-note]');
  var early = root.querySelector('[data-early]');
  var countLabel = root.querySelector('[data-count-label]');
  var datePre = root.querySelector('[data-date-pre]');
  var dateEp = root.querySelector('[data-date-ep]');
  var datePrerelease = root.querySelector('[data-date-prerelease]');
  var dateNote = root.querySelector('[data-date-note]');
  if (release.presave) {
    storeLinks(root.querySelector('[data-presave]'), [{ name: 'Pre-save', url: release.presave }]);
  }

  // phase: pre（〜12/24 = 12/25 先行配信までのカウントダウン）
  //   → early（12/25〜 EP リリース 1/1 までのカウントダウン + Talk, talk, talk を Bandcamp で先行配信中）
  //   → all（1/1〜 EP を各ストアで配信 = OUT NOW）
  var phase;
  function setPhase(next) {
    if (next === phase) return;
    phase = next;
    var all = phase === 'all';
    pre.hidden = all;
    post.hidden = !all;
    early.hidden = phase !== 'early';
    datePre.hidden = phase !== 'pre';
    dateEp.hidden = phase === 'pre';
    datePrerelease.hidden = all;
    dateNote.hidden = all;
    countLabel.textContent = phase === 'pre' ? 'Pre-release in' : 'EP release in';
    root.classList.toggle('is-out', all);
    if (phase === 'early') {
      storeLinks(
        root.querySelector('[data-early-stores]'),
        release.stores.filter(function (s) {
          return s.early;
        })
      );
    }
    if (all) {
      document.title = OUT_TITLE;
      storeLinks(stores, release.stores);
      // Bandcamp 以外のストアURLが1つでもあれば説明文は隠す（Bandcamp だけのうちは説明文も出す）
      storesNote.hidden = release.stores.some(function (s) {
        return s.url && !s.early;
      });
    }
  }

  var timer;
  function tick() {
    var t = now();
    if (t >= STORES_AT) {
      setPhase('all');
      clearInterval(timer);
      return;
    }
    setPhase(t >= RELEASE_AT ? 'early' : 'pre');
    var target = phase === 'pre' ? RELEASE_AT : STORES_AT;
    var sec = Math.floor((target - t) / 1000);
    el.d.textContent = pad(Math.floor(sec / 86400));
    el.h.textContent = pad(Math.floor((sec % 86400) / 3600));
    el.m.textContent = pad(Math.floor((sec % 3600) / 60));
    el.s.textContent = pad(sec % 60);
  }
  tick();
  if (phase !== 'all') timer = setInterval(tick, 1000);
}

// ===== 日付まわり（すべて日本時間） =====
var DAY_MS = 24 * 3600 * 1000;
function jst(offsetDays) {
  // 日本時間の「今」を UTC のフィールドとして扱う Date
  return new Date(now() + 9 * 3600 * 1000 + (offsetDays || 0) * DAY_MS);
}
function ymd(d) {
  return d.toISOString().slice(0, 10);
}

// DAY / NIGHT の判定: note があればそれ、なければ開始時刻 17:00 以降か時刻なしで NIGHT
function isNight(g) {
  if (g.note === 'NIGHT') return true;
  if (g.note === 'DAY') return false;
  var m = /^(\d{1,2}):(\d{2})/.exec(g.time || '');
  return !m || parseInt(m[1], 10) >= 17;
}

// オールナイト: 夜のギグは翌朝 6:00 まで「進行中」扱い
var NIGHT_END_HOUR = 6;
function isOngoingFromYesterday(g) {
  return isNight(g) && g.date === ymd(jst(-1)) && jst().getUTCHours() < NIGHT_END_HOUR;
}

// 今日（日本時間）より前のギグを隠す。残りゼロならセクションごと隠す
function initGigs() {
  var section = document.querySelector('[data-gigs]');
  if (!section) return;
  var today = ymd(jst());
  var items = section.querySelectorAll('[data-date]');
  var visible = 0;
  for (var i = 0; i < items.length; i++) {
    var g = gigs[parseInt(items[i].getAttribute('data-index'), 10)] || { date: items[i].getAttribute('data-date') };
    var upcoming = g.date >= today || isOngoingFromYesterday(g);
    items[i].hidden = !upcoming;
    if (upcoming) visible++;
  }
  if (!visible) {
    section.hidden = true;
    var nav = document.querySelector('[data-gigs-nav]');
    if (nav) nav.hidden = true;
  }
}

// ===== ギグ告知バナー（TODAY / TONIGHT / TOMORROW） =====
function alertItems() {
  var today = ymd(jst());
  var tomorrow = ymd(jst(1));
  var current = [];
  var next = [];
  gigs.forEach(function (g, i) {
    var item = { gig: g, index: i };
    if (isOngoingFromYesterday(g)) {
      item.label = 'TONIGHT';
      current.unshift(item);
    } else if (g.date === today) {
      item.label = isNight(g) ? 'TONIGHT' : 'TODAY';
      current.push(item);
    } else if (g.date === tomorrow) {
      item.label = 'TOMORROW';
      next.push(item);
    }
  });
  // 前日から続いているオールナイトは先頭、その後は TODAY → TONIGHT の順
  current.sort(function (a, b) {
    var ka = a.gig.date === today ? (isNight(a.gig) ? 2 : 1) : 0;
    var kb = b.gig.date === today ? (isNight(b.gig) ? 2 : 1) : 0;
    return ka - kb || a.index - b.index;
  });
  return current.concat(next);
}

function startTime(g) {
  var m = /^(\d{1,2}:\d{2})/.exec(g.time || '');
  return m ? m[1] + '〜' : '';
}

function flashGig(row) {
  row.classList.remove('is-flash');
  // reflow してアニメーションをやり直す
  void row.offsetWidth;
  row.classList.add('is-flash');
  setTimeout(function () {
    row.classList.remove('is-flash');
  }, 2400);
}

function renderGigAlert() {
  var bar = document.querySelector('[data-gig-alert]');
  if (!bar) return;
  var items = alertItems();
  var list = bar.querySelector('[data-gig-alert-list]');
  list.innerHTML = '';
  items.forEach(function (it) {
    var g = it.gig;
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.className = 'gig-alert__item gig-alert__item--' + it.label.toLowerCase();
    a.href = '#gig-' + it.index;
    a.setAttribute('data-gig-index', String(it.index));

    var dot = document.createElement('span');
    dot.className = 'gig-alert__dot';
    dot.setAttribute('aria-hidden', 'true');
    var label = document.createElement('span');
    label.className = 'gig-alert__label';
    label.textContent = it.label;
    var text = document.createElement('span');
    text.className = 'gig-alert__text';
    text.textContent = g.event + ' @ ' + g.venue;
    a.appendChild(dot);
    a.appendChild(label);
    a.appendChild(text);
    var t = startTime(g);
    if (t) {
      var time = document.createElement('span');
      time.className = 'gig-alert__time';
      time.textContent = t;
      a.appendChild(time);
    }
    li.appendChild(a);
    list.appendChild(li);
  });
  bar.hidden = !items.length;
}

function initGigAlert() {
  var bar = document.querySelector('[data-gig-alert]');
  if (!bar) return;
  bar.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('[data-gig-index]') : null;
    if (!a) return;
    var row = document.getElementById('gig-' + a.getAttribute('data-gig-index'));
    if (!row) return;
    e.preventDefault();
    row.scrollIntoView({ behavior: 'smooth', block: 'center' });
    flashGig(row);
  });
  renderGigAlert();
  // 開きっぱなしでも日付・時刻が変われば切り替わるように1分ごとに更新
  setInterval(function () {
    renderGigAlert();
    initGigs();
  }, 60 * 1000);
}

// プレイヤー（iframe）は近づいたときだけ読み込む
function initLazyFrames() {
  var frames = document.querySelectorAll('iframe[data-src]');
  function load(f) {
    if (f.src) return;
    f.src = f.getAttribute('data-src');
  }
  if (!('IntersectionObserver' in window)) {
    for (var i = 0; i < frames.length; i++) load(frames[i]);
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        load(e.target);
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '300px 0px' });
  for (var j = 0; j < frames.length; j++) io.observe(frames[j]);
}

// ===== 追従ヘッダー（アラート＋ヘッダー） =====
function initStickyTop() {
  var top = document.querySelector('[data-site-top]');
  if (!top) return;
  var root = document.documentElement;
  function measure() {
    root.style.setProperty('--sticky-h', top.offsetHeight + 'px');
  }
  var scrolled = false;
  function onScroll() {
    var s = (window.pageYOffset || root.scrollTop) > 24;
    if (s === scrolled) return;
    scrolled = s;
    top.classList.toggle('is-scrolled', s);
    setTimeout(measure, 250);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', measure);
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(top);
  onScroll();
  measure();
}

initRelease();
initGigs();
initGigAlert();
initStickyTop();
initLazyFrames();
