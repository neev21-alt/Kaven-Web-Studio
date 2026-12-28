import React, { useState } from "react";
import { site, generalMessage, whatsappUrl, LAUNCH_SPOTS_LEFT, bundles } from "../data/site.js";
import Reveal from "./Reveal.jsx";

const formatPrice = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

export default function Pricing() {
  const { tiers, addOns, note, launchOffer, terms } = site.pricing;
  const showLaunch = LAUNCH_SPOTS_LEFT > 0;
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (id) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="packages-section section" id="pricing" aria-label="Website packages and pricing">
      <div className="container">
        <div className="pricing-section-divider" />
        <div className="section-heading centered reveal">
          <div>
            <p className="eyebrow">Straightforward pricing</p>
            <h2>
              A good fit for <em>your next step.</em>
            </h2>
          </div>
          <p>All prices are in ₹. Domain registration and hosting are paid separately.</p>
        </div>

        {/* Packages Section */}
        <div className="pricing-content">
          <div className="pricing__banner reveal">
            <div className="pricing__banner-left">
              <span className="pricing__banner-label">🚀 Launch offer</span>
              <strong className="pricing__banner-prices">{LAUNCH_SPOTS_LEFT} spots left</strong>
            </div>
            <p className="pricing__banner-desc">{launchOffer.description}</p>
          </div>

          <div className="package-grid pricing__grid">
            {tiers.map((tier) => (
              <Reveal
                as="article"
                className={`package-card pricing__card ${tier.popular ? "pricing__card--popular" : ""}`}
                key={tier.id}
              >
                {tier.popular && <span className="popular-label pricing__badge">Most popular</span>}
                <div className="package-head">
                  <span className="pricing__plan-name">{tier.name}</span>
                </div>
                <div className="pricing__price-wrap">
                  <div className="price-row regular-price-row">
                    <strong className="pricing__price">{formatPrice(tier.price)}</strong>
                  </div>
                  {showLaunch && tier.launchPrice && (
                    <div className="price-row launch-price-row">
                      <span className="price-label launch-price">Launch price: <strong className="pricing__price launch-price">{formatPrice(tier.launchPrice)}</strong> {LAUNCH_SPOTS_LEFT > 0 && `(first ${LAUNCH_SPOTS_LEFT} clients)`}</span>
                    </div>
                  )}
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
                  {(expanded[tier.id] ? tier.deliverables : tier.deliverables.slice(0, 5)).map((line) => (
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
                  {tier.deliverables.length > 5 && (
                    <li>
                      <button className="expand-features" onClick={() => toggleExpand(tier.id)}>
                        {expanded[tier.id] ? "See fewer features" : "See all features"}
                      </button>
                    </li>
                  )}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Bundles Section */}
        <div className="pricing-content pricing__bundles">
          <h3 className="section-subheading">Bundles &amp; savings</h3>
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
                  className="button button-primary bundle-wa-btn"
                >
                  Get this bundle <span aria-hidden="true">↗</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Add-ons & Terms Section */}
        <div className="pricing-content pricing-addons-section">
          <div className="pricing__addons reveal">
            <h3>Add-ons and extras</h3>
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

          <div className="pricing__definitions reveal">
            <h3>What's included &amp; terms</h3>
            <div className="definitions__wrap">
              <table className="definitions__table">
                <thead>
                  <tr>
                    <th scope="col">Term</th>
                    <th scope="col">What it means</th>
                  </tr>
                </thead>
                <tbody>
                  {terms.map((item) => (
                    <tr key={item.term}>
                      <th scope="row">{item.term}</th>
                      <td>{item.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}