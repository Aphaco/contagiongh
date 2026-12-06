import React from "react";
export default function Marquee({ items, reverse }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`marquee ${reverse ? "rev" : ""}`} aria-hidden="true">
      <div className="marquee-track">{row.map((t, i) => <span key={i}>{t}<b>✺</b></span>)}</div>
    </div>
  );
}
