# Frontend Coding Standards

Authoritative coding guideline for this repo. Every agent MUST read this file
before writing any `.pug`, `.sass`, or Tailwind class.

Source of truth order — when two sources disagree, the higher one wins:

1. `tailwind.config.js` — all design tokens. Read it before coding.
2. This file — conventions and rules.
3. The design file / mockup — visual intent.

Never trust a token value pasted into a doc (including this one) over the value
in `tailwind.config.js`. Token tables here are an index, not a copy.

---

## 0. Read-before-coding checklist

- [ ] Read `README.MD` (commands, stack).
- [ ] Read this file.
- [ ] Read `tailwind.config.js` — confirm colors, `fontSize`, `spacing`,
      `borderRadius`, `screens`, `container`, and the custom variants.
- [ ] Read the design; identify each section and name it.
- [ ] Confirm the section class name before writing markup.
- [ ] For any interactive behaviour, check `package.json` for a library that
      already solves it — do not write it from scratch (§1).
- [ ] Map every text style in the design onto a class from the type scale (§3)
      before writing markup.

---

## 1. Solve with a library, not from scratch

**Default answer to any non-trivial problem is an existing library.** Do not
hand-roll a slider, lightbox, chart, counter, lazy-loader, date picker, form
validator, carousel, or scroll animation. These are solved problems; a
hand-written version costs more, has more bugs, and nobody maintains it.

Decision order — stop at the first that fits:

1. **Already installed.** Check `package.json` before anything else.
2. **A maintained package.** Add it with `npm i`. Prefer one that is actively
   released, works with jQuery/ES-module bundling, and is not a framework.
3. **Write our own.** Last resort — say why in the PR/commit.

### Already installed — use these

| Need | Library |
|---|---|
| Slider / carousel | `swiper` — init in `src/js/swiper.js` |
| Lightbox / gallery / modal | `@fancyapps/ui` |
| Scroll-reveal animation | `aos` — already `AOS.init()` in `main.js` |
| Lazy-load images | `lozad` — wired through the `+PugImg()` mixin |
| Charts / graphs | `chart.js` |
| Animated number counters | `countup.js` |
| DOM / selectors / events | `jquery` |

Reach for one of these before writing a line of custom JS. If you find yourself
writing `setInterval` for a counter or touch handlers for a swipe, stop — the
library is already in the project.

### Writing it yourself is acceptable when

- It is genuinely trivial (a few lines, no edge cases) — see `src/js/helper.js`.
- Every candidate library is unmaintained, or drags in a framework.
- The library conflicts with jQuery or the existing legacy plugins.

### Rules when adding one

- Install through `npm i`, never paste a vendored copy into `src/js/`.
- Import it in the module that owns the concern, not in `main.js` directly.
- Third-party CSS goes through `config.json` vendor paths, not copied into SASS.
- Style the library's own classes from inside the section root, per §2.

---

## 2. Section architecture — `.section-{name}` first

Everything inside `<main>` is a section. Header and footer are not sections;
they live in `src/components/global/Header/` and `.../Footer/`.

### Markup

Wrap every block in a `section` tag carrying one `.section-{name}` class, in
kebab-case, named for its content:

```pug
section.section-home-banner
  .container
    .row
      .col(class="lg:w-6/12")
        h2.heading-2 Title
```

Rules:

- One `.section-{name}` per section. It is the styling root and the JS hook.
- Name by content, not by position: `.section-home-banner`, `.section-about-intro`,
  `.section-product-list`. Not `.section-1`, `.section-top`.
- The name is a contract shared by Pug, SASS, and JS. `src/js/swiper.js` already
  targets `.section-home-banner .swiper` — renaming a section breaks JS.

### Styling — always cascade from the section down

A section's SASS file styles from `.section-{name}` inward. Never style a bare
child class at the top level.

```sass
// GOOD — src/components/modules/HomeBanner/HomeBanner.sass
.section-home-banner
	@apply relative overflow-hidden
	.banner-caption
		@apply absolute-center-y left-0 z-10
		.title
			@apply heading-1 text-white
	.swiper-pagination
		@apply flex-center gap-2
```

```sass
// BAD — leaks globally, collides with every other section
.banner-caption
	@apply absolute-center-y
.title
	@apply heading-1
```

### File placement

