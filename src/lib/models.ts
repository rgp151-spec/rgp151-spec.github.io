// Reads model folders from public/models/<slug>/ at build time.
//
// Each model folder holds:
//   card.json     hand-written description (title, summary, problem, ...)
//   metrics.json  written by the training script (headline metrics, charts)
//   schema.json   input fields for the live demo (only if card.demo is true)
//   model.onnx    the exported model (only if card.demo is true)
//   sample.json   example batch file (only if card.demo is true)
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(process.cwd(), "public", "models");

export interface ModelCard {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  problem: string;
  data: string;
  approach: string;
  limitations: string[];
  repo?: string;
  demo: boolean;
  order?: number;
}

export interface Metrics {
  headline: { label: string; value: number; format?: "pct" | "num" | "int"; note?: string }[];
  feature_importance?: { feature: string; importance: number }[];
  lift?: { decile: number; actual: number; predicted: number }[];
  lift_label?: string;
  trained_at?: string;
  n_train?: number;
  n_test?: number;
}

export interface SchemaField {
  name: string;
  label: string;
  type: "number" | "category";
  min?: number;
  max?: number;
  step?: number;
  default: number | string;
  options?: string[];
  help?: string;
}

export interface Schema {
  features: SchemaField[];
  output: { label: string; kind: "probability" | "value"; output_name: string; class_index?: number };
  max_batch?: number;
}

function readJson<T>(path: string): T | undefined {
  return existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")) as T) : undefined;
}

export function listModels(): ModelCard[] {
  if (!existsSync(ROOT)) return [];
  return readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(ROOT, d.name, "card.json")))
    .map((d) => ({ ...readJson<Omit<ModelCard, "slug">>(join(ROOT, d.name, "card.json"))!, slug: d.name }))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title));
}

export function getMetrics(slug: string): Metrics | undefined {
  return readJson<Metrics>(join(ROOT, slug, "metrics.json"));
}

export function getSchema(slug: string): Schema | undefined {
  return readJson<Schema>(join(ROOT, slug, "schema.json"));
}

export function hasOnnx(slug: string): boolean {
  return existsSync(join(ROOT, slug, "model.onnx"));
}

export function formatMetric(value: number, format: "pct" | "num" | "int" = "num"): string {
  if (format === "pct") return `${(value * 100).toFixed(1)}%`;
  if (format === "int") return Math.round(value).toLocaleString("en-US");
  return value.toFixed(3);
}
