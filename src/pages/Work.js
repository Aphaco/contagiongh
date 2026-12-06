import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { img, projects } from "../data/images";
import "./styles/global.css"

function Tilt({ children, ...p }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
  };
  const leave = (e) => (e.currentTarget.style.transform = "");
  return <div {...p} onMouseMove={move} onMouseLeave={leave}>{children}</div>;
}
export default function Work() {
  const cats = ["All", ...new Set(projects.map((p) => p.cat))];
  const [f, setF] = useState("All"), [sel, setSel] = useState(null);
  const list = projects.filter((p) => f === "All" || p.cat === f);
  useEffect(() => {
    const k = (e) => {
      if (sel === null) return;
      if (e.key === "Escape") setSel(null);
      if (e.key === "ArrowRight") setSel((s) => (s + 1) % list.length);
      if (e.key === "ArrowLeft") setSel((s) => (s - 1 + list.length) % list.length);
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [sel, list.length]);
  return (
    <>
      <section className="page-hero"><h1 className="mega">Our work</h1><p className="lead">A look at our most impactful projects.</p></section>
      <section className="sec">
        <div className="chips">{cats.map((c) => <button key={c} className={f === c ? "on" : ""} onClick={() => setF(c)}>{c}</button>)}</div>
        <motion.div layout className="work-grid">
          <AnimatePresence>
            {list.map((p, i) => (
              <motion.div layout key={p.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }}>
                <Tilt className="wcard" onClick={() => setSel(i)} data-cursor="Open">
                  <img src={img[p.img]} alt={p.title} />
                  <div className="wcap"><em>{p.cat}</em><h3>{p.title}</h3></div>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
      <AnimatePresence>
        {sel !== null && list[sel] && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)}>
            <img src={img[list[sel].img]} alt={list[sel].title} onClick={(e) => e.stopPropagation()} />
            <div className="lb-cap" onClick={(e) => e.stopPropagation()}>
              <h3>{list[sel].title}</h3><p>{list[sel].text}</p>
              <div><button onClick={() => setSel((sel - 1 + list.length) % list.length)}>Previous</button><button onClick={() => setSel((sel + 1) % list.length)}>Next</button><button onClick={() => setSel(null)}>Close</button></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
