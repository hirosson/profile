import '../style/main.sass';
import release from '../config/release';

var RELEASE_AT = new Date(release.releaseAt).getTime();

// テスト用: ?now=2026-12-25T00:00:00%2B09:00 で現在時刻を上書きできる
function getOffset() {
  var m = /[?&]now=([^&]+)/.exec(window.location.search);
  if (!m) return 0;
  var t = new Date(decodeURIComponent(m[1])).getTime();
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
  storeLinks(stores, release.stores);
  // ストアURLが1つでもあればボタンを出し、説明文は隠す
  root.querySelector('[data-stores-note]').hidden = !stores.hidden;
  if (release.presave) {
    storeLinks(root.querySelector('[data-presave]'), [{ name: 'Pre-save', url: release.presave }]);
  }

  var timer;
  function tick() {
    var diff = RELEASE_AT - now();
    if (diff <= 0) {
      pre.hidden = true;
      post.hidden = false;
      root.classList.add('is-out');
      clearInterval(timer);
      return;
    }
    var sec = Math.floor(diff / 1000);
    el.d.textContent = pad(Math.floor(sec / 86400));
    el.h.textContent = pad(Math.floor((sec % 86400) / 3600));
    el.m.textContent = pad(Math.floor((sec % 3600) / 60));
    el.s.textContent = pad(sec % 60);
  }
  tick();
  timer = setInterval(tick, 1000);
}

function initReel() {
  var video = document.querySelector('[data-reel]');
  var btn = document.querySelector('[data-sound]');
  if (!video || !btn) return;
  var label = btn.querySelector('[data-sound-label]');
  video.muted = true;

  function render() {
    btn.setAttribute('aria-pressed', String(!video.muted));
    label.textContent = video.muted ? '🔇 SOUND OFF' : '🔊 SOUND ON';
    btn.classList.toggle('is-on', !video.muted);
  }
  btn.addEventListener('click', function () {
    video.muted = !video.muted;
    if (video.paused) video.play();
    render();
  });
  video.addEventListener('volumechange', render);

  // 画面外では止めて通信・電池を節約
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var p = video.play();
          if (p && p.catch) p.catch(function () {});
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.25 }).observe(video);
  }
  render();
}

function initInstagram() {
  var d = document.querySelector('[data-instagram]');
  if (!d) return;
  d.addEventListener('toggle', function () {
    if (!d.open || d.dataset.loaded) return;
    d.dataset.loaded = '1';
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.instagram.com/embed.js';
    document.body.appendChild(s);
  });
}

initRelease();
initReel();
initInstagram();
