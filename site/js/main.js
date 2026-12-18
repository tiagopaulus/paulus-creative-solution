/* PAULUS Creative Solution — desktop draft
   Progressive enhancement only: every page works with JS turned off. */

(() => {
  'use strict';

  /* ---------- Menu overlay ----------
     Without JS: the hamburger is a link to #menu and CSS :target shows the overlay.
     With JS: toggled by class, no hash change, Esc closes, focus is trapped and restored. */
  const menu = document.getElementById('menu');
  const toggle = document.querySelector('.menu-toggle');
  if (menu && toggle) {
    const closeBtn = menu.querySelector('.menu-close');
    const root = document.documentElement;
    let lastFocus = null;

    toggle.setAttribute('role', 'button');
    toggle.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
    if (closeBtn) closeBtn.setAttribute('role', 'button');

    const focusables = () =>
      [...menu.querySelectorAll('a[href], button:not([disabled])')].filter(el => el.offsetParent !== null);

    const open = () => {
      lastFocus = document.activeElement;
      menu.classList.add('is-open');
      menu.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      root.classList.add('menu-open');
      const first = menu.querySelector('.menu__list a');
      (first || closeBtn).focus({ preventScroll: true });
    };

    const close = () => {
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      root.classList.remove('menu-open');
      (lastFocus || toggle).focus({ preventScroll: true });
    };

    toggle.addEventListener('click', e => { e.preventDefault(); open(); });
    if (closeBtn) closeBtn.addEventListener('click', e => { e.preventDefault(); close(); });

    menu.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    // Following a link to the current page (e.g. "Home" while on Home) just closes the overlay.
    menu.querySelectorAll('.menu__list a[aria-current="page"]').forEach(a =>
      a.addEventListener('click', e => { e.preventDefault(); close(); })
    );
  }

  /* ---------- Drag-to-scroll rails ----------
     Touch and trackpads use native scrolling; this only adds mouse dragging. */
  document.querySelectorAll('.drag-scroll').forEach(rail => {
    if (rail.scrollWidth <= rail.clientWidth + 1) return;
    rail.classList.add('is-draggable');
    let startX = 0, startScroll = 0, moved = false, down = false;

    rail.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false;
      startX = e.clientX; startScroll = rail.scrollLeft;
    });
    rail.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) {
        moved = true;
        rail.classList.add('is-dragging');
        rail.setPointerCapture(e.pointerId);
      }
      if (moved) rail.scrollLeft = startScroll - dx;
    });
    const end = () => {
      down = false;
      if (moved) requestAnimationFrame(() => rail.classList.remove('is-dragging'));
    };
    rail.addEventListener('pointerup', end);
    rail.addEventListener('pointercancel', end);
    // A drag must not also count as a click on the card underneath.
    rail.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    rail.addEventListener('dragstart', e => e.preventDefault());
  });

  /* ---------- Scroll-progress line (Expertise) ---------- */
  const progressEls = [...document.querySelectorAll('.scroll-progress')];
  if (progressEls.length) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      progressEls.forEach(el => {
        // 0 when the section top reaches 60% of the viewport, 1 when its bottom does.
        const section = el.parentElement.getBoundingClientRect();
        const anchor = vh * 0.6;
        const p = section.height > 0 ? Math.min(1, Math.max(0, (anchor - section.top) / section.height)) : 1;
        el.style.setProperty('--progress', p.toFixed(3));
      });
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ---------- Film modal (placeholder until real video exists) ----------
     Without JS, [data-film] links simply go to the project page. */
  const filmTriggers = document.querySelectorAll('[data-film]');
  if (filmTriggers.length && typeof HTMLDialogElement === 'function') {
    const dialog = document.createElement('dialog');
    dialog.className = 'film-modal';
    dialog.setAttribute('aria-label', 'Film');
    dialog.innerHTML =
      '<div class="film-modal__frame">' +
        '<p class="film-modal__note">Film coming soon</p>' +
        '<p class="film-modal__sub">Placeholder: the video file has not been supplied yet.</p>' +
      '</div>' +
      '<button class="film-modal__close" type="button" aria-label="Close film">' +
        '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 1l16 16M17 1L1 17" stroke="currentColor" stroke-width="1.4" fill="none"/></svg>' +
      '</button>';
    document.body.appendChild(dialog);
    dialog.querySelector('.film-modal__close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    filmTriggers.forEach(t => t.addEventListener('click', e => { e.preventDefault(); dialog.showModal(); }));
  }
})();
