"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

function ReportLoading() {
  return (
    <div className="flex items-center gap-2 py-12 text-muted-foreground">
      <Loader2 className="h-4 w-4 animate-spin" /> Loading report…
    </div>
  );
}

// Report bodies pull in the markdown/KaTeX renderer and the seeded example
// reports, so views that only open them on demand load them on demand.
export const LazyReportView = dynamic(
  () => import("./report-view").then((m) => m.ReportView),
  { loading: ReportLoading },
);

export const LazyExampleReportView = dynamic(
  () => import("./example-report-view").then((m) => m.ExampleReportView),
  { loading: ReportLoading },
);
