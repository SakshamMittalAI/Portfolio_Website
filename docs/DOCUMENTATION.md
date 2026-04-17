# Saksham Mittal — Portfolio Documentation

---

## 1. Project Overview

### What This Is
A single-page personal portfolio website for **Saksham Mittal**, an AI/ML Engineer. The site features a futuristic neon-green aesthetic with glassmorphism UI, organic background atmosphere, fluid Framer Motion animations, and fully centralized content management.

### Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.2.4 | UI library |
| Vite | 8.0.1 | Build tool & dev server |
| Tailwind CSS | 4.2.2 | Utility-first CSS (v4, CSS-based `@theme` config) |
| Framer Motion | 12.38.0 | All component animations |
| Lucide React | 1.7.0 | UI icons (Mail, Phone, Download, etc.) |
| react-icons | 5.6.0 | Brand icons (FaGithub, FaLinkedin, FaXTwitter) |
| Google Fonts | — | Space Grotesk (headings) + Inter (body) |

### Folder Structure

```
portfolio-website/
├── docs/
│   ├── CHANGELOG.md              ← Change log
│   └── DOCUMENTATION.md          ← This file
├── public/
│   ├── favicon.svg               ← "SM" monogram, #39ff14 on #0a0f0a
│   └── resume.pdf                ← Drop your resume PDF here
├── src/
│   ├── assets/
│   │   └── avatar.jpg            ← Optional: your photo
│   ├── components/
│   │   ├── About.jsx             ← About section
│   │   ├── BackgroundLayer.jsx   ← Fixed SVG noise + drifting blobs
│   │   ├── Contact.jsx           ← Contact info + clipboard + toast
│   │   ├── CustomCursor.jsx      ← Glowing cursor dot (desktop only)
│   │   ├── Footer.jsx            ← Attribution + social links
│   │   ├── Hero.jsx              ← Typewriter + neural network SVG
│   │   ├── Navbar.jsx            ← Fixed nav + mobile drawer
│   │   ├── Projects.jsx          ← Filterable project cards
│   │   ├── Skills.jsx            ← 2×2 skill category grid
│   │   └── Toast.jsx             ← Auto-dismiss notification
│   ├── data/
│   │   └── content.js            ← ALL editable content
│   ├── hooks/
│   │   └── useActiveSection.js   ← IntersectionObserver for nav
│   ├── App.jsx                   ← Root compositor
│   ├── index.css                 ← Global styles + Tailwind theme
│   └── main.jsx                  ← Entry point
├── index.html                    ← Google Fonts + SEO meta tags
├── vite.config.js                ← Vite + Tailwind plugin
├── package.json
└── README.md
```

---

## 2. Design System

### Color Palette

| Token | Value | Usage |
|---|---|---|
| `--color-background` | `#0a0f0a` | Page background — green-tinted dark, not pure black |
| `--color-surface` | `rgba(255,255,255,0.04)` | Glass card fill |
| `--color-accent` | `#39ff14` | Primary neon green — buttons, links, glows, icons |
| `--color-accent-dim` | `#1aad00` | Darker green for gradients |
| `--color-violet` | `#8b5cf6` | Secondary accent — "Open Source" badge, avatar gradient |
| `--color-text-primary` | `#f0f0f0` | Headings & body text |
| `--color-text-muted` | `#6b7280` | Secondary text, labels, descriptions |
| `--color-border` | `rgba(255,255,255,0.08)` | Card borders, dividers |

All colors are defined in `src/index.css` inside the `@theme` block (Tailwind CSS v4 syntax).

### Typography

| Role | Font | Weight | Size |
|---|---|---|---|
| Headings (h1–h6) | Space Grotesk | 600–700 (bold) | Section titles: 36–40px; Hero name: `clamp(52px, 8vw, 88px)` |
| Body text | Inter | 300–500 | 14–18px |
| Labels / Monospace | System mono (via `font-mono`) | 400 | 12–14px (section labels like `// ABOUT ME`) |
| Typewriter | Space Grotesk | 500 | 20–24px |

