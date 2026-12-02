"use client";

import { Container } from "../ui/Container";
import { Eyebrow } from "../ui/Eyebrow";
import { Button } from "../ui/Button";
import { useCalendly } from "../CalendlyProvider";

/** Preview-only sections. Copy is written for Clicks On Command, not copied from any other site. */

export function PreviewHero() {
  const { open } = useCalendly();
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-40 sm:pb-28">
      <Container size="narrow">
        <div className="flex flex-col items-center text-center">
          <Eyebrow className="justify-center">Body contouring clinics</Eyebrow>
          <h1 className="mt-4 font-display text-[clamp(2.3rem,6.5vw,5rem)] leading-[1] tracking-tight text-balance">
            Paid consults, booked and prepaid, <span className="text-accent italic">without the chase.</span>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            We run the ads, build the page your buyers land on, and collect the deposit before the
            appointment. You show up and do the treatment.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <Button variant="primary" size="lg" withArrow onClick={() => open()}>
              Book A Strategy Call
            </Button>
            <Button variant="secondary" size="lg" href="#how-it-works">
              See how it works
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

const includes = [
  {
    title: "Ads for your offer",
    body: "Meta ads built around your treatment and your local buyers, run and tracked for you.",
  },
  {
    title: "A landing page that sells",
    body: "A page that explains the treatment clearly and moves people to book and prepay.",
  },
  {
    title: "Booking and deposit",
    body: "Consults are booked and paid up front, so your schedule holds people who already committed.",
  },
  {
    title: "Follow-up",
    body: "Reminders and texts so people show up, and a scoreboard that shows what came in.",
  },
];

export function PreviewIncludes() {
  return (
    <section className="relative py-16 sm:py-24">
      <Container size="default">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">What you get</Eyebrow>
          <h2 className="mt-3 font-display text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.08] tracking-tight text-balance">
            Everything between the ad and the appointment.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {includes.map((item, i) => (
            <div key={item.title} className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">0{i + 1}</p>
              <h3 className="mt-3 font-display text-xl leading-snug tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/60">{item.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

const steps = [
  { title: "They see your ad", body: "A clear, serious offer that matches your clinic." },
  { title: "They book and prepay", body: "The deposit is taken at booking, so the commitment is real." },
  { title: "We keep them on track", body: "Reminders and follow-up so the appointment happens." },
  { title: "They arrive ready", body: "You meet a client who already decided. Your team delivers the treatment." },
];

export function PreviewSteps() {
  return (
    <section id="how-it-works" className="scroll-mt-24 relative border-t border-white/[0.06] py-16 sm:py-24">
      <Container size="default">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">How it works</Eyebrow>
          <h2 className="mt-3 font-display text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.08] tracking-tight text-balance">
            Four steps from first click to first visit.
          </h2>
        </div>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-accent/40 pt-5">
              <span className="font-display text-3xl text-accent">{i + 1}</span>
              <h3 className="mt-2 font-display text-lg leading-snug tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/60">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function PreviewPricing() {
  const { open } = useCalendly();
  return (
    <section className="relative border-t border-white/[0.06] py-16 sm:py-24">
      <Container size="default">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">Pricing</Eyebrow>
          <h2 className="mt-3 font-display text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.08] tracking-tight text-balance">
            Pick the level that fits your clinic.
          </h2>
          <p className="mt-3 text-sm text-foreground/50">PLACEHOLDER: real prices go here once you send them.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {["Starter", "Growth", "Full Support"].map((name) => (
            <div key={name} className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
              <h3 className="font-display text-xl tracking-tight">{name}</h3>
              <p className="mt-4 font-display text-3xl text-accent">[$ price]</p>
              <p className="mt-2 text-sm text-foreground/50">[What this tier includes]</p>
              <div className="mt-6">
                <Button variant="secondary" size="md" onClick={() => open()}>
                  Book A Strategy Call
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function PreviewResults() {
  return (
    <section className="relative border-t border-white/[0.06] py-16 sm:py-24">
      <Container size="default">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">Results</Eyebrow>
          <h2 className="mt-3 font-display text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.08] tracking-tight text-balance">
            What a real clinic period looks like.
          </h2>
          <p className="mt-3 text-sm text-foreground/50">PLACEHOLDER: your real numbers (ad spend, consults, prepays, sales) go here.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {["Ad spend", "Booked consults", "Prepaid", "Sales"].map((label) => (
            <div key={label} className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 text-center">
              <p className="font-display text-3xl text-accent">[ # ]</p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/50">{label}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/40">
          Results vary. Past performance is not a guarantee.
        </p>
      </Container>
    </section>
  );
}
