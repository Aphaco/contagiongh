import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "../components/Magnetic";
import "./styles/global.css"
const types = ["Corporate event", "Brand activation", "Product launch", "Private celebration", "PR & media"];
export default function Contact() {
  const [sp] = useSearchParams();
  const [form, setForm] = useState({ name: "", email: "", type: sp.get("service") ? "" : types[0], message: "", budget: 20 });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    // TODO: connect to EmailJS / Formspree / your backend here
    console.log(form);
    setSent(true);
  };
  return (
    <>
      <section className="page-hero"><h1 className="mega">Let's talk</h1><p className="lead">Whether you have a question or want to plan your next big event, we're here to help.</p></section>
      <section className="sec contact">
        <div className="c-info">
          <p>Haatso-Accra, Ghana</p><p>contact@contagion.com</p><p>+233 24 567 8901</p>
          <a className="link" href="https://wa.me/233245678901" target="_blank" rel="noreferrer">Message us on WhatsApp</a>
        </div>
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div key="ok" className="sent" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <h2 className="big">Message sent.</h2><p>Thanks {form.name || "there"}, we'll reply to {form.email} within one working day.</p>
            </motion.div>
          ) : (
            <motion.form key="f" className="c-form" onSubmit={submit} exit={{ opacity: 0 }}>
              <label className="fl"><input required placeholder=" " value={form.name} onChange={set("name")} /><span>Your name</span></label>
              <label className="fl"><input required type="email" placeholder=" " value={form.email} onChange={set("email")} /><span>Email address</span></label>
              <div className="chips">{types.map((t) => <button type="button" key={t} className={form.type === t ? "on" : ""} onClick={() => setForm({ ...form, type: t })}>{t}</button>)}</div>
              <label className="range">Budget: GH₵ {form.budget * 1000}+<input type="range" min="5" max="200" value={form.budget} onChange={set("budget")} /></label>
              <label className="fl"><textarea required rows="4" placeholder=" " value={form.message} onChange={set("message")} /><span>Tell us about your event</span></label>
              <Magnetic><button className="btn" type="submit" data-cursor="Send">Send message</button></Magnetic>
            </motion.form>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}
