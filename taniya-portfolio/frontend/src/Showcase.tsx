import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

// The 8 cards in order. A path shows that image (files live in public/showcase/), "" leaves an empty frame.
// Replace these with screenshots of your own projects and fill the empty ones when you have more.
const IMGS = ["/showcase/1.jpg", "/showcase/img5.jpg", "/showcase/2.jpg", "/showcase/img6.jpg", "/showcase/3.jpg", "/showcase/img3.jpg", "/showcase/img6.jpg", "/showcase/img1.jpg"];
const SIZES = [[320, 200], [130, 260], [300, 190], [340, 210], [130, 260], [290, 180], [320, 200], [300, 190]];
const STEP = 55, GAP = 92;

export default function Showcase() {
  const sec = useRef<HTMLElement>(null), ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const w = sec.current!, r = ring.current!, N = IMGS.length;
    let R = 620, K = 1;
    const layout = () => {
      K = innerWidth < 860 ? 0.55 : 1; R = Math.round(620 * K);
      Array.from(r.children).forEach((el, i) => {
        const [a, b] = SIZES[i % SIZES.length], w2 = a * K, h2 = b * K;
        Object.assign((el as HTMLElement).style, { width: w2 + "px", height: h2 + "px", left: -w2 / 2 + "px", top: -h2 / 2 + "px",
          transform: `rotateY(${i * STEP}deg) translateY(${(i - (N - 1) / 2) * GAP * K}px) translateZ(${-R}px) rotateZ(${i % 2 ? 2.5 : -2.5}deg)` });
      });
    };
    const tick = () => {
      const total = w.offsetHeight - innerHeight; if (total <= 0) return;
      const p = Math.min(1, Math.max(0, -w.getBoundingClientRect().top / total));
      const out = Math.max(0, (p - 0.86) / 0.14), H = (N - 1) * GAP * K;
      r.style.transform = `translateZ(${R * 0.5}px) translateY(${H / 2 - p * H}px) rotateX(-6deg) rotateY(${-p * (N - 1) * STEP}deg)`;
      r.style.opacity = String(1 - out);
    };
    const onResize = () => { layout(); tick(); };
    layout(); tick();
    addEventListener("scroll", tick, { passive: true }); addEventListener("resize", onResize);
    return () => { removeEventListener("scroll", tick); removeEventListener("resize", onResize); };
  }, []);
  return (
    <section className="work3d" ref={sec} aria-label="Project showcase"><div className="stage">
      <h1 className="sr">Projects</h1>
      <div className="w3-ghost" aria-hidden="true"></div>
      <Link className="w3-cta" to="/contact">Get a quote</Link>
      <div className="scene"><div className="ring" ref={ring}>
        {IMGS.map((s, i) => <figure className="pnl" key={i}>{s && <img src={s} alt="" onError={(e) => { e.currentTarget.style.display = "none"; }} />}</figure>)}
      </div></div>
      <p className="w3-hint" aria-hidden="true">Scroll</p>
    </div></section>
  );
}
