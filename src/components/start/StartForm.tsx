"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { storeBookingPrefill } from "@/lib/bookingPrefill";
import { newEventId, trackPixel } from "./pixel";

export const AD_SPEND_OPTIONS = [
  "Not running ads yet",
  "Under $1,000",
  "$1,000 to $2,000",
  "Over $2,000",
] as const;

const labelStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  fontWeight: 600,
  fontSize: "15px",
};

const fieldStyle: React.CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  minHeight: "48px",
  padding: "12px 14px",
  border: "1.5px solid #AEB8CB",
  borderRadius: "8px",
  background: "#FFFFFF",
  color: "#14203A",
  fontSize: "17px",
  fontWeight: 400,
};

const consentStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "flex-start",
  gap: "10px",
  fontSize: "13px",
  lineHeight: 1.45,
  fontWeight: 400,
  color: "#38445E",
  cursor: "pointer",
};

const consentBoxStyle: React.CSSProperties = {
  flex: "0 0 auto",
  width: "20px",
  height: "20px",
  margin: "1px 0 0",
  accentColor: "#2446D8",
};

/** US numbers only: 10 digits, with or without a leading 1. Returns E.164 or null. */
function toUsE164(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  if (digits.length !== 10 || digits[0] === "0" || digits[0] === "1") return null;
  return `+1${digits}`;
}

/** The yes or no question the Facebook lead form asks first. Same words. */
export const SERVICE_QUESTION = "Do you currently have a body contouring service?";

type StartFormProps = {
  /**
   * "full" is the long page's form: name, clinic, email, phone, ad spend.
   * "match" asks what the Facebook lead form asks, in the same order: the yes or no question, then email, full name, phone.
   */
  fields?: "full" | "match";
  /** "card" is the boxed two-column form on the long page. "popup" is one column with no box, for the pop-up. */
  layout?: "card" | "popup";
  /** Text on the send button. */
  submitLabel?: string;
  /** Called once, the first time the visitor types in or changes any field. */
  onStartTyping?: () => void;
  /** Lets the pop-up put the cursor in the first field when it opens. */
  firstFieldRef?: React.Ref<HTMLInputElement>;
};

