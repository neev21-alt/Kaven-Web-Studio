import { useEffect } from "react";
import Footer from "../components/Footer.jsx";
import Offer from "../components/Offer.jsx";
import PricingTable from "../components/PricingTable.jsx";
import Process from "../components/Process.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import Analytics from "../components/Analytics.jsx";
import StickyWhatsApp from "../components/StickyWhatsApp.jsx";
import { site } from "../data/site.js";

export default function Pricing() {
  useEffect(() => {
    const title = "Pricing · Kaven Web Studio";
    const description = "Fixed-price website packages for cafes, gyms and local businesses. See package details and launch pricing from Kaven Web Studio.";
    const pricingUrl = `${site.siteUrl}/pricing`;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", pricingUrl);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", pricingUrl);
  }, []);

  return <>
    <SiteHeader pricingPage />
    <main id="main" className="pricing-page">
      <section className="page-hero">
        <div className="container centered">
          <p className="eyebrow">KAVEN WEB STUDIO · PRICING</p>
          <h1>Simple, <em>fixed prices.</em></h1>
          <p>Choose a package that fits your business. Every project starts with a free homepage mockup.</p>
        </div>
      </section>
      <PricingTable standalone />
      <Process />
      <Offer />
    </main>
    <Footer pricingPage />
    <Analytics />
    <StickyWhatsApp />
  </>;
}
