import { useState } from "react";
import { MapPin, Mail, BadgeCheck, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { EnquiryForm } from "../components/EnquiryForm";
import { COMPANY, IAA_ADVISER, LAST_UPDATED, OFFICIAL_ID } from "../company";

const contactFaqs = [
  {
    q: "What is an Indonesia Arrival Card?",
    a: "It is the electronic customs / arrival declaration travellers submit for Indonesia — passport, trip and contact details. Requirements can change; we confirm what applies to your trip before you proceed. Every traveller typically needs their own declaration linked to the passport they will carry.",
  },
  {
    q: "Is an Arrival Card a visa?",
    a: "No. An Arrival Card is a declaration for customs / arrival purposes. It is not a visa or a guarantee of entry. If your passport needs an e-VOA or another entry path, that is separate — we outline the usual options before you pay. The final say at the border rests with Indonesian officers.",
  },
  {
    q: "How far in advance should I apply?",
    a: "Ideally before you fly, once your travel dates and accommodation details are known. Most people finish the guided form in a few minutes; official systems and your arrival date affect when you should lodge.",
  },
  {
    q: "Are you part of the Indonesian Government?",
    a: `No. ${COMPANY.legalName} is an independent private business with no connection to, or endorsement from, the Government of Indonesia, Indonesian Customs or Immigration. You can always apply directly at ${OFFICIAL_ID.host}.`,
  },
  {
    q: "Who holds the New Zealand IAA licence on this site?",
    a: `${IAA_ADVISER.name} (${IAA_ADVISER.role}) holds IAA licence ${IAA_ADVISER.licenceNumber}. That licence is disclosed for the adviser associated with our business; Indonesia Arrival Card filings follow Indonesian official rules.`,
  },
] as const;

export function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main>
      <section className="legal-hero">
        <div className="wrap">
          <p className="kicker">Contact Us</p>
          <h1>Get in Touch</h1>
          <p className="legal-meta">
            Need help with your Indonesia Arrival Card? Our support team is on hand. · Updated{" "}
            {LAST_UPDATED}
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap apply-grid">
          <div>
            <div className="about-points">
              <article className="about-point">
                <h3>Hours</h3>
                <p>We’re available every day for email enquiries — weekends included where staffed.</p>
              </article>
              <article className="about-point">
                <h3>How fast we reply</h3>
                <p>Expect a reply to your message within 24 hours on business days.</p>
              </article>
            </div>

            <div className="card" style={{ marginTop: "1.25rem" }}>
              <h3 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 800 }}>Before you write</h3>
              <p style={{ margin: "0.55rem 0 0", color: "var(--ink-soft)", fontSize: "0.92rem" }}>
                Asking about an application you’ve already submitted? Include:
              </p>
              <ul
                style={{
                  margin: "0.6rem 0 0",
                  paddingLeft: "1.1rem",
                  color: "var(--ink-soft)",
                  fontSize: "0.92rem",
                }}
              >
                <li>The email you applied with</li>
                <li>Your name, exactly as typed on the form</li>
                <li>Your reference number, if you have one</li>
              </ul>
            </div>

            <div className="contact-cards">
              <article className="card soft">
                <div className="eyebrow">
                  <Mail size={12} /> Email
                </div>
                <p>
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </p>
              </article>
              <article className="card soft">
                <div className="eyebrow">
                  <MapPin size={12} /> Business (IAA)
                </div>
                <p>
                  {COMPANY.legalName}
                  <br />
                  {COMPANY.officeAddress}
                  <br />
                  Business: {COMPANY.businessPhone}
                  <br />
                  Direct dial: {COMPANY.directDial}
                  <br />
                  Mobile: {COMPANY.mobilePhone}
                </p>
              </article>
              <article className="card soft">
                <div className="eyebrow">
                  <MapPin size={12} /> Postal / service
                </div>
                <p>
                  Postal: {COMPANY.postalAddress}
                  <br />
                  Address for service: {COMPANY.registeredAddress}
                </p>
              </article>
              <article className="card soft">
                <div className="eyebrow">
                  <BadgeCheck size={12} /> IAA licence
                </div>
                <p>
                  {IAA_ADVISER.name} · {IAA_ADVISER.licenceNumber} · {IAA_ADVISER.role}
                </p>
                <a
                  href={IAA_ADVISER.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Verify on the IAA register
                  <ExternalLink size={14} />
                </a>
              </article>
            </div>
          </div>

          <div className="card">
            <h3 style={{ margin: "0 0 1rem", fontSize: "1.15rem", fontWeight: 800 }}>
              Send a message
            </h3>
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="band band-white">
        <div className="wrap">
          <p className="kicker">Frequently asked questions</p>
          <h2 style={{ marginTop: "0.55rem" }}>Common questions</h2>
          <div className="faq-list">
            {contactFaqs.map((f, i) => {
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
    </main>
  );
}
