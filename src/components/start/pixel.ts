/** Fire a Meta pixel standard event if the pixel has loaded. Safe to call anywhere on the client. */
export function trackPixel(event: "PageView" | "Lead" | "Schedule"): void {
  if (typeof window === "undefined") return;
  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
  if (typeof fbq === "function") fbq("track", event);
}

/** Set on /start/time when Calendly reports a booking; read once on /start/booked. */
export const BOOKED_FLAG_KEY = "coc_start_booked_v1";
