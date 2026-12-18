# 3D / VFX — removed from the site on 2026-12-18 (kept for later)

The whole site as it was before removal is also saved as the git tag
`backup/with-3d-vfx` (`git checkout backup/with-3d-vfx -- site/` restores it).

To put 3D / VFX back by hand, re-insert the snippets below.

## 1. Home — `site/index.html`, Expertise stack, after the 03 Copywriting row
Move the "Discover More" pill back from row 03 to this row.

```html
<article class="exp-row" style="--i: 3">
  <div class="exp-row__media">
    <div class="placeholder" role="img" aria-label="Image placeholder: 3D / VFX robot arm">3D / VFX image</div>
  </div>
  <span class="exp-row__num">04</span>
  <h3 class="exp-row__title">3D / VFX</h3>
  <ul class="exp-row__list">
    <li>3D Asset Creation</li>
    <li>Motion &amp; Animation</li>
    <li>Compositing &amp; VFX Integration</li>
    <li>Lookdev &amp; Rendering</li>
    <li>Previsualization</li>
    <li>Tech Pipeline R&amp;D</li>
  </ul>
  <a class="pill pill--dark exp-row__more" href="about.html#expertise">Discover More <span aria-hidden="true">→</span></a>
</article>
```

## 2. About — `site/about.html`, Expertise section, after the 03 Copywriting row

```html
<div class="ax-row">
  <h3 class="ax-row__title"><span class="ax-row__num">04</span>3D / VFX</h3>
  <div class="rail rail--mobile drag-scroll" tabindex="0" aria-label="3D / VFX">
    <ul class="ax-row__grid">
      <li class="ax-row__media"><div class="placeholder" role="img" aria-label="Image placeholder: 3D / VFX robot arm">3D / VFX image</div></li>
      <li class="stat-card"><p class="stat-card__num">5x</p><h4 class="stat-card__title">Phasellus pharetra tempor</h4><p class="stat-card__desc">Morbi nisi mi, suscipit at arcu id, porta interdum nunc. Etiam vitae venenatis, sed faucibus massa. Etiam sed mauris consectet. Integer nec nulla elit. Nullam et tempor felis.</p></li>
      <li class="stat-card"><p class="stat-card__num">5x</p><h4 class="stat-card__title">Phasellus pharetra tempor</h4><p class="stat-card__desc">Morbi nisi mi, suscipit at arcu id, porta interdum nunc. Etiam vitae venenatis, sed faucibus massa. Etiam sed mauris consectet. Integer nec nulla elit. Nullam et tempor felis.</p></li>
      <li class="stat-card"><p class="stat-card__num">5x</p><h4 class="stat-card__title">Phasellus pharetra tempor</h4><p class="stat-card__desc">Morbi nisi mi, suscipit at arcu id, porta interdum nunc. Etiam vitae venenatis, sed faucibus massa. Etiam sed mauris consectet. Integer nec nulla elit. Nullam et tempor felis.</p></li>
    </ul>
  </div>
</div>
```

## 3. Our Works — `site/work.html` + `site/js/main.js`
- Filter chip (after "Brand Experience"):
  `<button type="button" class="filter-chip" data-expertise="3D / VFX" aria-pressed="false">3D / VFX</button>`
- Project Title 09 (2023) and Project Title 12 (2020) were tagged `3D / VFX`.
  They were re-tagged `Campaign` (p09) and `Brand Experience` (p12) in the grid tags,
  the list rows and the `PROJECTS` array in `main.js`. Set them back to `3D / VFX`.
