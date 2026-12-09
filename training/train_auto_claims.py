"""Train the example "auto claim probability" model and export it for the site.

Writes to public/models/auto-claim-probability/:
    model.onnx    the full sklearn pipeline (encoding + model) as ONNX
    metrics.json  headline metrics, lift by decile, feature importance
    schema.json   input fields for the live demo form and batch validation
    sample.json   an example batch file for visitors to download

The data is SYNTHETIC (generated below), so it is safe to publish. Swap in a
public dataset such as freMTPL2 for a more realistic showcase.

Run from the repo root:
    py -m venv training/.venv
    training/.venv/Scripts/pip install -r training/requirements.txt
    training/.venv/Scripts/python training/train_auto_claims.py
"""
from __future__ import annotations

import json
from datetime import date
from pathlib import Path

import numpy as np
import onnxruntime as rt
import pandas as pd
from skl2onnx import to_onnx
from skl2onnx.common.data_types import FloatTensorType, StringTensorType
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.inspection import permutation_importance
from sklearn.metrics import brier_score_loss, log_loss, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder

SLUG = "auto-claim-probability"
OUT = Path(__file__).resolve().parent.parent / "public" / "models" / SLUG
SEED = 42

NUMERIC = {
    # name: (label, min, max, step, default, help)
    "driver_age": ("Driver age", 18, 90, 1, 35, "Years"),
    "vehicle_age": ("Vehicle age", 0, 30, 1, 5, "Years since manufacture"),
    "annual_mileage": ("Annual mileage", 1000, 50000, 500, 12000, "Miles per year"),
    "prior_claims": ("Prior claims (3 yrs)", 0, 5, 1, 0, "At-fault claims in the last 3 years"),
}
CATEGORICAL = {
    "region": ("Region", ["Urban", "Suburban", "Rural"], "Suburban"),
    "vehicle_type": ("Vehicle type", ["Sedan", "SUV", "Truck", "Sports"], "Sedan"),
}
FEATURES = list(NUMERIC) + list(CATEGORICAL)


def make_data(n: int, rng: np.random.Generator) -> pd.DataFrame:
    df = pd.DataFrame({
        "driver_age": rng.integers(18, 91, n),
        "vehicle_age": rng.integers(0, 31, n),
        "annual_mileage": rng.gamma(4, 3000, n).clip(1000, 50000).round(-2),
        "prior_claims": rng.choice([0, 1, 2, 3, 4, 5], n, p=[0.72, 0.18, 0.06, 0.02, 0.01, 0.01]),
        "region": rng.choice(["Urban", "Suburban", "Rural"], n, p=[0.35, 0.45, 0.20]),
        "vehicle_type": rng.choice(["Sedan", "SUV", "Truck", "Sports"], n, p=[0.45, 0.30, 0.17, 0.08]),
    })
    # Known risk structure: young and elderly drivers, high mileage, prior
    # claims, urban driving and sports cars all raise claim probability.
    logit = (
        -2.6
        + 0.9 * np.exp(-(df.driver_age - 18) / 8)
        + 0.015 * np.clip(df.driver_age - 70, 0, None)
        + 0.35 * np.log(df.annual_mileage / 12000)
        + 0.45 * df.prior_claims
        + 0.012 * df.vehicle_age
        + df.region.map({"Urban": 0.35, "Suburban": 0.0, "Rural": -0.25})
        + df.vehicle_type.map({"Sedan": 0.0, "SUV": 0.05, "Truck": 0.1, "Sports": 0.55})
    )
    df["claim"] = rng.random(n) < 1 / (1 + np.exp(-logit))
    return df


