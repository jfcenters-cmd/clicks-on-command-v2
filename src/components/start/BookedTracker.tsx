"use client";

import { useEffect } from "react";
import { BOOKED_FLAG_KEY, newEventId, trackPixel } from "./pixel";

/**
 * Fires Meta's Schedule event once, and only when the visitor arrived here from a
 * real Calendly booking on /start/time. Opening this page directly fires nothing.
 * The same event goes to Meta twice with one ID: from the browser pixel, and from our
 * server (/api/meta-event) in case the browser blocks the pixel.
 */
export function BookedTracker() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(BOOKED_FLAG_KEY) !== "1") return;
      sessionStorage.removeItem(BOOKED_FLAG_KEY);
    } catch {
      return;
    }
    const eventId = newEventId();
    trackPixel("Schedule", eventId);
    void fetch("/api/meta-event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "Schedule", eventId }),
      keepalive: true,
    }).catch(() => {});
  }, []);

  return null;
}
