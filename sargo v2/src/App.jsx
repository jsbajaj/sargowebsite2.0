import { useEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import About from './pages/About';
import ClientsPage from './pages/ClientsPage';
import NotFound from './pages/NotFound';
import Infrastructure from './pages/Infrastructure';

const TITLES = {
  '/': 'Sargo Tools — Tubular, sheet metal & turned components',
  '/about': 'About us — Sargo Tools',
  '/customers': 'Customers — Sargo Tools',
  '/infrastructure': 'Infrastructure — Sargo Tools',
};

// Scroll to the #section in the URL (e.g. /#parts from another page), otherwise to the top.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);

  // page title per route, and move focus to the new page for keyboard / screen-reader users
  useEffect(() => {
    document.title = TITLES[pathname] || 'Page not found — Sargo Tools';
    if (first.current) { first.current = false; return; }
    if (!hash) document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, hash]);

  useEffect(() => {
    const lenis = window.__lenis;
    if (hash) {
      // wait a frame so the target page has rendered
      const id = setTimeout(() => {
        const el = document.getElementById(hash.slice(1));
        if (!el) return;
        lenis ? lenis.scrollTo(el, { offset: -72 }) : el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return () => clearTimeout(id);
    }
    lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  // smooth, weighted scrolling (skipped for reduced motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 1.05, anchors: { offset: -72 } }) // light smoothing: responsive, not floaty;
    window.__lenis = lenis;
    let raf;
    const loop = t => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); delete window.__lenis; };
  }, []);

  return (
    <>
      <a href="#main" className="skip" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <ScrollManager />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/customers" element={<ClientsPage />} />
        <Route path="/clients" element={<Navigate to="/customers" replace />} />
        <Route path="/infrastructure" element={<Infrastructure />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <Chatbot />
    </>
  );
}
