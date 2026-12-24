/**
 * Seeded example reports — one flagship per lens. These are real, cached
 * Valyu workflow runs captured to static JSON (see scripts/gen-seeds.mjs).
 * They're the trust layer: users see output quality before spending a credit.
 *
 * Holds every report, so import it from server code only. In the browser use
 * `loadExample`, which fetches just the one that is needed.
 */

import pipeline from "./pipeline.json";
import clinical from "./clinical.json";
import regulatory from "./regulatory.json";
import bd from "./bd.json";
import type { ExampleReport } from "./types";

const ALL: ExampleReport[] = [
  pipeline as ExampleReport,
  clinical as ExampleReport,
  regulatory as ExampleReport,
  bd as ExampleReport,
];

const BY_DOMAIN: Record<string, ExampleReport> = Object.fromEntries(
  ALL.map((e) => [e.domainId, e]),
);

/** The example for a lens, or null. "Ready" = has captured output. */
export function getExample(domainId: string): ExampleReport | null {
  return BY_DOMAIN[domainId] ?? null;
}
