import { site } from "../data/site.js";
import Reveal from "./Reveal.jsx";

const icons = ["▤", "⌖", "↗", "▣", "⌕", "⚡"];

export default function Benefits() {
  return <section className="benefits-section section">
    <div className="container">
      <div className="section-heading reveal">
        <div><p className="eyebrow">THE GOOD STUFF</p><h2>Everything you need.<br /><em>Nothing you don’t.</em></h2></div>
        <p>Small details make a big difference. Your site comes ready to help customers take the next step.</p>
      </div>
      <div className="benefit-grid">
        {site.benefits.map((benefit, index) => <Reveal className="benefit-card" key={benefit}>
          <span className="benefit-icon" aria-hidden="true">{icons[index % icons.length]}</span>
          <h3>{benefit}</h3><span className="benefit-number">0{index + 1}</span>
        </Reveal>)}
      </div>
    </div>
  </section>;
}
