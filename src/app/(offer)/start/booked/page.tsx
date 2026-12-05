import type { Metadata } from "next";
import Link from "next/link";
import { BookedTracker } from "@/components/start/BookedTracker";

export const metadata: Metadata = {
  title: "You're booked",
  robots: { index: false, follow: false },
};

/** Shown after a call is booked in Calendly on /start/time. */
export default function StartBookedPage() {
  return (
    <div id="top" style={{ fontFamily: "Barlow, 'Helvetica Neue', Arial, sans-serif", color: "#14203A", background: "#FFFFFF", fontSize: "17px", lineHeight: "1.5", minHeight: "100%" }}>
    <header style={{ maxWidth: "1120px", margin: "0 auto", boxSizing: "border-box", minHeight: "80px", padding: "16px 24px", display: "flex", gap: "12px", justifyContent: "space-between", alignItems: "center" }}>
    <span style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "26px", lineHeight: "1", letterSpacing: "0.02em" }}>Clicks on Command</span>
    </header>
    <section style={{ maxWidth: "1120px", margin: "0 auto", padding: "36px 24px 76px", display: "flex", flexWrap: "wrap", gap: "44px 56px", alignItems: "center" }}>
    <div style={{ flex: "1.3 1 440px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
    <h1 style={{ margin: "0", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "clamp(44px, 6.4vw, 78px)", lineHeight: "0.95", letterSpacing: "0.005em", textWrap: "balance" }}>You&apos;re booked.</h1>
    <p style={{ margin: "0", fontSize: "clamp(17px, 1.5vw, 19px)", color: "#38445E", maxWidth: "520px", textWrap: "pretty" }}>Your 15-minute call with Josh is on the calendar. A calendar invite and a confirmation email are on the way.</p>
    <div style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "22px", borderTop: "1px dashed #9AA5B8", maxWidth: "520px" }}>
    <h2 style={{ margin: "0", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "22px", lineHeight: "1.05", letterSpacing: "0.02em" }}>Before the call</h2>
    <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "14px", color: "#38445E" }}>
    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
    <span style={{ flex: "none", width: "28px", height: "28px", boxSizing: "border-box", border: "2px solid #14203A", borderRadius: "8px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", lineHeight: "1" }}>1</span>
    <span style={{ paddingTop: "1px" }}>Find the calendar invite in your email and accept it, so it is on your phone.</span>
    </li>
    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
    <span style={{ flex: "none", width: "28px", height: "28px", boxSizing: "border-box", border: "2px solid #14203A", borderRadius: "8px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", lineHeight: "1" }}>2</span>
    <span style={{ paddingTop: "1px" }}>Have what you offer now and what you charge in front of you. That is where the call starts.</span>
    </li>
    <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
    <span style={{ flex: "none", width: "28px", height: "28px", boxSizing: "border-box", border: "2px solid #14203A", borderRadius: "8px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", lineHeight: "1" }}>3</span>
    <span style={{ paddingTop: "1px" }}>Something off, or need a new time? Reply to that email and we will sort it out.</span>
    </li>
    </ol>
    </div>
    <Link href="/" style={{ alignSelf: "flex-start", fontWeight: "600", fontSize: "16px", padding: "12px 0", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Back to the home page</Link>
    </div>
    <div style={{ flex: "1 1 320px", minWidth: "0", display: "flex", justifyContent: "center", paddingTop: "18px" }}>
    <div style={{ position: "relative", width: "min(100%, 420px)", boxSizing: "border-box", background: "#FFFFFF", border: "2px solid #14203A", borderRadius: "10px", boxShadow: "8px 8px 0 rgba(20, 32, 58, 0.12)", color: "#14203A", padding: "24px", display: "flex", flexDirection: "column", gap: "14px", fontVariantNumeric: "tabular-nums" }}>
    <div style={{ display: "flex", flexDirection: "column", gap: "3px", paddingRight: "52px" }}>
    <span style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "26px", lineHeight: "1", letterSpacing: "0.02em" }}>Month 1 statement</span>
    <span style={{ fontSize: "14px", lineHeight: "1.35", color: "#5B6880" }}>From Clicks on Command to your clinic</span>
    </div>
    <div style={{ display: "flex", flexDirection: "column" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "12px 0", borderTop: "1px dashed #9AA5B8" }}>
    <span>Funnel build</span>
    <span style={{ fontWeight: "700" }}>$0</span>
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "12px 0", borderTop: "1px dashed #9AA5B8" }}>
    <span>Ads built and launched</span>
    <span style={{ fontWeight: "700" }}>$0</span>
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "12px 0", borderTop: "1px dashed #9AA5B8" }}>
    <span>Ad spend, up to $1,000</span>
    <span style={{ background: "#2446D8", color: "#FFFFFF", fontWeight: "700", fontSize: "13px", lineHeight: "1.2", padding: "6px 11px", borderRadius: "6px", whiteSpace: "nowrap" }}>Paid by us</span>
    </div>
    </div>
    <div style={{ background: "#E8EDFC", borderRadius: "8px", padding: "16px 18px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "6px 12px" }}>
    <span style={{ fontWeight: "600" }}>Due from you today</span>
    <span style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "48px", lineHeight: "0.9" }}>$0.00</span>
    </div>
    <span style={{ position: "absolute", top: "-18px", right: "-12px", width: "58px", height: "58px", borderRadius: "50%", background: "#2446D8", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 5px #FFFFFF" }}>
    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
    </span>
    </div>
    </div>
    </section>
    <footer style={{ background: "#EEF1F6" }}>
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "22px 24px", display: "flex", flexWrap: "wrap", gap: "8px 20px", justifyContent: "space-between", alignItems: "center", fontSize: "15px", color: "#5B6880" }}>
    <span style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "18px", letterSpacing: "0.02em", color: "#14203A" }}>Clicks on Command</span>
    <Link href="/privacy" style={{ padding: "11px 0" }}>Privacy policy</Link>
    </div>
    </footer>
    <BookedTracker />
    </div>
  );
}
