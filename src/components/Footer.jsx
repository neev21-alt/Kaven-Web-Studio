import { site, instagramUrl } from "../data/site.js";

const footerNav = [
  ["Work", "#demos"],
  ["Services", "#services"],
  ["More", "#services-more"],
  ["Pricing", "#pricing"],
  ["Process", "#process"],
  ["About", "#about"],
  ["FAQ", "#faq"],
  ["Contact", "#contact"],
  ["Privacy Policy", "/privacy"],
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <a className="wordmark footer-wordmark" href="#top">
          <span className="brand-mark">
            <img src="/favicon-512.png" alt="" aria-hidden="true" width="36" height="36" />
          </span>
          <span className="wordmark-text">
            {site.name}
            <small>WEB DESIGN</small>
          </span>
        </a>
        <p>
          {site.brandLine}
          <br />
          {site.city}
        </p>
        <div className="footer-links">
          {footerNav.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a href={instagramUrl()} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
        <a className="made-by" href="#top">
          Made by Neev in Mumbai <span aria-hidden="true">↑</span>
        </a>
      </div>

      <div className="container footer-bottom">
        <span>{site.footer.copyright} · All rights reserved.</span>
        <span>{site.footer.tagline}</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
