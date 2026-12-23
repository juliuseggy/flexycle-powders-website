/* ==========================================================================
   MIONA Powders — Main
   Mobile nav, generic scroll-reveal, stat count-up, datasheet print trigger.
   Runs after i18n.js (loaded first) so translated text is already in place.
   ========================================================================== */

(function () {
  function initMobileNav() {
    var toggle = document.querySelector('.nav__toggle');
    var mobileNav = document.querySelector('.nav__mobile');
    if (!toggle || !mobileNav) return;

    toggle.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileNav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initReveal() {
    var els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 200px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  function initBlurFade() {
    var els = document.querySelectorAll('.blur-fade');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    // Negative bottom margin (unlike initReveal's +200px pre-trigger): the
    // section must actually be scrolled into view before it settles, so the
    // effect is seen happening rather than already resolved on page load.
    // threshold 0.12 (not 0) matters for tall elements like the contact/career
    // forms: with threshold 0, a form mostly below the fold still counts as
    // "intersecting" the instant its top edge alone pokes above the -15%
    // line, resolving it before the visitor scrolls far enough to see it.
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -15% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  function countUp(el) {
    var text = el.textContent;
    var match = text.match(/(\d+(?:[.,]\d+)?)/);
    if (!match) return;

    var numStr = match[1];
    var usesComma = numStr.indexOf(',') !== -1;
    var target = parseFloat(numStr.replace(',', '.'));
    var decimals = (numStr.split(/[.,]/)[1] || '').length;
    var prefix = text.slice(0, match.index);
    var suffix = text.slice(match.index + numStr.length);
    var duration = 1100;
    var start = null;

    function step(ts) {
      if (start === null) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = (target * eased).toFixed(decimals);
      if (usesComma) current = current.replace('.', ',');
      el.textContent = prefix + current + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = text;
    }
    requestAnimationFrame(step);
  }

  function initStats() {
    var els = document.querySelectorAll('.stat__value:not([data-no-countup])');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          countUp(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 200px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  function initPrint() {
    document.querySelectorAll('[data-print]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var grade = btn.getAttribute('data-print');
        document.body.classList.add('printing-' + grade);
        window.print();
      });
    });
    window.addEventListener('afterprint', function () {
      document.body.className = document.body.className.replace(/\bprinting-\S+/g, '').trim();
    });
  }

  function initBlurFadeStagger() {
    document.querySelectorAll('[data-blur-group]').forEach(function (group) {
      group.querySelectorAll('.blur-fade').forEach(function (el, i) {
        el.style.setProperty('--reveal-delay', (i * 90) + 'ms');
      });
    });
  }

  // Product tilt cards (products.html): mouse-reactive 3D tilt, ported from
  // a pasted React component's pointer-tracked rotateX/rotateY handlers.
  function initTiltCards() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('.tilt-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -8;
        var rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 8;
        card.style.transition = 'transform 100ms ease-out';
        card.style.transform = 'perspective(1000px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) scale3d(1.03, 1.03, 1.03)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transition = 'transform 400ms ease-in-out';
        card.style.transform = '';
      });
    });
  }

  function initSpotlightCards() {
    document.querySelectorAll('.tile, .compare__col').forEach(function (tile) {
      tile.addEventListener('pointermove', function (e) {
        var rect = tile.getBoundingClientRect();
        tile.style.setProperty('--spot-x', (e.clientX - rect.left) + 'px');
        tile.style.setProperty('--spot-y', (e.clientY - rect.top) + 'px');
      });
    });
  }

  // Team showcase (company page): a photo and its name row share a
  // data-member value despite living in separate branches of the DOM, so
  // hovering either one highlights both — mirrors the pattern's original
  // hoveredId state, just done via matching data attributes instead.
  function initTeamShowcase() {
    var showcase = document.querySelector('.team-showcase');
    if (!showcase) return;
    var nodes = showcase.querySelectorAll('[data-member]');
    if (!nodes.length) return;

    function setActive(id) {
      nodes.forEach(function (el) {
        var isMatch = el.getAttribute('data-member') === id;
        el.classList.toggle('is-active', !!id && isMatch);
        el.classList.toggle('is-dimmed', !!id && !isMatch);
      });
    }

    nodes.forEach(function (el) {
      var id = el.getAttribute('data-member');
      el.addEventListener('mouseenter', function () { setActive(id); });
      el.addEventListener('mouseleave', function () { setActive(null); });
      el.addEventListener('focus', function () { setActive(id); });
      el.addEventListener('blur', function () { setActive(null); });
    });

  }

  // Application gallery (landing page): hover-expand strip + click-to-open
  // lightbox. Ported from a pasted React/Framer-Motion "ExpandableGallery"
  // prompt — flex-grow on hover instead of animated width; the modal clones
  // the clicked item's photo.
  function initGallery() {
    var gallery = document.querySelector('[data-gallery]');
    if (!gallery) return;
    var items = gallery.querySelectorAll('.gallery__item');
    if (!items.length) return;

    var modal = document.querySelector('[data-gallery-modal]');
    var modalImage = document.querySelector('[data-gallery-modal-image]');
    var modalCaption = document.querySelector('[data-gallery-modal-caption]');
    var modalCounter = document.querySelector('[data-gallery-modal-counter]');
    var closeBtn = document.querySelector('[data-gallery-close]');
    var prevBtn = document.querySelector('[data-gallery-prev]');
    var nextBtn = document.querySelector('[data-gallery-next]');
    var currentIndex = null;
    var lastFocused = null;
    var scrollLockY = 0;

    items.forEach(function (item, i) {
      item.addEventListener('mouseenter', function () {
        items.forEach(function (other, j) {
          other.classList.toggle('is-hovered', j === i);
          other.classList.toggle('is-dimmed', j !== i);
        });
      });
      item.addEventListener('mouseleave', function () {
        items.forEach(function (other) {
          other.classList.remove('is-hovered', 'is-dimmed');
        });
      });
      item.addEventListener('click', function () { openModal(i); });
    });

    function renderModal(index) {
      currentIndex = index;
      var media = items[index].querySelector('.gallery__image > img, .gallery__image > svg');
      modalImage.innerHTML = '';
      if (media) {
        var copy = media.cloneNode(true);
        if (copy.tagName === 'IMG') copy.loading = 'eager';
        modalImage.appendChild(copy);
      }
      var caption = items[index].querySelector('.gallery__caption');
      modalCaption.textContent = caption ? caption.textContent : '';
      modalCounter.textContent = (index + 1) + ' / ' + items.length;
    }

    function openModal(index) {
      lastFocused = document.activeElement;
      renderModal(index);
      modal.hidden = false;
      scrollLockY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = (-scrollLockY) + 'px';
      document.body.style.width = '100%';
      closeBtn.focus();
      document.addEventListener('keydown', onKeydown);
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      window.scrollTo(0, scrollLockY);
      document.removeEventListener('keydown', onKeydown);
      if (lastFocused) lastFocused.focus();
    }

    function goTo(delta) {
      if (currentIndex === null) return;
      renderModal((currentIndex + delta + items.length) % items.length);
    }

    function onKeydown(e) {
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft') goTo(-1);
      else if (e.key === 'ArrowRight') goTo(1);
    }

    closeBtn.addEventListener('click', closeModal);
    prevBtn.addEventListener('click', function (e) { e.stopPropagation(); goTo(-1); });
    nextBtn.addEventListener('click', function (e) { e.stopPropagation(); goTo(1); });
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  }

  // Image film: hide native controls behind one large play button until the
  // film starts; show the button again once it has ended. Without JS the
  // <video controls> markup stays fully usable.
  function initFilm() {
    document.querySelectorAll('[data-film]').forEach(function (fig) {
      var video = fig.querySelector('video');
      var btn = fig.querySelector('[data-film-play]');
      if (!video || !btn) return;
      video.controls = false;
      btn.hidden = false;

      // Optional per-language sources (data-src-en / data-src-de). When the
      // language changes mid-playback, continue at the same position.
      function syncSource() {
        var want = video.getAttribute('data-src-' + (document.documentElement.lang || 'en'));
        if (!want || video.getAttribute('src') === want) return;
        var t = video.currentTime, playing = !video.paused;
        video.setAttribute('src', want);
        if (t > 0 || playing) {
          video.addEventListener('loadedmetadata', function () {
            video.currentTime = t;
            if (playing) { var q = video.play(); if (q && q.catch) q.catch(function () {}); }
          }, { once: true });
          video.load();
        }
      }
      if (video.hasAttribute('data-src-en') || video.hasAttribute('data-src-de')) {
        syncSource();
        document.addEventListener('flx:langchange', syncSource);
      }
      btn.addEventListener('click', function () {
        video.controls = true;
        var p = video.play();
        if (p && p.catch) p.catch(function () { /* blocked: native controls remain */ });
      });
      video.addEventListener('play', function () { btn.hidden = true; video.controls = true; });
      video.addEventListener('ended', function () {
        btn.hidden = false;
        video.controls = false;
        video.load(); // back to the poster frame
      });
    });
  }

  // Funding logos (footer): fill one group with repeats until it is wider
  // than the strip, then duplicate the group so the -50% scroll loops without
  // a visible jump. Speed is constant (px/s) regardless of how many logos.
  function initFundingMarquee() {
    var strip = document.querySelector('[data-funding-marquee]');
    if (!strip) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var group = strip.querySelector('.funding-marquee__group');
    var originals = Array.prototype.slice.call(group.children);
    if (!originals.length) return;

    var track = document.createElement('div');
    track.className = 'funding-marquee__track';
    strip.insertBefore(track, group);
    track.appendChild(group);
    strip.classList.add('is-running');

    function hiddenClone(node) {
      var c = node.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.querySelectorAll('img').forEach(function (img) { img.alt = ''; img.removeAttribute('data-i18n-alt'); img.loading = 'eager'; });
      return c;
    }
    function build() {
      while (track.children.length > 1) track.removeChild(track.lastChild);
      while (group.children.length > originals.length) group.removeChild(group.lastChild);
      var guard = 0;
      while (group.scrollWidth < strip.clientWidth && guard++ < 20) {
        originals.forEach(function (li) { group.appendChild(hiddenClone(li)); });
      }
      track.appendChild(hiddenClone(group));
      strip.style.setProperty('--marquee-duration', Math.max(group.scrollWidth / 45, 12) + 's');
    }
    // Widths are only known once the logos have loaded.
    var imgs = strip.querySelectorAll('img');
    imgs.forEach(function (img) { img.loading = 'eager'; });
    var pending = 0;
    imgs.forEach(function (img) {
      if (!img.complete) { pending++; img.addEventListener('load', function () { if (--pending === 0) build(); }, { once: true }); }
    });
    if (!pending) build();
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(build, 200); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initBlurFadeStagger();
    initReveal();
    initBlurFade();
    initStats();
    initPrint();
    initSpotlightCards();
    initTeamShowcase();
    initTiltCards();
    initGallery();
    initFilm();
    initFundingMarquee();
  });
})();

// Submenu in the header: Escape closes it until pointer and focus have left.
(function () {
  var groups = document.querySelectorAll('.nav__group');
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    groups.forEach(function (g) {
      if (g.matches(':hover, :focus-within')) g.classList.add('is-dismissed');
    });
  });
  groups.forEach(function (g) {
    g.addEventListener('mouseleave', function () { g.classList.remove('is-dismissed'); });
    g.addEventListener('focusout', function (e) {
      if (!g.contains(e.relatedTarget)) g.classList.remove('is-dismissed');
    });
  });
})();
