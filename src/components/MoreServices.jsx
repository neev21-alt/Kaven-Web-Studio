import { moreServices, compactServices, whatsappUrl } from "../data/site.js";
import Reveal from "./Reveal.jsx";

const extraIcons = {
  "qr-menu": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <path d="M14 14h3v3h-3z" />
      <path d="M17 17h4v4h-4z" />
    </svg>
  ),
  "gbp-setup": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  "wa-setup": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  ),
};

export default function MoreServices() {
  const displayedServices = moreServices.filter(
    s => s.id !== "qr-games" && s.id !== "automations"
  );

  return (
    <section className="services-section section more-services-section" id="services-more" aria-label="More services and extras">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">Beyond websites</p>
            <h2>
              Small extras that make your business<br />
              <em>easier to find and use.</em>
            </h2>
          </div>
          <p>
            Not ready for a full website? Start with one of these, and add a website later.
          </p>
        </div>

        <div className="services-grid more-services-grid">
          {displayedServices.map((service, index) => (
            <Reveal as="article" className="service-card more-service-card" key={service.id} style={{ animationDelay: `${index * 80}ms` }}>
              <div className="service-card-top">
                <span className="service-icon">{extraIcons[service.id] || extraIcons["qr-menu"]}</span>
                <span className="more-service-price">{service.price}</span>
              </div>
              <h3>{service.name}</h3>
              <p className="more-service-desc">{service.desc}</p>

              <ul className="more-service-list">
                {service.inclusions.map((inc, i) => (
                  <li key={i}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>

              <div className="more-service-footer">
                {service.hasDemo && (
                  <a href={service.demoLink} className="demo-sample-link">
                    View sample menu ↗
                  </a>
                )}
                <a
                  href={whatsappUrl(service.waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary more-wa-btn"
                >
                  Ask about this ↗
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Compact Icon Cards (Task 6) */}
        <div className="compact-services-grid reveal">
          {compactServices.map((cs) => (
            <div className="compact-service-card" key={cs.id}>
              <div className="compact-service-info">
                <strong>{cs.name}</strong>
                {cs.desc && <p className="compact-service-desc">{cs.desc}</p>}
                <span className="compact-service-price">from ₹{cs.price.toLocaleString("en-IN")}</span>
              </div>
              <a
                href={whatsappUrl(cs.waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-secondary compact-wa-btn"
              >
                Ask about this ↗
              </a>
            </div>
          ))}
        </div>

        <p className="more-services-note reveal">
          Also on request: QR customer games and simple automations. Message me for a quote.
        </p>
      </div>
    </section>
  );
}

