import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaTwitter } from "react-icons/fa";
import Magnetic from "./Magnetic";

export default function Footer() {
  const [email, setEmail] = useState(""), [done, setDone] = useState(false);
  const subscribe = (e) => {
    e.preventDefault();
    // TODO: connect to Mailchimp / EmailJS / your backend
    setDone(true); setEmail("");
  };
  return (
    <footer className="footer">
      <div className="foot-band">
        <p>Have an event in mind? Let's make it unforgettable.</p>
        <Magnetic strength={0.2}><Link to="/contact" className="nav-cta" data-cursor="Talk">Start a project</Link></Magnetic>
      </div>

      <div className="foot-main">
        <div className="foot-brand">
          <Link to="/" className="logo">CONTAGION<i /></Link>
          <p>Events, brand activations and media relations, crafted with intent in Accra.</p>
          <form onSubmit={subscribe} className="subscribe">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email for updates" aria-label="Email" />
            <button type="submit">Join</button>
          </form>
          {done && <small className="ok">Thanks, you're on the list.</small>}
        </div>

        <div className="foot-col">
          <h4>Explore</h4>
          <Link to="/about">About</Link><Link to="/work">Work</Link><Link to="/testimonials">Clients</Link><Link to="/contact">Contact</Link>
        </div>

        <div className="foot-col">
          <h4>Services</h4>
          <Link to="/services">Event management</Link><Link to="/services">Corporate branding</Link><Link to="/services">Public relations</Link><Link to="/services">Media relations</Link>
        </div>

        <div className="foot-col">
          <h4>Contact</h4>
          <p>Haatso-Accra, Ghana</p>
          <a href="mailto:contact@contagion.com">contact@contagion.com</a>
          <a href="tel:+233245678901">+233 24 567 8901</a>
          <div className="social">
            <a href="#!" aria-label="Instagram"><FaInstagram /></a>
            <a href="#!" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="#!" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#!" aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>
      </div>

      <div className="foot-bar">
        <span>© {new Date().getFullYear()} CONTAGION. All rights reserved.</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} data-cursor="Top">Back to top</button>
      </div>
    </footer>
  );
}