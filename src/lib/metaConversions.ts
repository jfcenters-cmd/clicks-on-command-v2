import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * Meta Conversions API (server side copy of the pixel's Lead and Schedule events).
 *
 * The browser pixel and this server call send the same event name with the same event ID,
 * so Meta counts one event, not two. Contact details are SHA-256 hashed before they leave
 * this server. Nothing is sent unless META_CAPI_ACCESS_TOKEN is set.
 *
 * Docs: https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api
 */

const GRAPH_URL = "https://graph.facebook.com";
/** Sent as the page address. Meta's core setup drops anything after the domain anyway. */
const EVENT_SOURCE_URL = "https://clicksoncommand.com/";
/** How long a form entry may be followed by a booking and still be matched to the same person. */
const MATCH_COOKIE_MAX_AGE_SECONDS = 3 * 60 * 60;

export const MATCH_COOKIE_NAME = "coc_mc";
export const MATCH_COOKIE_PATH = "/api/meta-event";
export { MATCH_COOKIE_MAX_AGE_SECONDS };

export type MetaEventName = "Lead" | "Schedule";

/** SHA-256 hashes of normalized contact details, in Meta's customer information format. */
export type MetaUserHashes = {
  em?: string;
  ph?: string;
  fn?: string;
  ln?: string;
};

function accessToken(): string {
  return process.env.META_CAPI_ACCESS_TOKEN?.trim() ?? "";
}

function pixelId(): string {
  const id = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";
  return /^\d{5,20}$/.test(id) ? id : "";
}

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

/** A browser-made event ID: letters, digits and dashes only. */
export function isValidEventId(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9-]{8,64}$/.test(value);
}

export function hashUserData(data: {
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
}): MetaUserHashes {
  const out: MetaUserHashes = {};
  const email = data.email?.trim().toLowerCase();
  if (email) out.em = sha256(email);
  const phone = data.phone?.replace(/\D/g, "");
  if (phone) out.ph = sha256(phone);
  const first = data.firstName?.trim().toLowerCase();
  if (first) out.fn = sha256(first);
  const last = data.lastName?.trim().toLowerCase();
  if (last) out.ln = sha256(last);
  return out;
}

function isHash(value: unknown): value is string {
  return typeof value === "string" && /^[a-f0-9]{64}$/.test(value);
}

/**
 * Signed cookie value that carries the hashes from the form step to the booking step.
 * Returns null when the Conversions API is not configured.
 */
export function signMatchCookie(hashes: MetaUserHashes): string | null {
  const token = accessToken();
  if (!token) return null;
  const payload = Buffer.from(
    JSON.stringify({ ...hashes, t: Math.floor(Date.now() / 1000) }),
  ).toString("base64url");
  const sig = createHmac("sha256", token).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

/** Reads a cookie made by signMatchCookie. Null if missing, altered, expired or not configured. */
export function readMatchCookie(value: string | undefined): MetaUserHashes | null {
  const token = accessToken();
  if (!token || !value) return null;
  const dot = value.indexOf(".");
  if (dot < 1) return null;
  const payload = value.slice(0, dot);
  const sig = value.slice(dot + 1);
  const expected = createHmac("sha256", token).update(payload).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const o = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as Record<
      string,
      unknown
    >;
    const t = typeof o.t === "number" ? o.t : 0;
    const age = Math.floor(Date.now() / 1000) - t;
    if (age < 0 || age > MATCH_COOKIE_MAX_AGE_SECONDS) return null;
    const out: MetaUserHashes = {};
    if (isHash(o.em)) out.em = o.em;
    if (isHash(o.ph)) out.ph = o.ph;
    if (isHash(o.fn)) out.fn = o.fn;
    if (isHash(o.ln)) out.ln = o.ln;
    return out;
  } catch {
    return null;
  }
}

/** Pulls one cookie out of a Cookie request header. */
export function readCookie(header: string | null, name: string): string | undefined {
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const eq = part.indexOf("=");
    if (eq < 0) continue;
    if (part.slice(0, eq).trim() === name) return part.slice(eq + 1).trim();
  }
  return undefined;
}

/** What the browser told us about itself, passed on so Meta can match the event. */
export function browserContext(request: Request): {
  ip?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
} {
  const cookieHeader = request.headers.get("cookie");
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const userAgent = request.headers.get("user-agent")?.slice(0, 512);
  const fbp = readCookie(cookieHeader, "_fbp");
  const fbc = readCookie(cookieHeader, "_fbc");
  return {
    ...(ip ? { ip } : {}),
    ...(userAgent ? { userAgent } : {}),
    ...(fbp && /^fb\.[\w.-]{5,200}$/.test(fbp) ? { fbp } : {}),
    ...(fbc && /^fb\.[\w.-]{5,500}$/.test(fbc) ? { fbc } : {}),
  };
}

/** Sends one event to Meta. Never throws: a tracking failure must not break the form. */
export async function sendMetaConversion(event: {
  eventName: MetaEventName;
  eventId: string;
  hashes: MetaUserHashes;
  ip?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
}): Promise<void> {
  const token = accessToken();
  const pixel = pixelId();
  if (!token || !pixel) {
    console.warn(
      "[meta] Conversions API skipped: set META_CAPI_ACCESS_TOKEN (and NEXT_PUBLIC_META_PIXEL_ID) for production.",
    );
    return;
  }

  const userData: Record<string, unknown> = {};
  if (event.hashes.em) userData.em = [event.hashes.em];
  if (event.hashes.ph) userData.ph = [event.hashes.ph];
  if (event.hashes.fn) userData.fn = [event.hashes.fn];
  if (event.hashes.ln) userData.ln = [event.hashes.ln];
  if (event.ip) userData.client_ip_address = event.ip;
  if (event.userAgent) userData.client_user_agent = event.userAgent;
  if (event.fbp) userData.fbp = event.fbp;
  if (event.fbc) userData.fbc = event.fbc;

  const body = new URLSearchParams({
    data: JSON.stringify([
      {
        event_name: event.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: event.eventId,
        action_source: "website",
        event_source_url: EVENT_SOURCE_URL,
        user_data: userData,
      },
    ]),
    access_token: token,
  });
  const testCode = process.env.META_CAPI_TEST_EVENT_CODE?.trim();
  if (testCode) body.set("test_event_code", testCode);

  try {
    const res = await fetch(`${GRAPH_URL}/${pixel}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      // Never hold the form up for long if Meta is slow.
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) {
      const text = (await res.text()).slice(0, 300);
      console.error(`[meta] Conversions API ${event.eventName} failed: ${res.status} ${text}`);
    }
  } catch (err) {
    console.error(
      `[meta] Conversions API ${event.eventName} error: ${err instanceof Error ? err.message : "unknown"}`,
    );
  }
}
