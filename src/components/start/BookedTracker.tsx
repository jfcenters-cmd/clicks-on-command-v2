"use client";

import { useEffect } from "react";
import { BOOKED_FLAG_KEY, trackPixel } from "./pixel";

/**
 * Fires Meta's Schedule event once, and only when the visitor arrived here from a
 * real Calendly booking on /start/time. Opening this page directly fires nothing.
 */
export function BookedTracker() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(BOOKED_FLAG_KEY) !== "1") return;
      sessionStorage.removeItem(BOOKED_FLAG_KEY);
    } catch {
      return;
    }
    trackPixel("Schedule");
  }, []);

  return null;
}
