import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
export default function Preloader({ onDone }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v >= 100 ? 100 : v + 4)), 40);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { if (n === 100) setTimeout(onDone, 350); }, [n, onDone]);
  return (
    <motion.div className="preloader" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
      <div className="pre-word">CONTAGION</div>
      <div className="pre-bar"><i style={{ width: n + "%" }} /></div>
      <div className="pre-num">{n}</div>
    </motion.div>
  );
}
