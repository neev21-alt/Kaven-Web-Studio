import { useState, useEffect } from "react";
import { site, whatsappUrl, generalMessage } from "../data/site.js";

const navLinks = [
  ["Work", "#demos"],
  ["Services", "#services"],
  ["Pricing", "#pricing"],
  ["Process", "#process"],
  ["About", "#about"],
  ["FAQ", "#faq"],
];

export default function SiteHeader() {
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    // IntersectionObserver logic for active class...
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.2, 0.5, 0.8] }
    );

    navLinks.forEach(([, href]) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className={`site-header ${isScrolled ? "scrolled" : ""}`}>
      <div className="container header-inner">
        <a className="wordmark" href="#top" aria-label={`${site.name} home`}>
          <span className="brand-mark">
            <img src="/favicon-512.png" alt="" aria-hidden="true" width="40" height="40" />
          </span>
          <span className="wordmark-text">
            {site.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={active === href ? "is-active" : ""}
              aria-current={active === href ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Desktop Header CTA */}
        <a
          className="button button-dark header-cta"
          href={whatsappUrl(generalMessage)}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp me <span aria-hidden="true">↗</span>
        </a>

        {/* Mobile Nav Toggle */}
        <button
          className="mobile-nav-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Mobile Dropdown Drawer */}
        {menuOpen && (
          <nav className="mobile-nav-drawer" aria-label="Mobile navigation">
            {navLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={active === href ? "is-active" : ""}
              >
                {label}
              </a>
            ))}
            <a
              className="button button-primary mobile-drawer-cta"
              href={whatsappUrl(generalMessage)}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              WhatsApp me <span>↗</span>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
