# Akram LM — portfolio

Static site for Akram (@_ak4lm): product ads, campaign visuals, carousels and interface work.
Plain HTML, CSS and JavaScript. No build step, no framework, no dependencies to install.
Open `index.html` and it runs; push to `main` and GitHub Pages publishes it.

```
index.html      markup, card data, SVG icon sprite
styles.css      design tokens, layout, components, RTL
main.js         filtering, search, saved pieces, lightbox, language switch
motion.js       scroll reveals, parallax, tilt, animated transitions
assets/work/    the pieces (webp)
assets/fonts/   self-hosted woff2 subsets
```

Editing a piece means editing its `<figure class="card">` in `index.html`: `data-cat`, `data-search`,
`data-name-*`, `data-tag-*`, `data-alt-*` and the image. Nothing else needs to change.

---

## Style system

Everything visual resolves through the token block at the top of `styles.css`. If a value is not in
that block, it should not be in the file: change the token, and the whole site follows.

### Type

Four families, self-hosted as woff2 subsets, `font-display: swap`.

| Role | Family | Used for |
| --- | --- | --- |
| Display | **Bricolage Grotesque** (variable 400–800) | headlines, the wordmark, stat figures |
| Text | **Instrument Sans** (variable 400–700) | body copy, buttons, chips, UI |
| Mono | **JetBrains Mono** (variable) | micro labels: eyebrows, tags, counts, the footer |
| Arabic | **Noto Sans Arabic** (variable 400–700) | every Arabic string, at every size |

Rules:

- Latin faces are split into `latin` and `latin-ext` with `unicode-range`, so the browser only
  downloads the range a page needs. Bricolage and Instrument Sans (latin) plus the Arabic file are
  preloaded; the mono face is not, because it never carries first-paint copy.
- The Arabic file is a subset that keeps every standard Arabic letter, diacritic, punctuation mark
  and Arabic-Indic digit. Arabic never falls back to a Latin face, and bold is the family's real
  700, never synthesised (`font-synthesis-weight: none` on `body`).
- One scale, defined as `--fs-2xs` … `--fs-5xl` in a single fluid ramp. Sizes are never typed
  inline. Leading comes from `--lh-display`, `--lh-head`, `--lh-body`, and Arabic has its own
  `--lh-ar-display` / `--lh-ar-body`, because Arabic needs more room than Latin.
- Tracking comes from `--tr-display`, `--tr-head`, `--tr-body`, `--tr-mono`. Negative tracking is
  for Latin only; Arabic is always set at `0`.

### Colour

One accent, on a neutral ramp. Cyan is the signature; it carries every signal (links, focus,
active filter, saved state, the live dot). There is deliberately no second accent: the work in the
grid is the colour, and a second hue would compete with it.

| Token | Value | Meaning |
| --- | --- | --- |
| `--surface-base` | `#070809` | the page ground |
| `--surface-raised` | `#0e1013` | cards, the form |
| `--surface-overlay` | `#15181b` | hovered cards, raised layers |
| `--surface-sunken` | `#040506` | wells, the lightbox backdrop |
| `--border` / `--border-strong` | paper at 10% / 20% | hairlines, outlines |
| `--text-primary` | `#f2f0ea` | headlines and body |
| `--text-secondary` | paper at 66% | supporting copy |
| `--text-muted` | paper at 50% | labels, meta |
| `--text-faint` | paper at 34% | the quietest line on screen |
| `--accent` | `#00e5f2` | the signature |
| `--accent-strong` | `#5beef9` | hover on accent |
| `--accent-dim` | `#00838c` | accent on dark, secondary accent text |
| `--accent-ink` | `#03181a` | text sitting on accent fills |
| `--accent-line` | cyan at 32% | accent borders |
| `--focus-ring` | `#22e9f5` | focus outline |

The full ramps (`--ink-950` … `--paper`, `--cyan-100` … `--cyan-900`) sit above the semantic
tokens. Use the semantic ones in rules; the ramps exist so a shade can be picked without inventing
a new colour.

### Icons

One family, drawn once in the sprite at the top of `index.html` and referenced with `<use>`.

- 24px grid, 1.5 stroke (`--icon-stroke`), round caps and joins, 2px corner radius.
- Rendered at 16, 20 or 24 only — the 4px scale (`--ic--xs`, `--ic--sm`, `--ic--md`).
- `fill` and `stroke` are inherited, so an icon takes `currentColor` and the saved state fills the
  same bookmark path instead of swapping glyphs.
- Current set: save, search, close, arrow down/up/left/right, external link, Instagram.
  To add one: draw it on the same grid at 1.5 stroke, add a `<symbol id="i-name">`, reference it.
- No emoji, no text glyphs as icons, no mixed stroke weights anywhere in the UI.

### Space, radius, motion

- Section rhythm: `--space-section`; page gutters: `--pad`.
- Radius: `--r-xs` 8 (media), `--r-sm` 12 (inputs, lightbox image), `--r-md` 16 (cards, panels),
  `--r-pill` for anything pill-shaped. Nothing in between.
- Motion: `--dur-1` 250ms for state, `--dur-2` 350ms for surfaces, `--dur-3` 700ms for entrances,
  all on `--ease`. Only `transform` and `opacity` animate. Everything is disabled under
  `prefers-reduced-motion: reduce`.

### Arabic and RTL

- `dir="rtl"` is set on `<html>` by the language switch. Layout mirrors through logical properties
  (`margin-inline`, `inset-inline`, `padding-block`), never left/right.
- Under RTL the body switches to Noto Sans Arabic with `--lh-ar-body`; headings go to the same face
  at 700 with `--lh-ar-display`. Latin fragments that must stay Latin (the wordmark, `@_ak4lm`,
  counters, the lightbox index) are isolated with `direction: ltr; unicode-bidi: isolate`.
- Directional icons (arrows, the external mark) flip with `scaleX(-1)` under RTL; the save and close
  marks do not.