Fonts are loaded via `<link>` tags in `index.html` and referenced as CSS custom properties:
- `--font-heading: 'Space Grotesk', sans-serif`
- `--font-body: 'Inter', sans-serif`

### Spacing & Border-Radius Conventions

- **Section padding**: `py-24 md:py-32` (96px / 128px vertical)
- **Container**: `max-w-7xl mx-auto px-6`
- **Card padding**: `p-6` (24px)
- **Border-radius**: 16px minimum on all cards and containers (`border-radius: 16px`)
- **Button border-radius**: `rounded-2xl` (16px)
- **Pill / tag border-radius**: `rounded-xl` (12px) or `rounded-full`
- **Gaps**: `gap-6` between cards, `gap-2` between tags

### Glassmorphism Card Spec

Defined as `.glass-card` utility class in `index.css`:

```css
.glass-card {
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
}

/* Hover variant (add .glass-card-hover alongside .glass-card) */
.glass-card-hover:hover {
  border-color: #39ff14;
  box-shadow: 0 0 20px rgba(57, 255, 20, 0.35);
}
```

### Animation Conventions

| Convention | Value | Used In |
|---|---|---|
| Primary easing | `cubic-bezier(0.16, 1, 0.3, 1)` | All Framer Motion transitions, CSS transitions |
| Scroll reveal | `initial={{ opacity:0, y:40 }}` → `whileInView={{ opacity:1, y:0 }}` | Every section |
| Stagger delay | `0.08–0.15s` per child | Nav links, contact rows, skill cards |
| Duration | `0.4–0.7s` for reveals, `0.3s` for hovers | Throughout |
| `viewport` | `{ once: true }` | All `useInView` / `whileInView` — animate only first time |

All motion animations use **Framer Motion** — no CSS keyframes for component motion. CSS keyframes are reserved for:
- Background atmosphere (grain-drift, blob-drift)
- Decorative loops (avatar ring spin, neural network rotation, cursor blink, chevron bounce)

---

## 3. Component Reference

### `Navbar.jsx`
- **Purpose**: Fixed top navigation bar with glass effect on scroll.
- **Props**: None.
- **Key Logic**:
  - `useState` tracks `scrolled` (>50px) and `menuOpen` (mobile).
  - On scroll >50px: adds `backdrop-filter: blur(20px)`, semi-transparent bg, and accent bottom border.
  - Uses `useActiveSection()` custom hook to highlight the current section link with neon green + underline.
  - Mobile (<768px): hamburger toggles a full-screen overlay with staggered `AnimatePresence` link animations.
  - Clicking "SM" logo scrolls to top.
- **Libraries**: `framer-motion` (AnimatePresence, motion.nav, motion.a), `lucide-react` (Menu, X).

### `Hero.jsx`
- **Purpose**: Full-viewport hero section with name, typewriter, CTAs, social links, and animated neural network.
- **Props**: None.
- **Key Logic**:
  - **Typewriter** (internal component): Cycles through `personal.roles` array by typing/deleting characters with configurable speed (80ms type, 40ms delete, 1800ms pause).
  - **NeuralNetwork** (internal component): Pure SVG with 10 hardcoded nodes and 16 edges. Nodes pulse via CSS `pulse-node` animation; edges use `stroke-dashoffset` animation for signal travel effect. Entire graphic rotates slowly (30s).
  - **Scroll chevron**: `ChevronDown` icon with CSS `bounce-chevron` animation, fades out when `scrollY > 100`.
  - Name words animate in with Framer Motion stagger (`delay: 0.2 + i * 0.15`).
- **Libraries**: `framer-motion`, `lucide-react` (ChevronDown), `react-icons/fa6` (FaGithub, FaLinkedin, FaXTwitter).

