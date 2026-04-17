# Saksham Mittal — Portfolio

A world-class personal portfolio website built with a futuristic neon-green aesthetic, glassmorphism UI, and fluid Framer Motion animations.

## Tech Stack

- **React** + **Vite** — lightning-fast build & dev
- **Tailwind CSS v4** — utility-first styling with custom theme
- **Framer Motion** — all animations
- **Lucide React** — UI icons
- **react-icons** — brand icons (GitHub, LinkedIn, X)
- **Google Fonts** — Space Grotesk + Inter

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Customization

**All editable content is in a single file:** `src/data/content.js`

Edit this file to update:
- Personal info, bio, and tagline
- Projects (name, description, tags, links)
- Skills
- Contact info and social links

### Add Your Photo
Drop your photo at `src/assets/avatar.jpg`. If not present, a gradient "SM" fallback renders.

### Add Your Resume
Place your PDF at `public/resume.pdf`.

## Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import your repo
3. Framework: **Vite** (auto-detected)
4. Deploy ✅

Or use the CLI:

```bash
npm i -g vercel
vercel --prod
```

## File Structure

```
src/
├── components/
│   ├── Navbar.jsx        — Fixed nav with scroll effects
│   ├── Hero.jsx          — Typewriter + neural network SVG
│   ├── About.jsx         — Avatar, stats, bio
│   ├── Projects.jsx      — Filterable project cards
│   ├── Skills.jsx        — 2×2 skill category grid
│   ├── Contact.jsx       — Contact rows + clipboard
│   ├── Footer.jsx        — Attribution + socials
│   ├── CustomCursor.jsx  — Glowing cursor (desktop only)
│   └── Toast.jsx         — Auto-dismiss notifications
├── data/
│   └── content.js        — ALL editable content
├── hooks/
│   └── useActiveSection.js — Nav section tracking
├── App.jsx
├── index.css             — Global styles + Tailwind theme
└── main.jsx
```

## License

MIT
