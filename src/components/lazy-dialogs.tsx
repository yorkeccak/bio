"use client";

import { lazyDialog } from "@/lib/lazy-when-idle";

export const AuthModal = lazyDialog(() =>
  import("@/components/auth/auth-modal").then((m) => ({ default: m.AuthModal })),
);

export const SettingsModal = lazyDialog(
  () =>
    import("@/components/user/settings-modal").then((m) => ({
      default: m.SettingsModal,
    })),
  { preload: false },
);

export const EnterpriseContactModal = lazyDialog(
  () =>
    import("@/components/enterprise/enterprise-contact-modal").then((m) => ({
      default: m.EnterpriseContactModal,
    })),
  { preload: false },
);

export const MissingKeysNotice = lazyDialog(
  () =>
    import("@/components/missing-keys-notice").then((m) => ({
      default: m.MissingKeysNotice,
    })),
  { preload: false },
);
