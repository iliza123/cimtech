"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { scrollToHashTarget } from "@/lib/hashTarget";

/** Smooth-scrolls to `#hash` targets on load, client nav, and hashchange. */
export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const run = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      // Defer so layout / sticky header settle after route change.
      window.setTimeout(() => scrollToHashTarget(hash), 80);
    };

    run();
    window.addEventListener("hashchange", run);
    return () => window.removeEventListener("hashchange", run);
  }, [pathname]);

  return null;
}
