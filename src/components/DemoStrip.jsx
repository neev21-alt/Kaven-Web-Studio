import { site, isPlaceholder } from "../data/site.js";
import Device from "./Device.jsx";
import Reveal from "./Reveal.jsx";

export default function DemoStrip() {
  return <section className="work-section section" id="demos" aria-label="Concept demos">
    <div className="container">
      <div className="section-heading reveal">
        <div><p className="eyebrow">SELECTED CONCEPTS <span>— 01 / {String(site.demos.length).padStart(2, "0")}</span></p><h2>Good websites<br />make a good <em>first hello.</em></h2></div>
        <p>Explore two concepts showing how a thoughtful website can guide a customer to the next step.</p>
      </div>
      <div className="work-list">
        {site.demos.map((demo, index) => <Reveal className={`work-card ${index % 2 ? "work-card-reverse" : ""}`} key={demo.id}>
          <div className={`work-visual work-${demo.kind}`}>
            <span className="concept-label"><i />CONCEPT DEMO</span>
            <div className={`device-pair ${demo.desktop ? "" : "device-pair-single"}`}>
              {demo.desktop && <Device src={demo.desktop} alt={`${demo.label} homepage displayed on a desktop screen`} />}
              <Device src={demo.mobile} alt={demo.alt} mobile />
            </div>
            {!isPlaceholder(demo.link) && <a className="demo-try" href={demo.link} target="_blank" rel="noreferrer" aria-label={`Try ${demo.label} live`}><span aria-hidden="true">▶</span> Try Live</a>}
            <span className="visual-index">0{index + 1} / {String(site.demos.length).padStart(2, "0")}</span>
          </div>
          <div className="work-info demo-card__body">
            <p className="eyebrow">{demo.category}</p>
            <h3 className="demo-card__title">{demo.label}</h3>
            <p className="demo-card__desc">{demo.description}</p>
            {isPlaceholder(demo.link) ? <span className="button button-primary demo-live-button">Preview link coming soon</span> : <a className="button button-primary demo-live-button" href={demo.link} target="_blank" rel="noreferrer">View live site <span>↗</span></a>}
          </div>
        </Reveal>)}
      </div>
    </div>
  </section>;
}
