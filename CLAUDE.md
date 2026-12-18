# Notes for working on this site

Geoff Price's résumé and portfolio site. It is built with Astro 5 and deployed to GitHub Pages at https://rgp151-spec.github.io. The repo is **public**.

## Working with the owner

- **Commits:** commit and push only when the owner asks ("commit and push").
- **Visible text:** don't add visible text the owner didn't write, such as blurbs, captions or one-line descriptions. They have removed text like that before.
- **Headshot:** there is no headshot, by choice, for privacy. Don't suggest one.
- **Design:** keep it professional: a navy accent with serif headings. A warm second accent color was tried and rejected.
- **Text width:** article text spans the same width as the charts, with no narrow `ch` limit. Charts stay full size so they are readable.

## Deploy

- `.github/workflows/deploy.yml` builds with GitHub Actions. Pages must be set to **"GitHub Actions"**, not "Deploy from a branch". With the branch setting, Jekyll tries to build the site and fails.
- The workflow sets `SITE_URL` and `BASE_PATH`. Build internal links with `import.meta.env.BASE_URL`. The default `site` in `astro.config.mjs` is `https://rgp151-spec.github.io`, which is used for Open Graph and canonical URLs.

## Where things live

| What | Where |
|---|---|
| Name, tagline, status badge text (`status`), key numbers (`highlights`), certification badges (`badges`), nav | `src/config.ts` |
| Résumé content (About page). Keep in sync with `public/Resume_DataScience.pdf` | `src/data/resume.ts` |
| Article list: order, card blurb, card thumbnail, previous/next links, reading time | `src/data/articles.ts` |
| Article pages | `src/pages/*.md`, using `src/layouts/Markdown.astro` (table of contents, lightbox, previous/next) |
| Name + badges heading | `src/components/NameHeading.astro`, `src/components/CertBadge.astro` |
| All styles, light and dark mode | `src/styles/global.css` |
| Favicons and `og-image.png` | `public/`. Generated with a Python/Pillow script; regenerate if the name or tagline changes |

## Gotchas

- **Article source docs:** the pages were written from Word documents in `src/docs/`, which is **git-ignored** because the docs hold review comments. When a document changes, update the matching `.md` page by hand from the document. Images use relative paths (`../images/x.png`).
- **Badge images:** these must stay in `src/images/badges/`. `CertBadge.astro` globs that folder; globbing `src/images/` would bundle every chart. A badge whose width is more than 2× its height gets the `wide` class. A badge's `key` links it to a certification in `resume.ts` (`badge: "mit"`), so the certification name links to the same URL.
- **Insurance Models thumbnail:** `src/images/insurance-models.png` is cropped from an original the owner supplied, `MLOPS_1_2923c97d12.png`, which had white margins and a stray small image. The original was removed from the repo; it is still in commit `5e84f38` if it's ever needed. Card thumbnails use `object-fit: contain` on white.
- **External links:** links open in a new tab. In Markdown, `rehype-external-links` handles this automatically. In `.astro` files, add `target="_blank" rel="noopener noreferrer"` by hand.
- **Hidden features:** "Try a live model" and the Live Demos nav link are hidden, but the demo code (`src/pages/demos/`, `ModelDemo.astro`, `src/lib/models.ts`, `public/models/`, `training/`) is kept for later.
- **Windows build message:** on Windows, `npm run build` may print `Assertion failed ... async.c` after "Complete!". It's harmless.

## Checking changes

Run `npm run build`, then `npx astro preview --port 4329`, then take headless Edge screenshots:

```
"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --hide-scrollbars --window-size=1280,1500 --screenshot=out.png http://localhost:4329/
```

For dark mode, add `--blink-settings=preferredColorScheme=0`. Check both modes and a narrow width, around 500 px.
