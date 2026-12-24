"use client";

import {
  lazy,
  Suspense,
  useState,
  type ComponentProps,
  type ComponentType,
  type ReactNode,
} from "react";
import { whenIdle } from "@/lib/when-idle";

/**
 * Loads a component as its own chunk. The chunk is fetched once the page is
 * idle, so it is normally ready before the interaction that needs it. Pass
 * `preload: false` for UI that few visitors open.
 */
export function lazyWhenIdle<T extends ComponentType<any>>(
  load: () => Promise<{ default: T }>,
  {
    fallback = null,
    preload = true,
  }: { fallback?: ReactNode; preload?: boolean } = {},
) {
  let loaded: T | undefined;
  const loadAndKeep = () =>
    load().then((m) => {
      loaded = m.default;
      return m;
    });
  const Lazy = lazy(loadAndKeep);
  if (preload) {
    whenIdle(() => {
      loadAndKeep().catch(() => {}); // Rendering it reports the error.
    });
  }

  return function LazyWhenIdle(props: ComponentProps<T>) {
    // Fixed per mount: switching component type would remount it.
    const [Component] = useState<ComponentType<any>>(() => loaded ?? Lazy);
    return (
      <Suspense fallback={fallback}>
        <Component {...props} />
      </Suspense>
    );
  };
}

/**
 * Like `lazyWhenIdle`, for dialogs: mounts on first open, then stays mounted so
 * the closing animation and any form state behave as if it were always there.
 */
export function lazyDialog<T extends ComponentType<any>>(
  load: () => Promise<{ default: T }>,
  options?: { preload?: boolean },
) {
  const Dialog = lazyWhenIdle<ComponentType<any>>(load, options);
  return function LazyDialog(props: ComponentProps<T>) {
    const [opened, setOpened] = useState<boolean>(props.open);
    if (props.open && !opened) setOpened(true);
    return opened ? <Dialog {...props} /> : null;
  };
}
