import React, { useState } from "react";
import { site, generalMessage, whatsappUrl, instagramUrl } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  const { contact, meta } = site;
  return (
    <section className="contact-section reveal" id="contact" aria-label="Contact Neev Savla">
      <div className="container contact-panel reveal">
        <div className="contact-text">
          <p className="eyebrow">{contact.eyebrow}</p>
          <h2>{contact.heading}</h2>
          <p>{contact.subtext}</p>
        </div>
        <div className="contact-actions">
          <a
            className="button button-light contact-whatsapp"
            href={whatsappUrl(generalMessage)}
            target="_blank"
            rel="noreferrer"
          >
            Start a WhatsApp chat <span aria-hidden="true">↗</span>
          </a>
          <a href={`mailto:${meta.email}`} className="contact-link">
            {meta.email}
          </a>
          <a href={instagramUrl()} target="_blank" rel="noreferrer" className="contact-link">
            Instagram {meta.instagram}
          </a>
        </div>
        <span className="contact-decoration" aria-hidden="true">✳</span>
      </div>
    </section>
  );
}