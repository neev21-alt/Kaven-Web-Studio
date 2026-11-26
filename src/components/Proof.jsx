import { site } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function Proof() {
  return <section className="proof-section section" id="work" aria-label="Work">
    <div className="container">
      <div className="section-heading reveal">
        <div><p className="eyebrow">CONCEPT WORK</p><h2>Built around the<br /><em>customer’s next step.</em></h2></div>
        <p>Concept demos showing how websites help local customers take the next step.</p>
      </div>
      <div className="proof-grid">
        {site.proof.map((item) => <Reveal as="article" className="proof-card" key={item.vertical}>
          <span className="proof-vertical">{item.vertical}</span>
          <h3 className="proof__title">{item.name}</h3>
          <p className="proof-what"><strong>What this demo shows:</strong> {item.whatThisShows}</p>
          <a className="button button-primary proof__button" href={item.link} target="_blank" rel="noreferrer">View live demo <span aria-hidden="true">↗</span></a>
        </Reveal>)}
      </div>
    </div>
  </section>;
}
