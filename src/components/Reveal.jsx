import React from "react";

export default function Reveal({ as: Component = "div", children, className = "", ...props }) {
  return (
    <Component className={className} {...props}>
      {children}
    </Component>
  );
}
