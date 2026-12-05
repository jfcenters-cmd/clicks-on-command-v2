import type { Metadata } from "next";
import Link from "next/link";
import { StartCalendly } from "@/components/start/StartCalendly";

export const metadata: Metadata = {
  title: "Pick a time",
  robots: { index: false, follow: false },
};

/** Step 2 of the offer funnel: the visitor picks a call time in Calendly. */
export default function StartTimePage() {
  return (
    <div id="top" style={{ fontFamily: "Barlow, 'Helvetica Neue', Arial, sans-serif", color: "#14203A", background: "#FFFFFF", fontSize: "17px", lineHeight: "1.5", minHeight: "100%" }}>
    <header style={{ maxWidth: "1120px", margin: "0 auto", boxSizing: "border-box", minHeight: "80px", padding: "16px 24px", display: "flex", gap: "12px", justifyContent: "space-between", alignItems: "center" }}>
    <span style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "26px", lineHeight: "1", letterSpacing: "0.02em" }}>Clicks on Command</span>
    <Link href="/start#book" style={{ fontWeight: "600", fontSize: "16px", padding: "12px 0", minHeight: "44px", boxSizing: "border-box", display: "inline-flex", alignItems: "center" }}>Back</Link>
    </header>
    <section style={{ maxWidth: "1120px", margin: "0 auto", padding: "28px 24px 72px", display: "flex", flexDirection: "column", gap: "28px" }}>
    <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px" }}>
    <p style={{ margin: "0", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "600", fontSize: "clamp(15px, 4.3vw, 20px)", lineHeight: "1.15", textTransform: "uppercase", letterSpacing: "0.06em", textWrap: "balance", color: "#2446D8" }}>Step 2 of 2</p>
    <h1 style={{ margin: "0", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "clamp(38px, 5vw, 60px)", lineHeight: "0.98", textWrap: "balance" }}>You&apos;re in. Pick a time for your{" "}<span style={{ whiteSpace: "nowrap" }}>15-minute</span>{" "}call.</h1>
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 40px", alignItems: "flex-start" }}>
    <div style={{ flex: "2.4 1 460px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
    <StartCalendly />
    </div>
    <div style={{ flex: "1 1 250px", minWidth: "0", boxSizing: "border-box", background: "#EEF1F6", borderRadius: "10px", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
    <h2 style={{ margin: "0", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "22px", lineHeight: "1.05", letterSpacing: "0.02em" }}>What we cover in 15 minutes</h2>
    <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "12px", color: "#38445E" }}>
    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" style={{ flex: "none", marginTop: "2px" }}><circle cx="11" cy="11" r="11" fill="#2446D8" /><path d="M6.5 11.5l3 3 6-6.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg><span>Your clinic and what you offer now.</span></li>
    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" style={{ flex: "none", marginTop: "2px" }}><circle cx="11" cy="11" r="11" fill="#2446D8" /><path d="M6.5 11.5l3 3 6-6.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg><span>The two ways to work with us.</span></li>
    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" style={{ flex: "none", marginTop: "2px" }}><circle cx="11" cy="11" r="11" fill="#2446D8" /><path d="M6.5 11.5l3 3 6-6.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg><span>What we build first, before you pay anything.</span></li>
    </ul>
    </div>
    </div>
    </section>
    <footer style={{ background: "#EEF1F6" }}>
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "22px 24px", display: "flex", flexWrap: "wrap", gap: "8px 20px", justifyContent: "space-between", alignItems: "center", fontSize: "15px", color: "#5B6880" }}>
    <span style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "18px", letterSpacing: "0.02em", color: "#14203A" }}>Clicks on Command</span>
    <Link href="/privacy" style={{ padding: "11px 0" }}>Privacy policy</Link>
    </div>
    </footer>
    </div>
  );
}
