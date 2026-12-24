"use client";

import dynamic from "next/dynamic";

const Status = dynamic(
  () => import("./local-model-status").then((m) => m.LocalModelStatus),
  { ssr: false },
);

/** Local models exist only in self-hosted mode; elsewhere nothing is loaded. */
export function LocalModelStatus() {
  if (process.env.NEXT_PUBLIC_APP_MODE !== "self-hosted") return null;
  return <Status />;
}
