import { site } from "../data/site.js";
import Reveal from "./Reveal.jsx";

const serviceIcons = {
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  ),
  map: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  menu: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="16" y2="12" />
      <line x1="4" y1="18" x2="12" y2="18" />
    </svg>
  ),
  rocket: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4.5c1.62-1.63 5-2 5-2" />
      <path d="M12 15v5s3.03-.55 4.5-2c1.63-1.62 2-5 2-5" />
    </svg>
  ),
};

const bentoLayout = [
  { span: 1, id: "mobile-first" },
  { span: 1, id: "whatsapp-call" },
  { span: 2, id: "google-maps" },
  { span: 1, id: "seo" },
  { span: 1, id: "menu" },
  { span: 1, id: "launch" },
];

export default function Services() {
  const layoutById = Object.fromEntries(bentoLayout.map((item) => [item.id, item.span]));

  return (
    <section className="services-section section" id="services" aria-label="Services offered">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">WHAT YOUR BUSINESS GETS</p>
            <h2>
              Everything you need.<br />
              <em>Nothing you don’t.</em>
            </h2>
          </div>
          <p>
            Most customers find you on their phone. We make sure they find the menu, location, and can message you in one tap.
          </p>
        </div>

        <div className="bento-grid">
          {site.services.map((service, index) => {
            const gridColumnEnd = layoutById[service.title.toLowerCase().replace(/\s+/g, "-")];
            const columnSpan = gridColumnEnd || 1;

            return (
              <Reveal as="article" className="bento-tile" key={service.title} style={{ gridColumnEnd: `span ${columnSpan}` }}>
                <div className="bento-icon">{serviceIcons[service.icon] || serviceIcons.phone}</div>
                <h3 className="bento-title">{service.title}</h3>
                <p className="bento-desc">{service.desc}</p>
                <a className="bento-wa-btn" href={`https://wa.me/919011713499?text=${encodeURIComponent("Hi Kaven Web Studio, I saw your portfolio and I’m interested in " + service.title)}`} target="_blank" rel="noreferrer">
                  Ask about this ↗
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
