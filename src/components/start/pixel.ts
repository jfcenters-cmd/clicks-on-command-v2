/**
 * Fire a Meta pixel standard event if the pixel has loaded. Safe to call anywhere on the client.
 * Pass the event ID that the server copy (Conversions API) uses, so Meta counts the event once.
 */
export function trackPixel(event: "PageView" | "Lead" | "Schedule", eventId?: string): void {
  if (typeof window === "undefined") return;
  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
  if (typeof fbq !== "function") return;
  if (eventId) fbq("track", event, {}, { eventID: eventId });
  else fbq("track", event);
}

/** One ID per Lead or Schedule, shared by the browser pixel and the server copy. */
export function newEventId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `e${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`;
  }
}

/** Set on /start/time when Calendly reports a booking; read once on /start/booked. */
export const BOOKED_FLAG_KEY = "coc_start_booked_v1";
