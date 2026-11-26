import { site, generalMessage, whatsappUrl } from "../data/site.js";
import Reveal from "./Reveal.jsx";

const formatPrice = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

export default function PricingTable({ standalone = false }) {
  const { tiers, addOns, note, launchOffer } = site.pricing;
  return <section className="packages-section section" id="pricing" aria-label="Website packages and pricing">
    <div className="container">
      {standalone ? <div className="section-heading centered reveal"><p className="eyebrow">WEBSITE PACKAGES</p><h2>Simple, <em>fixed prices.</em></h2><p>Every package starts with a free homepage mockup.</p></div> : <div className="section-heading centered reveal"><p className="eyebrow">STRAIGHTFORWARD PRICING</p><h2>A good fit for <em>your next step.</em></h2><p>Clear packages. Pick the level that works for your business.</p></div>}
      <div className="pricing__banner" aria-label={`${launchOffer.label}: ${launchOffer.description}`}>
        <strong className="pricing__banner-label">{launchOffer.label}</strong>
        <span className="pricing__banner-desc">{launchOffer.description}</span>
        <div className="pricing__banner-prices">
          <span>Starter {formatPrice(launchOffer.prices.starter)}</span>
          <span>Standard {formatPrice(launchOffer.prices.standard)}</span>
          <span>Premium {formatPrice(launchOffer.prices.premium)}</span>
        </div>
      </div>
      <div className="package-grid pricing__grid">
        {tiers.map((tier) => <Reveal as="article" className={`package-card pricing__card ${tier.popular ? "package-popular" : ""}`} key={tier.id}>
          {tier.popular && <span className="popular-label pricing__badge">MOST POPULAR</span>}
          <div className="package-head"><span className="pricing__plan-name">{tier.name}</span><strong className="pricing__price">{formatPrice(tier.price)}</strong></div>
          <p className="pricing__period">One-time</p>
          <p className="package-meta"><span>{tier.pages}</span><i aria-hidden="true" /><span>{tier.time}</span></p>
          <a className={`button ${tier.popular ? "button-primary" : "button-outline"} package-button`} href={whatsappUrl(`${generalMessage}\nI’m interested in the ${tier.name} package.`)} target="_blank" rel="noreferrer">Get a Free Mockup <span>↗</span></a>
          <ul className="pricing__features">{tier.deliverables.map((line) => <li key={line}><svg className="check" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8 3.1 3.1L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>{line}</li>)}</ul>
        </Reveal>)}
      </div>
      <p className="pricing__note">{note}</p>
      <details className="pricing__definitions">
        <summary>What’s included &amp; terms</summary>
        <div className="definitions__wrap">
          <ul className="definitions__list">
            <li><strong>Revision round:</strong> One batch of changes sent together. A new round starts when you send the next batch.</li>
            <li><strong>Basic SEO:</strong> Page titles, meta descriptions, sitemap, Google Maps embed and mobile-friendly setup.</li>
            <li><strong>Support:</strong> Fixing bugs and answering questions about the site delivered. It does not include new pages or features.</li>
            <li><strong>Menu update:</strong> One request, up to 10 item or price changes.</li>
            <li><strong>Monthly care plan:</strong> Up to 3 small edits a month (text, prices, photos), done within 2 working days.</li>
            <li><strong>Extra page:</strong> A standard page such as gallery or offers. Custom features are quoted separately.</li>
            <li><strong>Client delays:</strong> If materials are not received within 7 days of the advance, the delivery date moves accordingly.</li>
            <li><strong>Cancellation:</strong> The 50% advance is not refundable once building has started.</li>
            <li><strong>Hosting and domain:</strong> You own the domain and pay its renewal; I help you set it up.</li>
          </ul>
        </div>
      </details>
      {addOns?.length > 0 && <details className="pricing__addons">
        <summary>Add-on services</summary>
        <div className="addons__table-wrap"><table className="addons__table"><thead><tr><th scope="col">Service</th><th scope="col">Price</th><th scope="col">Details</th></tr></thead><tbody>
          {addOns.map((item) => <tr key={item.name}><th scope="row">{item.name}</th><td>{formatPrice(item.price)}{item.period}</td><td>{item.desc}</td></tr>)}
        </tbody></table></div>
      </details>}
    </div>
  </section>;
}
