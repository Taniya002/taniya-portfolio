import { Link } from "react-router-dom";
import { BUILD, CERTS, PROJECTS, SERVICES, SKILLS, STEPS, TECH } from "./data";
import { Tile } from "./Layout";
import Showcase from "./Showcase";

const Chips = ({ items }: { items: string[] }) => <ul className="chips">{items.map((s) => <li key={s}>{s}</li>)}</ul>;
const SVC_ICON: Record<string, string> = { "Business website": "web", "WhatsApp booking and orders": "cal", "AI chatbot": "bot", "AI-integrated applications": "spark", "Video meeting apps": "video", "React and API work": "code" };
const BUILD_ICON = ["web", "cal", "bot"];
const FOCUS = [
  ["cpu", "AI that does useful work", "I connect language and image models to real features, like the AI agents in ClimateGuard AI and the room redesign in RoomAI."],
  ["a11y", "Accessible by default", "Keyboard navigation, readable colour contrast and clear focus states, so more people can use what I build."],
  ["talk", "Clear communication", "A fixed price and delivery date in writing, and a working preview early, so there are no surprises."],
];

export const Home = () => (<>
  <section className="hero hero-img"><div className="wrap">
    <p className="badge">TANIYA · FULL-STACK DEVELOPER · JAIPUR</p>
    <h1>Websites and AI assistants that answer your customers for you.</h1>
   <p className="lede">I’m a full-stack developer based in Jaipur. I build business websites, AI-integrated apps and WhatsApp automation, and I’m available for freelance projects across India and online.</p>
    <div className="btns"><Link className="btn peach" to="/contact">Get a free quote</Link><Link className="btn ghost" to="/projects">See my work</Link></div>
  </div></section>
  <section><div className="wrap"><h2>What I build</h2>
    <div className="grid3">{BUILD.map(([t, d], i) => <div className="card" key={t}><Tile n={BUILD_ICON[i]} /><h3>{t}</h3><p>{d}</p></div>)}</div>
    <p><Link to="/services">See all services</Link></p></div></section>
  <section className="tint"><div className="wrap">
    <p className="eyebrow">TECHNOLOGIES I WORK WITH</p>
    <h2>A modern stack, chosen for your project.</h2>
    <p className="lede2">From the interface to the database to the AI model behind it, I build the whole product.</p>
    <ul className="tech">{TECH.map(([n, src]) => <li key={n}><img src={src} alt="" width={44} height={44} /><span>{n}</span></li>)}</ul>
    <p className="tlabel">AI models and APIs</p><Chips items={["Groq / LLaMA 3", "Stability AI", "Cloudinary"]} />
  </div></section>
  <section><div className="wrap cta"><h2>Have a project in mind?</h2><p>Tell me what you need. I reply within a day with a fixed price and timeline.</p><Link className="btn peach" to="/contact">Start a conversation</Link></div></section>
</>);

export const About = () => (<>
  <section className="hero"><div className="wrap narrow"><p className="eyebrow">ABOUT</p>
    <h1>Hi, I’m Taniya. I build for the web and AI.</h1>
    <p className="lede">I’m a full-stack developer from Jaipur. I help local businesses and online clients get websites and apps that do real work: answer customers, take bookings and save time.</p></div></section>
  <section><div className="wrap">
    <div className="card hl"><p>I work across the full stack with the MERN stack and TypeScript, connect apps to REST APIs and integrate large language models to add useful AI features.</p></div>
    <div className="info" style={{ marginTop: 24 }}>
      <div className="card"><Tile n="job" /><p className="eyebrow">EXPERIENCE</p><h3>React Developer Intern</h3><p>Dot Square Technologies, Jaipur · about 3 months</p></div>
      <div className="card"><Tile n="edu" /><p className="eyebrow">EDUCATION</p><h3>MCA</h3><p>ICFAI University, Jaipur · 2026</p></div>
    </div></div></section>
  <section className="tint"><div className="wrap"><p className="eyebrow">HOW I WORK</p><h2>What I care about when I build.</h2>
    <div className="grid3">{FOCUS.map(([ic, t, d]) => <div className="card" key={t}><Tile n={ic} /><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>
  <section><div className="wrap"><h2>Skills</h2><Chips items={SKILLS} /></div></section>
  <section className="tint"><div className="wrap narrow"><h2>Learning and certificates</h2>
    <ul className="plain">{CERTS.map((c) => <li key={c}>{c}</li>)}</ul></div></section>
  <section><div className="wrap cta"><h2>Let’s build something useful.</h2><p>Available for freelance projects. Tell me about yours.</p><Link className="btn peach" to="/contact">Work with me</Link></div></section>
</>);

export const Services = () => (<>
  <section className="hero"><div className="wrap narrow"><h1>Services</h1><p className="lede">Clear scope, fixed price, written delivery date. Tell me your budget and I’ll suggest what fits.</p></div></section>
  <section><div className="wrap"><div className="grid2">
    {SERVICES.map(([t, d]) => <div className={"card" + (t.startsWith("AI-integrated") ? " hl" : "")} key={t}><Tile n={SVC_ICON[t]} /><h3>{t}</h3><p>{d}</p></div>)}
  </div></div></section>
  <section><div className="wrap"><div className="panel"><h2>Get a fixed price in writing.</h2>
    <ol className="steps">{STEPS.map((s) => <li key={s}>{s}</li>)}</ol><Link className="btn peach" to="/contact">Get a free quote</Link></div></div></section>
</>);

export const Projects = () => (<>
  <Showcase />
  <section><div className="wrap plist"><h2 style={{ margin: 0 }}>Project details</h2>
    {PROJECTS.map((p, i) => {
      const body = (
        <div className="pb" key="b"><h3>{p.n}</h3><p className="stack">{p.s}</p><p>{p.d}</p>
          {p.l ? <a href={p.l} target="_blank" rel="noopener">View live site</a> : <Link to="/contact">Ask for a walkthrough</Link>}</div>);
      const shot = <div className="shot" key="s"><img src={p.i} alt={`Screenshot of ${p.n}`} onError={(e) => { e.currentTarget.style.display = "none"; }} /></div>;
      // 1st and 3rd project: image left, text right. 2nd project: image right, text left.
      return <article className="proj" key={p.n}>{i % 2 === 0 ? [shot, body] : [body, shot]}</article>;
    })}
  </div></section>
</>);
