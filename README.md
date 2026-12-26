# Khalid Busari — Motion Designer Portfolio

Interactive portfolio website for **Khalid Busari (BK)**, motion and graphic designer for Web3, SaaS, and fintech teams. Built with zero-build semantic HTML, modern CSS, vanilla JavaScript, and GSAP 3.

## Structure

```text
.
├── index.html              # Entry point (ready for GitHub Pages, Vercel, or Netlify)
├── assets/
│   └── khalid.png          # Portrait asset
├── src/
│   ├── styles/
│   │   └── main.css        # Design tokens, layout, animations, responsive styles
│   └── scripts/
│       ├── data.js         # Contact email, Vimeo project list, mosaic pixel font
│       └── main.js         # GSAP hero, repeater, work grid, lightbox, about, footer
├── .gitignore
└── README.md
```

## Features

- **Interactive Hero Lockup:** Custom `motion / designer` vector illustration with GSAP hover-to-wireframe deconstruction, drag-to-resize selection box intro, Tetris-style block drop, jumping orb vignette, and `KB → motion` logo morph.
- **Stretched Type Repeater:** 3-row alternating kinetic strip with real layout-push horizontal letter stretching and clickable LinkedIn, Vimeo, X, and Behance links.
- **Selected Work:** Asymmetric 12-column editorial grid with 15 Vimeo projects, lazy oEmbed HD thumbnails, `BKDESIGN` encryption mosaic reveal (hover on desktop, auto-play on mobile), rotating viewfinder play cursor, desktop sliding-pill tabs, mobile Channel Dial switcher, and a theater lightbox modal with Prev/Next and thumb dock.
- **About & Contact:** Editorial split layout with 3D magnetic portrait tilt, animated storyboard icons, continuous word ↔ emoji swaps, 3D slot-roll Gmail link with one-click copy, and social links.
- **Accessible & Fast:** Respects `prefers-reduced-motion`, zero bundler or build step required.

## Local Preview

```sh
python3 -m http.server 8765
```

Open `http://localhost:8765/` in your browser.

## Updating Projects

Add or edit entries in `window.PORTFOLIO_DATA.projects` inside `src/scripts/data.js`:

```js
{ id: "VIMEO_ID", title: "Project Title", duration: "00:40", date: "Nov 2026", category: "Launch & Brand" }
```

## Deployment

Push to GitHub and deploy directly from the repo root using **GitHub Pages**, **Vercel**, **Netlify**, or **Cloudflare Pages** (no build command needed).