- Section SASS goes beside its Pug in `src/components/modules/{SectionName}/`.
- Global blocks go in `src/components/global/{Name}/`.
- Reusable single elements go in `src/components/common/`.
- **Header and footer:** Pug carries semantic class names only (`.header-logo`,
  `.header-nav`, `.header-search`, `.header-cart`…); every style goes in
  `Header.sass` / `Footer.sass` via `@apply`, nested from `header` / `.footer`.
  Tailwind in the Pug is limited to short show/hide per breakpoint
  (`class="xl:hidden"`), never long utility chains.

```pug
//- GOOD — header markup, styles in Header.sass
.header-right
	.header-search(class="-xl:hidden")
//- BAD — styling written into the header markup
.header-right(class="flex items-center gap-6 pr-3 rem:h-[96px] bg-black/20 ...")
```
- **No import registration needed.** `esbuild.js` globs
  `src/components/**/**.sass` into a virtual entry. Create the file and it
  compiles. Do not add manual `@import` lines for section files.
- `.sass` indented syntax only — no braces, no semicolons. Tabs for indent.

---

## 3. Tokens live in `tailwind.config.js` — never hardcode

Every color, size, radius, and breakpoint comes from the config. A raw hex or a
raw px in markup or SASS is a defect.

```pug
// GOOD
div(class="bg-primary-1 text-neutral-Black rounded-2 p-4")

// BAD
div(class="bg-[#fbd844] text-[#242021] rounded-[8px] p-[16px]")
```

### Token index

Read the config for exact values; this is a map of what exists. The palette,
font families and type scale below are this project's (built from the
reference site in the foundation step). The other colour groups are template
leftovers kept so the template sections still build; new sections use
`primary-N` only.

| Group | Tokens |
|---|---|
| `colors.primary` | `1`–`15`, the project palette ordered by usage (`primary-1` is the most used colour), see the table below |
| `colors.neutral` | `50`–`950`, `White`, `Black`, `000000` |
| `colors.optional` | `1`–`8` |
| `colors.body-text` | `11`, `33`, `55`, `66`, `99` |
| `colors.stroke` | `ED`, `E0`, `CC` |
| `colors.background` | `2`, `cream`, `blush` |
| `colors.olive`, `colors.gold` | sample-project accents used by the homepage template — do not use in new sections |
| `fontSize` | `0`, `xs`, `sm`, `base`, `15px`, `lg`, `xl`, `2xl`–`9xl`, `28`, `30`, `32`, `38`, `40`, `42`, `64` |
| `spacing` | `0.25`–`n` in 0.25 steps (`0.25` = 1px, `1` = 4px, `4` = 16px) |
| `borderRadius` | `1`–`20` (`1` = 4px … `20` = 80px) |
| `borderWidth` | `0`, `DEFAULT` (1px), `2`, `3`, `4`, `8` |
| `screens` (min) | `xs` 320, `sm` 576, `md` 768, `lg` 1024, `xl` 1200 |
| `screens` (max) | `-xs` 409.98, `-sm` 575.98, `-md` 767.98, `-lg` 1023.98, `-xl` 1199.98 |
| `fontFamily` | `primary` = Outfit (body and headings, variable 100–900), `secondary` = DM Sans (500 only), `awesome`, `awesomeSharp` (Font Awesome) |

#### Project palette — `colors.primary`

| Token | Value | Typical use on the reference site |
|---|---|---|
| `primary-1` | `#fafafa` | light text on dark, light surfaces |
| `primary-2` | `#a3a3a3` | default body text (set on `body`) |
| `primary-3` | `#0a0a0a` | page background (set on `body`), dark text on light |
| `primary-4` | `#fe5631` | accent orange: buttons, hover, markers |
| `primary-5` | `#404040` | |
| `primary-6` | `#d4d4d4` | |
| `primary-7` | `#e5e5e5` | tag text |
| `primary-8` | `#171717` | dark panels, inputs |
| `primary-9` | `#262626` | |
| `primary-10` | `#737373` | |
| `primary-11` | `#eeeeee` | light section background |
| `primary-12` | `#525252` | |
| `primary-13` | `#000000` | |
| `primary-14` | `#68758c` | |
| `primary-15` | `#020d16` | |

#### Fonts

Self-hosted in `src/assets/fonts/`, `@font-face` in
`src/components/_core/_fonts.sass` (latin + latin-ext subsets, `font-display:
swap`); `_default.pug` preloads `outfit-latin.woff2`. Files were downloaded from
the reference site (Google Fonts) for this build only: confirm the licence
before shipping. Neither family covers Vietnamese diacritics fully.

