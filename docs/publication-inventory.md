# Publication and privacy inventory

This inventory describes what a public clone would contain if the current working tree were committed and pushed. It does not change repository visibility or Git history. Names below identify file paths only; this document does not reproduce image contents or personal metadata.

## Current working tree

### Personal photographs

- `img/foto_marcelo-hero.webp` and its `-240`/`-480` responsive variants: portrait crop used by the home-page hero.
- `img/foto_marcelo.webp` and its `-400`/`-800` responsive variants: photograph used in the About section.

These are personal photographs and are intentionally used by the portfolio. The social card `img/og-portfolio.jpg` is a capture of the portfolio hero and also includes the portrait. The owner has approved retaining and publishing these photographs.

### Personal project and portfolio captures

- `img/novelo-cover.webp`, `img/task-reminder-cover.webp`, and `img/portfolio-cover.webp`.
- Each cover also has `-400` and `-800` WebP responsive variants.

### Professional-site captures

The six supplied captures and their responsive derivatives are displayed as professional work on the portfolio:

- `img/kishima-cover.webp`
- `img/torino-cover.webp`
- `img/adbpro-cover.webp`
- `img/sylvania-cover.webp`
- `img/vieira-costa-cover.webp`
- `img/movimento-das-dunas-cover.webp`

Each has `-400` and `-800` WebP variants. These are screenshots of third-party business websites. Their inclusion does not imply ownership of those brands or source code. The owner has approved retaining and publishing these professional project captures.

### Other current assets and source files

The working tree also includes the static portfolio source (`index.html`, `styles.css`, `main.js`, and `theme-init.js`), a locally created favicon, the social image, technology icon SVGs and their attribution/license files, local WOFF2 fonts and their OFL license texts, test/configuration files, and this documentation. No client repositories or client source files are part of the documented project structure.

## Existing Git history

A public clone would retain the existing source snapshots and these historical image paths even though they are deleted from the current working tree:

- `img/apex_flow.png`
- `img/authentic_salon.png`
- `img/bc_gestao.png`
- `img/foto_perfil.jpg.jpeg`
- `img/task_reminder.png`

In particular, the earlier personal photograph remains retrievable from the existing history. Removing it from historical commits would require rewriting history, which this work does not do.

The existing commit metadata also contains author email addresses that are not GitHub `noreply` aliases. The values are intentionally not repeated here. The owner reviewed and approved preserving the existing Git history and its metadata. No history rewrite is planned.

## Owner review decisions

- The owner approved preserving existing Git history and its metadata, including historical image paths and commit author metadata.
- The owner approved retaining personal photographs and professional project captures in the current working tree.
- The repository remains without a project-wide reuse license. No root `LICENSE` is selected; third-party asset and font licenses remain preserved with their assets.
- The repository-local Git identity uses the GitHub `noreply` alias confirmed by the account owner. The global Git identity is unchanged.
