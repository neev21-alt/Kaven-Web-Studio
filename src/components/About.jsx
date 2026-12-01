import { site } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function About() {
  const { about } = site;
  return (
    <section className="about-section section" id="about" aria-label="About the designer">
      <div className="container about-layout about-short">
        <div className="about-brand-wrap reveal">
          <span className="brand-mark about-logo">
            <img src="/favicon-512.png" alt="Kaven Web Studio" width="72" height="72" />
          </span>
        </div>
        <div className="about-copy reveal">
          <p className="eyebrow">ABOUT</p>
          <h2>{about.heading}</h2>
          <p>{about.bio}</p>
        </div>
      </div>
    </section>
  );
}
