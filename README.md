# HAGER Portfolio V2

A midnight-blue portfolio built on the existing Vite, Three.js and GSAP project. The hero and About section use the original photograph from [portfolio/hager.jpg](https://github.com/hakimhager35-svg/portfolio/blob/main/hager.jpg). The file is preserved byte for byte.

## Run locally

Use Node.js 22 or newer and npm.

```bash
npm ci
npm run dev
```

To test the production build, run `npm run build` followed by `npm run preview`.

## Features

- Responsive editorial showcase with actual desktop and mobile captures
- Interactive Three.js architectural H, keyboard controls and a static fallback
- GSAP and ScrollTrigger motion with reduced-motion support
- English and Arabic content, RTL layout and mobile navigation
- Filterable directory of published projects with source links
- Project notes, concept disclosures and locally bundled images
- Original portrait in the hero and About section
- Open Graph metadata, social image and favicon

## Portrait and preview provenance

The portrait comes from the existing public portfolio at `hager.jpg`. Its SHA-256 is `E6F7CB2112459E9D640516FCEBAAE0F173975B9A0B2FBA2C0B5F0398529A94DA`. CSS crops the frame responsively without modifying the photograph. Project previews are browser captures of the linked published sites. The Concept Sites landing page has no usable gallery, so its individual published pages were captured directly.

## GitHub Pages

The included workflow builds and deploys `dist/` on pushes to `main`. In repository Settings → Pages, select GitHub Actions as the source. Review the V2 visually before merging its branch to `main`. The V2 branch does not deploy automatically.

## Verification

A clean npm installation and production build succeeded. Chromium checks covered 360, 390, 768, 1024, 1440 and 1920 pixels, English and Arabic direction, the mobile menu, directory filters, image decoding, WebGL controls and the reduced-motion fallback. LinkedIn may reject automated requests, so the original profile URL is retained for manual confirmation.

The separate master completion report tracks the broader collection and outstanding work.
