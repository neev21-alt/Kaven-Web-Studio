import Reveal from "./Reveal.jsx";

export default function About() {
  return <section className="about-section section" id="about">
    <div className="container about-layout about-short">
      <div className="about-brand-wrap reveal">
        <span className="brand-mark about-logo"><img src="/favicon-512.png" alt="Kaven Web Studio" /></span>
      </div>
      <div className="about-copy reveal">
        <p className="eyebrow">ABOUT</p>
        <h2>About <em>Kaven Web Studio.</em></h2>
        <p>I'm Neev, a student web designer in Mumbai. I build fast, simple websites for cafes, gyms and local shops. Free mockup first, you pay only after you approve.</p>
      </div>
    </div>
  </section>;
}
