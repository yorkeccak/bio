/** Runs `fn` when the browser is idle after the page has loaded. */
export function whenIdle(fn: () => void) {
  if (typeof window === "undefined") return;
  const schedule = () => {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(fn, { timeout: 4000 });
    } else {
      setTimeout(fn, 200);
    }
  };
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
}
