import { site } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function Demos() {
  return (
    <section className="work-section section" id="demos" aria-label="Selected live concept demos">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">SELECTED WORK</p>
            <h2>
              Good websites make a<br />
              <em>great first impression.</em>
            </h2>
          </div>
          <p>
            Explore two sample concept demos showing how a thoughtful website guides customers to call, visit, or order on WhatsApp.
          </p>
        </div>

        <div className="work-list">
          {site.demos.map((demo, index) => (
            <Reveal
              as="article"
              className={`work-card enhanced ${index % 2 === 1 ? "work-card-reverse" : ""}`}
              key={demo.id}
            >
              <div className={`work-visual work-${demo.kind}`}>
                <span className="concept-label">
                  <i aria-hidden="true" />
                  CONCEPT DEMO (SAMPLE)
                </span>
                <div className="device-pair demo-mockup-showcase">
                  <div className="demo-mockup-laptop">
                    <div className="laptop-screen">
                      <img
                        src={demo.desktop}
                        alt={`${demo.label} desktop preview`}
                        loading="lazy"
                        width="600"
                        height="390"
                      />
                    </div>
                    <div className="laptop-base" />
                  </div>
                  <div className="demo-mockup-phone">
                    <div className="phone-screen">
                      <img
                        src={demo.mobile}
                        alt={demo.alt}
                        loading="lazy"
                        width="180"
                        height="380"
                      />
                    </div>
                  </div>
                </div>
                <span className="visual-index" aria-hidden="true">
                  0{index + 1} / 0{site.demos.length}
                </span>
              </div>

              <div className="work-info">
                <p className="eyebrow enhanced">{demo.category}</p>
                <h3 className="demo-card__title enhanced">{demo.label}</h3>
                <p className="demo-card__desc enhanced">{demo.description}</p>
                <p className="demo-card__shows">
                  <strong>What this sample shows:</strong> {demo.whatThisShows}
                </p>
                {demo.caseSummary && (
                  <dl className="demo-case-summary">
                    <dt>Problem</dt>
                    <dd>{demo.caseSummary.problem}</dd>
                    <dt>Built</dt>
                    <dd>{demo.caseSummary.built}</dd>
                    <dt>Goal</dt>
                    <dd>{demo.caseSummary.goal}</dd>
                  </dl>
                )}
                <a
                  className="button button-primary demo-live-button"
                  href={demo.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View live sample <span aria-hidden="true">↗</span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
