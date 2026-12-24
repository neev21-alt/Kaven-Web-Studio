import { useState } from "react";
import { site, generalMessage, whatsappUrl } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq-section section" id="faq" aria-label="Frequently asked questions">
      <div className="container faq-layout">
        <div className="faq-intro reveal">
          <p className="eyebrow">COMMON QUESTIONS</p>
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

.faq-item {
  margin-bottom: 16px;
  animation: slideUp 0.3s ease-out forwards;
}

.faq-item:first-child {
  animation-delay: 0ms;
}

.faq-item:nth-child(2) {
  animation-delay: 50ms;
}

.faq-item:nth-child(3) {
  animation-delay: 100ms;
}

.faq-item:nth-child(4) {
  animation-delay: 150ms;
}

.faq-item:nth-child(5) {
  animation-delay: 200ms;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.faq-answer {
  overflow: hidden;
  transition: max-height 0.4s ease-out, padding 0.3s ease-out;
}

.faq-answer-open {
  max-height: 500px;
  padding-top: 16px;
}

.faq-answer p {
  margin: 0;
}

@media (max-width: 640px) {
  .faq-answer-open {
    max-height: 600px;
    padding-top: 12px;
  }
}
