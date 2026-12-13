import React from "react";
import { site } from "../data/site.js";

export default function Privacy() {
  return (
    <main className="privacy-page section">
      <div className="container" style={{ maxWidth: "800px" }}>
        <a href="/" className="back-link" style={{ display: "inline-block", marginBottom: "2rem" }}>
          ← Back to Kaven Web Studio
        </a>
        <h1>Privacy Policy</h1>
        <p className="subtitle">Effective Date: {new Date().toLocaleDateString("en-IN")}</p>

        <section style={{ marginTop: "2rem" }}>
          <h2>1. Information We Collect</h2>
          <p>
            When you visit Kaven Web Studio or submit an enquiry via our form or WhatsApp, we collect information you provide directly, such as your name, business name, phone number, and message content.
          </p>
        </section>

        <section style={{ marginTop: "1.5rem" }}>
          <h2>2. How We Use Your Information</h2>
          <p>
            We use the information collected solely to respond to your enquiries, discuss potential projects, provide services, and maintain client relationships. We do not sell or share your personal data with third parties for marketing purposes.
          </p>
        </section>

        <section style={{ marginTop: "1.5rem" }}>
          <h2>3. Testimonials and Portfolios</h2>
          <p>
            Testimonials and project showcases are only featured on our website with explicit client permission.
          </p>
        </section>

        <section style={{ marginTop: "1.5rem" }}>
          <h2>4. Third-Party Services</h2>
          <p>
            Our website uses third-party hosting (Vercel) and analytics. These platforms may collect anonymous usage metrics according to their own privacy policies.
          </p>
        </section>

        <section style={{ marginTop: "1.5rem" }}>
          <h2>5. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please email us at{" "}
            <a href={`mailto:${site.meta.email}`}>{site.meta.email}</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
