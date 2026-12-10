import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { LeadPopup } from "@/components/start/LeadPopup";
import { OpenFormButton } from "@/components/start/OpenFormButton";

const TITLE = "Pay nothing upfront. We pay up to $1,000 of your ad spend in month 1.";
const DESCRIPTION =
  "For body contouring and red light clinics. We build your funnel and your ads first, and our money goes in before yours does. Limited to 3 locations a month.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} · Clicks On Command` },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title: TITLE, description: DESCRIPTION, siteName: "Clicks On Command" },
};

const CTA = "Claim up to $1,000 in ad spend";

/**
 * The proof picture is a real screenshot of the agency's Stripe payments list (account "Clicks on Command-Contour"),
 * filtered to successful payments from Nov 1 to Nov 30, 2026 (Eastern time), taken Dec 8, 2026.
 * Card last-4 digits are blurred in the file itself. The description and customer columns are cropped off.
 * PROOF_COUNT is Stripe's own count for that filter: successful charges with full refunds left out.
 * If the picture is retaken, change the count and the dates here to match it.
 */
const PROOF_COUNT = "290";
const PROOF_RANGE = "Nov 1 to Nov 30, 2026";
const PROOF_ALT = `Screenshot of a Stripe payments list. Every row reads Succeeded. The footer reads 1 to 20 of ${PROOF_COUNT} results. Card numbers are blurred.`;

/** The three questions a clinic owner asks first, most common first. Wording carried over from the long page. */
const OBJECTIONS: { q: string; a: string }[] = [
  {
    q: "What is the catch?",
    a: "We work one of two ways: pay per performance, or a flat monthly plan. Nothing is due upfront on either one.",
  },
  {
    q: "What do I pay to start?",
    a: "Nothing. We build your funnel and your ads before you pay us anything.",
  },
  {
    q: "What does the $1,000 cover?",
    a: "Your ad spend in month 1. We pay for the ads, up to $1,000.",
  },
];

function Check() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" className="sp-check">
      <circle cx="11" cy="11" r="11" fill="#2446D8" />
      <path d="M6.5 11.5l3 3 6-6.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Short offer page: one screen, one button, a pop-up form, three objections, one proof. */
export default function OfferPage() {
  // Phones get the tight crop (amount, status, card). Wider screens get the crop that also shows the dates.
  const common = { alt: PROOF_ALT, sizes: "(min-width: 700px) 660px, 92vw" };
  const {
    props: { srcSet: wideSrcSet },
  } = getImageProps({ ...common, src: "/proof/stripe-payments-nov-2026-wide.png", width: 1125, height: 801 });
  const {
    props: { srcSet: phoneSrcSet, ...phoneImg },
  } = getImageProps({ ...common, src: "/proof/stripe-payments-nov-2026-phone.png", width: 604, height: 801 });

  return (
    <div id="top" className="sp-page">
      <header className="sp-header">
        <span className="sp-brand">Clicks on Command</span>
      </header>

      <main>
        <section className="sp-hero">
          <p className="sp-for">For clinic owners offering body contouring or red light therapy</p>
          <h1 className="sp-h1">Pay nothing upfront. We pay up to $1,000 of your ad spend in month 1.</h1>
          <p className="sp-sub">
            For body contouring and red light clinics. We build your funnel and your ads first, and our money goes in
            before yours does.
          </p>
          <div className="sp-badge">
            <Image
              src="/partners/contour-light-logo.png"
              alt="Contour Light, red light therapy"
              width={200}
              height={103}
              className="sp-badge-logo"
            />
            <p className="sp-badge-text">
              <span className="sp-badge-title">Preferred marketing vendor</span>
              for Contour Light® <span className="sp-nowrap">Research LLC</span>
            </p>
          </div>
          <OpenFormButton>{CTA}</OpenFormButton>
        </section>

        <section className="sp-band">
          <div className="sp-wrap">
            <ul className="sp-objections">
              {OBJECTIONS.map((o) => (
                <li key={o.q}>
                  <Check />
                  <p>
                    <strong>{o.q}</strong> {o.a}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sp-proof">
          <div className="sp-wrap">
            <h2 className="sp-h2">Patients pay before they walk in</h2>
            <figure className="sp-figure">
              <picture>
                <source media="(min-width: 700px)" srcSet={wideSrcSet} sizes={common.sizes} />
                <source srcSet={phoneSrcSet} sizes={common.sizes} />
                {/* The img props come from getImageProps above. */}
                <img {...phoneImg} alt={PROOF_ALT} className="sp-shot" />
              </picture>
              <figcaption className="sp-caption">
                <strong>
                  {PROOF_COUNT} successful payments, {PROOF_RANGE}.
                </strong>{" "}
                A real screenshot of our Stripe account, where patients prepay online for sessions at the clinics we
                market. Full refunds are not counted. Card numbers are blurred and patient details are cropped out.
                <span className="sp-typical">
                  Results are not typical. Yours depend on your clinic, your offer and your market.
                </span>
              </figcaption>
            </figure>
            <div className="sp-close">
              <OpenFormButton>{CTA}</OpenFormButton>
              <span className="sp-limit">Limited to 3 locations a month</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="sp-footer">
        <div className="sp-wrap sp-footer-row">
          <span className="sp-brand sp-brand-small">Clicks on Command</span>
          <span style={{ display: "inline-flex", gap: "16px" }}>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy policy</Link>
          </span>
        </div>
      </footer>

      <LeadPopup />
    </div>
  );
}
