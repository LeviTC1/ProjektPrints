import { Link } from "react-router-dom";
import { assets } from "../../data/assets";
import { footerContent } from "../../data/siteContent";

export function Footer() {
  return (
    <footer className="pp-site-footer">
      <div className="pp-container pp-footer-main">
        <div className="pp-footer-col pp-footer-brand">
          <Link to="/" className="pp-logo-link" aria-label="Projekt Prints home">
            <img src={assets.common.footerLogo} alt="Projekt Prints" className="pp-logo" />
          </Link>
          <p className="pp-footer-description">{footerContent.description}</p>

          <div className="pp-footer-social" aria-label="Social links">
            {footerContent.socialLinks.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="pp-social-link"
              >
                {social.label === "Facebook" ? (
                  <svg viewBox="0 0 512 512" aria-hidden="true">
                    <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.8 90.7 226.4 209.3 245V327.7h-63V256h63v-54.6c0-62.2 37-96.5 93.7-96.5 27.1 0 55.5 4.8 55.5 4.8v61h-31.3c-30.8 0-40.4 19.1-40.4 38.7V256h68.8l-11 71.7h-57.8V501C413.3 482.4 504 379.8 504 256z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 448 512" aria-hidden="true">
                    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9S160.5 370.8 224.1 370.8 339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1S3.3 127.5 1.5 163.4c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8z" />
                  </svg>
                )}
              </a>
            ))}
          </div>
        </div>

        <div className="pp-footer-col">
          <h2 className="pp-footer-title">
            <a href={footerContent.servicesHeadingLink} target="_blank" rel="noreferrer">
              Services
            </a>
          </h2>
          <ul className="pp-footer-links">
            {footerContent.serviceLinks.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="pp-footer-col">
          <h2 className="pp-footer-title">Quick Links</h2>
          <ul className="pp-footer-links">
            {footerContent.quickLinks.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pp-container pp-footer-divider" />

      <div className="pp-container pp-footer-bottom">
        <div className="pp-footer-legal">
          <p>{footerContent.legalLineOne}</p>
          <p>{footerContent.legalLineTwo}</p>
        </div>
        <Link className="pp-footer-policy" to={footerContent.policyPath}>
          Shipping &amp; Returns Policy
        </Link>
      </div>
    </footer>
  );
}