### `About.jsx`
- **Purpose**: Two-column section with avatar, stats, bio, and interest tags.
- **Props**: None.
- **Key Logic**:
  - Avatar loads from `personal.avatarUrl`. On `onError`, falls back to a gradient div with "SM" initials (`linear-gradient(135deg, #39ff14, #8b5cf6)`).
  - Rotating dashed ring around avatar uses CSS `spin-slow` animation (12s).
  - Three stat cards render from `personal.stats`.
  - Uses `useInView` with `margin: '-100px'` for scroll-triggered reveal.
  - Stagger animation via `containerVariants` / `itemVariants` pattern.
- **Libraries**: `framer-motion`.

### `Projects.jsx`
- **Purpose**: Filterable grid of project cards with category filter and AnimatePresence layout animations.
- **Props**: None.
- **Key Logic**:
  - Filter bar with pills: `All | AI/ML | Web | Tools`. Active pill gets `bg-accent text-background`.
  - Cards filter using `projects.filter(p => p.category === filter)`.
  - `AnimatePresence mode="popLayout"` handles enter/exit animations on filter change.
  - Layout prop on `motion.div` enables smooth reflow.
  - Status badges color-coded: `Live` → green, `WIP` → yellow, `Open Source` → violet.
  - Hover: card lifts (`translateY(-6px)`), border brightens to accent, green glow appears.
  - Demo link only renders if `project.demo` is not null.
- **Libraries**: `framer-motion`, `react-icons/fa6` (FaGithub), `lucide-react` (ExternalLink).

### `Skills.jsx`
- **Purpose**: 2×2 grid of skill category cards with icon + skill pills.
- **Props**: None.
- **Key Logic**:
  - Maps over `Object.entries(skills)` from content.js.
  - Each category has a mapped Lucide icon: Languages→Code2, Frameworks→Layers, AI/ML→Brain, Tools→Wrench.
  - Cards animate in with stagger on scroll (`delay: i * 0.12`).
  - Uses `.glass-card.glass-card-hover` for the neon glow hover effect.
- **Libraries**: `framer-motion`, `lucide-react` (Code2, Brain, Wrench, Layers).

### `Contact.jsx`
- **Purpose**: Centered contact card with email copy, phone, social links, and resume download.
- **Props**: None.
- **Key Logic**:
  - Five contact rows defined as a static array, each with `icon`, `label`, `value`, `href`, and optional `copyable` / `external` flags.
  - Email row: "Copy" button calls `navigator.clipboard.writeText()` → sets toast state.
  - External rows open in new tab (`target="_blank" rel="noopener noreferrer"`).
  - Resume button links to `personal.resumeUrl` (`/resume.pdf`).
  - Renders `<Toast>` component when `toast` state is non-null.
- **Libraries**: `framer-motion`, `lucide-react` (Mail, Phone, ExternalLink, Copy, Download), `react-icons/fa6` (FaGithub, FaLinkedin, FaXTwitter).

### `Footer.jsx`
- **Purpose**: Simple footer with attribution, social icons, and "Made with" tagline.
- **Props**: None.
- **Key Logic**: Renders social icons from `socials` data. All links open in new tab.
- **Libraries**: `react-icons/fa6` (FaGithub, FaLinkedin, FaXTwitter).

### `CustomCursor.jsx`
- **Purpose**: Small neon-green glowing dot that follows the mouse cursor.
- **Props**: None.
- **Key Logic**:
  - Only renders on devices with a fine pointer (`window.matchMedia('(pointer: fine)')`).
  - Tracks mouse position via `mousemove` event listener.
  - Renders a 16px circle with `#39ff14` fill, green box-shadow glow, and `mix-blend-mode: screen`.
  - `pointer-events: none` and `z-index: 9999` so it never blocks interaction.
- **Libraries**: None (pure React).

### `Toast.jsx`
- **Purpose**: Auto-dismissing notification that appears bottom-right.
- **Props**:
  - `message` (string) — text to display
  - `onClose` (function) — called after dismiss animation completes
- **Key Logic**:
  - Auto-sets `visible = false` after 2500ms via `setTimeout`.
  - After fade-out animation (300ms), calls `onClose` to unmount.
  - Uses `AnimatePresence` for enter/exit transitions.
- **Libraries**: `framer-motion`.

