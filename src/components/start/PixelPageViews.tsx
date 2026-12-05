"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackPixel } from "./pixel";

/**
 * The root layout fires PageView once per full page load. Moving between funnel
 * steps is a client-side navigation, so fire PageView again on each path change.
 */
export function PixelPageViews() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    trackPixel("PageView");
  }, [pathname]);

  return null;
}
