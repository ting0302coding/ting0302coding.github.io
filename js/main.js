/* 呂奕廷個人網站：互動腳本（無外部套件） */
(function () {
  'use strict';
  var root = document.documentElement;
  var zh = (root.getAttribute('lang') || '').indexOf('zh') === 0;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  root.classList.add('js');

  /* ---------- 深淺色 ---------- */
  var themeBtn = document.querySelector('.theme');
  function isDark() {
    var t = root.getAttribute('data-theme');
    return t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function syncTheme() {
    if (!themeBtn) return;
    themeBtn.setAttribute('aria-label', isDark()
      ? (zh ? '切換成淺色模式' : 'Switch to light mode')
      : (zh ? '切換成深色模式' : 'Switch to dark mode'));
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      syncTheme();
    });
  }
  syncTheme();

  /* ---------- 導覽列：捲動遮罩、目前位置 ---------- */
  var nav = document.querySelector('.nav');
  function onScroll() { if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 4); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));
  if ('IntersectionObserver' in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var seen = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { seen[en.target.id] = en.isIntersecting; });
      var cur = null;
      Object.keys(map).forEach(function (id) { if (seen[id]) cur = id; });
      links.forEach(function (a) { a.classList.toggle('is-active', map[cur] === a); if (map[cur] === a) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- 語言切換：停在同一個區塊 ---------- */
  var lang = document.querySelector('a.lang');
  if (lang) {
    lang.addEventListener('click', function () {
      var base = lang.getAttribute('href').split('#')[0];
      var marks = document.querySelectorAll('main [id], footer[id]');
      var line = window.innerHeight * 0.4, cur = '';
      for (var i = 0; i < marks.length; i++) {
        if (marks[i].getBoundingClientRect().top <= line) cur = marks[i].id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = 'contact';
      if (cur === 'main') cur = '';
      lang.setAttribute('href', cur ? base + '#' + cur : base);
    });
  }

  /* ---------- 進場動畫 ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 影片：進入畫面才播放；可暫停；減少動態效果時不自動播放 ---------- */
  document.querySelectorAll('.frame').forEach(function (frame) {
    var v = frame.querySelector('video');
    var btn = frame.querySelector('.vidctl');
    if (!v) return;
    var userPaused = reduce.matches;
    function label() {
      if (!btn) return;
      btn.setAttribute('aria-pressed', String(v.paused));
      btn.setAttribute('aria-label', v.paused ? (zh ? '播放影片' : 'Play video') : (zh ? '暫停影片' : 'Pause video'));
    }
    if (btn) {
      btn.addEventListener('click', function () {
        if (v.paused) { userPaused = false; v.play(); } else { userPaused = true; v.pause(); }
      });
    }
    v.addEventListener('play', label);
    v.addEventListener('pause', label);
    label();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && !userPaused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
          else if (!en.isIntersecting) v.pause();
        });
      }, { threshold: 0.35 }).observe(v);
    }
  });

  /* ---------- 點圖放大 ---------- */
  var box = document.querySelector('.lightbox');
  if (box && box.showModal) {
    var boxImg = box.querySelector('img');
    document.querySelectorAll('.zoom').forEach(function (b) {
      b.addEventListener('click', function () {
        var img = b.querySelector('img');
        boxImg.src = b.getAttribute('data-full') || img.currentSrc || img.src;
        boxImg.alt = img.alt;
        box.showModal();
      });
    });
    box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('.lightbox__close')) box.close(); });
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
