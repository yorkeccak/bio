import { ExampleReportScreen } from "@/components/research/example-report-screen";
import { getExample } from "@/lib/example-reports/registry";
import { LIFE_SCIENCES_LENSES } from "@/lib/domains";

export function generateStaticParams() {
  return LIFE_SCIENCES_LENSES.map((domainId) => ({ domainId }));
}

export default async function ExampleReportPage({
  params,
}: {
  params: Promise<{ domainId: string }>;
}) {
  const { domainId } = await params;
  return <ExampleReportScreen example={getExample(domainId)} />;
}
