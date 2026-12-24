import React from "react";

export default function Marquee() {
  const items = ["Cafes", "Gyms", "Salons", "Coaching classes", "Local shops"];

  // Tripling items to ensure smooth infinite loop
  const displayItems = [...items, ...items, ...items];

  return (
    <div className="marquee-strip">
      <div className="marquee-content">
        {displayItems.map((item, index) => (
          <span key={index} className="marquee-item">
            {item}
            <span className="marquee-dot">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
