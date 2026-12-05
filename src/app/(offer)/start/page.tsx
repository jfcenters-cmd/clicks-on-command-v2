import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StartForm } from "@/components/start/StartForm";

const TITLE = "Pay nothing upfront. We pay up to $1,000 of your ad spend in month 1.";
const DESCRIPTION =
  "For body contouring and red light clinics. We build your funnel and your ads first, and our money goes in before yours does. Limited to 3 locations a month.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} · Clicks On Command` },
  description: DESCRIPTION,
  alternates: { canonical: "/start" },
  openGraph: { type: "website", url: "/start", title: TITLE, description: DESCRIPTION, siteName: "Clicks On Command" },
};

/** Offer landing page: pay nothing upfront, up to $1,000 of month 1 ad spend. */
export default function StartPage() {
  return (
    <div id="top" style={{ fontFamily: "Barlow, 'Helvetica Neue', Arial, sans-serif", color: "#14203A", background: "#FFFFFF", fontSize: "17px", lineHeight: "1.5" }}>
    <header style={{ maxWidth: "1120px", margin: "0 auto", boxSizing: "border-box", minHeight: "80px", padding: "16px 24px", display: "flex", gap: "12px", justifyContent: "space-between", alignItems: "center" }}>
    <span style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "26px", lineHeight: "1", letterSpacing: "0.02em" }}>Clicks on Command</span>
    <a href="#book" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", background: "#2446D8", color: "#FFFFFF", fontWeight: "700", textDecoration: "none", borderRadius: "8px", fontSize: "15px", lineHeight: "1.2", padding: "11px 16px", minHeight: "44px", whiteSpace: "nowrap" }}>Book a call</a>
    </header>
    <section style={{ maxWidth: "1120px", margin: "0 auto", padding: "28px 24px 68px", display: "flex", flexWrap: "wrap", gap: "44px 56px", alignItems: "center" }}>
    <div style={{ flex: "1.3 1 440px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
    <p style={{ margin: "0", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "600", fontSize: "clamp(15px, 4.3vw, 20px)", lineHeight: "1.15", textTransform: "uppercase", letterSpacing: "0.06em", textWrap: "balance", color: "#2446D8" }}>Not your traditional retainer agency.</p>
    <h1 style={{ margin: "0", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "clamp(44px, 6.4vw, 78px)", lineHeight: "0.95", letterSpacing: "0.005em", textWrap: "balance" }}>Pay nothing upfront. We pay up to $1,000 of your ad spend in month 1.</h1>
    <p style={{ margin: "0", fontSize: "clamp(17px, 1.5vw, 19px)", color: "#38445E", maxWidth: "520px", textWrap: "pretty" }}>For body contouring and red light clinics. We build your funnel and your ads first, and our money goes in before yours does.</p>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 22px", alignItems: "center" }}>
    <a href="#book" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", background: "#2446D8", color: "#FFFFFF", fontWeight: "700", textDecoration: "none", borderRadius: "8px", fontSize: "18px", lineHeight: "1.2", padding: "17px 26px" }}>Book a 15-minute call</a>
    <span style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "19px", lineHeight: "1.15", letterSpacing: "0.04em", color: "#14203A", borderLeft: "4px solid #2446D8", padding: "3px 0 3px 12px" }}>Limited to 3 locations a month</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: "16px", paddingTop: "20px", borderTop: "1px dashed #9AA5B8", maxWidth: "520px" }}>
    <Image src="/partners/contour-light-logo.png" alt="Contour Light, red light therapy" width={200} height={103} style={{ flex: "none", width: "124px", height: "auto" }} />
    <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.35", color: "#38445E" }}><span style={{ display: "block", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "20px", lineHeight: "1.05", letterSpacing: "0.03em", color: "#14203A" }}>Preferred marketing vendor</span>for Contour Light®{" "}<span style={{ whiteSpace: "nowrap" }}>Research LLC</span></p>
    </div>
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
    <section style={{ background: "#EEF1F6" }}>
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "56px 24px 60px", display: "flex", flexDirection: "column", gap: "26px" }}>
    <h2 style={{ margin: "0", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "clamp(32px, 4vw, 48px)", lineHeight: "1", letterSpacing: "0.01em", textWrap: "balance" }}>How it works</h2>
    <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(150px, 100%), 1fr))", gap: "14px" }}>
    <li style={{ background: "#FFFFFF", border: "1.5px solid #D3DAE6", borderRadius: "10px", padding: "16px 16px 18px", display: "flex", flexDirection: "column", gap: "10px" }}>
    <span style={{ width: "28px", height: "28px", boxSizing: "border-box", border: "2px solid #14203A", borderRadius: "8px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", lineHeight: "1" }}>1</span>
    <svg aria-hidden="true" viewBox="0 0 120 84" width="120" height="84" fill="none" stroke="#14203A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ maxWidth: "100%", height: "auto" }}><rect x="10" y="14" width="66" height="58" rx="6" fill="#FFFFFF" /><path d="M10 29h66M27 8v12M59 8v12" /><rect x="19" y="37" width="12" height="10" rx="2" /><rect x="37" y="37" width="12" height="10" rx="2" fill="#2446D8" stroke="#2446D8" /><rect x="55" y="37" width="12" height="10" rx="2" /><rect x="19" y="53" width="12" height="10" rx="2" /><rect x="37" y="53" width="12" height="10" rx="2" /><circle cx="92" cy="56" r="19" fill="#FFFFFF" /><path d="M92 45v11l7 5" /></svg>
    <span style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "22px", lineHeight: "1.05", letterSpacing: "0.02em" }}>Book a{" "}<span style={{ whiteSpace: "nowrap" }}>15-minute</span>{" "}call</span>
    <span style={{ fontSize: "15px", lineHeight: "1.45", color: "#38445E" }}>We look at your clinic and see if it is a fit.</span>
    </li>
    <li style={{ background: "#FFFFFF", border: "1.5px solid #D3DAE6", borderRadius: "10px", padding: "16px 16px 18px", display: "flex", flexDirection: "column", gap: "10px" }}>
    <span style={{ width: "28px", height: "28px", boxSizing: "border-box", border: "2px solid #14203A", borderRadius: "8px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", lineHeight: "1" }}>2</span>
    <svg aria-hidden="true" viewBox="0 0 120 84" width="120" height="84" fill="none" stroke="#14203A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ maxWidth: "100%", height: "auto" }}><rect x="6" y="12" width="78" height="60" rx="6" fill="#FFFFFF" /><path d="M6 26h78" /><path d="M15 19h.01M22 19h.01M29 19h.01" strokeWidth="3" /><path d="M16 37h34" strokeWidth="4" /><path d="M16 47h46M16 54h30" /><rect x="16" y="60" width="24" height="7" rx="3" fill="#2446D8" stroke="#2446D8" /><rect x="80" y="26" width="32" height="52" rx="7" fill="#FFFFFF" /><path d="M91 45l11 7-11 7z" fill="#2446D8" stroke="#2446D8" /></svg>
    <span style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "22px", lineHeight: "1.05", letterSpacing: "0.02em" }}>We build it</span>
    <span style={{ fontSize: "15px", lineHeight: "1.45", color: "#38445E" }}>Your funnel and your ads. You pay nothing to start.</span>
    </li>
    <li style={{ background: "#FFFFFF", border: "1.5px solid #D3DAE6", borderRadius: "10px", padding: "16px 16px 18px", display: "flex", flexDirection: "column", gap: "10px" }}>
    <span style={{ width: "28px", height: "28px", boxSizing: "border-box", border: "2px solid #14203A", borderRadius: "8px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", lineHeight: "1" }}>3</span>
    <svg aria-hidden="true" viewBox="0 0 120 84" width="120" height="84" fill="none" stroke="#14203A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ maxWidth: "100%", height: "auto" }}><rect x="10" y="8" width="40" height="68" rx="8" fill="#FFFFFF" /><rect x="17" y="18" width="26" height="22" rx="4" fill="#DCE5FD" stroke="none" /><path d="M17 48h26M17 55h18" /><rect x="17" y="62" width="18" height="7" rx="3" fill="#2446D8" stroke="#2446D8" /><path d="M58 20a12 12 0 0 1 0 17M65 14a21 21 0 0 1 0 29" /><path d="M70 52h42a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H70l-11-13z" fill="#2446D8" stroke="#2446D8" /><circle cx="68" cy="65" r="2" fill="#FFFFFF" stroke="none" /><text x="74" y="69.5" fontSize="11.5" fontWeight="800" fill="#FFFFFF" stroke="none">$1,000</text></svg>
    <span style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "22px", lineHeight: "1.05", letterSpacing: "0.02em" }}>Ads go live</span>
    <span style={{ fontSize: "15px", lineHeight: "1.45", color: "#38445E" }}>We pay your month 1 ad spend, up to $1,000.</span>
    </li>
    <li style={{ background: "#FFFFFF", border: "1.5px solid #D3DAE6", borderRadius: "10px", padding: "16px 16px 18px", display: "flex", flexDirection: "column", gap: "10px" }}>
    <span style={{ width: "28px", height: "28px", boxSizing: "border-box", border: "2px solid #14203A", borderRadius: "8px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", lineHeight: "1" }}>4</span>
    <svg aria-hidden="true" viewBox="0 0 120 84" width="120" height="84" fill="none" stroke="#14203A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ maxWidth: "100%", height: "auto" }}><rect x="8" y="14" width="64" height="58" rx="6" fill="#FFFFFF" /><path d="M8 29h64M24 8v12M56 8v12" /><rect x="17" y="37" width="12" height="10" rx="2" fill="#2446D8" stroke="#2446D8" /><rect x="34" y="37" width="12" height="10" rx="2" /><rect x="51" y="37" width="12" height="10" rx="2" fill="#2446D8" stroke="#2446D8" /><rect x="17" y="53" width="12" height="10" rx="2" /><rect x="34" y="53" width="12" height="10" rx="2" fill="#2446D8" stroke="#2446D8" /><rect x="51" y="53" width="12" height="10" rx="2" /><path d="M20 42l2.5 2.5 4-5M54 42l2.5 2.5 4-5M37 58l2.5 2.5 4-5" stroke="#FFFFFF" /><circle cx="96" cy="42" r="8" fill="#FFFFFF" /><path d="M82 76v-5a14 14 0 0 1 28 0v5" /><path d="M76 76h40" /></svg>
    <span style={{ fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "22px", lineHeight: "1.05", letterSpacing: "0.02em" }}>Patients book and prepay</span>
    <span style={{ fontSize: "15px", lineHeight: "1.45", color: "#38445E" }}>They buy an intro session online, then walk in.</span>
    </li>
    </ol>
    <p style={{ margin: "0", fontSize: "16px", color: "#5B6880" }}>Clicks on Command has run ads for body contouring clinics since 2019.</p>
    </div>
    </section>
    <section>
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "64px 24px 72px", display: "flex", flexDirection: "column", gap: "28px" }}>
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
    <h2 style={{ margin: "0", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "clamp(32px, 4vw, 48px)", lineHeight: "1", letterSpacing: "0.01em", textWrap: "balance" }}>Who writes the first check?</h2>
    <p style={{ margin: "0", fontSize: "clamp(17px, 1.5vw, 19px)", color: "#38445E", maxWidth: "600px", textWrap: "pretty" }}>With a traditional retainer agency, you write the first check. Here, we do.</p>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "24px", alignItems: "stretch" }}>
    <div style={{ background: "#EEF1F6", borderRadius: "10px", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
    <h3 style={{ margin: "0", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "22px", lineHeight: "1.05", letterSpacing: "0.02em", color: "#5B6880" }}>Month 1 with a traditional retainer agency</h3>
    <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "12px", color: "#38445E" }}>
    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" style={{ flex: "none", marginTop: "2px" }}><circle cx="11" cy="11" r="11" fill="#B9C2D2" /><path d="M7.5 7.5l7 7M14.5 7.5l-7 7" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" /></svg><span>A retainer is due before a single ad runs.</span></li>
    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" style={{ flex: "none", marginTop: "2px" }}><circle cx="11" cy="11" r="11" fill="#B9C2D2" /><path d="M7.5 7.5l7 7M14.5 7.5l-7 7" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" /></svg><span>Every ad dollar goes on your card.</span></li>
    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" style={{ flex: "none", marginTop: "2px" }}><circle cx="11" cy="11" r="11" fill="#B9C2D2" /><path d="M7.5 7.5l7 7M14.5 7.5l-7 7" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" /></svg><span>You get a list of leads for your front desk to chase.</span></li>
    </ul>
    <p style={{ margin: "auto 0 0", paddingTop: "16px", borderTop: "1px dashed #9AA5B8", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "30px", lineHeight: "1", color: "#5B6880" }}>You pay first.</p>
    </div>
    <div style={{ background: "#FFFFFF", border: "2px solid #14203A", borderRadius: "10px", boxShadow: "8px 8px 0 rgba(20, 32, 58, 0.12)", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
    <h3 style={{ margin: "0", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "22px", lineHeight: "1.05", letterSpacing: "0.02em" }}>Month 1 with Clicks on Command</h3>
    <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "12px", color: "#38445E" }}>
    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" style={{ flex: "none", marginTop: "2px" }}><circle cx="11" cy="11" r="11" fill="#2446D8" /><path d="M6.5 11.5l3 3 6-6.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg><span>Nothing is due upfront. We build your funnel and your ads first.</span></li>
    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" style={{ flex: "none", marginTop: "2px" }}><circle cx="11" cy="11" r="11" fill="#2446D8" /><path d="M6.5 11.5l3 3 6-6.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg><span>We pay your month 1 ad spend, up to $1,000.</span></li>
    <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" style={{ flex: "none", marginTop: "2px" }}><circle cx="11" cy="11" r="11" fill="#2446D8" /><path d="M6.5 11.5l3 3 6-6.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg><span>New patients book and pay for an intro session online before they walk in.</span></li>
    </ul>
    <p style={{ margin: "auto 0 0", paddingTop: "16px", borderTop: "1px dashed #9AA5B8", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "30px", lineHeight: "1", color: "#2446D8" }}>We pay first.</p>
    </div>
    </div>
    </div>
    </section>
    <section style={{ background: "#EEF1F6" }}>
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "56px 24px 64px", display: "flex", flexDirection: "column", gap: "24px" }}>
    <h2 style={{ margin: "0", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "clamp(32px, 4vw, 48px)", lineHeight: "1", letterSpacing: "0.01em", textWrap: "balance" }}>Before you book</h2>
    <div style={{ maxWidth: "760px", display: "flex", flexDirection: "column", gap: "10px" }}>
    <details open style={{ background: "#FFFFFF", border: "1.5px solid #D3DAE6", borderRadius: "10px" }}>
    <summary style={{ padding: "16px 18px", fontWeight: "600", fontSize: "18px", lineHeight: "1.3" }}>What is the catch? How do you get paid?</summary>
    <p style={{ margin: "0", padding: "0 18px 18px", color: "#38445E" }}>We work one of two ways: pay per performance, or a flat monthly plan. Nothing is due upfront on either one. We walk you through both on your call and you choose the one that fits your clinic.</p>
    </details>
    <details style={{ background: "#FFFFFF", border: "1.5px solid #D3DAE6", borderRadius: "10px" }}>
    <summary style={{ padding: "16px 18px", fontWeight: "600", fontSize: "18px", lineHeight: "1.3" }}>What do I pay to start?</summary>
    <p style={{ margin: "0", padding: "0 18px 18px", color: "#38445E" }}>Nothing. We build your funnel and your ads before you pay us anything.</p>
    </details>
    <details style={{ background: "#FFFFFF", border: "1.5px solid #D3DAE6", borderRadius: "10px" }}>
    <summary style={{ padding: "16px 18px", fontWeight: "600", fontSize: "18px", lineHeight: "1.3" }}>What does the $1,000 cover?</summary>
    <p style={{ margin: "0", padding: "0 18px 18px", color: "#38445E" }}>Your ad spend in month 1. We pay for the ads, up to $1,000.</p>
    </details>
    <details style={{ background: "#FFFFFF", border: "1.5px solid #D3DAE6", borderRadius: "10px" }}>
    <summary style={{ padding: "16px 18px", fontWeight: "600", fontSize: "18px", lineHeight: "1.3" }}>Who is this for?</summary>
    <p style={{ margin: "0", padding: "0 18px 18px", color: "#38445E" }}>Clinics that offer body contouring or red light therapy, including medspas and chiropractic offices.</p>
    </details>
    <details style={{ background: "#FFFFFF", border: "1.5px solid #D3DAE6", borderRadius: "10px" }}>
    <summary style={{ padding: "16px 18px", fontWeight: "600", fontSize: "18px", lineHeight: "1.3" }}>What happens on the call?</summary>
    <p style={{ margin: "0", padding: "0 18px 18px", color: "#38445E" }}>It takes 15 minutes. We go over your clinic and what you offer now, the two ways to work with us, and what we build first.</p>
    </details>
    </div>
    </div>
    </section>
    <section id="book">
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "64px 24px 80px", display: "flex", flexWrap: "wrap", gap: "36px 56px", alignItems: "flex-start" }}>
    <div style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
    <h2 style={{ margin: "0", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "clamp(32px, 4vw, 48px)", lineHeight: "1", letterSpacing: "0.01em", textWrap: "balance" }}>Book your{" "}<span style={{ whiteSpace: "nowrap" }}>15-minute</span>{" "}call</h2>
    <p style={{ margin: "0", fontSize: "clamp(17px, 1.5vw, 19px)", color: "#38445E", maxWidth: "440px" }}>Tell us where to reach you. Then pick a time.</p>
    <span style={{ alignSelf: "flex-start", fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif", fontWeight: "700", textTransform: "uppercase", fontSize: "19px", lineHeight: "1.15", letterSpacing: "0.04em", color: "#14203A", borderLeft: "4px solid #2446D8", padding: "3px 0 3px 12px" }}>Limited to 3 locations a month</span>
    </div>
    <StartForm />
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
