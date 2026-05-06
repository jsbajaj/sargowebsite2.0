import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { MapPin } from 'lucide-react';

const clients = [
  { name: 'Tenneco',            desc: 'Global Tier-1 ride performance & clean air',    img: '/tenneco.jpeg',          initials: 'TN', dark: false },
  { name: 'Anand',              desc: "India's leading auto components group",           img: '/anand.jpeg',            initials: 'AN', dark: false },
  { name: 'Talbros',            desc: 'Automotive components manufacturer',              img: '/talbros.jpeg',          initials: 'TB', dark: false },
  { name: 'Global',             desc: 'Global Automotive — supply chain partner',        img: '/global.jpeg',           initials: 'GA', dark: false },
  { name: 'Prospira',           desc: 'Precision ride dynamics components',              img: '/prospira.jpeg',         initials: 'PR', dark: false },
  { name: 'Marelli',            desc: 'Global automotive systems supplier',              img: '/marelli.jpeg',          initials: 'ML', dark: false },
  { name: 'Hutchinson',         desc: 'Vibration control & sealing solutions',           img: '/hutchinson.jpeg',       initials: 'HC', dark: false },
  { name: 'Imperial',           desc: 'Automotive components leader',                    img: '/imperial.jpeg',         initials: 'IM', dark: false },
  { name: 'GB Rubber Products', desc: 'Rubber & polymer automotive components',          img: '/gbrubberprodcuts.jpeg', initials: 'GB', dark: false },
  { name: 'Citizen',            desc: 'Precision CNC machining solutions',               img: '/citizen.jpeg',          initials: 'CZ', dark: false },
  { name: 'Bony',               desc: 'Bony Polymers — advanced polymer solutions',      img: '/bony.jpeg',             initials: 'BO', dark: false },
  { name: 'Sabohema',           desc: 'Shock absorber components specialist',            img: '/sabohema.jpeg',         initials: 'SB', dark: false },
  { name: 'Gabriel',            desc: 'Ride control products leader',                    img: '/gabriel.jpeg',          initials: 'GR', dark: false },
  { name: 'Mansons',            desc: 'Precision automotive supply chain',               img: '/mansons.jpeg',          initials: 'MS', dark: false },
  { name: 'ATOP',               desc: 'Precision auto component manufacturer',           img: '/atop.jpeg',             initials: 'AT', dark: false },
  { name: 'Kobex',              desc: 'Automotive engineering solutions',                img: '/kobex.jpeg',            initials: 'KX', dark: false },
];

const exportMarkets = [
  { country: 'Brazil',    flag: '🇧🇷', region: 'South America'  },
  { country: 'Thailand',  flag: '🇹🇭', region: 'Southeast Asia' },
  { country: 'Argentina', flag: '🇦🇷', region: 'South America'  },
];

const fallbackPalette = [
  { bg: '#e8f0fb', color: '#1a4a9e' },
  { bg: '#fef3e2', color: '#c47c0a' },
  { bg: '#edf7f0', color: '#1a6b3a' },
  { bg: '#f3ecfb', color: '#6b2da8' },
  { bg: '#fce8e8', color: '#b52828' },
  { bg: '#e8f6fb', color: '#0a6b8a' },
  { bg: '#fdf7ec', color: '#B8963E' },
  { bg: '#edf0fb', color: '#2a3a9e' },
  { bg: '#f0fbe8', color: '#3a7a1a' },
  { bg: '#fbece8', color: '#9e3a1a' },
  { bg: '#e8fbf8', color: '#0a6b5a' },
  { bg: '#fbf0e8', color: '#9e5a1a' },
  { bg: '#f0e8fb', color: '#6b1a9e' },
  { bg: '#e8f4fb', color: '#1a6b9e' },
  { bg: '#fbfbe8', color: '#7a7a0a' },
  { bg: '#fbe8f0', color: '#9e1a5a' },
];

