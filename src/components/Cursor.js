import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
export default function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 35 }), sy = useSpring(y, { stiffness: 500, damping: 35 });
  const [big, setBig] = useState(false), [label, setLabel] = useState(""), [seen, setSeen] = useState(false);
  const fine = typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;
  useEffect(() => {
    if (!fine) return;
    document.documentElement.classList.add("has-cursor");
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY); setSeen(true);
      const t = e.target.closest && e.target.closest("[data-cursor], a, button");
      setBig(!!t); setLabel((t && t.dataset && t.dataset.cursor) || "");
    };
    window.addEventListener("mousemove", move);
    return () => { window.removeEventListener("mousemove", move); document.documentElement.classList.remove("has-cursor"); };
  }, [fine, x, y]);
  if (!fine) return null;
  return (
    <motion.div className={`cursor ${big ? "small" : ""}`} style={{ x: sx, y: sy, opacity: seen ? 1 : 0 }}>
      <span>{label}</span>
    </motion.div>
  );
}