# Lunéva Spa — Landing Page

A modern, ultra-luxurious landing page for a premium beauty parlor & wellness spa, built with React + Vite + Tailwind CSS + Framer Motion.

## Structure

```
luneva-spa/
├── index.html
├── package.json
├── tailwind.config.js        # brand color tokens, fonts, premium easing
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Reveal.jsx         # shared scroll fade-in-up + stagger wrapper
        ├── Navbar.jsx         # transparent nav, leaf emblem, Book Now CTA
        ├── Hero.jsx           # split-screen hero, circular auto-carousel (cross-fade + slow zoom)
        ├── Services.jsx       # 3-card grid, hover image swap, connecting line
        ├── BrandBanner.jsx    # full-width parallax statement banner
        ├── AboutGallery.jsx   # About (4-quadrant grid) + masonry Gallery
        └── ContactFooter.jsx  # split contact panel (info/map + form) + footer
```

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

To build for production:

```bash
npm run build
```

## Design tokens

| Token | Hex | Use |
|---|---|---|
| Terracotta | `#C28A79` | Primary accents & buttons |
| Charcoal | `#2F3635` | Typography |
| Cream | `#FBF7F2` | Page background |
| White | `#FFFFFF` | Alternate panels |
| Sage | `#DCE7E1` | Pastel accents |
| Peach | `#FDEEE5` | Pastel accents |

Fonts: **Cormorant Garamond** (editorial serif, headlines) + **Jost** (clean sans-serif, body/UI), loaded via Google Fonts in `index.html`.

Hover/transition timing: `duration-500 ease-premium` (`cubic-bezier(0.16, 1, 0.3, 1)`), defined as a custom token in `tailwind.config.js`.

## Section-by-section notes

- **Nav + Hero** — transparent navbar with a small inline SVG leaf emblem next to the logo. The hero's right column is a circular-masked auto-advancing carousel (`Hero.jsx` → `CircularCarousel`) that cross-fades and slow-zooms between three images every 4.5s, layered over hand-drawn SVG monstera/palm leaf illustrations.
- **Services** — three cards (Facial Treatments / Manicures / Spa Treatments) with a background image that cross-fades to a second "active treatment" image on hover, plus a subtle dashed connector line running behind the cards on large screens.
- **Brand banner** — full-bleed image with a scroll-linked parallax offset (Framer Motion `useScroll`/`useTransform`), dark overlay, and the "Beyond Beauty We Craft Confidence" statement.
- **About & Gallery** — asymmetrical 4-quadrant image grid + a "Who We Are" copy panel on the left; a 2-column masonry gallery (CSS columns) with scale + dark-overlay hover on the right.
- **Contact & Footer** — split rounded card: peach info panel (address/phone/email icons + a lightweight inline SVG pastel map) and a white quick-contact form, followed by a slim footer.
- **Motion** — every section's content enters via a scroll-triggered fade-in-up (`Reveal` / `RevealGroup` in `Reveal.jsx`), using Framer Motion's `whileInView` so it only animates once, on scroll into view.

## Notes

- All photography is placeholder Unsplash imagery — swap the `src`/`imgHover` URLs in `Hero.jsx`, `Services.jsx`, `BrandBanner.jsx`, and `AboutGallery.jsx` for your own before launch.
- The map in `ContactFooter.jsx` is a lightweight stylized inline SVG, not a live embed — swap in a Google Maps / Mapbox embed if you need real geolocation.
- Fully responsive, with visible keyboard focus states and `prefers-reduced-motion` respected globally in `index.css`.
