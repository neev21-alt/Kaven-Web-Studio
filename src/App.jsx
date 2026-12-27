import { useEffect, useState } from "react";
import SiteHeader from "./components/SiteHeader.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Services from "./components/Services.jsx";
import Demos from "./components/Demos.jsx";
import Process from "./components/Process.jsx";
import FitCheck from "./components/FitCheck.jsx";
import Pricing from "./components/Pricing.jsx";
import MoreServices from "./components/MoreServices.jsx";
import About from "./components/About.jsx";
import FAQ from "./components/FAQ.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import StickyWhatsApp from "./components/StickyWhatsApp.jsx";
import Privacy from "./components/Privacy.jsx";

export default function App() {
  const [route, setRoute] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setRoute(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  if (route === "/privacy") {
    return <Privacy />;
  }

  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Marquee />
        <Demos />
        <Services />
        <Process />
        <FitCheck />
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
