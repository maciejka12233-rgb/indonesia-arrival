import { Link } from "react-router-dom";
import { COMPANY, IAA_ADVISER, OFFICIAL_ID } from "../company";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div>
          <div className="footer-grid-top">
            <div>
              <h3>Company</h3>
              <p>
                <strong>{COMPANY.legalName}</strong>
                <br />
                Trading as {COMPANY.dba}
                <br />
                {COMPANY.officeAddress}
              </p>
            </div>
            <div>
              <h3>Contact</h3>
              <p>
                Email:{" "}
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                <br />
                Business:{" "}
                <a href={`tel:${COMPANY.businessPhone.replace(/\s+/g, "")}`}>
                  {COMPANY.businessPhone}
                </a>
                <br />
                Direct dial:{" "}
                <a href={`tel:${COMPANY.directDial.replace(/\s+/g, "")}`}>{COMPANY.directDial}</a>
                <br />
                Mobile:{" "}
                <a href={`tel:${COMPANY.mobilePhone.replace(/\s+/g, "")}`}>{COMPANY.mobilePhone}</a>
                <br />
                Website:{" "}
                <a href={COMPANY.website} target="_blank" rel="noopener noreferrer">
                  indonesia-arrival.com
                </a>
              </p>
            </div>
            <div>
              <h3>New Zealand IAA licence</h3>
              <p>
                The self-employed adviser associated with our business holds a current New Zealand
                IAA licence:
                <br />
                <strong>
                  {IAA_ADVISER.name} · Licence {IAA_ADVISER.licenceNumber} · {IAA_ADVISER.role}
                </strong>
                <br />
                <a href={IAA_ADVISER.registerUrl} target="_blank" rel="noopener noreferrer">
                  Verify on the IAA register
                </a>
              </p>
            </div>
          </div>
          <div className="footer-links">
            <Link to="/terms">Terms and Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/cookies">Cookie Policy</Link>
            <Link to="/refund">Payment & Refund Policy</Link>
            <Link to="/disclaimer">Disclaimer</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>
        <div>
          <p className="footer-note">
            This website (<strong>indonesia-arrival.com</strong>) is owned and operated by{" "}
            <strong>{COMPANY.legalName}</strong>, with business address {COMPANY.officeAddress}.
            Contact email: {COMPANY.email}. We have no affiliation with, and are not endorsed by or
            acting for, the Government of Indonesia, Indonesian Customs or Immigration. You can
            always apply directly at{" "}
            <a href={OFFICIAL_ID.url} target="_blank" rel="noopener noreferrer">
              {OFFICIAL_ID.host}
            </a>
            .
          </p>
          <p className="footer-note" style={{ marginTop: "0.85rem" }}>
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
