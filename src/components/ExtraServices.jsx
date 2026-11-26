import { site } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function ExtraServices() {
  return <section className="extras-section section" aria-label="Additional services">
    <div className="container extras-layout">
      <div className="extras-intro reveal"><p className="eyebrow">NEED A LITTLE EXTRA?</p><h2>Small add-ons.<br /><em>Big help.</em></h2><p>Keep things current as your business grows.</p></div>
      <div className="extras-list">
        {site.pricing.addOns.map((item) => <Reveal className="extra-row" key={item.name}>
          <div><span>{item.name}</span><small>{item.desc}</small></div><b>₹{item.price.toLocaleString("en-IN")} {item.period}</b>
        </Reveal>)}
      </div>
    </div>
  </section>;
}
