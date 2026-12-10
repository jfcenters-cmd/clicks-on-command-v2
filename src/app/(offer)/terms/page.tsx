import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using this site and for text messages from Clicks On Command.",
  alternates: { canonical: "/terms" },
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

/** Plain-language terms page, including the text message terms carriers ask for. Wording is Joshua's to approve. */
export default function TermsPage() {
  return (
    <div style={{ fontFamily: "Barlow, 'Helvetica Neue', Arial, sans-serif", color: "#14203A", background: "#FFFFFF", fontSize: "17px", lineHeight: 1.5 }}>
      <header style={{ maxWidth: "760px", margin: "0 auto", boxSizing: "border-box", minHeight: "80px", padding: "16px 24px", display: "flex", gap: "12px", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: condensed, fontWeight: 700, textTransform: "uppercase", fontSize: "26px", lineHeight: 1, letterSpacing: "0.02em" }}>Clicks on Command</span>
        <Link href="/" style={{ fontWeight: 600, fontSize: "16px", padding: "12px 0", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Back</Link>
      </header>
      <main style={{ maxWidth: "760px", margin: "0 auto", padding: "28px 24px 80px", display: "flex", flexDirection: "column", gap: "28px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h1 style={{ margin: "0", fontFamily: condensed, fontWeight: 700, textTransform: "uppercase", fontSize: "clamp(40px, 6vw, 60px)", lineHeight: 0.95, letterSpacing: "0.005em" }}>Terms</h1>
          <p style={{ ...p, fontSize: "15px", color: "#5B6880" }}>Last updated December 10, 2026. Clicks On Command, LLC.</p>
        </div>

        <section style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h2 style={h2}>Who we are</h2>
          <p style={p}>This site is run by Clicks On Command, LLC, a marketing agency for clinics. By using this site or sending us a form, you agree to these terms.</p>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h2 style={h2}>Using this site</h2>
          <p style={p}>The site tells clinic owners about our services and lets you ask for a call. Asking for a call does not make you a client. Any work we do for you is covered by a separate written agreement.</p>
          <p style={p}>Results shown on this site are real examples and are not typical. Yours depend on your clinic, your offer and your market.</p>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h2 style={h2}>Text message terms</h2>
          <p style={p}>Program name: Clicks On Command call and offer messages.</p>
          <ul style={list}>
            <li>You get text messages from us only if you tick a text message box on our form. Ticking a box is optional and is not a condition of buying anything.</li>
            <li>Call messages: confirmations, reminders and follow-ups about the call you asked for.</li>
            <li>Marketing messages: offers and tips for clinic owners. Sent only if you ticked the marketing box.</li>
            <li>Message frequency varies.</li>
            <li>Message and data rates may apply.</li>
            <li>To stop, reply STOP to any message. You will get one message confirming you are opted out, and no more after that.</li>
            <li>For help, reply HELP or email <a href="mailto:hello@clicksoncommand.com">hello@clicksoncommand.com</a>.</li>
            <li>Mobile carriers are not liable for delayed or undelivered messages.</li>
          </ul>
          <p style={p}>How we handle your mobile number is in our <Link href="/privacy">Privacy policy</Link>.</p>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h2 style={h2}>Contact</h2>
          <p style={p}>Questions about these terms: <a href="mailto:hello@clicksoncommand.com">hello@clicksoncommand.com</a>.</p>
        </section>
      </main>
      <footer style={{ background: "#EEF1F6" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "22px 24px", fontSize: "15px", color: "#5B6880" }}>
          <span style={{ fontFamily: condensed, fontWeight: 700, textTransform: "uppercase", fontSize: "18px", letterSpacing: "0.02em", color: "#14203A" }}>Clicks on Command</span>
          <span style={{ marginLeft: "16px" }}><Link href="/privacy">Privacy policy</Link></span>
        </div>
      </footer>
    </div>
  );
}