function ClientCard({ client, index, inView }) {
  const [imgError, setImgError] = useState(false);
  const palette = fallbackPalette[index % fallbackPalette.length];
  const showImg = client.img && !imgError;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: Math.floor(index / 4) * 0.07 }}
      style={{
        background: '#fff',
        border: '1px solid #e8e5e0',
        borderRadius: 16,
        padding: '20px 20px 18px',
        transition: 'all 0.32s cubic-bezier(0.4,0,0.2,1)',
        cursor: 'default',
        boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
        display: 'flex',
        flexDirection: 'column',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-7px)';
        e.currentTarget.style.boxShadow = '0 22px 52px rgba(184,150,62,0.13)';
        e.currentTarget.style.borderColor = 'rgba(184,150,62,0.45)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.04)';
        e.currentTarget.style.borderColor = '#e8e5e0';
      }}
    >
      {/* Logo area */}
      <div style={{
        height: 80,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 14,
        borderRadius: 10,
        background: '#ffffff',
        border: '1px solid #f0ede8',
        padding: '8px 14px',
        overflow: 'hidden',
      }}>
        {showImg ? (
          <img
            src={client.img}
            alt={client.name}
            onError={() => setImgError(true)}
            style={{
              maxHeight: 58,
              maxWidth: '100%',
              width: 'auto',
              objectFit: 'contain',
              display: 'block',
              // mix-blend-mode to clean up white/light backgrounds
              mixBlendMode: 'multiply',
            }}
          />
        ) : (
          <div style={{
            width: 56, height: 56,
            background: palette.bg,
            borderRadius: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1rem',
            fontWeight: 800,
            color: palette.color,
            letterSpacing: '1px',
            fontFamily: "'Inter', sans-serif",
          }}>
            {client.initials}
          </div>
        )}
      </div>

      {/* Text */}
      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0f0e0c', marginBottom: 5, letterSpacing: '-0.01em' }}>
        {client.name}
      </div>
      <div style={{ fontSize: '0.76rem', color: '#8a877f', lineHeight: 1.55 }}>
        {client.desc}
      </div>
    </motion.div>
  );
}

export default function Clients() {
  const [ref, inView] = useInView();

  return (
    <section id="clients" ref={ref} style={{ padding: '110px 0', background: '#fafaf8' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 72 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 40, height: 1, background: '#B8963E' }} />
            <span style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '3px', color: '#B8963E', textTransform: 'uppercase' }}>Our Partners</span>
            <div style={{ width: 40, height: 1, background: '#B8963E' }} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#0f0e0c', letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: 16 }}>
            Trusted by{' '}
            <span style={{ background: 'linear-gradient(135deg,#B8963E,#CFA85A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Industry Leaders
            </span>
          </h2>
          <p style={{ fontSize: '1rem', color: '#6b6860', maxWidth: 580, margin: '0 auto', lineHeight: 1.8 }}>
            From global Tier-1 automotive OEM suppliers to India's most respected manufacturers — our client roster reflects 30+ years of earned trust.
          </p>
        </motion.div>

        {/* Clients Grid */}
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 48 }}
          className="clients-grid"
        >
          {clients.map((c, i) => (
            <ClientCard key={i} client={c} index={i} inView={inView} />
          ))}
        </div>

        {/* Export Markets */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            background: 'linear-gradient(135deg, #1a2744, #243155)',
            borderRadius: 20,
            padding: '36px 40px',
            display: 'flex',
            alignItems: 'center',
            gap: 32,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: '0 0 auto' }}>
            <div style={{ width: 48, height: 48, background: 'rgba(212,175,106,0.15)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MapPin size={22} color="#D4AF6A" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#fff', letterSpacing: '0.05em' }}>Global Export Markets</div>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>International supply capability</div>
            </div>
          </div>
          <div style={{ width: 1, height: 50, background: 'rgba(255,255,255,0.1)', flexShrink: 0 }} className="export-divider" />
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', flex: 1 }}>
            {exportMarkets.map((e, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 20px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(212,175,106,0.2)',
                borderRadius: 10,
                transition: 'all 0.3s',
              }}
                onMouseEnter={el => { el.currentTarget.style.background = 'rgba(212,175,106,0.12)'; el.currentTarget.style.borderColor = 'rgba(212,175,106,0.4)'; }}
                onMouseLeave={el => { el.currentTarget.style.background = 'rgba(255,255,255,0.06)'; el.currentTarget.style.borderColor = 'rgba(212,175,106,0.2)'; }}
              >
                <span style={{ fontSize: '1.5rem' }}>{e.flag}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>{e.country}</div>
                  <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '1px', textTransform: 'uppercase' }}>{e.region}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media(max-width:1100px){.clients-grid{grid-template-columns:repeat(3,1fr)!important}}
        @media(max-width:720px){.clients-grid{grid-template-columns:1fr 1fr!important}.export-divider{display:none!important}}
        @media(max-width:440px){.clients-grid{grid-template-columns:1fr!important}}
      `}</style>
    </section>
  );
}
