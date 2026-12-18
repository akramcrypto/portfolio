/* Motion layer for the portfolio site.
   Reveals, card tilt and cursor light, hero parallax, animated filtering,
   lightbox transitions, sticky filter bar, scroll progress and the brand ticker.
   Vanilla JS, transform/opacity only, disabled under prefers-reduced-motion. */

export function createMotion(ctx) {
  var cards = ctx.cards;
  var render = ctx.render;
  var $ = ctx.$;
  var $$ = ctx.$$;

  /* motion layer */
  var rootEl = document.documentElement;
  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

  function motionOn() {
    return !reduceMQ.matches && rootEl.classList.contains('motion');
  }

  function renderMotion() {
    if (!motionOn()) { render(); return; }
    var before = [];
    cards.forEach(function (c) {
      if (!c.hidden) before.push({ el: c, r: c.getBoundingClientRect() });
    });
    render();
    cards.forEach(function (c) {
      if (!c.hidden && !c.classList.contains('is-in')) c.classList.add('is-in');
    });
    cards.forEach(function (c) {
      if (c.hidden) return;
      var prev = null;
      for (var i = 0; i < before.length; i++) { if (before[i].el === c) { prev = before[i].r; break; } }
      var now = c.getBoundingClientRect();
      if (prev) {
        var dx = prev.left - now.left, dy = prev.top - now.top;
        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
          c.animate(
            [{ transform: 'translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px)' }, { transform: 'none' }],
            { duration: 430, easing: 'cubic-bezier(.2,.7,.1,1)' }
          );
        }
      } else {
        c.animate(
          [{ opacity: 0, transform: 'translateY(12px) scale(.99)' }, { opacity: 1, transform: 'none' }],
          { duration: 360, easing: 'cubic-bezier(.2,.7,.1,1)' }
        );
      }
    });
    var res = $('#result');
    if (res && res.animate) {
      res.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
    }
  }

  if (!reduceMQ.matches && 'IntersectionObserver' in window) {
    rootEl.classList.add('motion');

    var staggerGroups = ['.stats .stat', '.hero__actions > *', '.strip__list > li', '.facts > div', '.chips .chip'];
    staggerGroups.forEach(function (sel) {
      $$(sel).forEach(function (el, i) {
        if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', '');
        el.style.setProperty('--d', Math.min(i * 55, 330) + 'ms');
      });
    });
    ['.sec', '.about__head', '.about__text', '.contact__copy', '.contact__form', '.band'].forEach(function (sel) {
      $$(sel).forEach(function (el) {
        if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', '');
      });
    });

    /* elements tagged above come after the page's own reveal observer ran,
       so give them their own observer (and a failsafe) */
    var lateReveals = $$('[data-reveal]').filter(function (el) { return !el.classList.contains('is-in'); });
    if (lateReveals.length) {
      var lateIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add('is-in');
          lateIO.unobserve(en.target);
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
      lateReveals.forEach(function (el) { lateIO.observe(el); });
      window.setTimeout(function () {
        lateReveals.forEach(function (el) { el.classList.add('is-in'); });
      }, 1500);
    }

    /* card entrances, staggered by column */
    var cardIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var idx = cards.indexOf(el);
        el.style.setProperty('--d', (Math.max(0, idx % 3) * 65) + 'ms');
        el.classList.add('is-in');
        cardIO.unobserve(el);
        window.setTimeout(function () { el.style.setProperty('--d', '0ms'); }, 900);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    cards.forEach(function (c) { cardIO.observe(c); });

    /* tilt + cursor light on cards (mouse, wide screens only) */
    var gridEl = $('.grid');
    var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (gridEl && finePointer && window.innerWidth >= 900) {
      var tiltCard = null, tX = 0, tY = 0, tiltRaf = 0;
      var resetTilt = function (card) {
        card.classList.remove('is-tilt');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--ty', '0px');
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '50%');
      };
      var applyTilt = function () {
        tiltRaf = 0;
        if (!tiltCard) return;
        tiltCard.style.setProperty('--ry', (tX * 4).toFixed(2) + 'deg');
        tiltCard.style.setProperty('--rx', (-tY * 3).toFixed(2) + 'deg');
        tiltCard.style.setProperty('--ty', '-4px');
        tiltCard.style.setProperty('--mx', (50 + tX * 44).toFixed(1) + '%');
        tiltCard.style.setProperty('--my', (50 + tY * 44).toFixed(1) + '%');
      };
      gridEl.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var card = e.target && e.target.closest ? e.target.closest('.card') : null;
        if (!card) {
          if (tiltCard) { resetTilt(tiltCard); tiltCard = null; }
          return;
        }
        if (card !== tiltCard) {
          if (tiltCard) resetTilt(tiltCard);
          tiltCard = card;
          card.classList.add('is-tilt');
        }
        var r = card.getBoundingClientRect();
        tX = ((e.clientX - r.left) / r.width - 0.5) * 2;
        tY = ((e.clientY - r.top) / r.height - 0.5) * 2;
        if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTilt);
      }, { passive: true });
      gridEl.addEventListener('pointerleave', function () {
        if (tiltCard) { resetTilt(tiltCard); tiltCard = null; }
      }, { passive: true });
    }

    /* hero: pointer depth + scroll parallax */
    var heroVisual = $('.hero__visual');
    if (heroVisual && finePointer) {
      var heroRaf = 0, heroX = 0, heroY = 0;
      heroVisual.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var r = heroVisual.getBoundingClientRect();
        heroX = ((e.clientX - r.left) / r.width - 0.5) * 2;
        heroY = ((e.clientY - r.top) / r.height - 0.5) * 2;
        if (heroRaf) return;
        heroRaf = requestAnimationFrame(function () {
          heroRaf = 0;
          heroVisual.style.setProperty('--px', heroX.toFixed(3));
          heroVisual.style.setProperty('--py', heroY.toFixed(3));
        });
      }, { passive: true });
      heroVisual.addEventListener('pointerleave', function () {
        heroVisual.style.setProperty('--px', '0');
        heroVisual.style.setProperty('--py', '0');
      }, { passive: true });
    }

    var toolbarEl = $('.toolbar');
    var scrollQueued = false;
    window.addEventListener('scroll', function () {
      if (scrollQueued) return;
      scrollQueued = true;
      requestAnimationFrame(function () {
        scrollQueued = false;
        var y = window.pageYOffset || rootEl.scrollTop || 0;
        var doc = document.documentElement;
        var max = (doc.scrollHeight - window.innerHeight) || 1;
        if (progressFill) progressFill.style.transform = 'scaleX(' + Math.min(1, y / max).toFixed(4) + ')';
        if (toolbarEl) toolbarEl.classList.toggle('is-stuck', y > 120);
        if (y > 1400) return;
        rootEl.style.setProperty('--hero-y', Math.min(y * 0.07, 54).toFixed(1) + 'px');
      });
    }, { passive: true });


    /* sticky filter bar offset */
    var headEl = document.querySelector('header') || $('.top');
    var setHeadH = function () {
      if (headEl) rootEl.style.setProperty('--head-h', headEl.offsetHeight + 'px');
    };
    setHeadH();
    window.addEventListener('resize', setHeadH, { passive: true });

    /* scroll progress line */
    var progressEl = document.createElement('div');
    progressEl.className = 'progress';
    progressEl.setAttribute('aria-hidden', 'true');
    progressEl.appendChild(document.createElement('i'));
    document.body.appendChild(progressEl);
    var progressFill = progressEl.firstChild;

    /* stat count-up */
    var counted = false;
    var countUp = function () {
      if (counted) return;
      counted = true;
      $$('.stats .stat dd').forEach(function (el) {
        var raw = (el.textContent || '').trim();
        var target = parseInt(raw, 10);
        if (isNaN(target)) return;
        var width = raw.length;
        var t0 = performance.now();
        var step = function (now) {
          var p = Math.min(1, (now - t0) / 900);
          var e = 1 - Math.pow(1 - p, 3);
          var v = String(Math.round(target * e));
          while (v.length < width) v = '0' + v;
          el.textContent = v;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };
    var statsEl = $('.stats');
    if (statsEl) {
      var statsIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { countUp(); statsIO.disconnect(); }
        });
      }, { threshold: 0.4 });
      statsIO.observe(statsEl);
      window.setTimeout(countUp, 2600);
    }

    /* brand ticker on wide screens */
    var stripList = $('.strip__list');
    if (stripList && window.innerWidth >= 900) {
      Array.prototype.slice.call(stripList.children).forEach(function (li) {
        var clone = li.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        stripList.appendChild(clone);
      });
      stripList.classList.add('is-marquee');
    }

    reduceMQ.addEventListener('change', function () {
      if (reduceMQ.matches) {
        rootEl.classList.remove('motion');
        cards.forEach(function (c) {
          c.classList.add('is-in');
          c.style.setProperty('--rx', '0deg');
          c.style.setProperty('--ry', '0deg');
          c.style.setProperty('--ty', '0px');
        });
      }
    });
  }
  return { motionOn: motionOn, renderMotion: renderMotion };
}
