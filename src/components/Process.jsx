import { site } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function Process() {
  return <section className="process-section section" id="process" aria-label="How it works">
    <div className="container">
      <div className="section-heading reveal">
        <div><p className="eyebrow">HOW WE GET THERE</p><h2>Simple from<br /><em>hello to live.</em></h2></div>
        <p>You’ll know what’s happening, what I need from you and what comes next.</p>
      </div>
      <div className="process-prereq reveal">
        <p>To start your free mockup I need your business name, 2-3 photos or your Instagram link, and your menu or plan list.</p>
      </div>
      <div className="process-grid reveal">
        {site.process.map((step) => <Reveal className="process-step" key={step.step}>
          <span className="process-number">0{step.step}</span><h3>{step.title}</h3><p>{step.desc}</p>
        </Reveal>)}
      </div>
      <Reveal className="good-to-know">
        <div><span className="good-icon" aria-hidden="true">✳</span><h3>Good to know</h3></div>
        <ul>
          <li>Final files and domain are handed over after full payment.</li>
          <li>You provide your photos, menu or plans, and logo.</li>
          <li>Domain and hosting are paid separately.</li>
        </ul>
      </Reveal>
    </div>
  </section>;
}
