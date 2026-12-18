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

  /* ---------- Our Works: view toggle, sort, expertise filter, search ----------
     Project data (years / expertise are placeholders). Cards and list rows are written in work.html
     (so the page reads without JS); they are matched to this data by data-id. */
  const PROJECTS = [
    { id: 'stayfolio',            name: 'STAYFOLIO',                 client: 'STAYFOLIO',           year: 2026, expertise: 'Commercial' },
    { id: 'sight-beyond-seeing',  name: 'Sight Beyond Seeing',       client: 'Hyundai Motor Group', year: 2026, expertise: 'Commercial' },
    { id: 'hyundai-shucle',       name: 'Hyundai Shucle',            client: 'Hyundai Motor Group', year: 2025, expertise: 'Campaign' },
    { id: 'maria-hospital',       name: 'Maria Hospital',            client: 'Maria Hospital',      year: 2025, expertise: 'Commercial' },
    { id: 'house-of-mccain',      name: 'House of McCain',           client: 'McCain',              year: 2025, expertise: 'Brand Experience' },
    { id: 'hyundai-nano-cooling', name: 'Hyundai Nano Cooling Film', client: 'Hyundai Motor Group', year: 2024, expertise: 'Commercial' },
    { id: 'us-soy',               name: 'U.S. Soy',                  client: 'U.S. Soy',            year: 2024, expertise: 'Campaign' },
    { id: 'klairs',               name: 'Klairs',                    client: 'Klairs',              year: 2023, expertise: 'Commercial' },
    { id: 'tylenol',              name: 'Tylenol',                   client: 'Tylenol',             year: 2023, expertise: 'Campaign' },
    { id: 'maeil-dairies',        name: 'Maeil Dairies',             client: 'Maeil Dairies',       year: 2022, expertise: 'Campaign' },
    { id: 'rebuyforyou',          name: 'Rebuyforyou',               client: 'Rebuyforyou',         year: 2021, expertise: 'Commercial' },
    { id: 'babitalk',             name: 'Babitalk',                  client: 'Babitalk',            year: 2020, expertise: 'Brand Experience' },
  ];

  const works = document.querySelector('.works');
  if (works) {
    const grid = works.querySelector('.works-grid');
    const list = works.querySelector('.works-list ul');
    const status = works.querySelector('.works-status');
    const search = works.querySelector('[data-search]');
    const expPanel = works.querySelector('#expertise-filter');
    const expToggle = works.querySelector('[data-expertise-toggle]');
    const state = { view: 'grid', sort: 'year', expertise: '', query: '' };

    const setPressed = (buttons, active) => buttons.forEach(b => {
      const on = b === active;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });

    const render = () => {
      const q = state.query.trim().toLowerCase();
      const sorted = [...PROJECTS].sort((a, b) =>
        state.sort === 'az' ? a.name.localeCompare(b.name) : b.year - a.year || PROJECTS.indexOf(a) - PROJECTS.indexOf(b));
      let shown = 0;
      sorted.forEach(p => {
        const match = (!state.expertise || p.expertise === state.expertise) &&
          (!q || `${p.name} ${p.client} ${p.year} ${p.expertise}`.toLowerCase().includes(q));
        if (match) shown++;
        [grid.querySelector(`[data-id="${p.id}"]`), list.querySelector(`[data-id="${p.id}"]`)].forEach(el => {
          if (!el) return;
          el.hidden = !match;
          el.parentElement.appendChild(el); // re-append in sorted order
        });
      });
      status.textContent = shown ? '' : 'No projects match your search.';
    };

    works.querySelectorAll('[data-view]').forEach((btn, _, all) => btn.addEventListener('click', () => {
      state.view = btn.dataset.view;
      setPressed([...all], btn);
      works.querySelectorAll('[data-view-panel]').forEach(p => { p.hidden = p.dataset.viewPanel !== state.view; });
    }));

    works.querySelectorAll('[data-sort]').forEach((btn, _, all) => btn.addEventListener('click', () => {
      state.sort = btn.dataset.sort;
      setPressed([...all], btn);
      render();
    }));

    expToggle.addEventListener('click', () => {
      const open = expPanel.hidden;
      expPanel.hidden = !open;
      expToggle.setAttribute('aria-expanded', String(open));
    });

    expPanel.querySelectorAll('[data-expertise]').forEach((btn, _, all) => btn.addEventListener('click', () => {
      state.expertise = btn.dataset.expertise;
      setPressed([...all], btn);
      render();
    }));

    search.addEventListener('input', () => { state.query = search.value; render(); });
    render();
  }

  /* ---------- Project page: "Read the full story" expanded state ----------
     Without JS the story sits below the project body and the links are anchors. */
  const story = document.getElementById('full-story');
  const projectBody = document.getElementById('project-body');
  if (story && projectBody) {
    const title = document.getElementById('project-title');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const openStory = (focus = true) => {
      projectBody.classList.add('is-hidden');
      story.classList.add('is-open');
      try { history.replaceState(null, '', '#full-story'); } catch (e) { /* sandboxed frame */ }
      title.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      if (focus) story.querySelector('.story-close').focus({ preventScroll: true });
      window.dispatchEvent(new Event('scroll'));
    };
    const closeStory = () => {
      story.classList.remove('is-open');
      projectBody.classList.remove('is-hidden');
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* sandboxed frame */ }
      title.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      title.focus({ preventScroll: true });
    };
    document.querySelectorAll('[data-story-open]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openStory(); }));
    document.querySelectorAll('[data-story-close]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); closeStory(); }));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && story.classList.contains('is-open') && !document.querySelector('dialog[open]')) closeStory(); });
    if (location.hash === '#full-story') openStory(false); // shared links can point straight at the story
  }

  /* ---------- 3D stacked carousel (Related Projects) ---------- */
  document.querySelectorAll('[data-carousel3d]').forEach(root => {
    const cards = [...root.querySelectorAll('.carousel3d__card')];
    const caption = root.querySelector('.carousel3d__caption');
    const track = root.querySelector('.carousel3d__track');
    const n = cards.length;
    let active = 0;
    const layout = () => {
      cards.forEach((card, i) => {
        let d = i - active;
        if (d > n / 2) d -= n;
        if (d < -n / 2) d += n;
        card.style.setProperty('--d', d);
        card.style.setProperty('--ad', Math.abs(d));
        card.classList.toggle('is-active', d === 0);
        const link = card.querySelector('a');
        link.tabIndex = d === 0 ? 0 : -1;
        card.setAttribute('aria-hidden', String(d !== 0));
      });
      caption.textContent = cards[active].dataset.title;
    };
    const go = step => { active = (active + step + n) % n; layout(); };
    root.querySelectorAll('[data-dir]').forEach(b => b.addEventListener('click', () => go(+b.dataset.dir)));
    root.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    });
    // Swipe / drag; a tap on a side card brings it to the front instead of opening it.
    let x0 = null, dragged = false;
    track.addEventListener('pointerdown', e => { x0 = e.clientX; dragged = false; });
    track.addEventListener('pointermove', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 8) dragged = true; });
    track.addEventListener('pointerup', e => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    });
    track.addEventListener('pointercancel', () => { x0 = null; });
    track.addEventListener('dragstart', e => e.preventDefault());
    cards.forEach((card, i) => card.addEventListener('click', e => {
      if (dragged) { e.preventDefault(); dragged = false; return; }
      if (i !== active) { e.preventDefault(); active = i; layout(); }
    }));
    layout();
  });

  /* ---------- More Thoughts cards ---------- */
  document.querySelectorAll('[data-thoughts]').forEach(root => {
    const cards = [...root.querySelectorAll('.thoughts__card')];
    cards.forEach(card => card.querySelector('.thoughts__hit').addEventListener('click', () => {
      cards.forEach(c => c.classList.toggle('is-active', c === card));
    }));
  });

  /* ---------- About: team cards flip independently ----------
     The sticky label row shows the labels of whichever card sits under it. */
  const teamCards = [...document.querySelectorAll('.team-card')];
  if (teamCards.length) {
    const head = document.querySelector('.team__head');
    const setFace = (card, flipped) => {
      card.classList.toggle('is-flipped', flipped);
      const tab = card.querySelector('.flip-tab');
      tab.setAttribute('aria-pressed', String(flipped));
      tab.querySelector('.flip-tab__text').textContent = flipped ? 'Flip Back' : 'Flip for more';
      const [front, back] = card.querySelectorAll('.team-face');
      front.inert = flipped; back.inert = !flipped;
      front.setAttribute('aria-hidden', String(flipped));
      back.setAttribute('aria-hidden', String(!flipped));
    };
    const syncHead = () => {
      if (!head) return;
      const line = head.getBoundingClientRect().bottom;
      const current = teamCards.find(c => c.getBoundingClientRect().bottom > line + 40) || teamCards[teamCards.length - 1];
      head.dataset.side = current.classList.contains('is-flipped') ? 'back' : 'front';
    };
    teamCards.forEach(card => {
      setFace(card, false);
      card.querySelector('.flip-tab').addEventListener('click', () => {
        setFace(card, !card.classList.contains('is-flipped'));
        syncHead();
      });
    });
    let headTick = false;
    window.addEventListener('scroll', () => {
      if (headTick) return;
      headTick = true;
      requestAnimationFrame(() => { headTick = false; syncHead(); });
    }, { passive: true });
    syncHead();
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
