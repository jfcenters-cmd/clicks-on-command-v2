import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Clicks On Command collects on this site and how it is used.",
  alternates: { canonical: "/privacy" },
};

const condensed = "'Barlow Condensed', 'Arial Narrow', sans-serif";

const h2: React.CSSProperties = {
  margin: "0",
  fontFamily: condensed,
  fontWeight: 700,
  textTransform: "uppercase",
  fontSize: "26px",
  lineHeight: 1.05,
  letterSpacing: "0.02em",
};

const p: React.CSSProperties = { margin: "0", color: "#38445E" };
const list: React.CSSProperties = { margin: "0", paddingLeft: "22px", color: "#38445E", display: "flex", flexDirection: "column", gap: "6px" };

/** Plain-language privacy page for the offer funnel. Wording is Joshua's to approve. */
export default function PrivacyPage() {
  return (
    <div style={{ fontFamily: "Barlow, 'Helvetica Neue', Arial, sans-serif", color: "#14203A", background: "#FFFFFF", fontSize: "17px", lineHeight: 1.5 }}>
      <header style={{ maxWidth: "760px", margin: "0 auto", boxSizing: "border-box", minHeight: "80px", padding: "16px 24px", display: "flex", gap: "12px", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: condensed, fontWeight: 700, textTransform: "uppercase", fontSize: "26px", lineHeight: 1, letterSpacing: "0.02em" }}>Clicks on Command</span>
        <Link href="/" style={{ fontWeight: 600, fontSize: "16px", padding: "12px 0", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Back</Link>
      </header>
      <main style={{ maxWidth: "760px", margin: "0 auto", padding: "28px 24px 80px", display: "flex", flexDirection: "column", gap: "28px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h1 style={{ margin: "0", fontFamily: condensed, fontWeight: 700, textTransform: "uppercase", fontSize: "clamp(40px, 6vw, 60px)", lineHeight: 0.95, letterSpacing: "0.005em" }}>Privacy policy</h1>
          <p style={{ ...p, fontSize: "15px", color: "#5B6880" }}>Last updated December 10, 2026. Clicks On Command, LLC.</p>
        </div>

        <section style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h2 style={h2}>What we collect</h2>
          <p style={p}>When you fill in a form on this site, we collect what you type:</p>
          <ul style={list}>
            <li>Your name</li>
            <li>Your email address</li>
            <li>Your mobile phone number</li>
            <li>Whether you have a body contouring service</li>
            <li>Your clinic name and what you spend on ads a month, on the forms that ask</li>
            <li>Whether you ticked a box agreeing to text messages</li>
          </ul>
          <p style={p}>When you book a call, the scheduling tool also collects the time you pick and anything you add there.</p>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h2 style={h2}>How we use it</h2>
          <p style={p}>We use it to contact you about the call you asked for and about working with us. That can be by email or phone call. We text you only if you ticked a text message box on the form.</p>
          <p style={p}>We may also email you tips and offers for clinic owners. Every one of those emails has an unsubscribe link.</p>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h2 style={h2}>Text messages</h2>
          <p style={p}>We send text messages only to people who ticked a text message box on our form. There are two boxes, and both are optional: one for messages about your call, such as confirmations and reminders, and one for marketing messages, such as offers and tips for clinic owners.</p>
          <p style={p}>Message frequency varies. Message and data rates may apply. Reply STOP to any message to opt out. Reply HELP for help, or email <a href="mailto:hello@clicksoncommand.com">hello@clicksoncommand.com</a>.</p>
          <p style={p}>We do not sell your mobile phone number. No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text message opt-in data and consent are not shared with any third parties.</p>
          <p style={p}>More detail is in our <Link href="/terms">Terms</Link>.</p>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h2 style={h2}>Tools that handle your information</h2>
          <ul style={list}>
            <li>Close, the customer record system where your form answers are stored, and which we use to call, email and text you.</li>
            <li>Kit, the email tool we use to send you emails. It stores your first name and email address.</li>
            <li>Calendly, which runs the booking calendar.</li>
            <li>Meta (Facebook and Instagram), through a tracking pixel and a matching server connection that record page visits, form submissions and booked calls so we can measure our ads. When you send the form or book a call, we also send Meta a scrambled (hashed) copy of your name and email so it can match the visit to an ad. We do not send Meta your phone number.</li>
            <li>Vercel, which hosts this site and counts page visits.</li>
          </ul>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h2 style={h2}>Your choices</h2>
          <p style={p}>To see, correct or delete what we hold about you, or to stop hearing from us, email <a href="mailto:hello@clicksoncommand.com">hello@clicksoncommand.com</a>.</p>
        </section>
      </main>
      <footer style={{ background: "#EEF1F6" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "22px 24px", fontSize: "15px", color: "#5B6880" }}>
          <span style={{ fontFamily: condensed, fontWeight: 700, textTransform: "uppercase", fontSize: "18px", letterSpacing: "0.02em", color: "#14203A" }}>Clicks on Command</span>
          <span style={{ marginLeft: "16px" }}><Link href="/terms">Terms</Link></span>
        </div>
      </footer>
    </div>
  );
}
