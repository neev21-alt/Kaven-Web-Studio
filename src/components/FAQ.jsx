import { useState } from "react";
import { site, generalMessage, whatsappUrl } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq-section section" id="faq" aria-label="Frequently asked questions">
      <div className="container faq-layout">
        <div className="faq-intro reveal">
          <p className="eyebrow enhanced">COMMON QUESTIONS</p>
          <h2>A few things you might <em>wonder.</em></h2>
          <p>Have a question not answered here? Send a quick WhatsApp message and ask away.</p>
          <a
            className="text-link"
            href={whatsappUrl(generalMessage)}
            target="_blank"
            rel="noreferrer"
          >
            Ask me on WhatsApp <span>↗</span>
          </a>
        </div>

        <div className="faq-list">
          {site.faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const isInitial = openIndex === 0 && index === 0;
            return (
              <Reveal as="article" className="faq-item" key={faq.q}>
                <h3>
                  <button
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-icon" aria-hidden="true">+</span>
                  </button>
                </h3>
                <div
                  id={`faq-answer-${index}`}
                  className={`faq-answer ${isOpen ? "faq-answer-open" : ""}`}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-answer-inner">
                    <p>{faq.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

