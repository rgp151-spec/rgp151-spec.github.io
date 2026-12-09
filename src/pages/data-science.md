---
layout: ../layouts/Markdown.astro
title: Data Science
description: Methods, tooling and how I take a model from notebook to production.
---

> Placeholder content. Replace each section with your own approach and examples.

## How I approach a modeling problem

1. Start from the business decision the model will support.
2. Agree on the evaluation metric before training anything (Gini, lift, calibration, loss ratio impact).
3. Build a simple, explainable baseline (usually a GLM), then see whether more complex models beat it by enough to be worth it.
4. Validate out of time, not just out of sample.

## Methods

- **GLMs**: Poisson, Gamma and Tweedie, with offsets and credibility weighting.
- **Gradient boosting**: XGBoost and LightGBM with monotonic constraints.
- **Interpretability**: SHAP, partial dependence, and comparison against GLM relativities.
- **Monitoring**: data drift, calibration drift, and stability checks after deployment.

## Tooling

Python, SQL, scikit-learn, pandas, ONNX for portable models, Git and CI for reproducible training.

## About the live demos on this site

The models on the [Live Demos](../demos/) page run entirely in your browser. They are exported to [ONNX](https://onnx.ai/) and executed with ONNX Runtime Web, so nothing you enter is sent to a server.
