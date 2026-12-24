import type { ExampleReport } from "./types";

const LOADERS: Record<string, () => Promise<{ default: ExampleReport }>> = {
  pipeline: () => import("./pipeline.json"),
  clinical: () => import("./clinical.json"),
  regulatory: () => import("./regulatory.json"),
  bd: () => import("./bd.json"),
};

/** Loads one example report on demand; null for an unknown lens. */
export async function loadExample(
  domainId: string,
): Promise<ExampleReport | null> {
  const load = LOADERS[domainId];
  return load ? (await load()).default : null;
}
