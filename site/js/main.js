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
})();
