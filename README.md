# Marcelo Andrade | Portfolio

I built this portfolio to present my software development projects, selected professional work, and examples of systems integration and automation. The site is available in Portuguese and English.

[![Portfolio homepage preview](img/og-portfolio.jpg)](https://marceloandrade.vercel.app/)

**Live website:** [marceloandrade.vercel.app](https://marceloandrade.vercel.app/)

## Features

- Portuguese and English content with matching page language metadata.
- Persistent light and dark theme preference and language selection.
- Responsive project cards and technology icons with keyboard-accessible tooltips.
- Accessible mobile navigation, skip link, and reduced-motion support.
- Local fonts and image assets with responsive image sources.
- SEO metadata, canonical URL, social sharing image, structured profile data, `robots.txt`, and `sitemap.xml`.
- The professional projects are presented separately from my personal projects. This repository contains no client source code.

## Stack

I built the site with HTML, CSS, and JavaScript. Images, icons, and fonts are local. Vercel serves the static files from `dist/`, so the site does not need an application framework or a Node.js server in production.

## Testing and quality tools

| Area          | Technologies                                         |
| ------------- | ---------------------------------------------------- |
| Browser tests | Playwright                                           |
| Static checks | Node.js syntax checks and local-reference validation |
| Formatting    | Prettier                                             |
| CI            | GitHub Actions                                       |

## Technologies featured in the portfolio

These are the technologies shown across my personal projects, professional work, and integration examples. They are not all dependencies of this website:

- Languages: Python, JavaScript, TypeScript, Java, PHP, and SQL.
- Web: HTML5, CSS3, React, Next.js, Tailwind CSS, and Vite.
- Back end and data: Node.js, Express, PostgreSQL, Supabase, MySQL, and Redis.
- Integrations and automation: REST APIs, Webhooks, Telegram Bot API, n8n, Kommo CRM, Email Parsing, Web Forms, Salesbot, WhatsApp Business, FormSubmit, and Web3Forms.
- Testing: Playwright and Pytest.
- Infrastructure and tools: Git, GitHub, GitHub Actions, Docker, Vercel, Postman, VS Code, IntelliJ IDEA, and Figma.

[`portfolio-technologies.md`](portfolio-technologies.md) lists the technology names shared by this site and my GitHub profile.

## Project structure

```text
.
├── .github/workflows/ci.yml  # GitHub Actions checks for pushes and pull requests
├── docs/                     # Publication and privacy inventory
├── img/                      # Portfolio images, local fonts, and attributed icons
├── scripts/                  # Static build, preview server, and validation
├── tests/                    # Playwright browser tests
├── index.html                # Static page structure and metadata
├── main.js                   # Language, theme, navigation, and reveal behavior
├── styles.css                # Layout, themes, responsive styles, and motion
├── theme-init.js             # Theme setup before the stylesheet is rendered
├── robots.txt
├── sitemap.xml
└── vercel.json               # Static output and hosting security headers
```

## Public static output

Vercel runs `npm run build` and serves only the generated `dist/` directory. The build copies the site entry point, local JavaScript and CSS, `robots.txt`, `sitemap.xml`, and `img/` (including required third-party license notices). Repository documentation, tests, scripts, package manifests, and Vercel configuration stay outside the deployed output.

## Run locally

Requirements: Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by the server, normally `http://127.0.0.1:4173/`. The preview server is a small Node.js development utility; the published site remains static HTML, CSS, JavaScript, and assets.

## Run checks and tests

```sh
npm ci
npm run build
npm run validate:output
npx playwright install chromium
npm run check:syntax
npm run format:check
npm run validate
npm test
```

The Playwright suite runs Chromium against the generated static output. It blocks requests to other origins and covers navigation, preferences, keyboard behavior, project and diagram presence, local assets, responsive overflow, reduced motion, the sitemap, configured security headers, and exclusion of repository-only files from the public output.

## Continuous integration

The GitHub Actions workflow runs on every push and pull request. It uses `npm ci` with the committed npm lockfile, checks JavaScript syntax and formatting, validates local references and static configuration, installs Playwright Chromium, and runs the browser suite. The workflow requests only `contents: read` permission.

## Accessibility and SEO

The language switch updates the document `lang`. The browser stores the language and theme preferences locally. The canonical URL is `https://marceloandrade.vercel.app/`. See the features above for keyboard navigation and reduced-motion support.

## Third-party assets

Technology marks and local fonts include their license files and source notes under [`img/stack/`](img/stack/ATTRIBUTION.md) and `img/fonts/`. The font families use the SIL Open Font License. The project does not assign a repository-wide reuse license; no root `LICENSE` file is included.

## Contact

- Email: [marcelo.neto.leite@gmail.com](mailto:marcelo.neto.leite@gmail.com)
- GitHub: [@omarceloandradee](https://github.com/omarceloandradee)
- LinkedIn: [Marcelo Andrade](https://www.linkedin.com/in/marcelo-leite-de-andrade-neto/)

## Publication inventory

The repository is public. I documented the assets and Git history in [`docs/publication-inventory.md`](docs/publication-inventory.md). This includes my photographs, captures of professional projects, and files still accessible in earlier commits.
