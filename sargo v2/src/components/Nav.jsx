import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navLinks } from '../data';
import TopBar from './TopBar';
import { ArrowRight } from 'lucide-react';

export default function Nav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [section, setSection] = useState('');

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // on the home page, highlight the section in view
  useEffect(() => {
    setSection('');
    if (pathname !== '/') return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setSection(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.filter(l => l.to.startsWith('/#')).forEach(l => {
      const el = document.getElementById(l.to.slice(2));
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isActive = to => (to.startsWith('/#') ? pathname === '/' && section === to.slice(2) : pathname === to);
  const onDark = !solid; // every page opens on a dark hero / header band

  return (
    <header className={`nav${solid ? ' is-solid' : ''}${open ? ' is-open' : ''}${onDark ? ' on-dark' : ''}`}>
      <TopBar />
      <div className="nav__inner">
        <Link to="/" className="nav__logo" aria-label="Sargo Tools — home">
          <img src="/logo.png" alt="" />
          <span>Sargo Tools</span>
        </Link>
        <nav className="nav__links" id="navLinks" aria-label="Primary">
          {navLinks.map(l => (
            <Link key={l.to} to={l.to} className={isActive(l.to) ? 'is-active' : ''} aria-current={isActive(l.to) ? 'page' : undefined} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <Link to="/#contact" className="nav__mobile-cta" onClick={() => setOpen(false)}>Request a quote <ArrowRight size={16} aria-hidden="true" /></Link>
        </nav>
        <Link to="/#contact" className="btn btn--dark btn--sm nav__cta">Request a quote</Link>
        <button className="nav__burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="navLinks" onClick={() => setOpen(o => !o)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
