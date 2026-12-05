"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { readBookingPrefill } from "@/lib/bookingPrefill";
import { BOOKED_FLAG_KEY } from "./pixel";

const CALENDLY_START_URL =
  process.env.NEXT_PUBLIC_CALENDLY_START_URL?.trim() ||
  "https://calendly.com/clicksoncommand/15";

function buildSrc(host: string): string {
  const params = new URLSearchParams({
    hide_gdpr_banner: "1",
    background_color: "ffffff",
    text_color: "14203a",
    primary_color: "2446d8",
    embed_type: "Inline",
    embed_domain: host,
  });
  const prefill = readBookingPrefill();
  if (prefill?.name) params.set("name", prefill.name);
  if (prefill?.email) params.set("email", prefill.email);
  const joiner = CALENDLY_START_URL.includes("?") ? "&" : "?";
  return `${CALENDLY_START_URL}${joiner}${params.toString()}`;
}

function subscribeNever(): () => void {
  return () => {};
}

/** Calendly inline embed for the 15-minute call, in the offer funnel's colors. */
export function StartCalendly() {
  const router = useRouter();
  // Null on the server and during hydration; the real host on the client. Built there so
  // embed_domain matches the real host and the form's name and email carry over.
  const host = useSyncExternalStore(
    subscribeNever,
    () => window.location.host,
    () => null,
  );
  const src = useMemo(() => (host ? buildSrc(host) : null), [host]);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== "https://calendly.com") return;
      const data = e.data as { event?: unknown } | null;
      if (!data || data.event !== "calendly.event_scheduled") return;
      try {
        sessionStorage.setItem(BOOKED_FLAG_KEY, "1");
      } catch {
        /* private mode: the booked page still shows, the pixel event is skipped */
      }
      router.push("/start/booked");
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [router]);

  return (
    <div
      style={{
        background: "#FFFFFF",
        border: "2px solid #14203A",
        borderRadius: "10px",
        boxShadow: "8px 8px 0 rgba(20, 32, 58, 0.12)",
        overflow: "hidden",
        minHeight: "720px",
      }}
    >
      {src ? (
        <iframe
          src={src}
          title="Pick a time for your 15-minute call"
          style={{ display: "block", width: "100%", height: "1040px", border: "0" }}
        />
      ) : (
        <p style={{ margin: "0", padding: "24px", color: "#5B6880" }}>
          Loading the calendar…
        </p>
      )}
    </div>
  );
}
