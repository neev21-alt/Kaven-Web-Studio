import { useEffect } from "react";
import About from "../components/About.jsx";
import Analytics from "../components/Analytics.jsx";
import Benefits from "../components/Benefits.jsx";
import Contact from "../components/Contact.jsx";
import DemoStrip from "../components/DemoStrip.jsx";
import FAQ from "../components/FAQ.jsx";
import Footer from "../components/Footer.jsx";
import Hero from "../components/Hero.jsx";
import Offer from "../components/Offer.jsx";
import Process from "../components/Process.jsx";
import Proof from "../components/Proof.jsx";
import PricingTable from "../components/PricingTable.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import StickyWhatsApp from "../components/StickyWhatsApp.jsx";

function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add("js-motion");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

export default function Index() {
  useReveal();
  return <>
    <SiteHeader />
    <main id="main">
      <Hero />
      <DemoStrip />
      <Benefits />
      <Proof />
      <PricingTable />
      <Process />
      <Offer />
      <FAQ />
      <About />
      <Contact />
    </main>
    <Footer />
    <StickyWhatsApp />
    <Analytics />
  </>;
}
