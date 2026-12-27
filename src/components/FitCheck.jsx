import { site, whatsappUrl } from "../data/site.js";

export default function FitCheck() {
  const { fitCheck } = site;
  return (
    <section className="fit-check-section section" id="fit-check" aria-label="Is this for you?">
      <div className="container">
        <div className="section-heading centered">
          <div>
            <p className="eyebrow">IS THIS FOR YOU?</p>
            <h2>
              A good fit if you run a local business. Not the right fit for everything.
            </h2>
          </div>
        </div>

        <div className="fit-check-grid">
          <div className="fit-card fit-card-best">
            <div className="fit-icon" aria-hidden="true">✓</div>
            <h3 className="fit-title">Best for</h3>
            <ul className="fit-list">
              {fitCheck.bestFor.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="fit-card fit-card-not">
            <div className="fit-icon" aria-hidden="true">✗</div>
            <h3 className="fit-title">Not the right fit</h3>
            <ul className="fit-list">
              {fitCheck.notFor.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="fit-cta">
          <p>
            Not sure which one you are?{" "}
            <a
              className="text-link"
              href={whatsappUrl("Hi Kaven Web Studio, I'm not sure if your services are right for my business. Can you help?")}
              target="_blank"
              rel="noreferrer"
            >
              Message me on WhatsApp and I&apos;ll tell you honestly. <span>↗</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}