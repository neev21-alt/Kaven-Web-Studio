import { site, whatsappUrl } from "../data/site.js";

export default function Hero() {
  const { hero } = site;
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>Free homepage mockup in 48 hours. Full website in 3 to 14 days.</h1>
          <p className="hero-sub">{hero.subhead}</p>

          <div className="button-row">
            <a
              className="button button-primary"
              href={hero.ctaPrimary.href}
              target="_blank"
              rel="noreferrer"
            >
              Get a Free Mockup on WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-outline" href={hero.ctaSecondary.href}>
              See Live Demos <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="hero-trust-line">
            Free mockup · Fixed prices · Same-day WhatsApp replies · Based in Mumbai
          </div>
        </div>

        <div className="hero-showcase" aria-label="Brew and Bliss demo preview">
          {/* Large device composition (Phone over laptop) */}
          <div className="hero-device-composition">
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

          {/* One small floating chip */}
          <div className="hero-floating-chip">
            <span>⚡</span>
            <strong>48-Hour Mockup</strong>
          </div>
        </div>
      </div>
    </section>
  );
}


