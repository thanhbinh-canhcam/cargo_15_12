# Agent Guide for source-esbuild

## Coding Guidelines — READ FIRST

**MANDATORY:** Read [`docs/code-standards.md`](docs/code-standards.md) before
writing any `.pug`, `.sass`, or Tailwind class. It is the single source of truth
for conventions. Then read `tailwind.config.js` for the actual token values.

The five rules that break the house style if ignored:

1. Solve with a library, never from scratch. Check `package.json` first —
   `swiper`, `@fancyapps/ui`, `aos`, `lozad`, `chart.js`, `countup.js` are
   already installed. Hand-rolling one of these is a defect.
2. Every block inside `<main>` is `section.section-{name}`; all its SASS nests
   from that class down.
3. Tokens come from `tailwind.config.js`. No raw hex, no invented sizes.
   Headings and body text MUST use the type scale — `heading-banner`,
   `heading-1`–`4`, `title-64/48/40/32/28/24/20`, `body-1`–`5`. Never write a
   `font-size` or `text-[…]` for a title.
4. No raw `px` — use a theme token, `rem:text-[18px]`, or
   `text-[calc(18/1920*100rem)]` (identical output). Root is `1vw` at ≥1200px.
5. Style with `@apply`; Tailwind classes go in the `class` attribute.

`.cursorrules` and `.augment/rules/rules.mdx` point at the same document.

## Build Commands
- `npm start` or `npm run serve` - Start dev server with live reload. **Local URL is always http://localhost:7979/** — BrowserSync starts at port 7979 (`findAvailablePort(7979)` in `esbuild.js`) and only moves up if 7979 is taken, so kill the stale owner instead of using another port. BrowserSync UI sits on the next free port.
- `npm run build` - Production build (minified)
- `npm run dev` - Development build with watch mode
- `npm run core` - Build only core JS/CSS bundles
- `npm run pages` - Build only page-specific bundles
- `npm run createFile` - CLI tool to create new files
- `npm run wp` / `npm run wp:push` / `npm run wp:watch` - Copy built CSS/JS from `dist/` into the local WordPress theme. Path comes from `config-wp.json` (git-ignored; copy `config-wp.sample.json`). The script only overwrites same-named files and never deletes: `styles/` and `scripts/` in the theme also hold theme-owned files (`admin.css`, `comment.css`, `*-bridge.js`).

## Architecture
- **esbuild.js** - Main build orchestrator with FTP deployment, file watching, and BrowserSync
- **config.json** - Build configuration for vendor JS/CSS paths and minification settings
- **src/components/** - SASS components (organized as _core/, _global/, _tailwind/)
- **src/js/main.js** - Main JS entry point (bundled to dist/js/main.min.js)
- **src/pages/** - Pug templates compiled to HTML
- **dist/** - Build output directory (js/, css/, img/, fonts/)

## Code Style
- Use ES5+ JavaScript, maintain compatibility with jQuery and legacy plugins
- SASS files use indented `.sass` syntax, organized by component hierarchy
- CSS follows concentric-css ordering via PostCSS
- Build errors tracked via `lastSuccessfulBuild` state to prevent deploying broken builds
- FTP deployment via `config-ftp.json` with auto-deploy toggle (press 'd' in serve mode)
- Use `logBeautiful()` helper for consistent logging, avoid verbose output unless `--verbose` flag
