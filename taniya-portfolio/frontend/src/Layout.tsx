import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CFG } from "./config";
import { ICONS } from "./icons";

export const Icon = ({ n }: { n: string }) => (
  <svg className="ic" viewBox="0 0 16 16" aria-hidden="true">{ICONS[n].map(([d, eo], i) => <path key={i} d={d} fillRule={eo ? "evenodd" : "nonzero"} />)}</svg>
);
export const Tile = ({ n }: { n: string }) => <span className="tile"><Icon n={n} /></span>;
// Replace this one component with your own logo image when you have it: <img src="/img/logo.png" alt="Taniya" height={40} />
export const Logo = () => (
  <span className="lg"><i><svg viewBox="0 0 24 24"><path d="M6 7h12M12 7v11" /></svg></i>taniya</span>
);
const wa = `https://wa.me/${CFG.WHATSAPP}`;
export const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
// Phone: opens the mail app. Laptop: opens a Gmail compose window in a new tab.
export const mailLink = (subject = "", body = "") =>
  isMobile
    ? `mailto:${CFG.EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CFG.EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const IconRow = ({ out }: { out?: boolean }) => (
  <ul className={"iconrow" + (out ? " out" : "")}>
       {([["wa", wa, "WhatsApp"], ["tel", `tel:${CFG.PHONE}`, "Call"], ["mail", mailLink("Project enquiry"), "Email"], ["li", CFG.LINKEDIN, "LinkedIn"], ["gh", CFG.GITHUB, "GitHub"]] as const).map(([n, h, l]) => (
      <li key={n}><a href={h} aria-label={l} target={n === "tel" || (n === "mail" && isMobile) ? undefined : "_blank"} rel="noopener"><Icon n={n} /></a></li>
    ))}
  </ul>
);
const NAV: [string, string][] = [["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/projects", "Projects"], ["/contact", "Contact"]];

export function Header() {
  const { pathname } = useLocation();
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => {
    const u = () => setSolid(scrollY > 30 || pathname !== "/");
    u(); addEventListener("scroll", u, { passive: true });
    return () => removeEventListener("scroll", u);
  }, [pathname]);
  useEffect(() => { setOpen(false); }, [pathname]);
  return (
    <header className={"top" + (solid ? " solid" : "")}><div className="wrap bar">
      <Link className="brand" to="/"><Logo /></Link>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav className={open ? "open" : ""}>
        {NAV.map(([p, t]) => <NavLink key={p} to={p} end>{t}</NavLink>)}
        <a className="btn small wa" href={wa} target="_blank" rel="noopener"><Icon n="wa" />WhatsApp</a>
      </nav>
    </div></header>
  );
}

export function Footer() {
  return (
    <footer className="site-foot"><div className="wrap fgrid">
      <div><Link className="brand fbrand" to="/"><Logo /></Link><p>Freelance full-stack developer building websites and AI assistants for businesses in Jaipur and online.</p></div>
      <div><h4>Pages</h4><ul>{NAV.map(([p, t]) => <li key={p}><Link to={p}>{t}</Link></li>)}</ul></div>
      <div><h4>Services</h4><ul><li><Link to="/services">Business website</Link></li><li><Link to="/services">WhatsApp booking and orders</Link></li><li><Link to="/services">AI chatbot</Link></li><li><Link to="/services">AI-integrated application</Link></li><li><Link to="/services">Video meeting app</Link></li><li><Link to="/services">React and API work</Link></li></ul></div>
      <div><h4>Get in touch</h4><IconRow /></div>
    </div><div className="wrap fbar"><span>© 2026 Taniya. All rights reserved.</span><span>Based in Jaipur, Rajasthan, India</span></div></footer>
  );
}
