import { useEffect } from "react";
import { site } from "../data/site.js";

export default function Analytics() {
  useEffect(() => {
    if (!import.meta.env.PROD) return;

    if (site.meta.plausibleDomain && !document.querySelector("script[data-kaven-plausible]")) {
      const plausible = document.createElement("script");
      plausible.defer = true;
      plausible.dataset.domain = site.meta.plausibleDomain;
      plausible.dataset.kavenPlausible = "true";
      plausible.src = "https://plausible.io/js/script.js";
      document.head.append(plausible);
    }

    const clarityId = site.meta.clarityId?.trim();
    if (clarityId && !/^YOUR_|\[/.test(clarityId) && !document.querySelector("script[data-kaven-clarity]")) {
      window.clarity ||= (...args) => ((window.clarity.q ||= []).push(args));
      const clarity = document.createElement("script");
      clarity.async = true;
      clarity.dataset.kavenClarity = "true";
      clarity.src = `https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`;
      document.head.append(clarity);
    }
  }, []);

  return null;
}
