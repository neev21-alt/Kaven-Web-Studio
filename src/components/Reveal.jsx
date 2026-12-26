import React, { useEffect, useRef } from "react";

export default function Reveal({ as: Component = "div", children, className = "", ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    document.documentElement.classList.add("js-motion");
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Component ref={ref} className={`reveal ${className}`} {...props}>
      {children}
    </Component>
  );
}
