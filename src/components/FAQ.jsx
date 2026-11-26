import { useState } from "react";
import { site, generalMessage, whatsappUrl } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function FAQ() {
  const [openFaq, setOpenFaq] = useState(0);
  return <section className="faq-section section" id="faq">
    <div className="container faq-layout">
      <div className="faq-intro reveal"><p className="eyebrow">GOOD QUESTIONS</p><h2>A few things<br />you might <em>wonder.</em></h2><p>Still unsure? Send me a message and ask away.</p><a className="text-link" href={whatsappUrl(generalMessage)} target="_blank" rel="noreferrer">Ask me on WhatsApp <span>↗</span></a></div>
      <div className="faq-list">
        {site.faqs.map(([question, answer], index) => <Reveal as="article" className="faq-item" key={question}>
          <h3><button aria-expanded={openFaq === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>{question}<span aria-hidden="true">+</span></button></h3>
          <div id={`faq-answer-${index}`} className={`faq-answer${openFaq === index ? " faq-answer-open" : ""}`} aria-hidden={openFaq !== index}><div className="faq-answer-inner"><p>{answer}</p></div></div>
        </Reveal>)}
      </div>
    </div>
  </section>;
}
