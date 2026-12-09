# Portfolio / Resume Website: Recommendations

## Recommendation: a static site on GitHub Pages, with the models running in the visitor's browser

Because there is no backend, everything can be static files. GitHub Pages hosts them free at `<username>.github.io`. The live demos can still be real models: export them to a portable format and run them in the browser with JavaScript.

---

## 1. Overall approach

| Piece | Choice | Why |
|---|---|---|
| Hosting | **GitHub Pages**, from a repo named `<username>.github.io` | Free, HTTPS, custom domain optional |
| Site framework | **Astro** | Fast static pages, Markdown for content, easy to drop in interactive components for the demos |
| Build/deploy | **GitHub Actions** | Every push rebuilds and redeploys automatically |
| Model inference | **ONNX Runtime Web** | Runs scikit-learn, XGBoost, LightGBM or PyTorch models in the browser |

**Alternative:** if you'd rather write everything in Jupyter notebooks, **Quarto** also publishes to GitHub Pages. It's the more natural tool for a data scientist, but custom interactive UIs are clunkier in it. Astro is the recommended choice.

**Suggested pages:** Home, About / Resume, Insurance Expertise, Data Science, Models (index plus one page per model), Live Demos, Projects (GitHub repos), Contact.

---

## 2. Static pages about you

- Write them as Markdown files. Content stays separate from the layout, so you can update it without touching code.
- **Resume:** add a print stylesheet so the About/Resume page prints cleanly. Also offer a downloadable PDF built from the same content, so recruiters get a consistent document.
- **Insurance + data science pages:** short pieces that show you understand the domain do better than lists of buzzwords. Example topics:
  - Frequency/severity modeling
  - Tweedie GLMs vs. gradient boosting
  - Loss reserving
  - Rating factors and regulatory explainability
  - Fairness constraints in underwriting

  Write one clear piece per topic, each linking to a relevant model page.

---

## 3. Model showcase pages with static metrics

- Have each training notebook write a `metrics.json` file (AUC, Gini, RMSE, lift-chart data, calibration bins, feature importance). Commit it to the site repo.
- Each model page reads its JSON at build time and draws the charts (Plotly or Vega-Lite). The numbers come from the training run, so they can't drift from what you typed.
- Use one template for every model page: **problem → data → approach → metrics → limitations → link to repo**.
- **Data caution:** use public or synthetic data, such as the French motor TPL dataset (freMTPL2) or Kaggle insurance claims data. Never publish models or metrics from employer data.

---

## 4. Connecting to your GitHub account

Two options:

- **Build-time fetch (recommended):** a scheduled GitHub Action (say, daily) calls the GitHub API and saves `repos.json`, and the Projects page renders from that file.
  - Visitors never hit GitHub's rate limits.
  - The page loads instantly.
  - You choose which repos to show with a topic tag like `portfolio`.
- **Live fetch in the browser:** simpler, but unauthenticated API calls are limited to 60 per hour per visitor IP, and the page depends on GitHub responding.

Either way, link each model page to its source repo.

---

## 5. Live model demos without a webservice

### How it works

1. In Python, convert the trained model to ONNX:
   - `skl2onnx` for scikit-learn
   - `onnxmltools` for XGBoost / LightGBM
   - `torch.onnx` for PyTorch
2. Commit the `.onnx` file (usually a few KB to a few MB for tabular models).
3. In the browser, ONNX Runtime Web loads it and scores the inputs.

### Individual submission UI

- A form generated from a small `schema.json` (field names, types, allowed ranges, dropdown values).
- Prefill it with an example record so visitors can click **Predict** straight away.
- Show the prediction plus context, such as a probability bar or how the result compares with the portfolio average.

### JSON batch UI

- A file picker or drag-and-drop zone that reads the file in the browser with `FileReader`.
- Check every record against the same schema and report bad rows clearly, e.g. `row 14: driver_age missing`.
- Score the valid records, show them in a results table, and offer **Download results as JSON/CSV**.
- Provide a downloadable sample JSON file, and cap the batch size (around 10k rows) to keep the browser responsive.

### Caveats

- **Preprocessing must match training.** Put encoding and scaling inside the ONNX pipeline (sklearn `Pipeline` → `skl2onnx`) so the browser doesn't have to reimplement it. Most bugs in this kind of setup come from preprocessing that differs between training and the browser.
- **Pyodide** can run actual Python in the browser if a model won't convert to ONNX. The catch is a 10–30 MB initial download, so treat it as a fallback.
- **Privacy is a selling point:** submitted data never leaves the visitor's machine. Say so on the demo page.
- If you ever need a model that truly requires a server, **Hugging Face Spaces** hosts Gradio/Streamlit apps free and can be embedded or linked. It's still hosted by someone else, so it doesn't strictly meet the no-webservice constraint.

---

## Suggested order of work

1. Create the `<username>.github.io` repo, set up Astro, and add the GitHub Actions deploy.
2. Write the About/Resume and expertise pages.
3. Train one public-data insurance model and export both `metrics.json` and the `.onnx` file.
4. Build its showcase page and its live demo (single-record form plus batch upload).
5. Add the repo-sync Action and the Projects page.
6. Add the second model by reusing the same templates.
