import { track } from "@vercel/analytics";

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

/**
 * Funnel steps that are not standard Meta events: the pop-up form opened, and the visitor started typing.
 * Sent to Meta as a custom event with no parameters (the dataset allows nothing else), and to Vercel Analytics.
 * The pixel script loads after the page is idle, so wait for it for a few seconds before giving up.
 */
export type FunnelStep = "FormOpen" | "FormStart";

const sentSteps = new Set<FunnelStep>();

export function trackFunnelStep(step: FunnelStep): void {
  if (typeof window === "undefined" || sentSteps.has(step)) return;
  sentSteps.add(step);

  try {
    track(step);
  } catch {
    /* analytics must never break the form */
  }

  let tries = 0;
  const send = () => {
    const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
    if (typeof fbq === "function") {
      fbq("trackCustom", step);
      return;
    }
    tries += 1;
    if (tries < 20) window.setTimeout(send, 500);
  };
  send();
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
