import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

const stats = [
  { value: 30, suffix: '+', label: 'Years of Excellence' },
  { value: 16, suffix: '+', label: 'Global Clients' },
  { value: 15, suffix: '+', label: 'Product Types' },
  { value: 3, suffix: '', label: 'Manufacturing Units' },
];

function AnimatedCounter({ target, suffix, delay }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => {
      let start = 0;
      const duration = 1600;
      const step = target / (duration / 16);
      const interval = setInterval(() => {
        start = Math.min(start + step, target);
        setCount(Math.floor(start));
        if (start >= target) clearInterval(interval);
      }, 16);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [target, delay]);
  return <>{count}{suffix}</>;
}

export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #fafaf8 0%, #f5ead6 40%, #fffdf8 100%)',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative background elements */}
      <div style={{
        position: 'absolute', top: 0, right: 0, width: '55%', height: '100%',
        background: 'linear-gradient(135deg, rgba(184,150,62,0.06) 0%, rgba(26,39,68,0.04) 100%)',
        clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0 100%)',
      }} />
      <div style={{
        position: 'absolute', top: '10%', right: '8%',
        width: 500, height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(184,150,62,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      {/* Grid pattern */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(184,150,62,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(184,150,62,0.05) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '120px 32px 80px', position: 'relative', zIndex: 2, width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'rgba(184,150,62,0.1)',
                border: '1px solid rgba(184,150,62,0.3)',
                borderRadius: 100,
                padding: '6px 16px',
                marginBottom: 28,
              }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#B8963E', animation: 'pulse 2s infinite' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#B8963E', letterSpacing: '2px', textTransform: 'uppercase' }}>
                  ISO 9001:2015 Certified
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2.8rem, 5vw, 4.8rem)',
                fontWeight: 700,
                color: '#0f0e0c',
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                marginBottom: 24,
              }}
            >
              Engineering<br />
              <span style={{
                background: 'linear-gradient(135deg, #B8963E, #CFA85A)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Precision
              </span>
              <br />
              Since 30+ Years
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              style={{ fontSize: '1.1rem', color: '#6b6860', lineHeight: 1.8, marginBottom: 40, maxWidth: 500 }}
            >
              India's foremost manufacturer of tubular components, sheet metal parts, and precision machined components — trusted by global automotive leaders across three continents.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 60 }}
            >
              <a
                href="#products"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  padding: '14px 30px',
                  background: 'linear-gradient(135deg, #1a2744, #243155)',
                  color: '#fff',
                  borderRadius: 8,
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  letterSpacing: '0.02em',
                  boxShadow: '0 8px 24px rgba(26,39,68,0.25)',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 14px 32px rgba(26,39,68,0.35)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(26,39,68,0.25)'; }}
              >
                View Products <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  padding: '14px 30px',
                  background: 'white',
                  color: '#B8963E',
                  borderRadius: 8,
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  border: '2px solid rgba(184,150,62,0.4)',
                  letterSpacing: '0.02em',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#B8963E'; e.currentTarget.style.background = '#fdf7ec'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(184,150,62,0.4)'; e.currentTarget.style.background = 'white'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                Request a Quote
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}
            >
              {stats.map((s, i) => (
                <div key={i} style={{ borderLeft: i > 0 ? '1px solid rgba(184,150,62,0.25)' : 'none', paddingLeft: i > 0 ? 20 : 0 }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem', fontWeight: 700, color: '#1a2744', lineHeight: 1 }}>
                    <AnimatedCounter target={s.value} suffix={s.suffix} delay={800 + i * 150} />
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#8a877f', letterSpacing: '1.5px', textTransform: 'uppercase', marginTop: 5, fontWeight: 500 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            style={{ position: 'relative', height: 520 }}
          >
            {/* Main card */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute', top: 40, right: 0, left: 20,
                background: '#fff',
                borderRadius: 20,
                padding: 36,
                boxShadow: '0 30px 80px rgba(0,0,0,0.1), 0 10px 30px rgba(0,0,0,0.06)',
                border: '1px solid rgba(184,150,62,0.15)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
                <div style={{
                  width: 48, height: 48,
                  background: 'linear-gradient(135deg, #B8963E, #D4AF6A)',
                  borderRadius: 12,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: '#0f0e0c' }}>Quality Certifications</div>
                  <div style={{ fontSize: '0.8rem', color: '#8a877f' }}>Internationally Recognized</div>
                </div>
              </div>
              {[
                { label: 'ISO 9001:2015', sub: 'Certified Quality Management System', done: true },
                { label: 'IATF 16949', sub: 'Automotive Quality Standard (Pursuing)', done: false },
                { label: 'Maruti Tier-2 Approved', sub: 'MACE Activity Program Completed', done: true },
              ].map((cert, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '12px 14px',
                  background: cert.done ? '#fdf7ec' : '#f7f6f4',
                  borderRadius: 8,
                  marginBottom: i < 2 ? 10 : 0,
                  border: `1px solid ${cert.done ? 'rgba(184,150,62,0.25)' : 'rgba(0,0,0,0.06)'}`,
                }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: cert.done ? '#B8963E' : '#cac7c0',
                    flexShrink: 0,
                  }} />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#0f0e0c' }}>{cert.label}</div>
                    <div style={{ fontSize: '0.75rem', color: '#8a877f' }}>{cert.sub}</div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Bottom mini card */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              style={{
                position: 'absolute', bottom: 10, left: 0,
                background: 'linear-gradient(135deg, #1a2744, #243155)',
                borderRadius: 16,
                padding: '20px 24px',
                boxShadow: '0 20px 50px rgba(26,39,68,0.3)',
                minWidth: 220,
              }}
            >
              <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 6 }}>Export Markets</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {['Brazil', 'Thailand', 'Argentina'].map(c => (
                  <span key={c} style={{
                    padding: '4px 10px',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: 100,
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: '#D4AF6A',
                    border: '1px solid rgba(212,175,106,0.3)',
                  }}>{c}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
      >
        <span style={{ fontSize: '0.7rem', letterSpacing: '2.5px', textTransform: 'uppercase', color: '#8a877f' }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown size={18} color="#B8963E" />
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.6;transform:scale(1.3)} }
        @media (max-width: 900px) {
          section#hero > div > div { grid-template-columns: 1fr !important; }
          section#hero > div > div > div:last-child { display: none !important; }
        }
        @media (max-width: 600px) {
          section#hero > div > div > div:first-child > div:last-child { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
