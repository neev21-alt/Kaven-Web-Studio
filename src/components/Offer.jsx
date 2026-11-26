import { site, generalMessage, whatsappUrl } from "../data/site.js";

export default function Offer() {
  const { promo } = site.pricing;
  return <section className="offer-section">
    <div className="container offer-inner reveal">
      <div><p className="eyebrow">A LITTLE HEAD START</p><h2>Let’s make your<br />first impression <em>count.</em></h2></div>
      <div className="offer-copy">
        <span className="offer-stamp">−{promo.percent}%<small>FIRST {promo.clients} CLIENTS</small></span>
        <p>{promo.percent}% off for the first {promo.clients} clients, {promo.condition}.</p>
        <a className="button button-light" href={whatsappUrl(generalMessage)} target="_blank" rel="noreferrer">Ask about the offer <span>↗</span></a>
      </div>
      <span className="offer-spark" aria-hidden="true">✳</span>
    </div>
  </section>;
}