### `BackgroundLayer.jsx`
- **Purpose**: Fixed atmospheric layer rendered behind all content at `z-index: -1`.
- **Props**: None.
- **Key Logic**:
  - Full-viewport inline SVG with `feTurbulence` (fractalNoise, baseFrequency 0.65, 4 octaves) + `feColorMatrix` desaturation at opacity 0.045.
  - Three absolutely-positioned `<div>` blobs with `radial-gradient` fills in `rgba(57,255,20,0.06–0.09)`, heavy `blur()` filters (70–90px), and independent CSS drift animations (22–30s cycles).
  - Blob placement is asymmetric: top-left, bottom-right, mid-right.
  - `aria-hidden="true"` and `pointer-events: none` for accessibility.
- **Libraries**: None (pure React + inline SVG).

---

## 4. Data Layer

All editable content lives in a single file: **`src/data/content.js`**

### Exported Objects

#### `personal` (Object)
```js
{
  name: string,           // Full name displayed in Hero
  tagline: string,        // One-line subtitle below typewriter
  roles: string[],        // Array cycled by typewriter effect
  bio: string[],          // Array of paragraphs for About section
  interests: string[],    // Tag pills in About (e.g. "#LLMs")
  stats: {
    projectsBuilt: string, // e.g. "10+"
    githubRepos: string,   // e.g. "25+"
    openToWork: boolean,   // true → shows "Yes ✦" in green
  },
  avatarUrl: string,      // Path to photo (fallback: gradient initials)
  resumeUrl: string,      // Path to resume PDF in /public/
}
```

#### `socials` (Object)
```js
{
  github: string,    // Full URL — used by Hero social icons + Footer
  linkedin: string,
  twitter: string,
}
```

#### `contact` (Object)
```js
{
  email: string,     // Used in Contact section — mailto + copy button
  phone: string,     // tel: link
  github: string,    // Display value (no https://), link auto-prefixed
  linkedin: string,
  twitter: string,
}
```

#### `projects` (Array of Objects)
```js
[{
  name: string,         // Project title
  description: string,  // 1–2 sentence description
  tags: string[],       // Tech stack pills (e.g. ["Python", "FastAPI"])
  category: string,     // Filter category: "AI/ML" | "Web" | "Tools"
  github: string,       // Full GitHub URL
  demo: string | null,  // Live demo URL, or null to hide Demo link
  status: string,       // Badge: "Live" | "WIP" | "Open Source"
}]
```

#### `skills` (Object — category → string[])
```js
{
  "Languages": ["Python", "JavaScript", ...],
  "Frameworks": ["FastAPI", "React", ...],
  "AI / ML": ["RAG Systems", ...],
  "Tools & DevOps": ["Docker", "Git", ...],
}
```

#### `navLinks` (Array of Objects)
```js
[{ label: string, href: string }]  // e.g. { label: "About", href: "#about" }
```

### How to Add a New Project

1. Open `src/data/content.js`
2. Add a new object to the `projects` array:
   ```js
   {
     name: "My New Project",
     description: "What it does in 1–2 sentences.",
     tags: ["Python", "React"],
     category: "AI/ML",        // Must be "AI/ML", "Web", or "Tools"
     github: "https://github.com/you/repo",
     demo: "https://demo.com", // or null
     status: "Live",           // "Live", "WIP", or "Open Source"
   },
   ```
3. Save. The dev server hot-reloads automatically.

### How to Add a New Skill

1. Open `src/data/content.js`
2. Add a string to the relevant category array inside `skills`:
   ```js
   "Frameworks": ["FastAPI", "React", "LangChain", "NEW_SKILL_HERE"],
   ```
3. To add a new category, add a new key-value pair. Note: you may also want to add a matching icon in `Skills.jsx`'s `categoryIcons` map.

### How to Update Contact Info

Edit the `contact` object. All links auto-update across the Contact section. Also update `socials` if the full URLs changed (used in Hero + Footer).

---

## 5. Custom Hooks

### `useActiveSection` (`src/hooks/useActiveSection.js`)