| Family | Token | Files | Weights |
|---|---|---|---|
| Outfit | `font-primary` | `outfit-latin.woff2`, `outfit-latin-ext.woff2` | 100–900 (variable) |
| DM Sans | `font-secondary` | `dm-sans-500-latin.woff2`, `dm-sans-500-latin-ext.woff2` | 500 |

`spacing` keys are quarter-steps: the key times 4 equals the pixel value.
`p-4` = 16px, `gap-2` = 8px, `mt-7.5` = 30px.

### Project type scale and palette — built from usage

The foundation step builds the scale and the palette from the pages of the
project, then replaces the sample values in `tailwind.config.js`:

- **Headings** (`h1`–`h6`): group every heading by its size at each breakpoint
  (±1px is the same size), count how often each group is used, and name them by
  usage: the most used is `heading-1`, the next `heading-2`, down to `heading-6`
  at most. The number is the usage rank, not the visual size.
- **Body text** (everything else): same rule, `body-1` (most used) to `body-6`.
- **Sizes used less than the first six** of each group are flexible: a `fontSize`
  token when one renders the same size (`text-lg`, `text-28`), otherwise JIT
  `rem:text-[18px]` with breakpoint overrides (`md:rem:text-[20px]`). Never a
  plain `text-[18px]`.
- **Colours**: group colours used on the pages (ΔE < 2 is the same colour) and
  number them by usage into `colors.primary`: `primary-1` is the most used,
  then `primary-2`, `primary-3`… with no upper limit. Use `text-primary-1`,
  `bg-primary-2`, `border-primary-3`; alpha as `/50` or `/[0.12]`.

The tables below describe this project's scale (`heading-1`–`6`,
`body-1`–`6`). The `title-*`, `heading-banner`, `body-14/16/18` classes are
template leftovers still referenced by the template sections; do not use them
in new sections.

### Typography — never invent a font-size

**Every title, heading, and body text takes a class from the scale. Do not write
a `font-size` and never a plain `text-[…]`.** All of it follows one shared
system, defined by `addComponents` in `tailwind.config.js`. A size used too
rarely to get one of the six classes takes a `fontSize` token or `rem:text-[…]`
(see above).

```pug
// GOOD — one class, responsive steps already handled
h2.heading-2 Tiêu đề
p.body-1 Nội dung
span(class="text-lg") Nhãn ít dùng
span(class="rem:text-[18px] md:rem:text-[20px]") Cỡ ít dùng, không có token

// BAD — invented size, ignores the system, no responsive steps
h2(class="text-[36px] font-bold")
h2(class="text-4xl")
```

#### Font family — `font-primary` is inherited, never write it

**Never write `font-primary`.** `_tailwind/styles-base.sass` already sets it on
`body`:

```sass
body
	@apply text-primary-2 text-base font-primary font-normal
```

Every element inherits the primary font from there. Repeating it in a component emits a
declaration that changes nothing and buries the only font decision that matters
— where the serif starts and stops.

Declare **`font-secondary` only**, and only on the element that must be serif.
To return to the primary font inside a serif block, delete the `font-secondary` — do not
stack `font-primary` beside it.

```sass
// GOOD — serif declared once; everything else inherits the primary font
.craft-heading
	@apply title-44 font-secondary font-light
.btn-underline
	@apply mt-6 text-neutral-Black

// BAD — restates the inherited default
.craft-counter
	@apply text-cta font-primary text-neutral-Black
.btn-underline
	@apply mt-6 font-primary text-neutral-Black
```

**One exception** — cancelling a `font-secondary` that a shared component
already applied. `.product-card-title` is `font-secondary` in
`components/common/ProductCard.sass`, so a page that wants it sans must say so:

```sass
// LEGITIMATE — overrides the serif inherited from the shared card component
.product-card-title
	@apply font-primary rem:mb-[1px] rem:leading-[16px]
```

Outside that case a `font-primary` is dead weight — delete it.

#### Headings — the semantic ladder

Ranked by usage (`heading-1` is the most used size, not the largest). Sizes in
px at each breakpoint; `—` means the previous step carries on. Values below
`xl` are literal px, from `xl` they are rem (`calc(x/1920*100rem)`).
Letter-spacing also steps per breakpoint like the reference site (`md -0.04em`
means from 768 up, until the next listed step); the class already carries it,
so never add `tracking-*` on an element just to correct a class's spacing.

