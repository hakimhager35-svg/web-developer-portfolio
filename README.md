# Hager | Web Developer Portfolio

The original HAGER portfolio, enhanced with a Three.js hero, GSAP and ScrollTrigger motion, bilingual content, and four original project illustrations. The portfolio remains a static site suitable for GitHub Pages.

## Local development

Use Node.js 22 or newer and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. To build and preview the production site, run

```bash
npm run build
npm run preview
```

The build is written to `dist/`. Fonts and artwork are bundled locally. The Three.js scene and GSAP motion load separately from the initial page. The CSS hero remains available when WebGL or the required browser features are unavailable. Reduced motion preferences disable automatic animation. The scene also pauses when it is offscreen or the tab is hidden.

## Project structure

```text
index.html                 Original portfolio content and page structure
src/main.js                Progressive loading
src/language.js            English and Arabic, RTL, mobile navigation
src/scene.js               Three.js scene and controls
src/motion.js              GSAP and ScrollTrigger effects
src/styles.css             Responsive layout and visual identity
src/art/                   Original SVG illustrations and site icon
public/licenses/           Notices for bundled fonts and libraries
.github/workflows/pages.yml  GitHub Pages build and deployment
```

## Deploy to GitHub Pages

1. Commit the project files, including `package-lock.json` and `.github/workflows/pages.yml`, to the repository root on `main`.
2. In the repository settings, open **Pages** and choose **GitHub Actions** as the source.
3. Push to `main` or run **Deploy portfolio to GitHub Pages** from the Actions tab.
4. Open the deployment URL shown in the workflow run.

Vite uses relative asset paths so the build works under a repository URL. If your default branch has a different name, update `branches` in the workflow. The workflow builds and publishes `dist/` automatically. See [GitHub’s custom workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Content and links

Edit the original text and project links in `index.html`. Additional interface translations are in `src/language.js`. The project illustrations are original visual interpretations of the listed projects. The four project URLs and the LinkedIn URL are preserved from the supplied portfolio.

The four GitHub Pages project destinations returned HTTP 200 during preparation. LinkedIn returned status 999 to an automated request, so the profile’s availability could not be confirmed from this environment. Open it in a signed-in browser to confirm the intended profile before publishing.

The site does not require a backend or API keys. Library and font notices are in `public/licenses/`.
