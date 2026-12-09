/* Md. Ariful Islam — portfolio interactions. Vanilla JS, no dependencies. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ----- sticky header state ----- */
  var header = $('.site-header');
  function onScroll() {
    header.classList.toggle('is-stuck', window.scrollY > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ----- mobile menu ----- */
  var menuBtn = $('.menu-btn');
  var nav = $('#site-nav');
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  }
  menuBtn.addEventListener('click', function () {
    setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', function (e) { if (e.matches) setMenu(false); });

  /* ----- active nav link ----- */
  var links = $$('.nav-link');
  var map = {};
  links.forEach(function (l) { map[l.getAttribute('href').slice(1)] = l; });
  if ('IntersectionObserver' in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (l) { l.classList.remove('is-active'); l.removeAttribute('aria-current'); });
          map[en.target.id].classList.add('is-active');
          map[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) navObserver.observe(s); });
  }

  /* ----- reveal on scroll ----- */
  var reveals = $$('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var rv = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); rv.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { rv.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ----- portfolio filter ----- */
  var filters = $$('.filter');
  var works = $$('.work');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.dataset.filter;
      filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      works.forEach(function (w) {
        var show = key === 'all' || w.dataset.cat === key;
        w.hidden = !show;
      });
      var count = works.filter(function (w) { return !w.hidden; }).length;
      var live = $('#filter-status');
      if (live) live.textContent = count + (count === 1 ? ' project shown' : ' projects shown');
    });
  });

  /* ----- project preview dialog ----- */
  var dlg = $('#preview');
  if (dlg && typeof dlg.showModal === 'function') {
    var img = $('#preview-img'), cat = $('#preview-cat'), title = $('#preview-title'),
        desc = $('#preview-desc'), link = $('#preview-link');
    var openers = $$('.work-btn[data-title]');
    var current = -1, lastFocus = null;

    function visible() { return openers.filter(function (b) { return !b.closest('.work').hidden; }); }
    function fill(btn) {
      img.src = btn.dataset.img;
      img.alt = btn.dataset.alt || btn.dataset.title;
      cat.textContent = btn.dataset.catLabel;
      title.textContent = btn.dataset.title;
      desc.textContent = btn.dataset.desc;
      link.href = btn.dataset.link;
    }
    function open(btn) {
      lastFocus = btn; current = openers.indexOf(btn); fill(btn);
      if (!dlg.open) dlg.showModal();
    }
    function step(dir) {
      var list = visible(); if (list.length < 2) return;
      var i = list.indexOf(openers[current]);
      var next = list[(i + dir + list.length) % list.length];
      current = openers.indexOf(next); fill(next); lastFocus = next;
    }
    openers.forEach(function (b) { b.addEventListener('click', function () { open(b); }); });
    $('#preview-prev').addEventListener('click', function () { step(-1); });
    $('#preview-next').addEventListener('click', function () { step(1); });
    $('#preview-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });
    dlg.addEventListener('close', function () { if (lastFocus) lastFocus.focus(); });
  } else {
    // Very old browsers without <dialog>: open the project link directly.
    $$('.work-btn[data-link]').forEach(function (b) {
      b.addEventListener('click', function () { window.open(b.dataset.link, '_blank', 'noopener'); });
    });
  }

  /* ----- footer year ----- */
  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();
})();
