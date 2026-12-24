import type { PostHog } from "posthog-js";

let instance: PostHog | undefined;
let loading = false;
const queue: ((posthog: PostHog) => void)[] = [];

/** Runs `fn` now if PostHog has loaded, otherwise once it does. */
export function withPostHog(fn: (posthog: PostHog) => void) {
  if (instance) fn(instance);
  else if (queue.length < 100) queue.push(fn);
}

export function loadPostHog() {
  if (loading || instance) return;
  loading = true;
  import("posthog-js")
    .then(({ default: posthog }) => {
      posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
        api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
        person_profiles: "identified_only", // Only create profiles for logged-in users
        capture_pageview: true,
        capture_pageleave: true,
        session_recording: {
          maskAllInputs: true, // Mask sensitive inputs
          maskTextSelector: ".sensitive", // Mask elements with this class
        },
        autocapture: false, // Disable to save quota - only track what we need
      });
      instance = posthog;
      for (const fn of queue.splice(0)) fn(posthog);
    })
    .catch(() => {
      loading = false; // Blocked or offline: analytics stays off.
    });
}
