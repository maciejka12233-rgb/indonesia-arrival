import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ShieldCheck,
  Smartphone,
  Timer,
} from "lucide-react";
import { EnquiryForm } from "../components/EnquiryForm";
import { COMPANY, IAA_ADVISER, OFFICIAL_ID, SERVICE_FEE } from "../company";

const pathways = [
  {
    tag: "Most visitors",
    title: "Indonesia Arrival Card",
    body: "Electronic customs / arrival declaration travellers complete before or on arrival in Indonesia — passport, travel and contact details in one sitting.",
  },
  {
    tag: "When required",
    title: "e-VOA / visa pathways",
    body: "If your passport needs a visa on arrival or another entry path, we outline the usual options before you pay.",
  },
  {
    tag: "Groups",
    title: "Family & group filings",
    body: "File for everyone travelling together without retyping shared trip details for each person.",
  },
  {
    tag: "Support",
    title: "Human review",
    body: "Live checks catch passport typos early. A person reviews unclear fields before the next step.",
  },
] as const;

const steps = [
  {
    n: "1",
    title: "Share your trip",
    body: "Arrival date, passport nationality and how many travellers. We confirm what Indonesia usually needs.",
  },
  {
    n: "2",
    title: "We prepare and review",
    body: "Guided form with live validation. Details checked before anything is submitted to the official channel.",
  },
  {
    n: "3",
    title: "Confirmation to your inbox",
    body: "Keep the confirmation with your passport for the airline and border. Updates by email.",
  },
] as const;

const why = [
  {
    icon: ShieldCheck,
    title: "Careful document checks",
    body: "We catch the passport typos and missing fields that cause most delays before anything is lodged.",
  },
  {
    icon: BadgeCheck,
    title: "Clear fees up front",
    body: "Service fee and any government charges are itemized before you pay — no surprise totals.",
  },
  {
    icon: Smartphone,
    title: "Any device, plain language",
    body: "Phone, tablet or laptop — a guided flow you can finish in one sitting.",
  },
  {
    icon: Timer,
    title: "Realistic timelines",
    body: "Before you pay, you know the usual window and what can slow a file down.",
  },
] as const;

const faqs = [
  {
    q: "What is an Indonesia Arrival Card?",
    a: "It is the electronic declaration travellers submit for Indonesian customs / arrival purposes — passport, trip and contact details. Requirements can change; we confirm what applies to your trip before you proceed.",
  },
  {
    q: "Can I do this myself for free?",
    a: `Yes. Indonesia’s official portal is ${OFFICIAL_ID.host} and you can complete it there directly. We are a paid private assistance service: guided form, checks and support.`,
  },
  {
    q: "Are you the Indonesian government?",
    a: `No. ${COMPANY.dba} is operated by ${COMPANY.legalName}, an independent private business. We are not affiliated with Indonesian Customs or Immigration. You can always apply directly at ${OFFICIAL_ID.host}.`,
  },
  {
    q: "Who holds the New Zealand IAA licence shown on this site?",
    a: `${IAA_ADVISER.name} (${IAA_ADVISER.role}) holds IAA licence ${IAA_ADVISER.licenceNumber}. That licence is disclosed for the adviser associated with our business; Indonesia Arrival Card filings follow Indonesian official rules.`,
  },
  {
    q: "How long does it take?",
    a: "Most people finish the guided form in a few minutes. Official processing depends on Indonesian systems and your travel date — we give a realistic range before you commit.",
  },
  {
    q: "What do I need to get started?",
    a: "A valid passport, email address, arrival details and accommodation / contact information for Indonesia. Exact fields are shown in the form.",
  },
] as const;

