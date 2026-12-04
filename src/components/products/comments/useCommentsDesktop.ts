"use client";

import { useSyncExternalStore } from "react";

export function useCommentsDesktop() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia("(min-width: 768px)");
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(min-width: 768px)").matches,
    () => true,
  );
}