| Class | base | `md` 768 | `lg` 1024 | `xl` 1200 | line-height | letter-spacing | weight |
|---|---|---|---|---|---|---|---|
| `heading-1` | 20 | 24 | — | 24 | 1.25 | 0 | 500 |
| `heading-2` | 40 | 60 | 70 | 80 | 1 | 0, `md` -0.04em, `lg` -0.034em, `xl` -0.03em | 500 |
| `heading-3` | 28 | 36 | — | 36 | 1.33 | -0.013em, `md` -0.01em | 500 |
| `heading-4` | 26 | 36 | — | 36 | 1.33 | -0.014em, `md` -0.01em | 500 |
| `heading-5` | 18 | 24 | — | 24 | 1.25 | 0 | 500 |
| `heading-6` | 36 | — | — | 36 | 1.33 | -0.01em | 500 |

#### Template display classes — do not use in new sections

`heading-banner`, `title-64`, `title-48`, `title-40`, `title-32`, `title-28`,
`title-24`, `title-20`, `title-44`, `title-250`, `title-hero-fill` stay in
`tailwind.config.js` only because the template sections and the template
header/footer still `@apply` them. They are not part of this project's scale.

#### Body text

| Class | base | `md` 768 | `lg` 1024 | `xl` 1200 | line-height | letter-spacing | weight |
|---|---|---|---|---|---|---|---|
| `body-1` | 15 | 16 | — | 16 | 1.5 | 0 | inherit (400) |
| `body-2` | 11 | — | — | 14 | 1.43 | 0 | 400 |
| `body-3` | 14 | — | — | 14 | 1.43 | 0 | 400 |
| `body-4` | 40 | 60 | 64 | 64 | 1.2 | 0, `md` -0.032em, `lg` -0.03em | 500 |
| `body-5` | 20 | — | — | 20 | 1.2 | 0 | 500 |
| `body-6` | 16 | 18 | — | 18 | 1.56 | 0 | 400 |

`body-4` is a display size (large non-heading text such as section titles set
in a `div`); the name follows the usage rank, not the visual size.
`body-14`/`16`/`18` are template leftovers (plain rem, no floor).

Rare sizes on the reference site (fewer uses than the six above) have no class:
use a `fontSize` token when one matches, otherwise `rem:text-[…]` with
breakpoint overrides, e.g. 20/36/36 → `rem:text-[20px] md:rem:text-[36px]`.

#### Known quirks — read before trusting a name

- `heading-6` and `body-3` have no breakpoint step: same px below `xl`, rem
  from `xl`.
- `body-2` is 11px below `xl` (the reference site shows 10.5px there) and 14 at
  `xl`.
- Below `xl` the root is fixed (19px, `md` 18px), so at 1024 and 768 rem-based
  values render ~6–7% smaller than the reference site. That is the convention,
  do not compensate in classes.

Fix these in `tailwind.config.js` if a design needs it — never work around one
with an inline size.

### Ready-made component classes

Prefer these over re-declaring type or positioning. All defined via
`addComponents` in `tailwind.config.js`:

- Type: use the scale above — it is mandatory, not a suggestion.
- Nav / CTA type: `text-cta` — uppercase, `0.1em` letterspaced, 12px (11px floor).
  `text-cta-lg` is the larger variant: 12px below `lg`, 14px from `lg` (12px floor).
  Use it for nav links, buttons and small caps labels instead of stacking
  `text-xs uppercase tracking-…` by hand.
- Layout: `absolute-center`, `absolute-center-x`, `absolute-center-y`,
  `flex-center`, `gap-base`, `mb-base`, `section-py`
- Motion: `transition-300`, `transition-500`, `transition-ease-in-quad`,
  `-cubic`, `-quart`, `-quint`, `-expo`, `-circ`
- Utility: `sq-{spacing}` (equal width+height), `filter-white`, `img-full`,
  `img-ratio`, `img-ratio-center`, `container-fluid`, `horizontal-tb`,
  `vertical-rl`, `vertical-lr`, `text-last-center`
  — `img-ratio` sizes off its own width, so the width goes on the parent, not on
  the ratio box. See §5.

Use `.section-py` for standard section vertical rhythm instead of hand-rolling
`py-*` per breakpoint.

### Custom variants

