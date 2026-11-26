import { site, instagramUrl } from "../data/site.js";

const links = [["Demos", "#demos"], ["Work", "#work"], ["Pricing", "#pricing"], ["Process", "#process"], ["FAQ", "#faq"], ["Contact", "#contact"]];

export default function Footer({ pricingPage = false }) {
  const href = (value) => pricingPage ? `/${value}` : value;
  return <footer className="footer">
    <div className="container footer-top">
      <a className="wordmark footer-wordmark" href={pricingPage ? "/" : "#top"}>
        <span className="brand-mark"><img src="/favicon-512.png" alt="" aria-hidden="true" /></span>
        <span>{site.name}<small>WEB DESIGN</small></span>
      </a>
      <p>{site.brandLine}<br />{site.city}</p>
      <div className="footer-links">{links.map(([label, target]) => <a key={label} href={href(target)}>{label}</a>)}<a href={instagramUrl()} target="_blank" rel="noreferrer">Instagram</a></div>
      <a className="made-by" href={pricingPage ? "/" : "#top"}>Made by {site.founder} <span>↑</span></a>
    </div>
    <div className="container footer-bottom"><span>{site.footer.copyright}</span><span>Designed with care in Mumbai.</span><a href={pricingPage ? "/" : "#top"}>Back to top ↑</a></div>
  </footer>;
}
