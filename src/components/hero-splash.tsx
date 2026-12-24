"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { SPLASH_CLASS, SPLASH_STORAGE_KEY } from "@/lib/first-paint";

const AUTO_DISMISS_MS = 2400;
const MIN_REMAINING_MS = 400;
const EXIT_MS = 800;

/** How long the intro has already been on screen when React takes over. */
function msSinceFirstPaint() {
  const paint = performance.getEntriesByName("first-contentful-paint")[0];
  return paint ? performance.now() - paint.startTime : 0;
}

/**
 * First-land intro. A restrained line-art research campus on the app's own
 * background with the wordmark in the homepage title's typography, fading and
 * blending straight into the app. Shows once per browser (localStorage),
 * respects reduced motion.
 *
 * It is part of the server HTML and hidden by default. The script in
 * lib/first-paint reveals it before the first paint, so it neither waits for
 * JavaScript nor covers a page that is already visible.
 */
export function HeroSplash() {
  const [phase, setPhase] = useState<"shown" | "leaving" | "gone">("shown");
  const dismissedRef = useRef(false);

  // Persist the seen flag and trigger the exit animation. Idempotent.
  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    try {
      window.localStorage.setItem(SPLASH_STORAGE_KEY, "1");
    } catch {
      // localStorage may be unavailable (private mode, blocked); ignore.
    }
    setPhase("leaving");
  }, []);

  // Auto-dismiss timer and global dismiss listeners, active only while shown.
  useEffect(() => {
    if (phase !== "shown") return;
    if (!document.documentElement.classList.contains(SPLASH_CLASS)) {
      setPhase("gone");
      return;
    }

    const timer = window.setTimeout(
      dismiss,
      Math.max(MIN_REMAINING_MS, AUTO_DISMISS_MS - msSinceFirstPaint()),
    );
    window.addEventListener("keydown", dismiss);
    window.addEventListener("pointerdown", dismiss);
    window.addEventListener("wheel", dismiss, { passive: true });
    window.addEventListener("touchmove", dismiss, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("wheel", dismiss);
      window.removeEventListener("touchmove", dismiss);
    };
  }, [phase, dismiss]);

  useEffect(() => {
    if (phase !== "leaving") return;
    const timer = window.setTimeout(() => {
      document.documentElement.classList.remove(SPLASH_CLASS);
      setPhase("gone");
    }, EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div
      role="presentation"
      aria-hidden="true"
      data-leaving={phase === "leaving" || undefined}
      className="hero-splash fixed inset-0 z-[9999] overflow-hidden bg-background"
    >
      {/* Full-bleed line-art campus (its warm-white field matches the app
          background, so the splash blends seamlessly); slow settle-in.
          Inverted in dark mode so it reads light-on-dark. Lazy, so it is not
          downloaded while the intro is hidden. */}
      <div className="splash-in absolute inset-0 [--in-delay:0.15s] [--in-duration:1.4s] [--in-y:16px]">
        <Image
          src="/workflows/skyline-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom dark:invert dark:hue-rotate-180"
        />
      </div>

      {/* Wordmark uses the homepage title's typography. */}
      <div className="absolute inset-x-0 top-[28%] flex flex-col items-center px-6 text-center">
        <div className="splash-in text-5xl sm:text-7xl font-light tracking-tight text-foreground [--in-delay:0.2s] [--in-duration:0.9s] [--in-y:10px]">
          Bio
        </div>
        <p className="splash-in mt-4 text-sm sm:text-base font-light text-muted-foreground [--in-delay:0.4s] [--in-duration:0.9s] [--in-y:10px]">
          Real-time biomedical research with deep, cited analysis
        </p>
      </div>
    </div>
  );
}