- `rem:` — converts every `px` in the declaration to rem (÷19.2). See §4.
- `clampRem:` — wraps the value in `clamp(minPx, rem, rem)`.
- `ratio:` — turns a pair into a percentage: first number ÷ second number, so write `[height_width]` (`ratio:pt-[9_16]` is a 16:9 box).
  **Write the pair with an underscore, never a literal space.** A `class` attribute
  tokenizes on whitespace, so `class="ratio:pt-[16 9]"` becomes two separate
  classes, Tailwind never sees the candidate, and it emits **nothing** — silently,
  with no build error. `@apply ratio:pt-[16 9]` in SASS fails the same way, reading
  as two utilities. The underscore is Tailwind's escape for a space inside an
  arbitrary value, and applies to any such value, not just `ratio:`:
  `ratio:pt-[149_100]` → `padding-top: 149%`. A silently missing `padding-top`
  means the image box reserves no height and the page shifts as it loads.
- `hocus:` — `:hover` and `:focus` together.
- `optional:`, `supports-grid:`

Adding a token is preferred over adding an arbitrary value. If a value repeats
in more than one section, put it in `tailwind.config.js`.

---

## 4. Units — never write a raw `px`

`html, body` font-size is `1vw` at `xl` (≥1200px), fixed `18px` from `md` and
`19px` below `md`. Layout is designed at **1920px**, where `1rem = 19.2px`. So every dimension must be
expressed in rem to scale with the viewport.

**Rule: no raw px in any class or SASS declaration.** Use, in this order:

### 3.1 A theme token — always first choice

```pug
div(class="p-4 text-base rounded-2 gap-2")
```

Tokens already carry the conversion and, for `fontSize`, a `clamp()` floor that
protects small viewports. Reach for an arbitrary value only when no token fits.

### 3.2 The `rem:` variant — for arbitrary JIT values

`rem:` rewrites any `px` inside the arbitrary value to rem.

```pug
// GOOD
div(class="rem:top-[81px] rem:text-[18px] rem:gap-[26px]")

// BAD — renders a fixed 81px that never scales
div(class="top-[81px] text-[18px] gap-[26px]")
```

Works with any utility that takes an arbitrary value, and composes with
breakpoints: `xl:rem:mt-[120px]`.

**Gotcha:** the max-width screens do NOT compose — `-md:rem:w-[84px]` silently
generates no CSS. Nest instead: `@screen -md` then `@apply rem:w-[84px]`.

### 3.3 The `calc()` form — equivalent, use in SASS/config

```
rem:text-[18px]  ===  text-[calc(18/1920*100rem)]  ===  0.9375rem
```

Both divide by 19.2. `calc(x/1920*100rem)` is the form used inside
`tailwind.config.js` and is fine in raw SASS declarations. Prefer `rem:` in
markup — it is shorter and states the design pixel directly.

### 3.4 The one legitimate px

A hairline `1px` border may stay literal (`border` / `border-t`), because
sub-pixel borders disappear. Everything else converts.

### 3.5 Gotcha — below `xl` the root is fixed

Root font-size is only `1vw` at ≥1200px. Below that it is a fixed `18px`
(`md`) or `19px` (below `md`), so a bare `rem:` value stops tracking the
viewport and renders slightly smaller than the design intends.

Consequence: for **text**, prefer the `fontSize` tokens — they are already
`clamp(minPx, rem, rem)` and hold a readable floor on mobile. When you must use
`rem:` on text, pair it with a mobile-side override:

```pug
// GOOD — readable floor on mobile, scales on desktop
p(class="text-base xl:rem:text-[18px]")

// RISKY — ~16px on mobile instead of the intended 18px
p(class="rem:text-[18px]")
```

For spacing this matters less; a slightly tighter gutter on mobile is usually
acceptable, and `-md:` / `md:` overrides handle the cases where it is not.

---

## 5. Layout

Grid and flexbox only. Use the built-in column system for row/column layouts:

```pug
.row
  .col-12.col-lg-6
  .col-12.col-lg-6
```

- `.row` and `.col`/`.col-{1..12}`/`.col-{bp}-{1..12}` are registered utilities.
- **Never size a column with a `w-*` utility.** `_core/_column.sass` gives
  `.row .col` `flex-basis: 0; flex-grow: 1`, and on the flex main axis that beats
  `width`, so `.col(class="lg:w-6/12")` renders equal-width columns — not 50%.
  Use `.col-6`, `.col-md-4`, `.col-lg-3`: they set `flex: 0 0 %` and pick up the
  row gutter, which is keyed off `[class*="col-"]` and never matches a bare `.col`.
- `.row` carries its own `gap-y-4 xl:gap-y-10`. A section that adds vertical
  rhythm of its own (e.g. `pt-*` on each column) must zero the inherited gap with
  `gap-y-0` on that section's `.row`, or the two stack into a double gap.
