import { NextResponse } from "next/server";
import {
  MATCH_COOKIE_NAME,
  browserContext,
  isValidEventId,
  readCookie,
  readMatchCookie,
  sendMetaConversion,
} from "@/lib/metaConversions";

/**
 * Server copy of the pixel's Schedule event, sent when a call is booked.
 *
 * Only accepted from a browser that sent the call-request form in the last few hours:
 * /api/optin sets a signed cookie, and without it this route does nothing. That keeps
 * outsiders from posting made-up bookings to the pixel.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    if (body.event !== "Schedule" || !isValidEventId(body.eventId)) {
      return NextResponse.json({ error: "Bad request." }, { status: 400 });
    }

    const hashes = readMatchCookie(
      readCookie(request.headers.get("cookie"), MATCH_COOKIE_NAME),
    );
    if (hashes) {
      await sendMetaConversion({
        eventName: "Schedule",
        eventId: body.eventId,
        hashes,
        ...browserContext(request),
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
}
