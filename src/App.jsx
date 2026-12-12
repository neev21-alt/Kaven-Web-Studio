import { useEffect } from "react";
import SiteHeader from "./components/SiteHeader.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Demos from "./components/Demos.jsx";
import Process from "./components/Process.jsx";
import Pricing from "./components/Pricing.jsx";
import MoreServices from "./components/MoreServices.jsx";
import About from "./components/About.jsx";
import FAQ from "./components/FAQ.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import StickyWhatsApp from "./components/StickyWhatsApp.jsx";

function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add("js-motion");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useReveal();

  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Demos />
        <Services />
        <Process />
        <Pricing />
        <MoreServices />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <StickyWhatsApp />
    </>
  );
}
