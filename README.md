# Portfolio site

A static portfolio and resume site built with [Astro](https://astro.build) and hosted free on GitHub Pages. The live model demos run in the visitor's browser with [ONNX Runtime Web](https://onnxruntime.ai/), so no server is needed.

See `portfolio-site-recommendations.md` for the reasoning behind this setup.

## Run it locally

```powershell
npm install
npm run dev
```

Then open http://localhost:4321.

## Make it yours

| What | Where |
|---|---|
| Name, title, email, LinkedIn, **GitHub username**, current status, key numbers, certification badges | `src/config.ts` (badge images in `src/images/badges/`) |
| Article order, card blurbs and thumbnails | `src/data/articles.ts` |
| Resume (experience, skills, education) | `src/data/resume.ts` |
| Article pages (written from the Word documents in `src/docs/`) | `src/pages/insurance-models.md`, `src/pages/risk-modeling.md`, `src/pages/data-preparation.md`, `src/pages/feature-engineering.md`; images in `src/images/` |
| Colors and fonts | `src/styles/global.css` |
| Optional resume PDF | put it in `public/`, set `resumePdf` in `src/config.ts` |

The About & Resume page prints as a clean resume (Ctrl+P), and its Download PDF button serves the PDF set in `resumePdf`.

## Models

Each model is a folder in `public/models/<slug>/`:

| File | Written by | Used for |
|---|---|---|
| `card.json` | you | title, description, problem/data/approach/limitations |
| `metrics.json` | training script | a record of test-set performance (not shown on the site) |
| `schema.json` | training script | the demo form and batch validation |
| `model.onnx` | training script | the live demo |
| `sample.json` | training script | the downloadable example batch file |

- **With a live demo:** set `"demo": true` and also provide `schema.json` and `model.onnx`.

### Retrain the example model

```powershell
py -m venv training\.venv
```

```powershell
training\.venv\Scripts\pip install -r training\requirements.txt
```

```powershell
training\.venv\Scripts\python training\train_auto_claims.py
```

The script checks that the ONNX model gives the same predictions as scikit-learn before writing anything. Copy it as a template for your own models: keep all preprocessing inside the scikit-learn `Pipeline` so the ONNX file includes it.

## Projects page

At build time the site fetches your public, non-fork repos from the GitHub API. Only repos tagged with the `portfolio` topic are shown (set `githubTopic` to `""` in `src/config.ts` to show all). The deploy workflow rebuilds daily, so the page stays current.

## Deploy to GitHub Pages

1. Install Git: https://git-scm.com/download/win
2. On GitHub, create a public repo named **`<your-username>.github.io`** (served at `https://<your-username>.github.io/`). Any other name works too, served at `https://<your-username>.github.io/<repo-name>/`.
3. Push this folder:
   ```powershell
   git init -b main
   ```
   ```powershell
   git add .
   ```
   ```powershell
   git commit -m "Initial portfolio site"
   ```
   ```powershell
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   ```
   ```powershell
   git push -u origin main
   ```
4. In the repo on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
5. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`, and once a day.
