# Changelog

All changes to this project are documented here.
Format: [Date] — [What changed] — [Files affected]

---

## [Initial Build] — 2026-03-28
### Added
- Full portfolio site with Hero, About, Projects, Skills, Contact sections
- Glassmorphism card design system (`.glass-card` utility in `index.css`)
- Neon green (`#39ff14`) accent theme with deep dark background
- Framer Motion scroll-triggered fade-up animations on every section
- Custom animated cursor — glowing neon dot, desktop only (`pointer: fine`)
- Typewriter hero animation cycling through roles array
- Animated neural network SVG in Hero (10 nodes, 16 edges, pulse + signal + rotation)
- Project filter bar with `AnimatePresence` layout animations (All / AI/ML / Web / Tools)
- Copy-to-clipboard email button with custom toast notification (2.5s auto-dismiss)
- Responsive navbar with scroll-triggered glass effect and mobile full-screen drawer
- Active section tracking via `IntersectionObserver` (`useActiveSection` hook)
- Status pill with blinking green dot ("Available for Opportunities")
- Bouncing scroll chevron in Hero (fades on scroll)
- Circular avatar with rotating dashed ring + gradient "SM" fallback
- SEO meta tags, Open Graph tags, and "SM" monogram SVG favicon
- Custom scrollbar (6px, neon green thumb, dark track)
- Green text selection (`::selection`)
- Dot-grid CSS background pattern across entire page
- Centralized content layer (`src/data/content.js`) for all editable data
- Google Fonts: Space Grotesk (headings) + Inter (body)
### Files Affected
- All project files (initial scaffolding)

---

## [Background Redesign] — 2026-03-28
### Changed
- Replaced dot-grid background with **Option A — Organic Noise + Grain**
- Updated base background color from `#020008` (pure black) to `#0a0f0a` (green-tinted dark)
- Updated all hardcoded `#020008` / `rgba(2,0,8,...)` references across CSS and components
- Updated navbar scrolled backdrop from `rgba(2,0,8,0.8)` to `rgba(10,15,10,0.85)`
### Added
- `BackgroundLayer.jsx` — new component: fixed SVG `feTurbulence` noise texture at opacity 0.045
- Three asymmetric neon-green radial blobs with independent drift animations (22–30s cycles)
- Film grain overlay via `body::after` pseudo-element (data-URI SVG noise, opacity 0.03, animated drift)
- CSS keyframes: `grain-drift`, `blob-drift-1`, `blob-drift-2`, `blob-drift-3`
### Removed
- Dot-grid CSS background pattern (`body::before` with `radial-gradient`)
### Files Affected
- `src/index.css` — theme color, removed dot grid, added grain overlay + blob keyframes
- `src/components/BackgroundLayer.jsx` — new file
- `src/App.jsx` — added `<BackgroundLayer />` import and render
- `src/components/Navbar.jsx` — updated scrolled background rgba

---

## [Documentation] — 2026-03-29
### Added
- `docs/DOCUMENTATION.md` — full project documentation (design system, components, data layer, deployment)
- `docs/CHANGELOG.md` — this changelog file
- Developer instruction comment block at top of `src/data/content.js`
### Files Affected
- `docs/DOCUMENTATION.md` — new file
- `docs/CHANGELOG.md` — new file
- `src/data/content.js` — added header comment

---

<!-- TEMPLATE FOR FUTURE ENTRIES — copy this block each time -->
<!--
## [Describe Change] — YYYY-MM-DD
### Added / Changed / Removed / Fixed
- 
### Files Affected
- 
-->
