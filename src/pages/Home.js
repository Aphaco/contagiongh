import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import Marquee from "../components/Marquee";
import Magnetic from "../components/Magnetic";
import "./styles/global.css"
import { img, services, projects } from "../data/images";


function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const [v, setV] = React.useState(0);
  React.useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      let s = 0; const t = setInterval(() => { s += Math.ceil(to / 40); if (s >= to) { s = to; clearInterval(t); } setV(s); }, 35);
      io.disconnect();
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

export default function Home() {
  const hero = useRef(null), rail = useRef(null);
  const { scrollYProgress: hp } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const imgY = useTransform(hp, [0, 1], ["0%", "25%"]);
  const imgScale = useTransform(hp, [0, 1], [1, 1.25]);
  const textY = useTransform(hp, [0, 1], ["0%", "-40%"]);
  const { scrollYProgress: rp } = useScroll({ target: rail, offset: ["start start", "end end"] });
  const x = useTransform(rp, [0, 1], ["0%", "-68%"]);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
    e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
  };
  return (
    <>
      <section className="hero" ref={hero} onMouseMove={onMove}>
        <motion.div className="hero-bg" style={{ y: imgY, scale: imgScale, backgroundImage: `url(${img[9]})` }} />
        <div className="hero-spot" />
        <motion.div className="hero-inner" style={{ y: textY }}>
          <p className="hero-kicker">Events, brands and media. Accra, Ghana.</p>
          <h1 className="hero-title" aria-label="CONTAGION">
            {"CONTAGION".split("").map((c, i) => (
              <motion.span key={i} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 1.6 + i * 0.05, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>{c}</motion.span>
            ))}
          </h1>
          <div className="hero-row">
            <p>We don't just host events. We create movements people talk about long after the lights go down.</p>
            <Magnetic><Link to="/contact" className="btn" data-cursor="Go">Plan your event</Link></Magnetic>
          </div>
        </motion.div>
      </section>

      <Marquee items={["Corporate events", "Brand activations", "Product launches", "Private celebrations", "Media relations"]} />

      <section className="sec intro">
        <h2 className="big">Every detail is intentional. Every moment is curated. Every guest leaves talking.</h2>
        <div className="stats">
          <div><strong><Counter to={5} suffix="+" /></strong><span>years of media relations</span></div>
          <div><strong><Counter to={200} suffix="+" /></strong><span>events delivered</span></div>
          <div><strong><Counter to={40} suffix="+" /></strong><span>brands served</span></div>
        </div>
      </section>

      <section className="rail" ref={rail}>
        <div className="rail-stick">
          <h2 className="rail-title">What we do</h2>
          <motion.div className="rail-track" style={{ x }}>
            {services.map((s) => (
              <Link to="/services" key={s.id} className="rail-card" data-cursor="View">
                <img src={img[s.img]} alt={s.title} />
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="sec">
        <div className="sec-head"><h2 className="big">Recent work</h2><Link to="/work" className="link">See all projects</Link></div>
        <div className="hover-list">
          {projects.slice(0, 5).map((p) => (
            <Link to="/work" key={p.id} className="hl-row" data-cursor="View">
              <span>{p.title}</span><em>{p.cat}</em>
              <img src={img[p.img]} alt="" />
            </Link>
          ))}
        </div>
      </section>

      <section className="sec quote-sec">
        <p className="quote-big">“You did a great job and everyone is smiling.”</p>
        <p className="quote-by">MTN Ghana</p>
      </section>
    </>
  );
}
