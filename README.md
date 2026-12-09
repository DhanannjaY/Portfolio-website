# Dhananjay Sah portfolio

Personal portfolio built with [Astro](https://astro.build). Every page is rendered to static HTML at build time. The only client JavaScript is smooth scrolling, the theme toggle, the mobile menu and the contact form.

Live: https://www.dhananjaysah.com.np

## Commands

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm install`     | Install dependencies (Node 22.23+)            |
| `npm run dev`     | Dev server at `http://localhost:4321`         |
| `npm run build`   | Type-check, then build the site into `dist/`  |
| `npm run preview` | Serve the built `dist/` locally               |

## Project structure

```
├── public/                 Copied to the site root as-is
│   ├── CNAME, robots.txt, sitemap.xml
│   ├── Resume.pdf
│   └── favicon/            SVG, ICO and PNG icons generated from the monogram
├── src/
│   ├── pages/index.astro   The page: composes the sections
│   ├── layouts/            BaseLayout: <head>, SEO, fonts, theme bootstrap
│   ├── sections/           Hero, Projects, About (with skills), Journey, Contact
│   ├── components/         Header, Footer, Logo, ThemeToggle, ProjectCard, ProjectVisual
│   ├── data/               Content: site info, projects, skills, journey
│   ├── scripts/            Client modules: smooth-scroll, theme, header, contact
│   └── styles/             tokens.css (design tokens) and global.css (base + shared classes)
├── astro.config.mjs
└── .github/workflows/deploy.yml
```

To change content (a project, a skill, a date), edit the file in `src/data/`. Components read from there.

## Design system

Defined in `src/styles/tokens.css`. Light and dark themes swap the same tokens via `html[data-theme]`.

- **Colour:** cream `#F2EDE4`, ink `#0A0A0A`, crimson `#C1121F` (`--accent`), navy `#1B2A4A` (`--navy`, contact panel) and stone `#8C8070`. Solid fills only, no gradients or glows.
- **Type:** Geist and Geist Mono, self-hosted variable fonts (no Google Fonts request).
- **Spacing:** 4px base scale (`--space-*`).
- **Motion:** 150ms ease-out for hover states, one entrance on the hero, Lenis smooth scrolling. All of it is off under `prefers-reduced-motion`.

## Brand

The icon is a "Ds" monogram in Playfair Display Italic: a cream D and crimson s on a navy tile, drawn as SVG paths. `src/components/Logo.astro` draws it inline and `public/favicon/favicon.svg` is the standalone file.

The site has no social preview image or search structured data on purpose.

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub Pages on every push to `main`. In the repository settings, under **Pages → Build and deployment → Source**, choose **GitHub Actions**.

The contact form posts to Web3Forms with the access key in `src/data/site.ts`.
