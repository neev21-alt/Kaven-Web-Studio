import { site, instagramUrl, generalMessage, whatsappUrl } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  return <section className="contact-section section" id="contact">
    <div className="container contact-panel reveal">
      <div><p className="eyebrow">HAVE A BUSINESS IN MIND?</p><h2>Let’s get your<br />next customer <em>closer.</em></h2><p>Message me on WhatsApp with your business name and what you sell. I'll reply with next steps.</p></div>
      <div className="contact-actions">
        <a className="button button-light contact-whatsapp" href={whatsappUrl(generalMessage)} target="_blank" rel="noreferrer">Start a WhatsApp chat <span>↗</span></a>
        <a href={`mailto:${site.meta.email}`}>{site.meta.email}</a>
        <a href={instagramUrl()} target="_blank" rel="noreferrer">Instagram {site.meta.instagram}</a>
      </div>
      <span className="contact-decoration" aria-hidden="true">✳</span>
    </div>
  </section>;
}
