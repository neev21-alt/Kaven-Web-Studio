import React from "react";
import { site, generalMessage, whatsappUrl, LAUNCH_SPOTS_LEFT, bundles } from "../data/site.js";
import Reveal from "./Reveal.jsx";

const formatPrice = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

export default function Pricing() {
  const { tiers, addOns, note, launchOffer, terms } = site.pricing;
  const showLaunch = LAUNCH_SPOTS_LEFT > 0;

  // Group terms for the table
  const termGroups = [
    {
      label: "Scope",
      items: terms.filter(t => ["Revision round", "Basic SEO", "Support"].includes(t.term))
    },
    {
      label: "Payment and timing",
      items: terms.filter(t => ["Client delays", "Cancellation"].includes(t.term))
    },
    {
      label: "After launch",
      items: terms.filter(t => ["Hosting and domain", "Agreement & testimonials"].includes(t.term))
    }
  ];

  return (
    <section className="packages-section section" id="pricing" aria-label="Website packages and pricing">
      <div className="container">
        <div className="section-heading centered reveal">
          <p className="eyebrow">STRAIGHTFORWARD PRICING</p>
          <h2>A good fit for <em>your next step.</em></h2>
          <p>Clear, fixed packages in ₹. Every project starts with a free homepage mockup.</p>
        </div>

        {/* Launch Slots Counter Badge */}
        {showLaunch && (
          <div className="launch-spots-badge reveal" aria-label="Launch offer spots remaining">
            <span className="launch-badge-icon">🚀</span>
            <strong>Launch offer: {LAUNCH_SPOTS_LEFT} spot{LAUNCH_SPOTS_LEFT !== 1 ? "s" : ""} left</strong>
            <span className="launch-badge-desc">
              20% off for the first 2 clients in exchange for a short honest testimonial.
            </span>
          </div>
        )}

        {/* Launch Banner */}
        {showLaunch && (
          <div className="pricing__banner reveal" aria-label={launchOffer.label}>
            <div className="pricing__banner-left">
              <strong className="pricing__banner-label">{launchOffer.label}</strong>
              <div className="pricing__banner-prices">
                <span>Starter {formatPrice(launchOffer.prices.starter)}</span>
                <span>Standard {formatPrice(launchOffer.prices.standard)}</span>
                <span>Premium {formatPrice(launchOffer.prices.premium)}</span>
              </div>
            </div>
            <span className="pricing__banner-desc">{launchOffer.description}</span>
          </div>
        )}

        {/* Tier Cards Grid */}
        <div className="package-grid pricing__grid">
          {tiers.map((tier) => (
            <Reveal
              as="article"
              className={`package-card pricing__card ${tier.popular ? "package-popular" : ""}`}
              key={tier.id}
            >
              {tier.popular && <span className="popular-label pricing__badge">MOST POPULAR</span>}
              <div className="package-head">
                <span className="pricing__plan-name">{tier.name}</span>
                <div className="pricing__price-wrap">
                  {showLaunch && tier.launchPrice && (
                    <div className="price-row launch-price-row">
                      <span className="price-label">Launch price:</span>
                      <strong className="pricing__price launch-price">{formatPrice(tier.launchPrice)}</strong>
                    </div>
                  )}
                  <div className="price-row regular-price-row">
                    <span className="price-label">{showLaunch ? "Regular price:" : ""}</span>
                    <strong className="pricing__price regular-price">{formatPrice(tier.price)}</strong>
                  </div>
                </div>
              </div>
              <p className="pricing__period">One-time payment</p>
              <p className="package-meta">
                <span>{tier.pages}</span>
                <i aria-hidden="true">·</i>
                <span>{tier.time}</span>
              </p>
              <a
                className={`button ${tier.popular ? "button-primary" : "button-light"} package-button`}
                href={whatsappUrl(`${generalMessage}\nI’m interested in the ${tier.name} package.`)}
                target="_blank"
                rel="noreferrer"
              >
                Get a Free Mockup <span aria-hidden="true">↗</span>
              </a>
              <ul className="pricing__features">
                {tier.deliverables.map((line) => (
                  <li key={line}>
                    <svg className="check" viewBox="0 0 16 16" aria-hidden="true">
                      <path
                        d="m3 8 3.1 3.1L13 4.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {line}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className="pricing__note">{note}</p>
        {showLaunch && (
          <p className="pricing__launch-note reveal">
            <strong>Launch offer details:</strong> 20% off the regular price for the first 2 clients in exchange for a short honest video or text testimonial.
          </p>
        )}
        <p className="pricing__more-note">Want only a QR menu, a Google listing or a WhatsApp setup? See <a href="#services-more">More services below</a>.</p>

        {/* Bundles Row */}
        <div className="pricing__bundles reveal">
          <div className="section-heading centered" style={{ marginBottom: "1.5rem" }}>
            <p className="eyebrow">BUNDLES</p>
            <h3>Popular combinations at a fixed price</h3>
            <p className="bundles-note">Bundle prices are not combined with the launch discount.</p>
          </div>
          <div className="bundles-grid">
            {bundles.map((bundle, index) => (
              <Reveal as="article" className="bundle-card" key={bundle.name} style={{ animationDelay: `${index * 80}ms` }}>
                <div className="bundle-head">
                  <h4>{bundle.name}</h4>
                  <p className="bundle-desc">{bundle.desc}</p>
                </div>
                <ul className="bundle-items">
                  {bundle.items.map((item, i) => (
                    <li key={i}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bundle-pricing">
                  <div className="bundle-separate">
                    <span className="separate-label">Separately:</span>
                    <span className="separate-price">{formatPrice(bundle.separateTotal)}</span>
                  </div>
                  <div className="bundle-total">
                    <span className="total-label">Bundle:</span>
                    <strong className="bundle-price">{formatPrice(bundle.bundlePrice)}</strong>
                  </div>
                </div>
                <a
                  href={whatsappUrl(bundle.waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary bundle-wa-btn"
                >
                  Get this bundle ↗
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Add-Ons Table */}
        {addOns?.length > 0 && (
          <div className="pricing__addons reveal">
            <h3>
              <span aria-hidden="true" style={{ color: "var(--teal)" }}>+</span> Add-ons and extras
            </h3>
            <div className="addons__table-wrap">
              <table className="addons__table">
                <thead>
                  <tr>
                    <th scope="col">Service</th>
                    <th scope="col" className="price-col">Price</th>
                    <th scope="col">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {addOns.map((item) => (
                    <tr key={item.name}>
                      <th scope="row">{item.name}</th>
                      <td className="price-col">
                        <span className="addon-price-badge">{formatPrice(item.price)}{item.period}</span>
                      </td>
                      <td>{item.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* What’s Included Definitions */}
        <div className="pricing__definitions reveal">
          <h3>
            <span aria-hidden="true" style={{ color: "var(--teal)" }}>✓</span> What’s included &amp; terms
          </h3>
          <div className="definitions__wrap">
            <table className="definitions__table">
              <thead>
                <tr>
                  <th scope="col">Term</th>
                  <th scope="col">What it means</th>
                </tr>
              </thead>
              <tbody>
                {termGroups.map(group => (
                  <React.Fragment key={group.label}>
                    <tr className="group-header">
                      <th colSpan="2" scope="colgroup">{group.label}</th>
                    </tr>
                    {group.items.map(item => (
                      <tr key={item.term}>
                        <th scope="row">{item.term}</th>
                        <td>{item.desc}</td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
