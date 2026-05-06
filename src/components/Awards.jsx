import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { X } from 'lucide-react';

const awards = [
  { trophy: '🏆', title: 'Excellence in Quality Award', body: 'Recognized for maintaining zero-defect manufacturing standards across all product lines and customer deliveries.', tag: 'Quality Excellence', img: '/award1.jpeg' },
  { trophy: '🥇', title: 'Outstanding Supplier Award', body: 'Awarded by multiple Tier-1 clients for consistent superior delivery performance and customer satisfaction.', tag: 'Supplier Performance', img: '/awards2.jpeg' },
  { trophy: '⭐', title: 'Maruti MACE Achievement', body: "Successfully completed Maruti Suzuki's rigorous MACE activity program for comprehensive system implementation.", tag: 'Maruti Certified', img: '/award3.jpeg' },
  { trophy: '🎖️', title: 'Manufacturing Innovation', body: 'Honored for pioneering process innovations and continuous improvement initiatives in precision manufacturing.', tag: 'Innovation', img: '/award4.jpeg' },
  { trophy: '🏅', title: 'Industry Leadership Award', body: 'Recognized for 30+ years of sustained excellence and building long-term trusted partnerships across the automotive sector.', tag: 'Legacy of Excellence', img: '/awards5.jpeg' },
];

function Lightbox({ award, onClose }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: 'rgba(0,0,0,0.82)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 24,
        }}
      >
        <motion.div
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.88, opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={e => e.stopPropagation()}
          style={{
            position: 'relative',
            background: '#1a2744',
            borderRadius: 20,
            padding: 8,
            maxWidth: 800,
            width: '100%',
            boxShadow: '0 40px 120px rgba(0,0,0,0.6)',
          }}
        >
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: -14, right: -14, zIndex: 10,
              width: 36, height: 36, borderRadius: '50%',
              background: '#B8963E', border: 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            }}
          >
            <X size={18} color="#fff" />
          </button>
          <img
            src={award.img}
            alt={award.title}
            style={{
              width: '100%',
              maxHeight: '80vh',
              objectFit: 'contain',
              borderRadius: 14,
              display: 'block',
            }}
          />
          <div style={{ padding: '14px 16px 10px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#D4AF6A', letterSpacing: '1.5px', textTransform: 'uppercase' }}>{award.tag}</div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', marginTop: 4 }}>{award.title}</div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Awards() {
  const [ref, inView] = useInView();
  const [selected, setSelected] = useState(null);

  return (
    <section id="awards" ref={ref} style={{ padding: '110px 0', background: '#fff' }}>
      {selected && <Lightbox award={selected} onClose={() => setSelected(null)} />}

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
            <span style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '3px', color: '#B8963E', textTransform: 'uppercase' }}>Recognition</span>
            <div style={{ width: 40, height: 1, background: '#B8963E' }} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, color: '#0f0e0c', letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: 16 }}>
            Awards & <span style={{ background: 'linear-gradient(135deg,#B8963E,#CFA85A)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Achievements</span>
          </h2>
          <p style={{ fontSize: '1rem', color: '#6b6860', maxWidth: 560, margin: '0 auto', lineHeight: 1.8 }}>
            Decades of excellence recognized by clients, industry bodies, and automotive OEMs across India and globally.
          </p>
        </motion.div>

        {/* Awards — big hero card + 4 below */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }} className="awards-grid">
          {/* Large featured card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              gridRow: '1 / 3',
              background: 'linear-gradient(160deg, #1a2744, #2a3f6e)',
              borderRadius: 20,
              padding: '48px 36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              cursor: 'default',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(184,150,62,0.08)' }} />
            <div style={{ position: 'absolute', bottom: -60, left: -30, width: 180, height: 180, borderRadius: '50%', background: 'rgba(184,150,62,0.05)' }} />
            <div style={{ position: 'relative' }}>
              <div style={{ fontSize: '3.5rem', marginBottom: 24 }}>{awards[0].trophy}</div>
              <div style={{ display: 'inline-block', padding: '5px 14px', background: 'rgba(212,175,106,0.15)', border: '1px solid rgba(212,175,106,0.3)', borderRadius: 100, fontSize: '0.7rem', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#D4AF6A', marginBottom: 20 }}>
                {awards[0].tag}
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.7rem', fontWeight: 600, color: '#fff', lineHeight: 1.3, marginBottom: 18, letterSpacing: '-0.02em' }}>
                {awards[0].title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.75 }}>
                {awards[0].body}
              </p>
            </div>
            <div style={{ position: 'relative', marginTop: 32, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <button
                onClick={() => setSelected(awards[0])}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  marginTop: 10, padding: '10px 20px',
                  background: 'rgba(212,175,106,0.15)',
                  border: '1px solid rgba(212,175,106,0.4)',
                  borderRadius: 8, cursor: 'pointer',
                  fontSize: '0.85rem', fontWeight: 600, color: '#D4AF6A',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,175,106,0.28)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(212,175,106,0.15)'; }}
              >
                View Award Photo →
              </button>
            </div>
          </motion.div>

          {/* Other 4 awards */}
          {awards.slice(1).map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
              style={{
                background: '#fafaf8',
                border: '1px solid #eeece9',
                borderRadius: 16,
                padding: '28px 28px 24px',
                transition: 'all 0.3s',
                cursor: 'default',
                display: 'flex',
                flexDirection: 'column',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(184,150,62,0.1)'; e.currentTarget.style.borderColor = 'rgba(184,150,62,0.3)'; e.currentTarget.style.background = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#eeece9'; e.currentTarget.style.background = '#fafaf8'; }}
            >
              <div style={{ fontSize: '2.2rem', marginBottom: 16 }}>{a.trophy}</div>
              <div style={{ display: 'inline-block', padding: '3px 10px', background: '#fdf7ec', border: '1px solid rgba(184,150,62,0.2)', borderRadius: 100, fontSize: '0.68rem', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#B8963E', marginBottom: 14 }}>
                {a.tag}
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.05rem', fontWeight: 600, color: '#0f0e0c', marginBottom: 10, lineHeight: 1.35 }}>{a.title}</h3>
              <p style={{ fontSize: '0.82rem', color: '#8a877f', lineHeight: 1.7, flex: 1 }}>{a.body}</p>
              <button
                onClick={() => setSelected(a)}
                style={{
                  marginTop: 18,
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  padding: '8px 16px',
                  background: '#fdf7ec',
                  border: '1px solid rgba(184,150,62,0.35)',
                  borderRadius: 8, cursor: 'pointer',
                  fontSize: '0.8rem', fontWeight: 600, color: '#B8963E',
                  transition: 'all 0.2s',
                  alignSelf: 'flex-start',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(184,150,62,0.15)'; e.currentTarget.style.borderColor = '#B8963E'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#fdf7ec'; e.currentTarget.style.borderColor = 'rgba(184,150,62,0.35)'; }}
              >
                View Award Photo →
              </button>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        @media(max-width:1024px){.awards-grid{grid-template-columns:1fr 1fr!important} .awards-grid>div:first-child{grid-row:auto!important}}
        @media(max-width:600px){.awards-grid{grid-template-columns:1fr!important}}
      `}</style>
    </section>
  );
}