- `.no-gutters` removes row/column padding.
- `.container` is the template container (core plugin): centered, `xl`
  max-width `calc(1440/1920*100rem)`, padding `15px` / `md:30px` /
  `xl:calc(32/1920*100rem)`. This project kept it: no centred frame on the
  reference site is used in more than 10 places (below).
- **Never rebuild the container per section.** No `mx-auto` +
  `max-w-*` per breakpoint + `px-*` chains on a section wrapper: use `.container`
  or a `.container-{width}` variant from `tailwind.config.js`.
- `.container-fluid` for edge-to-edge with side padding.
- Mobile-first: unprefixed = smallest. Use `md:`/`lg:`/`xl:` to scale up and
  `-md:`/`-lg:` max-width variants only when a desktop-first override is
  genuinely simpler.

### Project containers — built from usage

Like the type scale, the foundation step groups every centred frame of the
pages (`margin: auto` with a max-width per breakpoint; ±2px is the same frame)
and counts the places that use it:

- The most used frame, when it is used in **more than 10 places**, becomes
  `.container` (core `container` plugin off, defined in `addComponents`).
- Other frames used in more than 10 places become `.container-{width at 1920}`,
  e.g. `.container-1440`.
- A frame used in 10 places or fewer stays as utilities on that element.

This project: no frame passed the threshold, so `.container` stays the
template one and there is no `.container-{width}` class. Frames seen on the
reference site that stay as utilities: 1326px at `xl` (6 places) and 886px at
`lg`/`xl` (2 places).

```pug
// GOOD
section.section-home-news
  .container
    .row

// BAD — the same frame rewritten in every section
section.section-home-news
  div(class="mx-auto px-3.75 md:rem:max-w-[750px] lg:rem:max-w-[970px] xl:rem:max-w-[1170px]")
```

### `absolute` — one positioned wrapper, children in flow

Do not copy how the sample site positions each layer (Slider Revolution, page
builders put every text and button at its own `top`/`left`). Captions, banner
text and overlay content stacked in one block get **one** absolutely positioned
wrapper holding a container; the children flow inside it with flex and gaps.

```pug
// GOOD
.home-banner-slide
  +PugImg(...)
  .home-banner-caption(class="absolute inset-x-0 top-1/2 -translate-y-1/2 z-[6]")
    .container
      .home-banner-content(class="flex flex-col items-start")
        h2.home-banner-title
        p.home-banner-desc(class="rem:mt-[20px]")
        .home-banner-actions(class="flex items-center gap-x-6 rem:mt-[40px]")
```

```sass
// BAD — every layer absolute with percentages per breakpoint
.home-banner-title
	@apply absolute left-[10.28%] top-[33.4%] lg:top-[30.36%] xl:rem:left-[390px]
.home-banner-desc
	@apply absolute left-[10.28%] top-[40.5%] lg:top-[41.82%]
```

`absolute` per element stays for things that really float on their own: slider
nav buttons, badges, decorative shapes, a full-cover background image.

### `img-ratio` — width belongs to the parent, never to the ratio box

An `.img-ratio` element sizes itself from its own width: the `ratio:pt-[h_w]`
padding-top is a percentage of that width. So the element must be free to fill
its parent, and the parent is what decides how wide it is.

```pug
// GOOD — parent owns the width, ratio box just fills it
.heritage-media-item(class="lg:w-6/12")
	a(class="img-ratio ratio:pt-[1200_952]")
		+PugImg('./img/heritage.jpg')

// BAD — width on the ratio box itself
a(class="img-ratio ratio:pt-[1200_952] lg:w-6/12")
```

Rules:

- Put every width, `col`, grid track, `max-width`, and flex-basis on the
  wrapper. The `.img-ratio` element takes no sizing class of its own — only
  `img-ratio`, its `ratio:pt-[…]`, and cosmetics such as `rounded-*` or a hover
  state.
- One wrapper per ratio box. If a section needs the media in two layouts, change
  the wrapper's width classes — never the ratio box.
- No `height`, `aspect-ratio`, or `object-fit` on the ratio box; the padding-top
  already reserves the height and `img-ratio` positions the image inside it.
- The wrapper must have a resolved width. Inside a bare `display: block` parent
  it does by default; inside a flex row give it a `w-*` or `flex-*`, otherwise
  the ratio box collapses to zero and the image disappears.

---

## 6. Pug

