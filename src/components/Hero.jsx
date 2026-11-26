import { site } from "../data/site.js";

export default function Hero() {
  const { hero } = site;
  return <section className="hero" id="top">
    <div className="container hero-grid">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> {hero.trustBadge}</p>
        <h1>{hero.headline}</h1>
        <p className="hero-sub">{hero.subhead}</p>
        <div className="button-row">
          <a className="button button-primary" href={hero.ctaPrimary.href} target="_blank" rel="noreferrer">{hero.ctaPrimary.label} <span>↗</span></a>
          <a className="button button-outline" href={hero.ctaSecondary.href}>{hero.ctaSecondary.label} <span>↓</span></a>
        </div>
        <div className="chips">
          {["Mobile-first", "Clear pricing", "WhatsApp and Call buttons", "Concept demos"].map((item) => <span key={item}><i />{item}</span>)}
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-note note-top">Made for your neighbourhood <b>↗</b></div>
        <div className="hero-card">
          <div className="mini-browser"><i /><i /><i /><span>yourbusiness.in</span></div>
          <div className="mini-visual"><span>GOOD THINGS<br />HAPPEN HERE.</span><b>✳</b></div>
          <div className="mini-lines"><i /><i /><i /></div>
          <div className="mini-footer"><span>OPEN TODAY</span><b>Find us ↗</b></div>
        </div>
        <div className="hero-note note-bottom"><b>01</b> thoughtful by design</div>
      </div>
    </div>
  </section>;
}
