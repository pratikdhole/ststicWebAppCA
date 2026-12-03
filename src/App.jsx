import { useEffect, useRef, useState } from "react";
import * as D from "./data.js";

const inr = n => (n === 0 ? "Free" : "₹" + n.toLocaleString("en-IN"));

function Spark({ pts, up }) {
  const max = Math.max(...pts), min = Math.min(...pts);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${(i / (pts.length - 1)) * 80},${26 - ((p - min) / (max - min || 1)) * 22}`).join(" ");
  return <svg viewBox="0 0 80 28" width="80" height="28" aria-hidden="true"><path d={d} fill="none" stroke={up ? "var(--up)" : "var(--down)"} strokeWidth="2" strokeLinecap="round" /></svg>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="top">
      <div className="wrap bar">
        <a href="#top" className="logo">Commodity<b>Edge</b></a>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav className={open ? "open" : ""}>
          {D.NAV.map(([t, id]) => <a key={id} href={"#" + id} onClick={() => setOpen(false)}>{t}</a>)}
          <a className="btn" href="#plans" onClick={() => setOpen(false)}>Subscribe</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <h1>Trade the right move, not every move.</h1>
          <p className="lead">Research-backed commodity and equity levels in Hindi and English, with the reasoning behind every call and risk spelled out first.</p>
          <div className="row"><a className="btn" href="#plans">See plans</a><a className="btn line" href="#contact">Ask a question</a></div>
        </div>
        <div className="board" role="table" aria-label="Sample price board">
          <div className="board-h"><span>Sample price board</span><span>Demo data</span></div>
          {D.BOARD.map(([n, ex, p, s, c]) => (
            <div className="brow" role="row" key={n}>
              <div><strong>{n}</strong><small>{ex}</small></div>
              <Spark pts={s} up={c > 0} />
              <div className="px">{p}<small className={c > 0 ? "up" : "down"}>{c > 0 ? "+" : "−"}{Math.abs(c)}%</small></div>
            </div>
          ))}
        </div>
      </div>
      <div className="ticker" aria-label="Announcements"><div>{[...D.ANNOUNCE, ...D.ANNOUNCE].map((t, i) => <span key={i}>{t}</span>)}</div></div>
    </section>
  );
}

function Media() {
  const keys = Object.keys(D.MEDIA); const [k, setK] = useState(keys[0]);
  return (
    <section id="media"><div className="wrap">
      <h2>Seen and heard in the market</h2>
      <div className="tabs" role="tablist">{keys.map(x => <button key={x} role="tab" aria-selected={x === k} className={x === k ? "on" : ""} onClick={() => setK(x)}>{x}</button>)}</div>
      <div className="grid3">{D.MEDIA[k].map(t => <a href="#media" className="video" key={t}><span className="play" aria-hidden="true">▶</span><span>{t}</span></a>)}</div>
    </div></section>
  );
}

function About() {
  const A = D.ANALYST;
  return (
    <section id="about" className="dark"><div className="wrap about">
      <div className="portrait" aria-hidden="true"><span>{A.name.split(" ").map(w => w[0]).join("").slice(0, 2)}</span></div>
      <div>
        <h2>Meet {A.name}</h2>
        <blockquote>“{A.quote}”</blockquote>
        <ul>{A.points.map(p => <li key={p}>{p}</li>)}</ul>
      </div>
    </div></section>
  );
}

function MissionVision() {
  return (
    <section><div className="wrap split">
      <div><h2>Our mission</h2><p className="big">{D.MISSION}</p></div>
      <div><h2>Our vision</h2><p className="big">{D.VISION}</p></div>
    </div></section>
  );
}

function Why() {
  return (
    <section id="why" className="tint"><div className="wrap">
      <h2>Why traders stay with us</h2>
      <p className="sub">Information is everywhere. Understanding is rare. We focus on the second.</p>
      <div className="why">{D.WHY.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
    </div></section>
  );
}

function Subscribe() {
  return (
    <section><div className="wrap two">
      <div><h2>How to join the premium channel</h2><p className="sub">Three short steps from payment to your first update.</p></div>
      <ol className="steps">{D.STEPS.map(([t, d], i) => <li key={t}><span>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>
    </div></section>
  );
}

function Plans() {
  const cats = ["All", ...new Set(D.PLANS.map(p => p[0]))]; const [c, setC] = useState("All");
  return (
    <section id="plans" className="tint"><div className="wrap">
      <h2>Subscription plans for individuals</h2>
      <p className="sub">Prices include GST. Figures are samples for this template.</p>
      <div className="tabs">{cats.map(x => <button key={x} className={x === c ? "on" : ""} onClick={() => setC(x)}>{x}</button>)}</div>
      <div className="rate">{D.PLANS.filter(p => c === "All" || p[0] === c).map(([cat, n, d, p]) => (
        <div className="rrow" key={n}>
          <div><small>{cat}</small><h3>{n}</h3></div><p>{d}</p>
          <div className="rbuy"><strong>{inr(p)}</strong><a className="btn sm" href="#contact">Enquire</a></div>
        </div>))}</div>
    </div></section>
  );
}

function Expertise() {
  const [i, setI] = useState(0);
  return (
    <section id="expertise" className="dark"><div className="wrap">
      <h2>How we work</h2>
      <div className="exp">
        <div className="exp-list" role="tablist">{D.EXPERTISE.map(([t], k) => <button key={t} role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}>{t}</button>)}</div>
        <div className="exp-body"><h3>{D.EXPERTISE[i][0]}</h3><p>{D.EXPERTISE[i][1]}</p></div>
      </div>
    </div></section>
  );
}

function Reviews() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI(x => (x + 1) % D.REVIEWS.length), 6000); return () => clearInterval(t); }, []);
  const [n, q] = D.REVIEWS[i];
  return (
    <section><div className="wrap rev">
      <h2>What clients say</h2>
      <p className="quote" aria-live="polite">“{q}”</p><p className="who">{n}</p>
      <div className="dots">{D.REVIEWS.map((_, k) => <button key={k} aria-label={`Review ${k + 1}`} className={k === i ? "on" : ""} onClick={() => setI(k)} />)}</div>
    </div></section>
  );
}

function Blog() {
  return (
    <section id="blog" className="tint"><div className="wrap">
      <h2>Latest from the blog</h2>
      <div className="grid3">{D.BLOG.map(([t, d, dt]) => <article className="post" key={t}><small>{dt}</small><h3>{t}</h3><p>{d}</p><a href="#blog">Read article</a></article>)}</div>
    </div></section>
  );
}

function Faq() {
  return (
    <section id="faq"><div className="wrap two">
      <h2>Questions, answered</h2>
      <div className="faq">{D.FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </div></section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="dark"><div className="wrap two">
      <div><h2>Get in touch</h2><p className="sub">Questions about markets or plans? Write to us and we will reply during support hours.</p>
        <p>{D.BRAND.address}</p><p>{D.BRAND.phone}<br />{D.BRAND.email}</p></div>
      {sent ? <div className="thanks"><h3>Message received</h3><p>This is a static demo, so nothing was sent. Connect the form to your backend, Formspree or EmailJS to go live.</p></div> :
        <form onSubmit={e => { e.preventDefault(); setSent(true); }}>
          <input required placeholder="Your name" /><input required type="email" placeholder="Email" />
          <input required type="tel" placeholder="Phone" />
          <select defaultValue="Individual"><option>Individual</option><option>Private Limited Company</option><option>Partnership Firm</option><option>LLP</option></select>
          <textarea required minLength={10} rows={4} placeholder="Your message (at least 10 characters)" />
          <button className="btn" type="submit">Send message</button>
        </form>}
    </div></section>
  );
}

function Footer() {
  return (
    <footer><div className="wrap fcols">
      <div><div className="logo">Commodity<b>Edge</b></div><p>Data-driven research and clear levels.</p><p>SEBI Reg. No.: {D.BRAND.sebi}<br />Validity: {D.BRAND.validity}</p></div>
      <div><h4>Explore</h4>{D.NAV.map(([t, id]) => <a key={id} href={"#" + id}>{t}</a>)}</div>
      <div><h4>Legal</h4>{D.LEGAL.map(t => <a key={t} href="#top">{t}</a>)}</div>
    </div>
    <p className="wrap disc">Investment in securities markets is subject to market risks. Read all related documents carefully before investing. Registration granted by SEBI does not guarantee performance or assure returns. © 2026 CommodityEdge. Demo template.</p></footer>
  );
}

function Floaters() {
  const [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 600); window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f); }, []);
  return (<>
    <div className="rail" aria-label="Social links">{["Fb", "Yt", "In", "Ig", "X", "Md"].map(s => <a key={s} href="#top" aria-label={s}>{s}</a>)}</div>
    <a className="wa" href={`https://wa.me/${D.BRAND.whatsapp}`} aria-label="Chat on WhatsApp">WA</a>
    {show && <button className="up-btn" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>}
  </>);
}

export default function App() {
  return (<><Header /><main><Hero /><Media /><About /><MissionVision /><Why /><Subscribe /><Plans /><Expertise /><Reviews /><Blog /><Faq /><Contact /></main><Footer /><Floaters /></>);
}
