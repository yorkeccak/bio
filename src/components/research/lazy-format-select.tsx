"use client";

import { lazyWhenIdle } from "@/lib/lazy-when-idle";

/** The picker is only needed once the deliverables panel is open. */
export const DeliverableFormatSelect = lazyWhenIdle(
  () =>
    import("./deliverable-format-select").then((m) => ({
      default: m.DeliverableFormatSelect,
    })),
  {
    fallback: (
      <div className="h-8 w-[170px] shrink-0 rounded-md border bg-background" />
    ),
  },
);
