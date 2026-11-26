import { site, whatsappUrl, generalMessage } from "../data/site.js";
import { useEffect, useState } from "react";

const iconNav = [
  ["Demos", "#demos"],
  ["Work", "#work"],
  ["Pricing", "#pricing"],
  ["Process", "#process"],
  ["FAQ", "#faq"],
  ["Contact", "#contact"],
];

export default function SiteHeader({ pricingPage = false }) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (pricingPage) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) setActive(`#${current.target.id}`);
    }, { rootMargin: "-18% 0px -68% 0px", threshold: [0, .1, .4, .7] });
    iconNav.forEach(([, href]) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [pricingPage]);
  const hrefFor = (href) => pricingPage ? `/${href}` : href;
  const closeMobileNav = (event) => { event.currentTarget.closest("details")?.removeAttribute("open"); };
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href={pricingPage ? "/" : "#top"} aria-label={`${site.name} home`}>
          <span className="brand-mark"><img src="/favicon-512.png" alt="" aria-hidden="true" /></span>
          <span>{site.name}<small>WEB DESIGN</small></span>
        </a>
        <nav aria-label="Main navigation">
          {iconNav.map(([label, href]) => <a key={href} href={hrefFor(href)} className={active === href ? "is-active" : ""} aria-current={active === href ? "location" : undefined}>{label}</a>)}
        </nav>
        <a className="button button-dark header-cta" href={whatsappUrl(generalMessage)} target="_blank" rel="noreferrer">WhatsApp me <span aria-hidden="true">↗</span></a>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu"><span /><span /><span /></summary>
          <nav aria-label="Mobile navigation">
            {iconNav.map(([label, href]) => <a key={href} href={hrefFor(href)} className={active === href ? "is-active" : ""} aria-current={active === href ? "location" : undefined} onClick={closeMobileNav}>{label}</a>)}
            <a href={whatsappUrl(generalMessage)} target="_blank" rel="noreferrer" onClick={closeMobileNav}>WhatsApp me ↗</a>
          </nav>
        </details>
      </div>
    </header>
  </>;
}
