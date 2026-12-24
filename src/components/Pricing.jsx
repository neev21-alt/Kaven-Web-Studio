import React, { useState } from "react";
import { site, generalMessage, whatsappUrl, LAUNCH_SPOTS_LEFT, bundles } from "../data/site.js";
import Reveal from "./Reveal.jsx";

const formatPrice = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

export default function Pricing() {
  const { tiers, addOns, note, launchOffer, terms, LAUNCH_SPOTS_LEFT } = site.pricing;
const showLaunch = LAUNCH_SPOTS_LEFT > 0;
  const [activeTab, setActiveTab] = useState("packages");
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (id) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const tabs = [
    { id: "packages", label: "Packages" },
    { id: "bundles", label: "Bundles" },
    { id: "terms", label: "Extras and terms" },
  ];

  const tierIcons = {
    starter: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="22" y1="12" x2="2" y2="12" />
        <path d="M21 12a9 9 0 0 1-9 9 9 9 0 0 1-9-9 9 9 0 0 1 9-9 9 9 0 0 1 9 9z" />
      </svg>
    ),
    standard: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    ),
    premium: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="2" y1="22" x2="22" y2="2" />
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
  };

  return (
    <section className="packages-section section" id="pricing" aria-label="Website packages and pricing">
      <div className="container">
        <div className="section-heading centered reveal">
          <div>
            <p className="eyebrow">Straightforward pricing</p>
            <h2>
              A good fit for <em>your next step.</em>
            </h2>
          </div>
          <p>All prices are in ₹. Domain registration and hosting are paid separately.</p>
        </div>

        {/* Launch badge */}
        <div className="launch-badge reveal">
          <span className="launch-badge-icon">🚀</span>
          <strong className="launch-badge-desc">Launch offer: {LAUNCH_SPOTS_LEFT} spots left</strong>
        </div>

        {/* Launch line */}
        <p className="pricing__launch-note reveal">{launchOffer.description}</p>

        {/* Tab navigation */}
        <nav className="pricing__tabs" aria-label="Pricing sections">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`pricing__tab ${activeTab === tab.id ? "pricing__tab--active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
              role="tab"
              aria-selected={activeTab === tab.id}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Tab panels */}
        <div className="pricing__tab-panels">
          {/* Packages */}
          <div className={`pricing__panel ${activeTab === "packages" ? "pricing__panel--active" : ""}`} id="panel-packages" hidden={activeTab !== "packages"} role="tabpanel" aria-labelledby="panel-packages-heading">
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
                    {tier.launchPrice && (
                      <div className="price-row launch-price-row">
                        <span className="price-label">Launch price:</span>
                        <strong className="pricing__price launch-price">{formatPrice(tier.launchPrice)}</strong>
                      </div>
                    )}
                    <div className="price-row regular-price-row">
                      <span className="price-label">Regular price:</span>
                      <strong className="pricing__price regular-price">{formatPrice(tier.price)}</strong>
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

          {/* Bundles */}
          <div className={`pricing__panel ${activeTab === "bundles" ? "pricing__panel--active" : ""}`} id="panel-bundles" hidden={activeTab !== "bundles"} role="tabpanel" aria-labelledby="panel-bundles-heading">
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
            <p className="bundles-note">Bundle prices are not combined with the launch discount.</p>
          </div>

          {/* Extras and terms */}
          <div className={`pricing__panel ${activeTab === "terms" ? "pricing__panel--active" : ""}`} id="panel-terms" hidden={activeTab !== "terms"} role="tabpanel" aria-labelledby="panel-terms-heading">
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
              <h3>What’s included &amp; terms</h3>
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
      </div>
    </section>
  );
}
