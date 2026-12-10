# Dhananjay Sah portfolio

Personal portfolio built with [Astro](https://astro.build). Every page is rendered to static HTML at build time. The only client JavaScript is the theme toggle, the mobile menu and the contact form.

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
│   ├── sections/           Hero, Projects, Journey (education and work), About (with skills)
│   ├── components/         Header, Footer (contact form and links), Logo, ThemeToggle, ProjectVisual
│   ├── data/               Content: site info, projects, skills, journey
│   ├── scripts/            Client modules: theme, header, contact
│   └── styles/             tokens.css (design tokens) and global.css (base + shared classes)
├── astro.config.mjs
└── .github/workflows/deploy.yml
```

To change content (a project, a skill, a date), edit the file in `src/data/`. Components read from there.

## Design system

Defined in `src/styles/tokens.css`. Light and dark themes swap the same tokens via `html[data-theme]`.

- **Colour:** cream `#F2EDE4`, ink `#0A0A0A`, crimson `#C1121F` (`--accent`), navy `#1B2A4A` (project previews) and stone `#8C8070`. Solid fills only, no gradients or glows.
- **Type:** Playfair Display for headings, Geist for body and UI. Latin-only variable fonts, self-hosted (no Google Fonts request).
- **Layout:** 12-column grid (`.grid`) inside a 1280px `.wrap`. The hero fills the first screen; the projects sit on one dark band.
- **Spacing:** scale of 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (`--s-1` to `--s-10`).
- **Motion:** 150ms hover, 90ms press, one entrance on the hero, native scrolling (no scroll library, no blurred header). Off under `prefers-reduced-motion`.

## Brand

The icon is a "Dj" monogram in Bodoni Moda Italic (SIL Open Font License): a cream D and crimson j on a near-black tile, drawn as SVG paths, so no font file ships for it. `src/components/Logo.astro` draws it inline and `public/favicon/favicon.svg` is the standalone file.

The site has no social preview image or search structured data on purpose.

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub Pages on every push to `main`. In the repository settings, under **Pages → Build and deployment → Source**, choose **GitHub Actions**.

The contact form posts to Web3Forms with the access key in `src/data/site.ts`.
