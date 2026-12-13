import React, { useState } from "react";
import { site, generalMessage, whatsappUrl, instagramUrl } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  const { contact, meta } = site;
  const [formState, setFormState] = useState({
    name: "",
    businessName: "",
    phone: "",
    businessType: "",
    message: "",
    submitting: false,
    error: null,
    success: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState((prev) => ({ ...prev, submitting: true, error: null, success: false }));

    const formData = {
      name: formState.name,
      businessName: formState.businessName,
      phone: formState.phone,
      businessType: formState.businessType,
      message: formState.message,
    };

    try {
      const response = await fetch(import.meta.env.VITE_FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormState({ name: "", businessName: "", phone: "", businessType: "", message: "", submitting: false, success: true, error: null });
      } else {
        const err = await response.json();
        setFormState((prev) => ({ ...prev, submitting: false, error: err.message || "Form submission failed" }));
      }
    } catch (err) {
      setFormState((prev) => ({ ...prev, submitting: false, error: "Network error. Please try again." }));
    }
  };

  const formConnected = !!import.meta.env.VITE_FORM_ENDPOINT;
  const canSubmit = formConnected && formState.name && formState.businessName && formState.phone && formState.businessType;

  return (
    <section className="contact-section section" id="contact" aria-label="Contact Neev Savla">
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
        <Reveal as="article" className="contact-form-card reveal">
          {formState.success && (
            <p className="form-success">Thank you! Your message has been sent.</p>
          )}
          {formState.error && (
            <p className="form-error">{formState.error}</p>
          )}
          {!formState.success && !formState.error && (
            <form onSubmit={handleSubmit} className="enquiry-form" aria-label="Enquiry form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Name <span className="form-required">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formState.name}
                    onChange={handleChange}
                    required={formConnected}
                    disabled={!formConnected}
                  />
                  {!formConnected && (
                    <p className="form-field-note">Form not connected yet</p>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="business-name" className="form-label">
                    Business name <span className="form-required">*</span>
                  </label>
                  <input
                    type="text"
                    name="businessName"
                    id="business-name"
                    value={formState.businessName}
                    onChange={handleChange}
                    required={formConnected}
                    disabled={!formConnected}
                  />
                  {!formConnected && (
                    <p className="form-field-note">Form not connected yet</p>
                  )}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone" className="form-label">
                    Phone <span className="form-required">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    value={formState.phone}
                    onChange={handleChange}
                    required={formConnected}
                    disabled={!formConnected}
                  />
                  {!formConnected && (
                    <p className="form-field-note">Form not connected yet</p>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="business-type" className="form-label">
                    Business type <span className="form-required">*</span>
                  </label>
                  <select
                    name="businessType"
                    id="business-type"
                    value={formState.businessType}
                    onChange={handleChange}
                    required={formConnected}
                    disabled={!formConnected}
                  >
                    <option value="">Select business type</option>
                    <option value="cafe">Cafe / Restaurant</option>
                    <option value="gym">Gym / Fitness</option>
                    <option value="salon">Salon / Spa</option>
                    <option value="coaching">Coaching / Classes</option>
                    <option value="other">Other</option>
                  </select>
                  {!formConnected && (
                    <p className="form-field-note">Form not connected yet</p>
                  )}
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message <span className="form-required">*</span>
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  value={formState.message}
                  onChange={handleChange}
                  required={formConnected}
                  disabled={!formConnected}
                />
                {!formConnected && (
                  <p className="form-field-note">Form not connected yet</p>
                )}
              </div>
              <button
                type="submit"
                className="button button-primary"
                disabled={!canSubmit}
                aria-disabled={!canSubmit}
              >
                {canSubmit ? "Send Message" : "Form not connected yet"}
              </button>
            </form>
          )}
        </Reveal>
        <span className="contact-decoration" aria-hidden="true">✳</span>
      </div>
    </section>
  );
}
