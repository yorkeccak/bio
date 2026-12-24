"use client";

import { useQuery } from "@tanstack/react-query";
import { loadExample } from "@/lib/example-reports/load";
import { ExampleReportView } from "./example-report-view";
import { ReportLoading } from "./report-loading";

/** Fetches the selected example, then renders it. Used by the drawer. */
export function ExampleReportLoader({
  domainId,
  onRun,
}: {
  domainId: string;
  onRun?: (workflowSlug: string) => void;
}) {
  const { data, isPending } = useQuery({
    queryKey: ["example-report", domainId],
    queryFn: () => loadExample(domainId),
    staleTime: Infinity,
  });

  if (isPending) return <ReportLoading />;
  return <ExampleReportView example={data ?? null} onRun={onRun} />;
}
