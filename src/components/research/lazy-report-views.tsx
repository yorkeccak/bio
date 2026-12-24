"use client";

import dynamic from "next/dynamic";
import { ReportLoading } from "./report-loading";

// Report bodies pull in the markdown/KaTeX renderer and the seeded example
// reports, so views that only open them on demand load them on demand.
export const LazyReportView = dynamic(
  () => import("./report-view").then((m) => m.ReportView),
  { loading: ReportLoading },
);

export const LazyExampleReportView = dynamic(
  () => import("./example-report-loader").then((m) => m.ExampleReportLoader),
  { loading: ReportLoading },
);
