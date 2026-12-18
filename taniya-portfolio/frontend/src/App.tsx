import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Footer, Header } from "./Layout";
import { About, Home, Projects, Services } from "./Pages";
import Contact from "./Contact";

function PageEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    scrollTo(0, 0);
    document.body.classList.toggle("home", pathname === "/");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.1 });
    const t = setTimeout(() => document.querySelectorAll(".card,.proj,.tech li,.cta,.panel,main h2").forEach((el) => { el.classList.add("rv"); io.observe(el); }), 0);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [pathname]);
  return null;
}
export default function App() {
  return (<>
    <PageEffects /><Header />
    <main><Routes>
      <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/services" element={<Services />} />
      <Route path="/projects" element={<Projects />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<Home />} />
    </Routes></main>
    <Footer />
  </>);
}