- Put Tailwind classes in the `class` attribute, not chained onto the tag:

  ```pug
  // GOOD
  div(class="flex items-center gap-2")

  // BAD
  div.flex.items-center.gap-2
  ```

  The exception is the section root and semantic hooks:
  `section.section-home-banner`, `.row`, `.col`, `.container`.
- Images use the mixin — it wires lozad lazy-loading and the `data-src` attr:

  ```pug
  +PugImg()(class="w-full h-full object-cover")
  +PugImg('./img/banner.jpg')(class="img-full")
  ```

  Images live in `/img/`. Other mixins in `src/components/mixin.pug`:
  `BtnPrimary`, `btnViewAll`, `HeaderMenu`, `HeaderLanguage`, `subscribeForm`,
  `NewsCard` (blog card, see "Shared data").
- Icons: Font Awesome (`font-awesome`, `font-awesomeSharp`). Do not inline SVG
  for icons.
- Semantic and SEO-correct: exactly one `h1` per page, headings in order, `alt`
  on meaningful images, `nav`/`section`/`article` where they apply.
- No `select`/`option` outside real forms.
- **Form tags carry no Tailwind.** `form`, `input`, `button`, `select`,
  `textarea`, `label`, `fieldset`, `legend`, `option`, `optgroup`, `datalist`,
  `output` take one semantic class (`.contact-input`, `.newsletter-submit`) and
  `data-spec`; every style, including show/hide per breakpoint, is `@apply` in
  the section SASS, nested from the section root. Wrappers around the controls
  (`div`, `span`, icons inside a button) and links styled as buttons (`a`)
  follow the normal rules.

  ```pug
  // GOOD — markup names the control, Contact.sass styles it
  form.contact-form
  	input.contact-input(type="email" placeholder="Email")
  	button.contact-submit(type="submit") Gửi

  // BAD — utility chain on a form control
  input(class="w-full rem:h-[48px] border border-stroke-E0 px-4" type="email")
  ```

  ```sass
  .section-contact
  	.contact-input
  		@apply w-full rem:h-[48px] border border-stroke-E0 px-4
  	.contact-submit
  		@apply flex-center rem:h-[48px] bg-primary-1 text-white
  		@screen -md
  			@apply w-full
  ```
- Pages extend `src/pages/_layout/_default.pug` and fill `block main`.

### Shared data — one source per item type, never re-declared

Repeated items (products, posts, projects, team members…) live in one data file
under `src/components/data/`, included at the top of `src/components/mixin.pug`.
`_default.pug` includes the mixin file in `block mixin` before `block main`, so
the array and its helpers are in scope in every template. **Never re-declare an
item array in a section file** — the same list in a home section, a listing page
and a detail page drifts apart.

The template ships `src/components/data/products.pug` as the pattern:

| Symbol | Use |
|---|---|
| `products` | the item array; each item has at least `slug`, `name`, `imgCount` |
| `PRODUCT_PRICE` | shared constant — never write a repeated value as a literal |
| `productImg(p, i)` | image path for item `p`, image `i` (0-based); returns a placeholder until real images exist |
| `productGallery(p)` | `{img, alt}[]`, length `p.imgCount` |
| `productCard(p)` | the exact object shape `+ProductCard()` expects |
| `productsBy(field, value)`, `productBySlug(slug)` | lookups for filter and taxonomy surfaces |

Blog posts follow the same pattern in `src/components/data/posts.pug`:

| Symbol | Use |
|---|---|
| `blogPosts` | the post array: `slug`, `title`, `readTime`, `category`, `thumb` (306x220, grid), `img` (850x468, list), `alt`, `url`, `tagUrl` |
| `BLOG_LIST_URL`, `BLOG_DETAIL_URL` | `./news-list.html`, `./news-detail.html` |
| `postBySlug(slug)`, `postsBy(field, value)` | lookups |
| `+NewsCard(post, opts)` | the card (`components/common/NewsCard.sass`): image, two tags (read time, category), title. `opts.variant: 'list'` switches to the news-list layout (large image, ratio per breakpoint); `opts.spec` = `{ link, img, tags, tag, title }` puts `data-spec` on the first card only |

Images live in `src/assets/img/global/posts/` (`post-N-thumb.webp`, `post-N.webp`).

Rules:

- Add a new item type as its own file (`posts.pug`, `projects.pug`) with the same
  shape: one array plus helpers, included from `mixin.pug`.
- Name arrays so they cannot shadow a local `var` in a section (`blogPosts`, not
  `newsPosts` when a section already declares `newsPosts`).
