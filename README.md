# Nexus — Premium Crypto & Web3 Landing Page

A world-class, fully responsive landing page for a fictional crypto exchange — "Nexus."
Built to the standard of Stripe, Coinbase, Vercel and Linear: a luxury dark theme,
glassmorphism, aurora gradients, and buttery Framer Motion animations throughout.

**Designed & built by [Jumel Fernandez](https://github.com/)** — a high-end portfolio
piece created to attract crypto, fintech, and startup clients.

![Stack](https://img.shields.io/badge/React-19-61DAFB) ![Stack](https://img.shields.io/badge/Vite-6-646CFF) ![Stack](https://img.shields.io/badge/Tailwind-4-38BDF8) ![Stack](https://img.shields.io/badge/Framer%20Motion-12-EC4899)

## ✨ Highlights

- **13 hand-crafted sections** — sticky glass navbar, hero with live dashboard mockup,
  infinite price ticker, trusted-by logo wall, features grid, interactive dashboard
  preview, security, pricing with animated billing toggle, testimonials, FAQ accordion,
  final CTA, and footer.
- **Luxury dark design system** — deep-space background with fixed aurora orbs, glass
  cards with hover glow, and a neon blue → violet → cyan gradient identity.
- **Scroll-driven animation system** — a shared `useScrollAnimation` hook + reusable
  variants give every section a consistent, choreographed entrance.
- **Hand-built charts** — animated SVG price charts (Catmull-Rom smoothed paths with
  draw-on-scroll) and a CSS `conic-gradient` allocation donut. No chart libraries.
- **Zero UI libraries** — every component is bespoke. Only React, Tailwind, Framer
  Motion and Lucide icons.
- **Fully responsive** — container-query dashboard layout, fluid type scale, mobile
  drawer nav with body scroll lock.
- **Accessible** — semantic markup, `aria-expanded`/`aria-controls` accordion, focus
  states, and `prefers-reduced-motion` support.

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (defaults to http://localhost:5173)
npm run dev
```

Production build + local preview:

```bash
npm run build      # outputs optimized files to /dist
npm run preview    # serve the production build (http://localhost:4173)
```

> Requires Node.js **18+**.

## 🛠 Tech Stack

| Layer | Choice |
|---|---|
| Framework | [React 19](https://react.dev/) + [Vite 6](https://vite.dev/) (ES modules) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) — CSS-first config via `@theme` |
| Motion | [Framer Motion 12](https://motion.dev/) |
| Icons | [Lucide React](https://lucide.dev/) (ESM-only — use named imports) |
| Fonts | Inter (UI) + Space Grotesk (display), loaded via Google Fonts |

## 📁 Project Structure

```
crypto-landing-page/
├── index.html                      # Entry HTML, fonts, favicon, meta
├── vite.config.js                  # Vite + React + Tailwind plugins
├── package.json
└── src/
    ├── main.jsx                    # React root + StrictMode
    ├── App.jsx                     # Page shell, aurora background, section order
    ├── styles/
    │   └── globals.css             # Design tokens, keyframes, component classes
    ├── hooks/
    │   └── useScrollAnimation.js   # useInView + controls, shared variants
    └── components/
        ├── Navbar.jsx              # Sticky glass nav + mobile drawer
        ├── Hero.jsx                # Headline, parallax, dashboard mockup, floating cards
        ├── MarketTicker.jsx        # Infinite marquee of live prices
        ├── TrustedBy.jsx           # 10 Web3 brand wordmarks
        ├── SectionHeading.jsx      # Reusable eyebrow / title / description
        ├── Features.jsx            # 6 glass feature cards
        ├── DashboardPreview.jsx    # Balance card, metrics, charts, transactions
        ├── Security.jsx            # Security pillars, certifications, trust stats
        ├── Pricing.jsx             # 3 plans + animated billing toggle
        ├── Testimonials.jsx        # Social-proof cards
        ├── FAQ.jsx                 # Animated accessible accordion
        ├── CTA.jsx                 # Gradient conversion banner
        └── Footer.jsx              # Brand, links, socials, legal
```

## 🎨 Customization

### Colors & fonts

All design tokens live in the `@theme` block at the top of
[src/styles/globals.css](src/styles/globals.css). Change the identity in one place:

```css
@theme {
  --color-primary: #5b7cfa;   /* electric blue */
  --color-violet: #8b5cf6;    /* violet */
  --color-cyan: #22d3ee;      /* cyan */
  --font-display: "Space Grotesk", sans-serif;
}
```

The gradient text / buttons pull from these tokens, so the whole site re-themes
automatically.

### Content

Every section keeps its copy in readable arrays at the top of its component —
features, plans, testimonials, FAQs, footer links. Edit the arrays, not the markup.

### Animations

- Entrance choreography lives in [src/hooks/useScrollAnimation.js](src/hooks/useScrollAnimation.js)
  — `fadeUp`, `fadeIn`, `scaleIn`, and `staggerContainer`. Tweak durations/easings there.
- Individual sections layer on scroll effects (Hero parallax, Pricing toggle, FAQ accordion).
- Respects `prefers-reduced-motion: reduce` automatically (see globals.css).

## 🧩 Component Blueprint

The landing page is designed to be **composable** — `SectionHeading` is used by most
sections, `fadeUp` + `staggerContainer` is the consistent motion language, and the
aurora orbs in `App.jsx` are a fixed backdrop. To add a new section, copy the pattern:

```jsx
<section className="section-pad">
  <div className="container-page">
    <SectionHeading eyebrow="New" title={<>…</>} description="…" />
    <motion.div variants={staggerContainer()} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      …
    </motion.div>
  </div>
</section>
```

## 📄 License

MIT — free to use for client work and portfolio pieces.

> Sample data shown on this page is for demonstration purposes only and is not
> financial advice. "Nexus" is a fictional brand.