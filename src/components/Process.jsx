import { site } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function Process() {
  const { prereq, steps, goodToKnow } = site.process;
  return (
    <section className="process-section section" id="process" aria-label="How we work together">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">HOW WE GET THERE</p>
            <h2>
              Simple from<br />
              <em>hello to live.</em>
            </h2>
          </div>
          <p>You’ll always know what’s happening, what I need from you, and what comes next.</p>
        </div>

        {/* Line that draws on scroll */}
        <div className="process-line" aria-hidden="true"></div>

        {/* Pre-Mockup Requirement Callout */}
        <div className="process-prereq reveal">
          <p>{prereq}</p>
        </div>

        {/* 4 Steps with line */}
        <div className="process-steps enhanced">
          {steps.map((step) => (
            <Reveal className="process-step enhanced" key={step.step}>
              <span className="process-number enhanced">0{step.step}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </Reveal>
          ))}
        </div>

        {/* Good to know */}
        <Reveal className="good-to-know">
          <div>
            <span className="good-icon" aria-hidden="true">✳</span>
            <h3>Good to know</h3>
          </div>
          <ul>
            {goodToKnow.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
