import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Clients', href: '#clients' },
  { label: 'Awards', href: '#awards' },
  { label: 'Certifications', href: '#certifications' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          padding: scrolled ? '14px 0' : '22px 0',
          background: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(184,150,62,0.15)' : 'none',
          boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.06)' : 'none',
          transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <a href="#hero" style={{ display: 'flex', alignItems: 'center' }}>
            <img
              src="/logo.png"
              alt="Sargo Tools"
              style={{ height: 52, width: 'auto', display: 'block', objectFit: 'contain' }}
            />
          </a>

          {/* Desktop Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 36 }} className="desktop-nav">
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: '#4a4845',
                  letterSpacing: '0.01em',
                  transition: 'color 0.2s',
                  position: 'relative',
                }}
                onMouseEnter={e => e.target.style.color = '#B8963E'}
                onMouseLeave={e => e.target.style.color = '#4a4845'}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              style={{
                padding: '10px 26px',
                background: 'linear-gradient(135deg, #B8963E, #CFA85A)',
                color: '#fff',
                borderRadius: 6,
                fontSize: '0.875rem',
                fontWeight: 600,
                letterSpacing: '0.02em',
                boxShadow: '0 4px 14px rgba(184,150,62,0.35)',
                transition: 'all 0.3s',
              }}
              onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 20px rgba(184,150,62,0.45)'; }}
              onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 14px rgba(184,150,62,0.35)'; }}
            >
              Contact Us
            </a>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: 'none', background: 'none', border: 'none', padding: 4, color: '#0f0e0c' }}
            className="hamburger-btn"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
              background: 'rgba(255,255,255,0.99)',
              zIndex: 999,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 32,
            }}
          >
            <button onClick={closeMenu} style={{ position: 'absolute', top: 24, right: 28, background: 'none', border: 'none' }}>
              <X size={28} color="#0f0e0c" />
            </button>
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.8rem',
                  fontWeight: 500,
                  color: '#0f0e0c',
                  letterSpacing: '-0.02em',
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenu}
              style={{
                marginTop: 8,
                padding: '14px 40px',
                background: 'linear-gradient(135deg, #B8963E, #CFA85A)',
                color: '#fff',
                borderRadius: 8,
                fontSize: '1rem',
                fontWeight: 600,
              }}
            >
              Contact Us
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: block !important; }
        }
      `}</style>
    </>
  );
}
