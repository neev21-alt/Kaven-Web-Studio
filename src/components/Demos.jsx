import { useState, useEffect } from "react";
import { site } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function Demos() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const cards = document.querySelectorAll(".sticky-work-card");
      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.3) {
          setActiveIndex(idx);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeDemo = site.demos[activeIndex] || site.demos[0];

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

        {/* Desktop Sticky Split Layout & Mobile Stack */}
        <div className="work-sticky-container">
          {/* Pinned Visual Side (Desktop sticky) */}
          <div className="work-visual-pinned">
            <div className={`work-visual work-${activeDemo.kind} active-visual-frame`}>
              <span className="concept-label">
                <i aria-hidden="true" />
                CONCEPT DEMO (SAMPLE)
              </span>
              <div className="device-pair demo-mockup-showcase">
                <div className="demo-mockup-laptop">
                  <div className="laptop-screen">
                    <img
                      key={`desk-${activeDemo.id}`}
                      src={activeDemo.desktop}
                      alt={`${activeDemo.label} desktop preview`}
                      loading="lazy"
                      width="600"
                      height="390"
                      className="crossfade-img"
                    />
                  </div>
                  <div className="laptop-base" />
                </div>
                <div className="demo-mockup-phone">
                  <div className="phone-screen">
                    <img
                      key={`mob-${activeDemo.id}`}
                      src={activeDemo.mobile}
                      alt={activeDemo.alt}
                      loading="lazy"
                      width="180"
                      height="380"
                      className="crossfade-img"
                    />
                  </div>
                </div>
              </div>
              <span className="visual-index" aria-hidden="true">
                0{activeIndex + 1} / 0{site.demos.length}
              </span>
            </div>
          </div>

          {/* Scrolling Text Side */}
          <div className="work-text-stream">
            {site.demos.map((demo, index) => (
              <div
                className="sticky-work-card"
                key={demo.id}
                data-index={index}
              >
                <div className="work-info-stream">
                  <p className="eyebrow">{demo.category}</p>
                  <h3 className="demo-card__title">{demo.label}</h3>
                  <p className="demo-card__desc">{demo.description}</p>
                  <p className="demo-card__shows">
                    <strong>What this sample shows:</strong> {demo.whatThisShows}
                  </p>
                  <a
                    className="button button-primary demo-live-button"
                    href={demo.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View live sample <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

