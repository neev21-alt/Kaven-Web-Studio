import { site, generalMessage, whatsappUrl } from "../data/site.js";

export default function Hero() {
  const { hero } = site;
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> {hero.trustBadge}
          </p>
          <h1>Free homepage mockup in 48 hours. Full website in 3 to 14 days.</h1>
          <p className="hero-sub">{hero.subhead}</p>

          <div className="button-row">
            <a
              className="button button-primary"
              href={hero.ctaPrimary.href}
              target="_blank"
              rel="noreferrer"
            >
              {hero.ctaPrimary.label} <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-outline" href={hero.ctaSecondary.href}>
              {hero.ctaSecondary.label} <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="chips">
            {["Mobile-First", "Fixed ₹ Pricing", "WhatsApp & Call Buttons", "Concept Demos"].map((item) => (
              <span key={item}>
                <i aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-showcase" aria-label="WhatsApp order conversion simulation preview">
          <div className="whatsapp-mockup-card">
            {/* Header */}
            <div className="wa-card-header">
              <div className="wa-avatar">
                <span>☕</span>
              </div>
              <div className="wa-header-info">
                <strong>Brew &amp; Bliss Cafe</strong>
                <small>Online • Direct WhatsApp Order</small>
              </div>
              <span className="wa-status-dot" />
            </div>

            {/* Chat Body */}
            <div className="wa-chat-body">
              <div className="wa-message incoming">
                <p>Hi! Just tapped the link on your Instagram bio. I’d like to place an order for takeaway: 2x Cappuccino &amp; 1x Walnut Brownie for 5 PM. Can you confirm?</p>
                <span className="wa-time">4:32 PM</span>
              </div>

              <div className="wa-message outgoing">
                <p>Order confirmed! ✅ Your table &amp; treats will be ready at 5 PM. See you soon!</p>
                <span className="wa-time">4:33 PM • Read</span>
              </div>
            </div>

            {/* Quick action bar */}
            <div className="wa-action-bar">
              <span>💬 Message received via website link</span>
            </div>
          </div>

          {/* Floating Badges */}
          <div className="hero-floating-badge badge-speed">
            <span>⚡</span>
            <div>
              <strong>48-Hour Delivery</strong>
              <small>From mockup to live site</small>
            </div>
          </div>

          <div className="hero-floating-badge badge-conversion">
            <span>📈</span>
            <div>
              <strong>Instagram → WhatsApp</strong>
              <small>Turn profile clicks into orders</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