export function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main>
      <section className="hero-split">
        <div className="wrap hero-split-inner">
          <div>
            <span className="hero-badge">
              <i aria-hidden /> Indonesia arrival assistance
            </span>
            <h1>Indonesia Arrival Card, without the guesswork</h1>
            <p className="lede">
              Guided form, live checks and human support — so you arrive with confirmation in hand,
              not last-minute portal stress.
            </p>
            <div className="hero-chips">
              <span className="chip">
                <BadgeCheck size={14} /> Clear itemized fees
              </span>
              <span className="chip">Arrival card · e-VOA guidance</span>
              <span className="chip">Human support by email</span>
            </div>
            <div className="hero-ctas">
              <a href="#apply" className="btn btn-primary">
                Start enquiry
              </a>
              <a href="#pathways" className="btn btn-outline">
                Learn more
              </a>
            </div>
            <p className="hero-note">
              Fixed service fee from ${SERVICE_FEE}, shown up front · You can always apply directly at{" "}
              <a href={OFFICIAL_ID.url} target="_blank" rel="noopener noreferrer">
                {OFFICIAL_ID.host}
              </a>
            </p>
          </div>

          <div className="hero-media">
            <div className="card hero-form-card">
              <div className="eyebrow" style={{ marginBottom: "0.65rem" }}>
                Short enquiry
              </div>
              <h2 style={{ margin: "0 0 0.35rem", fontSize: "1.35rem", fontWeight: 800 }}>
                Tell us your plans
              </h2>
              <p style={{ margin: "0 0 1rem", color: "var(--ink-soft)", fontSize: "0.92rem" }}>
                No payment on this step — we reply with the pathway and fee.
              </p>
              <EnquiryForm compact />
            </div>
          </div>
        </div>
      </section>

      <section id="pathways" className="band">
        <div className="wrap">
          <p className="kicker">What we help with</p>
          <h2>Indonesia entry paperwork, in one place</h2>
          <p className="section-lede">
            Start with the Arrival Card most visitors need. If your passport needs something else,
            we say so before you pay.
          </p>
          <div className="pathway-grid">
            {pathways.map((p) => (
              <article key={p.title} className="pathway-card">
                <div className="tag">{p.tag}</div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <Link to="/contact">Talk to support →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-white">
        <div className="wrap">
          <p className="kicker">How it works</p>
          <h2>Three steps, one point of contact</h2>
          <p className="section-lede">
            You don’t need to already know every field. Tell us your trip and we take it from there.
          </p>
          <div className="steps-grid">
            {steps.map((s) => (
              <article key={s.n} className="step-card">
                <div className="step-num">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="kicker">Why {COMPANY.dba}</p>
          <h2>Built for travellers, not jargon</h2>
          <p className="section-lede">
            Official portals work — we make them faster and clearer, with people when a field is
            unclear.
          </p>
          <div className="why-grid">
            {why.map((w) => (
              <article key={w.title} className="why-card">
                <w.icon size={20} color="var(--accent)" />
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="requirements" className="band band-white">
        <div className="wrap">
          <p className="kicker">Before you fly</p>
          <h2>What you’ll usually need</h2>
          <p className="section-lede">
            Exact fields depend on your nationality and trip. Have these ready and the form goes
            quickly.
          </p>
          <div className="split-two">
            <article className="split-panel">
              <div className="eyebrow">Documents</div>
              <h3>Passport & trip details</h3>
              <ul>
                <li>Valid passport (check remaining validity for your stay)</li>
                <li>Arrival date and flight or vessel details when asked</li>
                <li>Accommodation address in Indonesia</li>
                <li>Email and phone for confirmation</li>
              </ul>
            </article>
            <article className="split-panel">
              <div className="eyebrow">Fees</div>
              <h3>Service fee vs government charges</h3>
              <ul>
                <li>Our service fee from ${SERVICE_FEE} per traveler</li>
                <li>Any official government fee shown separately before you pay</li>
                <li>You can always file yourself on {OFFICIAL_ID.host}</li>
                <li>No guarantee of entry — that decision is Indonesia’s alone</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="apply" className="band">
        <div className="wrap">
          <p className="kicker">Start here</p>
          <h2>Send a short enquiry</h2>
          <p className="section-lede">
            No payment on this step. We reply with the usual pathway and a clear fee breakdown.
          </p>
          <div className="apply-grid">
            <div>
              <ul className="benefit-ticks">
                {[
                  "Takes about a minute",
                  `Service from $${SERVICE_FEE} per traveler`,
                  `IAA licence ${IAA_ADVISER.licenceNumber} on file`,
                  "Official DIY always available",
                ].map((t) => (
                  <li key={t}>
                    <CheckCircle2 size={16} color="var(--teal)" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="licence-strip" style={{ marginTop: "1.5rem" }}>
                <div>
                  <div className="eyebrow">New Zealand immigration licence</div>
                  <p>
                    {IAA_ADVISER.name} · Licence {IAA_ADVISER.licenceNumber} · {IAA_ADVISER.role} ·{" "}
                    {COMPANY.legalName}
                  </p>
                  <p className="licence-note">
                    The self-employed adviser associated with our business holds a current New
                    Zealand IAA licence. Indonesia Arrival Card filings follow Indonesian official
                    rules.
                  </p>
                </div>
                <a
                  href={IAA_ADVISER.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Verify IAA licence
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
            <div className="card">
              <EnquiryForm compact />
            </div>
          </div>
        </div>
      </section>

      <section className="band band-white">
        <div className="wrap">
          <p className="kicker">Common questions</p>
          <h2>Before you get started</h2>
          <div className="faq-list">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <button
                  key={f.q}
                  type="button"
                  className="faq-item"
                  onClick={() => setOpenFaq(open ? null : i)}
                >
                  <div className="faq-q">
                    <span>{f.q}</span>
                    {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                  {open ? <p className="faq-a">{f.a}</p> : null}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="cta-band">
            <h2>Flying to Indonesia? Start with a short enquiry.</h2>
            <p>
              Arrival Card guidance, clear fees and human support — or apply yourself anytime on the
              official portal.
            </p>
            <div className="hero-ctas">
              <a href="#apply" className="btn btn-teal">
                Start enquiry
              </a>
              <Link
                to="/contact"
                className="btn btn-outline"
                style={{
                  borderColor: "rgba(255,255,255,.35)",
                  color: "#fff",
                  background: "transparent",
                }}
              >
                Contact us
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