/** Step 1 of the offer funnel: saves the lead, then sends the visitor to pick a time. */
export function StartForm({
  fields = "full",
  layout = "card",
  submitLabel = "Next: pick a time",
  onStartTyping,
  firstFieldRef,
}: StartFormProps = {}) {
  const router = useRouter();
  const submitting = useRef(false);
  const startedTyping = useRef(false);
  const [name, setName] = useState("");
  const [clinic, setClinic] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [spend, setSpend] = useState<string>(AD_SPEND_OPTIONS[0]);
  const [hasService, setHasService] = useState<"" | "yes" | "no">("");
  const [website, setWebsite] = useState("");
  /** Text message consent. Both start unticked and neither is required. */
  const [smsCare, setSmsCare] = useState(false);
  const [smsPromo, setSmsPromo] = useState(false);
  const match = fields === "match";
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting.current) return;
    setError(null);

    const fullName = name.trim().replace(/\s+/g, " ");
    const clinicName = clinic.trim();
    const cleanEmail = email.trim();
    const e164 = toUsE164(phone);

    if (match && !hasService) return setError("Choose yes or no.");
    if (match) {
      // Same order as the fields on screen: email, full name, phone.
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail))
        return setError("Enter a valid email address.");
      if (!fullName) return setError("Enter your full name.");
    } else {
      if (!fullName) return setError("Enter your name.");
      if (!clinicName) return setError("Enter your clinic name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail))
        return setError("Enter a valid email address.");
    }
    if (!e164) return setError("Enter a valid 10-digit mobile number.");

    const [firstName, ...rest] = fullName.split(" ");
    const lastName = rest.join(" ");

    submitting.current = true;
    setPending(true);
    const eventId = newEventId();
    try {
      const res = await fetch("/api/optin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email: cleanEmail,
          phone: e164,
          phoneCountry: "US",
          ...(match ? { hasService } : { clinicName, adSpend: spend }),
          funnel: "start",
          smsCare,
          smsPromo,
          website,
          eventId,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));

      trackPixel("Lead", eventId);
      storeBookingPrefill({ name: fullName, email: cleanEmail });
      router.push("/start/time");
    } catch {
      setError("That did not go through. Check your details and try again.");
      submitting.current = false;
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      onInput={(e) => {
        if (error) setError(null);
        // The hidden spam-trap field does not count as a person typing.
        if (!startedTyping.current && (e.target as HTMLElement).getAttribute("name") !== "website") {
          startedTyping.current = true;
          onStartTyping?.();
        }
      }}
      noValidate
      style={
        layout === "popup"
          ? { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "12px" }
          : {
              flex: "1.2 1 340px",
              minWidth: "0",
              boxSizing: "border-box",
              background: "#FFFFFF",
              border: "2px solid #14203A",
              borderRadius: "10px",
              boxShadow: "8px 8px 0 rgba(20, 32, 58, 0.12)",
              padding: "24px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
              gap: "16px",
            }
      }
    >
      {match ? (
        <fieldset style={{ border: 0, margin: 0, padding: 0, minWidth: 0 }}>
          <legend style={{ padding: 0, marginBottom: "8px", fontWeight: 600, fontSize: "15px", lineHeight: 1.35 }}>
            {SERVICE_QUESTION}
          </legend>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            {(["yes", "no"] as const).map((answer) => {
              const picked = hasService === answer;
              return (
                <label
                  key={answer}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    boxSizing: "border-box",
                    minHeight: "48px",
                    padding: "10px 14px",
                    border: picked ? "2px solid #2446D8" : "1.5px solid #AEB8CB",
                    borderRadius: "8px",
                    background: picked ? "#EEF2FF" : "#FFFFFF",
                    color: "#14203A",
                    fontSize: "17px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="radio"
                    name="hasService"
                    value={answer}
                    checked={picked}
                    onChange={() => setHasService(answer)}
                    style={{ width: "18px", height: "18px", margin: 0, accentColor: "#2446D8" }}
                  />
                  {answer === "yes" ? "Yes" : "No"}
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}
      {match ? null : (
        <label style={labelStyle}>
          Your name
          <input
            ref={firstFieldRef}
            type="text"
            name="name"
            autoComplete="name"
            required
            maxLength={200}
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={fieldStyle}
          />
        </label>
      )}
      {match ? null : (
        <label style={labelStyle}>
          Clinic name
          <input
            type="text"
            name="clinic"
            autoComplete="organization"
            required
            maxLength={160}
            value={clinic}
            onChange={(e) => setClinic(e.target.value)}
            style={fieldStyle}
          />
        </label>
      )}
      <label style={labelStyle}>
        Email
        <input
          ref={match ? firstFieldRef : undefined}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          required
          maxLength={254}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={fieldStyle}
        />
      </label>
      {match ? (
        <label style={labelStyle}>
          Full name
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            maxLength={200}
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={fieldStyle}
          />
        </label>
      ) : null}
      <label style={labelStyle}>
        {match ? "Phone number" : "Mobile phone"}
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          inputMode="tel"
          required
          maxLength={24}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={fieldStyle}
        />
      </label>
      {match ? null : (
        <label style={{ ...labelStyle, gridColumn: "1 / -1" }}>
          What do you spend on ads a month?
          <select
            name="spend"
            value={spend}
            onChange={(e) => setSpend(e.target.value)}
            style={fieldStyle}
          >
            {AD_SPEND_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      )}
      {/* Honeypot: real visitors never see or fill this. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
      />
      <div style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: "10px" }}>
        <label style={consentStyle}>
          <input
            type="checkbox"
            name="smsCare"
            checked={smsCare}
            onChange={(e) => setSmsCare(e.target.checked)}
            style={consentBoxStyle}
          />
          <span>
            Text me about my call. I agree to get text messages from Clicks On Command, LLC about my
            call request, such as call confirmations and reminders. Message frequency varies. Message
            and data rates may apply. Reply STOP to opt out, HELP for help.
          </span>
        </label>
        <label style={consentStyle}>
          <input
            type="checkbox"
            name="smsPromo"
            checked={smsPromo}
            onChange={(e) => setSmsPromo(e.target.checked)}
            style={consentBoxStyle}
          />
          <span>
            Text me offers. I agree to get marketing text messages from Clicks On Command, LLC, such
            as offers and tips for clinic owners. Message frequency varies. Message and data rates
            may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase.
          </span>
        </label>
        <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.45, color: "#5b6478" }}>
          Both boxes are optional. See our <Link href="/terms">Terms</Link> and{" "}
          <Link href="/privacy">Privacy policy</Link>.
        </p>
      </div>
      {error ? (
        <p
          role="alert"
          style={{ gridColumn: "1 / -1", margin: "0", color: "#B3261E", fontWeight: 600, fontSize: "15px" }}
        >
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        style={{
          gridColumn: "1 / -1",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          boxSizing: "border-box",
          background: "#2446D8",
          color: "#FFFFFF",
          fontWeight: 700,
          border: "0",
          borderRadius: "8px",
          fontSize: "19px",
          lineHeight: 1.2,
          padding: "18px 28px",
          textAlign: "center",
          cursor: pending ? "default" : "pointer",
          opacity: pending ? 0.7 : 1,
        }}
      >
        {pending ? "One moment…" : submitLabel}
      </button>
      <p
        style={{
          margin: 0,
          fontSize: "13px",
          lineHeight: 1.5,
          color: "#5b6478",
          textAlign: "center",
        }}
      >
        We will call or email you about your call and may email you tips for clinic
        owners. Unsubscribe anytime. We only text you if you tick a box above.
      </p>
    </form>
  );
}
