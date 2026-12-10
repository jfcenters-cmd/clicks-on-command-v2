import { NextResponse } from "next/server";
import {
  syncBeehiivSubscription,
  syncCloseLead,
  syncKitSubscriber,
} from "@/lib/optinDestinations";
import {
  MATCH_COOKIE_MAX_AGE_SECONDS,
  MATCH_COOKIE_NAME,
  MATCH_COOKIE_PATH,
  browserContext,
  hashUserData,
  isValidEventId,
  sendMetaConversion,
  signMatchCookie,
} from "@/lib/metaConversions";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Loose E.164: +country + national digits, 10–17 chars total digits after + typical */
function isPlausibleE164(phone: string): boolean {
  return /^\+[1-9]\d{9,14}$/.test(phone.trim());
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const honeypot =
      typeof body.website === "string" ? body.website.trim() : "";
    if (honeypot.length > 0) {
      return NextResponse.json({ ok: true });
    }

    const firstName =
      typeof body.firstName === "string" ? body.firstName.trim() : "";
    const lastName =
      typeof body.lastName === "string" ? body.lastName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone =
      typeof body.phone === "string" ? body.phone.trim().replace(/\s/g, "") : "";
    const phoneCountry =
      typeof body.phoneCountry === "string" ? body.phoneCountry.trim() : "";
    /** Offer funnel (/start) only: extra qualifying answers. */
    const funnel = body.funnel === "start" ? "start" : "";
    const clinicName =
      typeof body.clinicName === "string"
        ? body.clinicName.trim().slice(0, 160)
        : "";
    const adSpend =
      typeof body.adSpend === "string" ? body.adSpend.trim().slice(0, 60) : "";
    /** Offer pop-up: the yes or no answer to "Do you currently have a body contouring service?" */
    const hasService =
      body.hasService === "yes" || body.hasService === "no" ? body.hasService : "";
    /** Text message consent boxes on the offer form. Only a real `true` counts as a yes. */
    const smsCare = body.smsCare === true;
    const smsPromo = body.smsPromo === true;
    /** Same ID the browser pixel sends with its Lead event, so Meta counts the lead once. */
    const eventId = isValidEventId(body.eventId) ? body.eventId : "";

    if (
      firstName.length < 1 ||
      firstName.length > 120 ||
      lastName.length > 120 ||
      !isValidEmail(email) ||
      email.length > 254 ||
      !isPlausibleE164(phone) ||
      phone.length > 20
    ) {
      return NextResponse.json(
        { error: "Invalid name, email, or phone." },
        { status: 400 },
      );
    }

    const webhook = process.env.OPTIN_WEBHOOK_URL?.trim();

    const payload = {
      firstName,
      ...(lastName ? { lastName } : {}),
      email,
      phone,
      ...(phoneCountry ? { phoneCountry } : {}),
      ...(clinicName ? { clinicName } : {}),
      ...(adSpend ? { adSpend } : {}),
      ...(hasService ? { hasService } : {}),
      ...(funnel === "start" ? { smsCare, smsPromo } : {}),
      source: funnel === "start" ? "clicks-on-command-start" : "clicks-on-command",
      submittedAt: new Date().toISOString(),
    };

    await Promise.allSettled([
      webhook
        ? fetch(webhook, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : Promise.resolve(),
      syncCloseLead({
        firstName,
        ...(lastName ? { lastName } : {}),
        email,
        phone,
        ...(phoneCountry ? { phoneCountry } : {}),
        ...(clinicName ? { clinicName } : {}),
        ...(adSpend ? { adSpend } : {}),
        ...(hasService ? { hasService } : {}),
        ...(funnel ? { funnel, smsCare, smsPromo } : {}),
      }),
      // A call request is not a newsletter signup: the offer funnel skips Beehiiv.
      funnel === "start"
        ? Promise.resolve()
        : syncBeehiivSubscription({ firstName, email }),
      // Kit is the email list for every opt-in, the offer funnel included.
      syncKitSubscriber({ firstName, email, ...(funnel ? { funnel } : {}) }),
    ]);

    const response = NextResponse.json({ ok: true });

    // Offer funnel only: server copy of the pixel's Lead event (Meta Conversions API).
    if (funnel === "start" && eventId) {
      // The phone number is left out on purpose: the privacy policy says mobile numbers are not
      // shared with third parties. Meta matches on the hashed email and name.
      const hashes = hashUserData({ email, firstName, lastName });
      await sendMetaConversion({
        eventName: "Lead",
        eventId,
        hashes,
        ...browserContext(request),
      });
      // Lets the booking step send its Schedule event for the same person. Hashes only.
      const match = signMatchCookie(hashes);
      if (match) {
        response.cookies.set(MATCH_COOKIE_NAME, match, {
          httpOnly: true,
          secure: true,
          sameSite: "lax",
          path: MATCH_COOKIE_PATH,
          maxAge: MATCH_COOKIE_MAX_AGE_SECONDS,
        });
      }
    }

    return response;
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
}
