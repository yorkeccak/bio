"use client";

import { useEffect, useState } from "react";
import { MissingKeysNotice } from "@/components/lazy-dialogs";
import type { EnvStatus } from "@/components/missing-keys-notice";

export function MissingKeysDialog() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<EnvStatus | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        // Fetch environment status
        const envRes = await fetch("/api/env-status", { cache: "no-store" });
        if (!envRes.ok) throw new Error("Failed to fetch env status");
        const envData = await envRes.json();

        if (!cancelled) {
          setStatus(envData);

          const missing =
            !envData.valyuKeyPresent ||
            !envData.daytonaKeyPresent ||
            (!envData.openaiKeyPresent && !envData.aiGatewayKeyPresent);

          // Only show dialog if API keys are missing
          if (missing) setOpen(true);
        }
      } catch (e) {
        // ignore
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!status) return null;

  return <MissingKeysNotice status={status} open={open} onOpenChange={setOpen} />;
}