def main() -> None:
    rng = np.random.default_rng(SEED)
    df = make_data(60_000, rng)
    X, y = df[FEATURES], df["claim"].astype(int)
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=SEED, stratify=y)

    # Encoding lives inside the pipeline, so the ONNX file does it too and the
    # browser only passes raw values.
    pre = ColumnTransformer([
        ("cat", OneHotEncoder(handle_unknown="ignore"), list(CATEGORICAL)),
        ("num", "passthrough", list(NUMERIC)),
    ])
    model = Pipeline([
        ("pre", pre),
        ("gbm", GradientBoostingClassifier(n_estimators=200, max_depth=3, learning_rate=0.05, subsample=0.8, random_state=SEED)),
    ])
    model.fit(X_train, y_train)

    p_test = model.predict_proba(X_test)[:, 1]
    auc = roc_auc_score(y_test, p_test)

    # Lift by decile of predicted risk.
    deciles = pd.qcut(pd.Series(p_test).rank(method="first"), 10, labels=False) + 1
    lift = (
        pd.DataFrame({"decile": deciles, "actual": y_test.to_numpy(), "predicted": p_test})
        .groupby("decile").mean().reset_index()
    )

    imp = permutation_importance(model, X_test, y_test, scoring="roc_auc", n_repeats=5, random_state=SEED)
    importance = sorted(
        ({"feature": NUMERIC.get(f, CATEGORICAL.get(f))[0], "importance": float(max(m, 0.0))}
         for f, m in zip(FEATURES, imp.importances_mean)),
        key=lambda d: -d["importance"],
    )

    # ---- export ONNX: one named input per feature ----
    initial_types = [(f, FloatTensorType([None, 1])) for f in NUMERIC] + \
                    [(f, StringTensorType([None, 1])) for f in CATEGORICAL]
    onx = to_onnx(model, initial_types=initial_types,
                  options={GradientBoostingClassifier: {"zipmap": False}}, target_opset=17)
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "model.onnx").write_bytes(onx.SerializeToString())

    # ---- check ONNX output matches sklearn ----
    sess = rt.InferenceSession(onx.SerializeToString(), providers=["CPUExecutionProvider"])
    feeds = {f: X_test[[f]].to_numpy().astype(np.float32) for f in NUMERIC}
    feeds.update({f: X_test[[f]].to_numpy().astype(str) for f in CATEGORICAL})
    p_onnx = sess.run(["probabilities"], feeds)[0][:, 1]
    max_diff = float(np.abs(p_onnx - p_test).max())
    assert max_diff < 1e-4, f"ONNX and sklearn disagree (max diff {max_diff})"

    base_rate = float(y_train.mean())
    metrics = {
        "headline": [
            {"label": "AUC", "value": auc, "format": "num", "note": "Area under the ROC curve"},
            {"label": "Gini", "value": 2 * auc - 1, "format": "num", "note": "2 × AUC − 1, common in insurance"},
            {"label": "Brier score", "value": brier_score_loss(y_test, p_test), "format": "num", "note": "Lower is better"},
            {"label": "Log loss", "value": log_loss(y_test, p_test), "format": "num", "note": "Lower is better"},
            {"label": "Test claim rate", "value": float(y_test.mean()), "format": "pct"},
            {"label": "Top-decile lift", "value": float(lift.actual.iloc[-1] / y_test.mean()), "format": "num",
             "note": "Claim rate in the riskiest 10% ÷ overall claim rate"},
        ],
        "lift": [{"decile": int(r.decile), "actual": float(r.actual), "predicted": float(r.predicted)} for r in lift.itertuples()],
        "lift_label": "Claim rate",
        "feature_importance": importance,
        "trained_at": date.today().isoformat(),
        "n_train": int(len(X_train)),
        "n_test": int(len(X_test)),
    }
    (OUT / "metrics.json").write_text(json.dumps(metrics, indent=2))

    schema = {
        "features": [
            {"name": f, "label": lab, "type": "number", "min": lo, "max": hi, "step": st, "default": d, "help": h}
            for f, (lab, lo, hi, st, d, h) in NUMERIC.items()
        ] + [
            {"name": f, "label": lab, "type": "category", "options": opts, "default": d}
            for f, (lab, opts, d) in CATEGORICAL.items()
        ],
        "output": {"label": "Probability of a claim in the next policy year", "kind": "probability",
                   "output_name": "probabilities", "class_index": 1, "base_rate": base_rate},
        "max_batch": 10000,
    }
    (OUT / "schema.json").write_text(json.dumps(schema, indent=2))

    sample = X_test.head(25).copy()
    for f in NUMERIC:
        sample[f] = sample[f].astype(int)
    (OUT / "sample.json").write_text(json.dumps(sample.to_dict(orient="records"), indent=2))

    print(f"AUC {auc:.3f} | Gini {2 * auc - 1:.3f} | base rate {base_rate:.3f} | ONNX max diff {max_diff:.2e}")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
