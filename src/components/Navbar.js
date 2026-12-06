import React, { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import Magnetic from "./Magnetic";

const links = [["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/work", "Work"], ["/testimonials", "Clients"], ["/contact", "Contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false), [hide, setHide] = useState(false), [solid, setSolid] = useState(false);
  const { scrollYProgress, scrollY } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  useEffect(() => {
    let last = 0;
    return scrollY.on("change", (v) => { setHide(v > last && v > 240); setSolid(v > 40); last = v; });
  }, [scrollY]);

  return (
    <>
      <motion.div className="progress" style={{ scaleX: bar }} />
      <header className={`nav ${solid && !open ? "solid" : ""} ${hide && !open ? "hide" : ""} ${open ? "open" : ""}`}>
        <Link to="/" className="logo">CONTAGION<i /></Link>
        <Magnetic strength={0.25}>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Close" : "Menu"}</button>
        </Magnetic>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="fs-menu" initial={{ clipPath: "circle(0% at 94% 5%)" }} animate={{ clipPath: "circle(150% at 94% 5%)" }}
            exit={{ clipPath: "circle(0% at 94% 5%)" }} transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}>
            <nav className="fs-links">
              {links.map(([to, name], i) => (
                <div className="fs-mask" key={to}>
                  <motion.div initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.3 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                    <NavLink to={to} end className={({ isActive }) => "fs-link" + (isActive ? " active" : "")}>{name}</NavLink>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div className="fs-info" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
              <p>Haatso-Accra, Ghana</p>
              <p>contact@contagion.com</p>
              <p>+233 24 567 8901</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}