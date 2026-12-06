import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Magnetic from "../components/Magnetic";
import { img, services } from "../data/images";

const steps = [
  ["1", "Brief", "We listen first and learn what the event has to achieve."],
  ["2", "Concept", "We shape the idea, the look and the guest experience."],
  ["3", "Production", "Suppliers, venue, branding and media are planned in detail."],
  ["4", "Delivery", "We run the day so you can enjoy it with your guests."],
];

export default function Services() {
  return (
    <>
      <section className="cl-head">
        <h1>Our <em>expertise</em></h1>
        <p>From seamless planning to flawless execution, world-class events that leave a lasting impression.</p>
      </section>

      <section className="sv-list">
        {services.map((s) => (
          <motion.article className="sv-row" key={s.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8 }}>
            <div className="sv-img"><img src={img[s.img]} alt={s.title} /></div>
            <div className="sv-text">
              <h2>{s.title}</h2>
              <p>{s.text}</p>
              <Link to={`/contact?service=${s.id}`} className="link" data-cursor="Ask">Enquire about this service</Link>
            </div>
          </motion.article>
        ))}
      </section>

      <section className="sec">
        <h2 className="cl-title">How we work</h2>
        <div className="steps">
          {steps.map(([n, h, p]) => (
            <div key={n}><span>{n}</span><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </section>

      <section className="sec center">
        <h2 className="cl-title">Have an event in mind?</h2>
        <Magnetic><Link to="/contact" className="btn" data-cursor="Talk">Speak to our team</Link></Magnetic>
      </section>
    </>
  );
}