/**
 * Resto Bistro — Scroll Reveal + Parallax
 * Pure JS, no library. Uses IntersectionObserver + rAF.
 */
(function () {
  'use strict';

  var reducedMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  /* --------------------------------------------------
     SCROLL REVEAL
     -------------------------------------------------- */
  var REVEAL_CONFIGS = [
    // About section — slide from sides
    { sel: '.about-section .col-lg-6:first-child',   cls: 'rb-reveal-left',  stagger: false },
    { sel: '.about-section .col-lg-5',               cls: 'rb-reveal-right', stagger: false },

    // Team section header + cards (staggered)
    { sel: '.barista-section .col-lg-12',            cls: 'rb-reveal',       stagger: false },
    { sel: '.barista-section .col-lg-3',             cls: 'rb-reveal',       stagger: true  },
    { sel: '.barista-section .col-md-6',             cls: 'rb-reveal',       stagger: true  },

    // Menu section — wrap blocks
    { sel: '.menu-section .col-lg-6',                cls: 'rb-reveal',       stagger: true  },

    // Individual menu items — staggered inside each wrap
    { sel: '.menu-block-wrap .menu-block',           cls: 'rb-reveal',       stagger: true  },

    // Reviews heading + timeline cards
    { sel: '.reviews-section .col-lg-12',            cls: 'rb-reveal',       stagger: false },
    { sel: '.timeline-container',                    cls: 'rb-reveal',       stagger: true  },

    // Contact section
    { sel: '.contact-section .col-lg-12',            cls: 'rb-reveal',       stagger: false },
    { sel: '.contact-section .col-lg-6',             cls: 'rb-reveal',       stagger: true  },

    // Footer
    { sel: '.site-footer .col-lg-4',                 cls: 'rb-reveal-left',  stagger: false },
    { sel: '.site-footer .col-lg-3',                 cls: 'rb-reveal',       stagger: false },
    { sel: '.site-footer .col-lg-5',                 cls: 'rb-reveal-right', stagger: false },
  ];

  var DELAY_CLASSES = [
    'rb-delay-1', 'rb-delay-2', 'rb-delay-3',
    'rb-delay-4', 'rb-delay-5', 'rb-delay-6'
  ];

  function initReveal() {
    if (!window.IntersectionObserver) {
      // Fallback: show everything immediately
      document.querySelectorAll('.rb-reveal,.rb-reveal-left,.rb-reveal-right')
        .forEach(function (el) { el.classList.add('rb-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('rb-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -48px 0px'
    });

    var seen = new Set();

    REVEAL_CONFIGS.forEach(function (config) {
      var els = document.querySelectorAll(config.sel);
      els.forEach(function (el, idx) {
        if (seen.has(el)) return;
        seen.add(el);

        // Remove any conflicting class from a previous config pass
        el.classList.remove('rb-reveal', 'rb-reveal-left', 'rb-reveal-right');
        el.classList.add(config.cls);

        if (config.stagger && idx < DELAY_CLASSES.length) {
          el.classList.add(DELAY_CLASSES[idx]);
        }

        observer.observe(el);
      });
    });
  }

  /* --------------------------------------------------
     PARALLAX — gentle on the about-section video
     -------------------------------------------------- */
  function initParallax() {
    var videoWrap = document.querySelector('.about-section .ratio');
    if (!videoWrap) return;

    var ticking = false;

    function onScroll() {
      if (ticking) return;
      requestAnimationFrame(function () {
        var rect     = videoWrap.getBoundingClientRect();
        var viewH    = window.innerHeight;
        var progress = (viewH / 2 - (rect.top + rect.height / 2)) / viewH;
        var shift    = Math.max(-20, Math.min(20, progress * 40));
        videoWrap.style.transform = 'translateY(' + shift + 'px)';
        ticking = false;
      });
      ticking = true;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  }

  /* --------------------------------------------------
     HERO SUBTLE BACKGROUND PARALLAX
     -------------------------------------------------- */
  function initHeroParallax() {
    var hero = document.querySelector('.hero-section');
    if (!hero) return;

    var slides = hero.querySelector('.hero-slides');
    if (!slides) return;

    var ticking = false;

    function onScroll() {
      if (ticking) return;
      requestAnimationFrame(function () {
        var scrollY = window.pageYOffset;
        var shift   = scrollY * 0.3;
        slides.style.transform = 'translateY(' + shift + 'px)';
        ticking = false;
      });
      ticking = true;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* --------------------------------------------------
     MENU BLOCK STAGGER RE-INIT
     (ensure items within each wrap get sequential delays)
     -------------------------------------------------- */
  function initMenuStagger() {
    document.querySelectorAll('.menu-block-wrap').forEach(function (wrap) {
      var blocks = wrap.querySelectorAll('.menu-block');
      blocks.forEach(function (block, i) {
        // Reset previous delay classes
        block.classList.remove.apply(block.classList, DELAY_CLASSES);
        if (i < DELAY_CLASSES.length) {
          block.classList.add(DELAY_CLASSES[i]);
        }
      });
    });
  }

  /* --------------------------------------------------
     INIT
     -------------------------------------------------- */
  function init() {
    if (reducedMotion) {
      // Skip all — CSS already handles prefers-reduced-motion
      return;
    }
    initReveal();
    initMenuStagger();
    initParallax();
    initHeroParallax();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
