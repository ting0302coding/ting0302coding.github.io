/* Personal site script (no dependencies). Adapted from Ting-Ju Wei's site (CC BY 3.0). */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- theme toggle ---------- */
  var themeBtn = document.querySelector('.theme');
  function isDark() {
    var t = root.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function syncThemeLabel() {
    var zh = (root.getAttribute('lang') || '').indexOf('zh') === 0;
    if (themeBtn) themeBtn.setAttribute('aria-label', isDark() ? (zh ? '切換成淺色模式' : 'Switch to light mode') : (zh ? '切換成深色模式' : 'Switch to dark mode'));
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      syncThemeLabel();
      document.dispatchEvent(new Event('themechange'));
    });
  }
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
    syncThemeLabel(); document.dispatchEvent(new Event('themechange'));
  });
  syncThemeLabel();

  /* ---------- nav ---------- */
  var topbar = document.querySelector('.topbar');
  var toggle = document.querySelector('.nav__toggle');
  var list = document.getElementById('nav-list');
  if (toggle && list) {
    toggle.addEventListener('click', function () {
      var open = list.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    list.addEventListener('click', function (e) {
      if (e.target.closest('a')) { list.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }
  function onScroll() { if (topbar) topbar.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  if ('IntersectionObserver' in window && navLinks.length) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var inBand = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { inBand[en.target.id] = en.isIntersecting; });
      var current = null;
      Object.keys(inBand).forEach(function (id) { if (inBand[id] && byId[id]) current = id; });
      navLinks.forEach(function (a) { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
      if (current) { byId[current].classList.add('is-active'); byId[current].setAttribute('aria-current', 'true'); }
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['about', 'beyond'].concat(Object.keys(byId)).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- publication tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        selectTab(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true);
      }
    });
  });

  /* ---------- reveal + autoplay videos ---------- */
  if ('IntersectionObserver' in window) {
    if (!reduceMotion) {
      var revealEls = document.querySelectorAll('.section__head, .axis, .project, .card, .pub, .news li, .honor, .timeline li');
      var rv = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); rv.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px' });
      Array.prototype.forEach.call(revealEls, function (el) {
        if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('reveal'); rv.observe(el); }
      });
    }
    var vids = document.querySelectorAll('video.autoplay');
    var vo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) {
          if (reduceMotion) { if (v.preload === 'none') v.preload = 'metadata'; return; }
          if (v.dataset.userPaused === '1') return;
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else { v.pause(); }
      });
    }, { threshold: 0.25 });
    Array.prototype.forEach.call(vids, function (v) {
      if (reduceMotion) { v.controls = true; }
      else {
        // click / Enter toggles playback (WCAG 2.2.2); a paused video stays paused
        v.tabIndex = 0;
        v.setAttribute('title', 'Click to pause or play');
        var toggleVid = function () {
          if (v.paused) { v.dataset.userPaused = ''; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
          else { v.dataset.userPaused = '1'; v.pause(); }
        };
        v.addEventListener('click', toggleVid);
        v.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleVid(); } });
      }
      vo.observe(v);
    });
  }

  /* ---------- figure lightbox (publication graphical abstracts) ---------- */
  var lb = document.querySelector('.lightbox');
  if (lb && lb.showModal) {
    var lbImg = lb.querySelector('img');
    Array.prototype.forEach.call(document.querySelectorAll('.pub__fig'), function (b) {
      b.addEventListener('click', function () {
        var im = b.querySelector('img');
        lbImg.src = b.getAttribute('data-full'); lbImg.alt = im ? im.alt : '';
        lb.showModal();
      });
    });
    lb.querySelector('.lightbox__close').addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  } else {
    Array.prototype.forEach.call(document.querySelectorAll('.pub__fig'), function (b) {
      b.addEventListener('click', function () { window.open(b.getAttribute('data-full'), '_blank', 'noopener'); });
    });
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = String(new Date().getFullYear());
  /* ---------- language switch: land on the same section ---------- */
  var langLink = document.querySelector('a.lang');
  if (langLink) {
    langLink.addEventListener('click', function () {
      var base = langLink.getAttribute('href').split('#')[0];
      var marks = document.querySelectorAll('main section[id], main article[id], footer[id]');
      var line = window.innerHeight * 0.4, current = '';
      for (var i = 0; i < marks.length; i++) {
        if (marks[i].getBoundingClientRect().top <= line) current = marks[i].id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
      langLink.setAttribute('href', current ? base + '#' + current : base);
    });
  }
})();
