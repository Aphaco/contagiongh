import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Magnetic from "../components/Magnetic";
import { img } from "../data/images";

const items = [
  { q: "You guys are super awesome. We cannot opt for a better agency. You did it just our way. A massive kudos to the rest of your team. You did a great job and everyone is smiling. God bless you!", n: "MTN Ghana", c: "Retail Division" },
  { q: "Congrats to the team for a fantastic outing in Senchi. Good rollout, good programme, fantastic MC and the result is elated clients. We will discuss together how to do it even better in the future.", n: "MTN Ghana", c: "Corporate Events" },
  // Add more client quotes here
];

export default function Testimonials() {
  return (
    <>
      <section className="cl-banner" style={{ backgroundImage: `url(${img[2]})` }}>
        <div>
          <h1>Words from our <em>clients</em></h1>
          <p>Hear why they choose CONTAGION again and again.</p>
        </div>
      </section>

      <section className="sec tq-list">
        {items.map((t, i) => (
          <motion.figure className="tq" key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8 }}>
            <figcaption><strong>{t.n}</strong><span>{t.c}</span></figcaption>
            <blockquote>{t.q}</blockquote>
          </motion.figure>
        ))}
      </section>

      <section className="sec trusted">
        <h2 className="cl-title">Trusted by</h2>
        <div><span>MTN Ghana</span><span>Soree</span><span>Senchi</span></div>
      </section>

      <section className="sec center">
        <h2 className="cl-title">Be our next success story.</h2>
        <Magnetic><Link to="/contact" className="btn" data-cursor="Talk">Start a project</Link></Magnetic>
      </section>
    </>
  );
}