- `imgCount` must equal the real file count for that slug, numbered
  contiguously from `1.jpg`, or the gallery renders 404 thumbnails.
- A filter or taxonomy value must exist in the data. Never list a value no item
  has — `productsBy()` would return an empty page.
- Customer-facing text in the data comes from the content source (design, client
  document, reference site). Do not paraphrase it in markup.

---

## 7. SASS

- `@apply` is the default styling mechanism; write plain CSS declarations only
  for what Tailwind cannot express (keyframes, `writing-mode`, complex
  `content`, vendor edge cases).
- Layer files in `src/components/_tailwind/`:
  - `styles-base.sass` → `@layer base` — element defaults, root font-size.
  - `styles-components.sass` → `@layer components` — reusable component classes.
  - `styles-utilities.sass` → `@layer utilities` — single-purpose helpers.

  Section styles do **not** go in these files; they get their own file.
- Property order is enforced by PostCSS `concentric-css` — do not hand-sort.
- Nest from the section root (§2). Keep nesting shallow; three levels is a
  smell, four is a bug.
- **`@apply` goes last in a block**, after every raw CSS declaration:

  ```sass
  &::before
  	content: ''
  	z-index: -2
  	transition: height .3s ease-in
  	@apply absolute top-0 left-0 w-full bg-white/85
  ```

- **Never write a raw `@media` query for a breakpoint.** Use the Tailwind
  directive so the value stays tied to the `screens` token:
  `@screen xl` (min-width), `@screen -xl` (max-width). Raw `@media` is only for
  non-breakpoint conditions such as `prefers-reduced-motion`.
- **Child combinators are written tight with `&`**: `&>li>a`, not `> li > a`.
- **No comments in `.sass` files.** Not a header block, not a one-liner. Rationale
  belongs in the plan, the report, or the JS that drives the behaviour — the
  stylesheet stays declarations only.

---

## 8. JavaScript

- jQuery is global (`$`); legacy plugins must keep working. ES modules are
  bundled by esbuild, so `import` is fine inside `src/js/`.
- `src/js/main.js` is the single entry — it imports the modules and runs them in
  `$(document).ready`. New page behaviour is wired up here.
- Split by concern into a sibling module rather than growing `main.js`:
  - `swiper.js` — all Swiper/slider init.
  - `header.js` — header behaviour.
  - `helper.js`, `utils.js` — shared helpers. Check these before writing a new
    one.
- Scope every selector to its section: `$('.section-home-banner .btn-next')`.
  Never bind on a bare child class.

---

## 9. Commands

```bash
npm start        # dev server + live reload, http://localhost:7979/
npm run dev      # watch mode, no server
npm run build    # production, minified
npm run core     # vendor JS/CSS bundles only
npm run pages    # page bundles only
```

`esbuild.js` tracks `lastSuccessfulBuild` and refuses to deploy on failure.
FTP auto-deploy toggles with `d` in serve mode; config in `config-ftp.json`.
Never commit credentials.

---

## 10. Definition of done

- [ ] No hand-rolled slider/lightbox/chart/counter/lazy-load — a library does it.
- [ ] Every block inside `<main>` is `section.section-{name}`.
- [ ] All SASS nests from `.section-{name}`; nothing leaks to a global child class.
- [ ] Zero raw `px` in classes or declarations, except a 1px hairline border.
- [ ] Zero raw hex colors — all from `colors.*` (`primary-N` for the project palette).
- [ ] Every heading/body uses a class from the project scale (§3); rare sizes
      use a `fontSize` token or `rem:text-[…]` — never a plain `text-[…]`.
- [ ] Zero `font-primary` — it is the inherited `body` default. Only
      `font-secondary` is declared, except to cancel a serif set by a shared
      component.
- [ ] Arbitrary values use `rem:` or `calc(x/1920*100rem)`.
- [ ] Every `img-ratio` box gets its width from a parent wrapper — no width,
      height, or `aspect-ratio` on the ratio element itself.
- [ ] `@apply` sits last in every SASS block; breakpoints use `@screen`, not raw `@media`.
- [ ] Text uses a `fontSize` token, or `rem:` with a mobile fallback.
- [ ] Form tags (`input`, `button`, `select`, `textarea`, `label`…) have only
      semantic classes in Pug; their styles are `@apply` in the section SASS.
- [ ] Images go through `+PugImg()`; icons are Font Awesome.
- [ ] One `h1`; heading order correct.
- [ ] JS wired from `main.js`, split by concern, selectors scoped to the section.
- [ ] `npm run build` passes.
