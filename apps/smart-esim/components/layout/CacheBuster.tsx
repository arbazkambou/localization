"use client";
import { useEffect } from "react";

export function CacheBuster() {
  useEffect(() => {
    // Disable bfcache for entire session
    window.addEventListener("beforeunload", () => {
      window.location.reload(); // Clear on tab close too
    });

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        window.location.reload(); // Reload from bfcache
      }
    };
    window.addEventListener("pageshow", handlePageShow);

    // Clear forward cache on popstate (back/forward)
    const handlePopState = () => window.location.reload();
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  return null;
}
