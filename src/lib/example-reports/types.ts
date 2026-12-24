export interface ExampleReport {
  domainId: string;
  workflow_slug: string;
  title: string;
  subject: string;
  mode: string;
  estimated_time: string | null;
  output: string;
  sources_count: number;
  pdf_url?: string | null;
  task_id: string | null;
}

export function isExampleReady(e: ExampleReport | null): e is ExampleReport {
  return !!e && typeof e.output === "string" && e.output.length > 0;
}
