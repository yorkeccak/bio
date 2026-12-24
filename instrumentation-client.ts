import { loadPostHog } from "@/lib/posthog";
import { whenIdle } from "@/lib/when-idle";

// Analytics is not needed to render, so it loads after the page has.
whenIdle(loadPostHog);
