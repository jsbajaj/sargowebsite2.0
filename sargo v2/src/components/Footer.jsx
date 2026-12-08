import { Link } from 'react-router-dom';
import { contact, navLinks } from '../data';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const toTop = () => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }));
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="footer__brand">
          <img src="/logo.png" alt="Sargo" className="footer__logo" />
          <p>Tubular, sheet metal, turned &amp; machined components. Faridabad &amp; Palwal, Haryana, India.</p>
        </div>
        <nav className="footer__col" aria-label="Footer">
          <b>Explore</b>
          {navLinks.map(l => <Link key={l.to} to={l.to}>{l.label}</Link>)}
          <Link to="/#contact">Contact</Link>
        </nav>
        <div className="footer__col">
          <b>Contact</b>
          {contact.emails.map(m => <a key={m} href={`mailto:${m}`}>{m}</a>)}
          {contact.phones.map(p => <a key={p.href} href={p.href}>{p.label}</a>)}
        </div>
      </div>
      <div className="wrap footer__base">
        <span>© {new Date().getFullYear()} Sargo Tools Pvt. Ltd.</span>
        <button className="footer__top" onClick={toTop}>Back to top <ArrowUp size={14} aria-hidden="true" /></button>
      </div>
    </footer>
  );
}
