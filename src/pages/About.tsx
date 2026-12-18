import { Link } from "react-router-dom";
import { COMPANY, IAA_ADVISER, LAST_UPDATED, OFFICIAL_ID } from "../company";

export function AboutPage() {
  return (
    <main>
      <section className="legal-hero">
        <div className="wrap">
          <p className="kicker">About Us</p>
          <h1>Who we are</h1>
          <p className="legal-meta">
            {COMPANY.legalName} · dba {COMPANY.dba} · Updated {LAST_UPDATED}
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <p className="section-lede" style={{ maxWidth: "none", fontSize: "1.05rem" }}>
            {COMPANY.legalName} helps travellers prepare and submit Indonesia Arrival Card and related
            entry documents without the guesswork. We pair a straightforward online enquiry with clear
            instructions, careful checks and human support.
          </p>
          <p className="section-lede" style={{ maxWidth: "none", marginTop: "1rem" }}>
            That covers the electronic arrival declaration most visitors need, plus guidance when an
            e-VOA or other entry path may apply — so you know what Indonesia usually expects before you
            pay.
          </p>
          <p className="section-lede" style={{ maxWidth: "none", marginTop: "1rem" }}>
            Accuracy, professionalism and simplicity are the foundations of everything we do — so you
            can get your filing done properly, without the stress.
          </p>

          <div className="about-points">
            <article className="about-point">
              <h3>Support from start to finish</h3>
              <p>
                Our team stays with you throughout — explaining the requirements, answering questions
                and checking your details before anything is submitted.
              </p>
            </article>
            <article className="about-point">
              <h3>Service fee safeguard</h3>
              <p>
                If a technical or submission problem means your application can’t proceed, we refund
                our service fee in line with our <Link to="/refund">refund policy</Link>.
              </p>
            </article>
            <article className="about-point">
              <h3>Licensed immigration adviser on the team</h3>
              <p>
                The self-employed adviser associated with our business holds a current New Zealand IAA
                licence ({IAA_ADVISER.nameShort}, licence {IAA_ADVISER.licenceNumber}). Indonesia
                Arrival Card filings follow Indonesian official rules.
              </p>
            </article>
            <article className="about-point">
              <h3>Official option always open</h3>
              <p>
                We are not Indonesian Customs or Immigration. You can always apply yourself at{" "}
                <a href={OFFICIAL_ID.url} target="_blank" rel="noopener noreferrer">
                  {OFFICIAL_ID.host}
                </a>
                , paying only government fees when they apply.
              </p>
            </article>
          </div>

          <div className="about-points" style={{ marginTop: "1rem" }}>
            <article className="about-point">
              <h3>Careful passport capture</h3>
              <p>
                We help you enter passport data accurately so the typos that cause most delays never
                make it into your file.
              </p>
            </article>
            <article className="about-point">
              <h3>Always current on the rules</h3>
              <p>
                We track changes published by Indonesian Customs so your submission reflects the
                requirements in force on the day you apply.
              </p>
            </article>
            <article className="about-point">
              <h3>Built for any device</h3>
              <p>Phone, tablet or laptop — our enquiry flow is quick, guided and easy to finish.</p>
            </article>
            <article className="about-point">
              <h3>Business details</h3>
              <p>
                {COMPANY.legalName}
                <br />
                {COMPANY.officeAddress}
                <br />
                Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                <br />
                Business: {COMPANY.businessPhone} · Direct: {COMPANY.directDial} · Mobile:{" "}
                {COMPANY.mobilePhone}
                <br />
                Website: indonesia-arrival.com
                <br />
                IAA: {IAA_ADVISER.name} · {IAA_ADVISER.licenceNumber} · {IAA_ADVISER.role}
              </p>
            </article>
          </div>

          <p style={{ marginTop: "1.75rem" }}>
            <Link to="/contact" className="btn btn-primary">
              Contact Us
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
