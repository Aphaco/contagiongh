import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import Magnetic from "../components/Magnetic";
import { img } from "../data/images";

const strengths = [["Event management", 95], ["Corporate branding", 87], ["Media relations", 81], ["Public relations", 70]];

export default function About() {
  const band = useRef(null);
  const { scrollYProgress } = useScroll({ target: band, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <>
      <section className="cl-hero">
        <div>
          <h1>We don't just host events. We create <em>movements.</em></h1>
          <p>At CONTAGION every detail is intentional, every moment curated and every experience unforgettable.</p>
        </div>
        <div className="frame"><img src={img[3]} alt="Contagion vision" /></div>
      </section>

      <section className="sec cl-intro">
        <h2 className="cl-title">Our vision</h2>
        <div className="cl-cols">
          <p className="dropcap">To redefine the art of experience through boundary-pushing creativity and precision-perfect execution. From elite corporate affairs to unforgettable brand activations, we bring visions to life with style, soul and substance.</p>
          <p>We are a whole business. Our strategists help you set an objective, choose your tools and build a plan made for you, from concept generation to flawless execution, so every event matches its intent.</p>
        </div>
      </section>

      <section className="cl-pillars">
        {[["Strategic storytelling", "Immersive narratives that carry your brand beyond the moment."], ["Avant-garde aesthetics", "Bold visuals and clean design, always ahead of the curve."], ["Flawless execution", "Details matter. Perfection is not a promise, it is our standard."]].map(([h, p]) => (
          <div key={h}><h3>{h}</h3><p>{p}</p></div>
        ))}
      </section>

      <section className="cl-band" ref={band}>
        <motion.img src={img[9]} alt="" style={{ y }} />
        <blockquote>Every guest should leave talking about the night.</blockquote>
      </section>

      <section className="sec cl-strengths">
        <h2 className="cl-title">Where we are strongest</h2>
        <div>
          {strengths.map(([n, v]) => (
            <div className="st-row" key={n}>
              <div><span>{n}</span><span>{v}%</span></div>
              <b><motion.i initial={{ width: 0 }} whileInView={{ width: v + "%" }} viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeOut" }} /></b>
            </div>
          ))}
        </div>
      </section>

      <section className="sec cl-collage">
        <h2 className="cl-title">Moments that made us</h2>
        <div>
          {[5, 2, 7].map((n) => (
            <motion.img key={n} src={img[n]} alt={`Event ${n}`} initial={{ clipPath: "inset(0 0 100% 0)" }} whileInView={{ clipPath: "inset(0 0 0% 0)" }} viewport={{ once: true }} transition={{ duration: 1 }} />
          ))}
        </div>
      </section>

      <section className="sec center">
        <h2 className="cl-title">Let's create something unforgettable.</h2>
        <Magnetic><Link to="/contact" className="btn" data-cursor="Go">Start your journey</Link></Magnetic>
      </section>
    </>
  );
}