**What it does**: Returns the `id` string of the section currently in the viewport (e.g. `"hero"`, `"about"`, `"projects"`).

**How it works**:
1. On mount, creates an `IntersectionObserver` for each `section[id]` in the list: `['hero', 'about', 'projects', 'skills', 'contact']`.
2. Uses `rootMargin: '-40% 0px -55% 0px'` — this means a section is considered "active" when it occupies roughly the middle 5% vertical band of the viewport.
3. When an entry becomes intersecting, updates `activeSection` state to that section's `id`.
4. Cleans up all observers on unmount.

**Used by**: `Navbar.jsx` — highlights the active nav link in neon green with underline.

---

## 6. Background & Visual Layer

### Which Option Was Implemented
**Option A — Organic Noise + Grain** was chosen for its compatibility with the existing glassmorphism aesthetic.

### Technique Breakdown

Three layered elements create the atmosphere:

#### Layer 1 — SVG feTurbulence Noise (BackgroundLayer.jsx)
- Inline `<svg>` covering the full viewport at `position: fixed`, `z-index: -1`.
- `<feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4">` generates organic, non-repeating grain.
- `<feColorMatrix type="saturate" values="0">` desaturates to neutral gray.
- Rendered at **opacity 0.045** — visible on close inspection, invisible at a glance.

#### Layer 2 — Film Grain Pseudo-Element (index.css `body::after`)
- `position: fixed`, `inset: -50%`, sized at `200% × 200%` to cover the viewport even during the drift animation.
- Uses a data-URI SVG with `feTurbulence` (baseFrequency 0.85 — finer grain than Layer 1).
- Opacity: **0.03**.
- Animated with `grain-drift` keyframes at `0.8s steps(4) infinite` — shifts the grain position in 4 discrete steps to simulate analog film noise.
- `z-index: 9998`, `pointer-events: none` — sits above content visually but doesn't block interaction.

#### Layer 3 — Drifting Radial Blobs (BackgroundLayer.jsx)
Three `<div>` elements with `radial-gradient` fills and heavy `blur()` filters:

| Blob | Position | Size | Opacity | Blur | Animation |
|---|---|---|---|---|---|
| 1 (large) | top: -8%, left: -6% | 55vw (max 700px) | 0.09 | 80px | `blob-drift-1` 25s |
| 2 (medium) | bottom: -12%, right: -4% | 45vw (max 600px) | 0.07 | 90px | `blob-drift-2` 30s |
| 3 (small) | top: 38%, right: 8% | 30vw (max 420px) | 0.06 | 70px | `blob-drift-3` 22s |

Each blob drifts on a unique keyframe curve with different durations so the pattern never repeats synchronously.

### How to Adjust

| Adjustment | Where | What to Change |
|---|---|---|
| Blob intensity | `BackgroundLayer.jsx` | Change the rgba alpha in `radial-gradient` (e.g. `0.09` → `0.15` for brighter) |
| Blob color | `BackgroundLayer.jsx` | Change `57,255,20` to different RGB values |
| Blob speed | `BackgroundLayer.jsx` | Change animation duration (e.g. `25s` → `15s` for faster) |
| Grain intensity | `index.css` line 45 | Change `opacity: 0.03` (higher = more visible grain) |
| Noise texture density | `BackgroundLayer.jsx` line 30 | Change `baseFrequency` (higher = finer grain) |
| Base background color | `index.css` line 4 | Change `--color-background: #0a0f0a` |

---

## 7. How to Run Locally

### Prerequisites
- **Node.js** ≥ 18
- **npm** ≥ 9

### Install & Dev Server
```bash
# Install dependencies
npm install

# Start dev server (hot-reloads on save)
npm run dev
# → Opens at http://localhost:5173/
```

