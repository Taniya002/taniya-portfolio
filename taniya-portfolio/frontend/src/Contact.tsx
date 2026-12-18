import { useRef, useState } from "react";
import { CFG } from "./config";
import { IconRow, isMobile, mailLink } from "./Layout";

type D = Record<string, string>;
export default function Contact() {
  const f = useRef<HTMLFormElement>(null);
  const [st, setSt] = useState<{ t: string; ok: boolean } | null>(null), [busy, setBusy] = useState(false);
  const get = (): D | null => {
    const d = Object.fromEntries(new FormData(f.current!)) as D;
    if (!d.name?.trim() || !d.contact?.trim() || !d.msg?.trim()) { setSt({ t: "Please fill in your name, contact and message.", ok: false }); return null; }
    setSt(null); return d;
  };
  const text = (d: D) => `Hi Taniya, I’m ${d.name}.\nI need: ${d.service}${d.budget ? "\nBudget: " + d.budget : ""}\n\n${d.msg}\n\nContact: ${d.contact}`;
  const wa = () => { const d = get(); if (d) window.open(`https://wa.me/${CFG.WHATSAPP}?text=${encodeURIComponent(text(d))}`, "_blank"); };
  const mail = () => { const d = get(); if (d) { const u = mailLink("Project enquiry", text(d)); if (isMobile) location.href = u; else window.open(u, "_blank"); } };  const api = async () => {
    const d = get(); if (!d) return;
    setBusy(true); setSt({ t: "Sending...", ok: true });
    try {
      const r = await fetch(`${CFG.API_URL}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw new Error();
      f.current!.reset(); setSt({ t: "Thank you! I got your message and will reply soon.", ok: true });
    } catch { setSt({ t: "Could not send. Please use WhatsApp or email instead.", ok: false }); }
    setBusy(false);
  };
  return (<>
    <section className="hero"><div className="wrap narrow"><h1>Let’s talk about your project.</h1><p className="lede">Fill in the form and send it by message, WhatsApp or email. Whichever you pick, your message is already written for you.</p></div></section>
    <section><div className="wrap cg">
      <form ref={f} noValidate className="cform">
        <div className="row">
          <label>Your name<input name="name" autoComplete="name" /></label>
          <label>Phone or email<input name="contact" autoComplete="email" /></label>
          <label>Service<select name="service">{["Business website", "WhatsApp booking", "AI chatbot", "AI-integrated application", "Video meeting app", "React or API work", "Something else"].map((o) => <option key={o}>{o}</option>)}</select></label>
          <label>Budget (optional)<input name="budget" placeholder="e.g. ₹20,000" /></label>
        </div>
        <label>Message<textarea name="msg" rows={5} placeholder="Tell me about your business and what you need." /></label>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999 }} />
        <p role="alert" className="err" style={st?.ok ? { color: "#3F6B3A" } : undefined}>{st?.t}</p>
        <div className="btns">
          {CFG.API_URL && <button type="button" className="btn" disabled={busy} onClick={api}>Send message</button>}
          <button type="button" className="btn ghost" onClick={wa}>Send on WhatsApp</button>
          <button type="button" className="btn ghost" onClick={mail}>Send by email</button>
        </div>
      </form>
      <aside className="cside"><h2>Prefer to message directly?</h2>
        <p>Reach me on WhatsApp, by phone or email, or connect on LinkedIn and GitHub.</p>
        <IconRow out />
        <p className="sm">Based in Jaipur, Rajasthan, working with clients in India and online.</p></aside>
    </div></section>
  </>);
}
