import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { site } from "./src/data/site.js";

function productionMetadata() {
  const siteUrl = site.siteUrl.replace(/\/$/, "");
  const escapeHtml = (value) => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: site.founder,
        jobTitle: "Web Designer",
        address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
        email: site.meta.email,
        url: `${siteUrl}/`,
        worksFor: { "@type": "ProfessionalService", name: site.name, url: `${siteUrl}/` },
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        name: site.name,
        description: site.meta.description,
        areaServed: { "@type": "AdministrativeArea", name: "Mumbai, Maharashtra, India", identifier: "IN-MH" },
        founder: { "@type": "Person", name: site.founder },
        telephone: site.meta.phone,
        email: site.meta.email,
        priceRange: "₹₹",
        sameAs: [`https://instagram.com/${site.meta.instagram.replace(/^@/, "")}/`, `https://wa.me/${site.meta.whatsapp}`],
        url: `${siteUrl}/`,
      },
      {
        "@type": "Service",
        name: "Website design for cafes, gyms, startups and local businesses",
        serviceType: "Website design for cafés, gyms, startups and local businesses",
        provider: { "@type": "Organization", name: site.name, url: `${siteUrl}/` },
        areaServed: { "@type": "AdministrativeArea", name: "Mumbai, Maharashtra, India", identifier: "IN-MH" },
      },
    ],
  };
  return {
    name: "production-metadata",
    transformIndexHtml(html) {
      return html
        .replaceAll("__SITE_URL__", siteUrl)
        .replaceAll("__SITE_TITLE__", escapeHtml(site.meta.title))
        .replaceAll("__SITE_DESCRIPTION__", escapeHtml(site.meta.description))
        .replaceAll("__OG_IMAGE__", `${siteUrl}${site.meta.ogImage}`)
        .replaceAll("__JSONLD__", JSON.stringify(jsonLd).replaceAll("<", "\\u003c"));
    },
    closeBundle() {
      const sitemap = readFileSync(resolve("public", "sitemap.xml"), "utf8").replaceAll("__SITE_URL__", siteUrl);
      const robots = readFileSync(resolve("public", "robots.txt"), "utf8").replaceAll("__SITE_URL__", siteUrl);
      writeFileSync(resolve("dist", "sitemap.xml"), sitemap);
      writeFileSync(resolve("dist", "robots.txt"), robots);
    },
  };
}

export default defineConfig({ plugins: [react(), productionMetadata()] });
