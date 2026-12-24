import { site, whatsappUrl } from "../data/site.js";

export default function Hero() {
  const { hero } = site;
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> {hero.trustBadge}
          </p>
          <h1>Get a mobile-first website that turns Instagram visitors into WhatsApp orders — in 48 hours.</h1>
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

          {/* Trust Strip under CTAs */}
          <div className="hero-trust-strip">
            <span>✓ Free mockup</span>
            <span>✓ Fixed prices</span>
            <span>✓ Same-day WhatsApp replies</span>
            <span>✓ Based in Mumbai</span>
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

        <div className="hero-showcase" aria-label="Brew and Bliss demo preview">
          {/* Large device mockup (Phone overlapping laptop) */}
          <div className="hero-device-pair">
            <div className="hero-mockup-laptop">
              <div className="laptop-screen">
                <img
                  src="/work/cafe-desktop.webp"
                  alt="Brew and Bliss desktop preview"
                  width="500"
                  height="320"
                />
              </div>
              <div className="laptop-base" />
            </div>
            <div className="hero-mockup-phone">
              <div className="phone-screen">
                <img
                  src="/work/cafe-mobile.webp"
                  alt="Brew and Bliss mobile preview"
                  width="160"
                  height="330"
                />
              </div>
            </div>
          </div>

          {/* Floating 48-Hour Mockup Chip */}
          <div className="hero-floating-badge badge-speed">
            <span>⚡</span>
            <div>
              <strong>48-Hour Mockup</strong>
              <small>From message to preview</small>
            </div>
          </div>

          {/* Shrunken WhatsApp Chat Card */}
          <div className="whatsapp-mockup-card-mini">
            <div className="wa-card-header">
              <div className="wa-avatar"><span>☕</span></div>
              <div className="wa-header-info">
                <strong>Brew &amp; Bliss</strong>
                <small>WhatsApp Order</small>
              </div>
            </div>
            <div className="wa-chat-body">
              <div className="wa-message incoming">
                <p>Hi! Tapped your Instagram link. Order for 2x Cappuccino at 5 PM? ☕</p>
                <span className="wa-time">4:32 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