### Build & Preview
```bash
# Production build → outputs to /dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## 8. How to Deploy

### Vercel (Recommended)

1. Push your project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repo.
4. Vercel auto-detects Vite — no configuration needed.
5. Click **Deploy**.

**Or via CLI:**
```bash
npm i -g vercel
vercel --prod
```

### Environment Variables
None required. The site is fully static with no backend or API keys.

### Other Platforms
The `npm run build` output in `/dist/` is standard static HTML/CSS/JS. Deploy to any static host:
- **Netlify**: drag-and-drop the `/dist/` folder, or connect GitHub.
- **GitHub Pages**: use the `vite-plugin-gh-pages` package or manually deploy `/dist/`.
- **Cloudflare Pages**: connect GitHub, set build command to `npm run build`, output dir to `dist`.

---

## 9. How to Update Content

### Adding a New Project

1. Open `src/data/content.js`.
2. Add a new object to the `projects` array (copy an existing one as template):
   ```js
   {
     name: "RAG Knowledge Base",
     description: "A retrieval-augmented generation system for enterprise docs.",
     tags: ["Python", "LangChain", "Pinecone"],
     category: "AI/ML",
     github: "https://github.com/sakshammittalai/rag-kb",
     demo: "https://rag-kb.vercel.app",
     status: "Live",
   },
   ```
3. Valid `category` values: `"AI/ML"`, `"Web"`, `"Tools"`. If you use a new category, add it to the `categories` array in `Projects.jsx`.
4. Valid `status` values: `"Live"` (green badge), `"WIP"` (yellow), `"Open Source"` (violet).
5. Save the file. The dev server hot-reloads.

### Updating Contact Info

1. Open `src/data/content.js`.
2. Edit the `contact` object with new values.
3. Also update `socials` if the full URLs changed (used in Hero + Footer icons).
4. Save. All links across Hero, Contact, and Footer update automatically.

### Changing the Accent Color Globally

The neon green `#39ff14` is used in two locations:

1. **CSS Theme** (`src/index.css`, line 6):
   ```css
   --color-accent: #39ff14;
   ```
   Change this to your desired color. This updates all Tailwind `text-accent`, `bg-accent`, `border-accent` usages.

2. **Hardcoded CSS values** — search the codebase for `39ff14` and `57,255,20` (the RGB equivalent). These appear in:
   - `index.css` — scrollbar, selection, glass card hover glow, neon text shadow, nav underline, grain overlay, blob gradients
   - `BackgroundLayer.jsx` — blob radial gradients
   - `Hero.jsx` — neural network node/line colors
   - `Navbar.jsx` — scrolled border color

   Replace all instances with your new color's hex and RGB values.

3. Also update `--color-accent-dim` to a darker shade of your new color for gradient continuity.

---

## 10. Known Limitations / Future Ideas

### Current Limitations
- **No dark/light mode toggle** — the site is dark-mode only by design.
- **No analytics** — no tracking or visitor analytics are integrated.
- **No contact form** — contact is via direct links (mailto, tel, socials). No server-side form submission.
- **Placeholder projects** — the `projects` array ships with `🔴` placeholder content that must be manually replaced.
- **No resume PDF included** — you must drop your own PDF at `public/resume.pdf`.
- **No avatar photo included** — falls back to gradient "SM" initials if `src/assets/avatar.jpg` is missing.
- **No i18n** — content is English-only, not localized.

### Future Feature Ideas
- **Blog / Writing section** — add a markdown-based blog with dynamic routing (would require converting to a multi-page setup or adding React Router).
- **Experience / Timeline section** — a vertical timeline showing work history and education.
- **Testimonials** — a carousel of quotes from colleagues or clients.
- **Dark/light mode toggle** — add a theme switcher (would require extending the CSS theme and storing preference in localStorage).
- **Contact form with backend** — integrate with Formspree, EmailJS, or a serverless function for form submissions.
- **Analytics** — add Plausible, Umami, or Vercel Analytics for privacy-friendly visitor tracking.
- **Page transitions** — add route-level transitions if converting to a multi-page app.
- **Lighthouse optimization** — lazy-load Framer Motion, code-split components, add explicit `width`/`height` to images.
- **CMS integration** — connect to a headless CMS (Sanity, Contentful) so content can be edited without touching code.
