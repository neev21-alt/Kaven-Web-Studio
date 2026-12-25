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
  "link-bio": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
  "qr-stand": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 7h4v4H7z" />
      <path d="M13 13h4v4h-4z" />
      <path d="M7 13h4M7 17h4M13 7h4M17 7v4" />
    </svg>
  ),
  "brand-kit": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="M2 2l7.586 7.586" />
      <circle cx="11" cy="11" r="2" />
    </svg>
  ),
};

const formatPrice = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

export default function MoreServices() {
  const displayedServices = moreServices.filter(
    (s) => s.id !== "qr-games" && s.id !== "automations"
  );

  const services = [
    ...displayedServices.map((s) => ({
      id: s.id,
      name: s.name,
      price: s.price,
      desc: s.desc,
      inclusions: s.inclusions,
      waMsg: s.waMsg,
      hasDemo: s.hasDemo,
      demoLink: s.demoLink,
    })),
    ...compactServices.map((s) => ({
      id: s.id,
      name: s.name,
      price: `from ${formatPrice(s.price)}`,
      desc: s.desc,
      inclusions: s.inclusions,
      waMsg: s.waMsg,
    })),
  ];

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

        <div className="compact-services-grid reveal">
          {services.map((service) => (
            <div className="compact-service-card" key={service.id}>
              <div className="compact-service-icon">{extraIcons[service.id] || extraIcons["qr-menu"]}</div>
              <div className="compact-service-info">
                <strong>{service.name}</strong>
                {service.desc && <p className="compact-service-desc">{service.desc}</p>}
                {service.inclusions && (
                  <ul className="compact-service-list">
                    {service.inclusions.map((inc, i) => (
                      <li key={i}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                        {inc}
                      </li>
                    ))}
                  </ul>
                )}
                <span className="compact-service-price">{service.price}</span>
              </div>
              <div className="compact-service-actions">
                {service.hasDemo && (
                  <a href={service.demoLink} className="demo-sample-link">
                    View sample menu ↗
                  </a>
                )}
                <a
                  href={whatsappUrl(service.waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-secondary compact-wa-btn"
                >
                  Ask about this ↗
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="more-services-note reveal">
          Also on request: QR games and simple automations.
        </p>
      </div>
    </section>
  );
}
