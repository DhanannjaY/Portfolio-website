# Dhananjay Sah · Portfolio

[![Deploy to GitHub Pages](https://github.com/DhanannjaY/Portfolio-website/actions/workflows/deploy.yml/badge.svg)](https://github.com/DhanannjaY/Portfolio-website/actions/workflows/deploy.yml)

The source of [www.dhananjaysah.com.np](https://www.dhananjaysah.com.np), my personal portfolio. I'm a web developer and UI designer in Nepal, studying for a BCA at Tribhuvan University.

The site is a single page built with [Astro](https://astro.build) and rendered to static HTML at build time. It ships a few small client scripts (theme toggle, dock and menu, tabs, scroll-in reveals, contact form) and no framework runtime.

## Contents

- [What's on the page](#whats-on-the-page)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Editing content](#editing-content)
- [Design](#design)
- [Deployment](#deployment)
- [Contact](#contact)

## What's on the page

| Section   | Content                                                                 |
| --------- | ----------------------------------------------------------------------- |
| Hero      | Who I am and what I build, with links to the contact form and résumé    |
| Projects  | Six projects, each linking to its source code on GitHub                 |
| Education | Internship, self-taught web development, BCA degree and first programs  |
| About     | Background and skills grouped by area                                   |
| Contact   | A message form, my email address and links to GitHub and LinkedIn       |

## Tech stack

- **Framework:** Astro 7 (static output), TypeScript in strict mode
- **Styling:** plain CSS with custom properties; no CSS framework
- **Fonts:** Geist, self-hosted through Fontsource (Latin subset only)
- **Contact form:** [Web3Forms](https://web3forms.com)
- **Hosting:** GitHub Pages, deployed by GitHub Actions

## Getting started

Requires **Node.js 22.23.4 or later**.

```bash
git clone https://github.com/DhanannjaY/Portfolio-website.git
cd Portfolio-website
npm install
npm run dev
```

The dev server runs at `http://localhost:4321`.

| Command           | Action                                              |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload                |
| `npm run check`   | Type-check the project with `astro check`           |
| `npm run build`   | Type-check, then build the site into `dist/`        |
| `npm run preview` | Serve the built `dist/` folder locally              |

## Project structure

```text
.
├── .github/workflows/
│   └── deploy.yml          Build and deploy to GitHub Pages on every push to main
├── public/                 Served from the site root as-is
│   ├── favicon/            SVG, ICO and PNG icons, web app manifest
│   ├── CNAME               Custom domain for GitHub Pages
│   ├── Resume.pdf
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/         Header (dock), Footer (contact form), Logo, ThemeToggle, Shot (screenshot frame), Marquee
│   ├── data/               Site content: contact details, projects, skills, education
│   ├── layouts/            BaseLayout: <head>, metadata, fonts, theme set before first paint
│   ├── pages/index.astro   The page, composed from the sections
│   ├── scripts/            Client scripts: theme, header, tabs, reveal, contact form
│   ├── sections/           Hero, Projects, CaseStudy, About
│   └── styles/             tokens.css (design tokens) and global.css (base styles)
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Editing content

All text lives in `src/data/`. The components read from these files, so most updates don't touch any markup.

| File          | What it holds                                                         |
| ------------- | --------------------------------------------------------------------- |
| `site.ts`     | Name, URL, email, social links, navigation, résumé path, form settings |
| `projects.ts` | Each project's name, summary, stack, repository link and preview style |
| `journey.ts`  | Education and work entries, newest first                              |
| `caseStudy.ts`| The internship case study (`CASE_STUDY_COPY`); hidden until filled in |
| `skills.ts`   | Skills, grouped by area                                               |

To replace the résumé, overwrite `public/Resume.pdf` and keep the file name.

## Design

Design tokens live in `src/styles/tokens.css`. The light and dark themes swap the same tokens through `html[data-theme]`. The site follows the visitor's system setting until they choose a theme, and it remembers that choice.

- **Colour:** zinc greys with white cards, light `#FAFAFA` and dark `#09090B`; crimson (`#C1121F` light, `#F0524F` dark) only for buttons, links and focus. The look takes its cues from [Watermelon UI](https://ui.watermelon.sh), rebuilt in plain CSS
- **Type:** Geist for everything, with tight tracking on headings
- **Layout:** a 1120px container, a floating dock for navigation, and rounded cards (24px) on a 12-column grid
- **Spacing:** an 8px scale (`--s-1` to `--s-12`)
- **Motion:** spring-like easing on hovers, tabs and the dock; the hero headline arrives word by word; sections fade in once on scroll; the skills row has a pause button. Scrolling is native. All of it is off when the visitor prefers reduced motion.
- **Project screenshots:** real screens in `public/assets/img` (a 1440px WebP plus a `-720` copy). A missing file shows an "Add screenshot" frame

The logo is a "Dj" monogram in Bodoni Moda Italic, a cream D and a crimson j on a near-black tile. It's drawn as SVG paths, so no font file ships for it. `src/components/Logo.astro` renders it inline and `public/favicon/favicon.svg` is the standalone file.

The site has no social preview image and no structured data, on purpose.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which installs dependencies, builds the site and publishes `dist/` to GitHub Pages.

To set it up on a fork:

1. In the repository settings, open **Pages** and set **Source** to **GitHub Actions**.
2. Change `public/CNAME` and the `site` value in `astro.config.mjs` to your domain, or delete `CNAME` to use the default `github.io` address.
3. Change `url` in `src/data/site.ts` and the addresses in `public/robots.txt` and `public/sitemap.xml` to match.

### Contact form

The form posts to Web3Forms. The access key in `src/data/site.ts` is meant to be public: it only lets the form deliver messages to the inbox it was created for. To receive messages yourself, create a key at [web3forms.com](https://web3forms.com) and replace `form.accessKey`.

## Contact

- Website: [dhananjaysah.com.np](https://www.dhananjaysah.com.np)
- Email: [dhananjay07sah@gmail.com](mailto:dhananjay07sah@gmail.com)
- LinkedIn: [in/dhananjay4s](https://www.linkedin.com/in/dhananjay4s/)
- GitHub: [@DhanannjaY](https://github.com/DhanannjaY)

## Credits

The fonts (Geist and Bodoni Moda) are under the SIL Open Font License 1.1. The content, résumé and logo are © Dhananjay Sah.
