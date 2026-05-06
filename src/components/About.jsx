import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Shield, Zap, Users, Globe, MapPin, ExternalLink } from 'lucide-react';

const values = [
  { icon: Shield, title: 'Zero-Defect Quality', desc: 'ISO 9001:2015 certified systems ensuring flawless output at every stage.' },
  { icon: Zap, title: 'Continuous Innovation', desc: 'Cutting-edge manufacturing processes driving industry benchmarks.' },
  { icon: Users, title: 'Customer-First', desc: 'Long-standing partnerships built on accountability and trust.' },
  { icon: Globe, title: 'Global Standards', desc: 'Meeting the exacting demands of international OEMs and Tier-1 suppliers.' },
];

const units = [
  {
    num: '01',
    title: 'Unit 1 — Mathura Road',
    address: '12/2, Mathura Road, Faridabad, Haryana - 121003',
    mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=12%2F2+Mathura+Road+Faridabad+Haryana+121003+India',
  },
  {
    num: '02',
    title: 'Unit 2 — Palwal',
    address: 'Palwal Rd, Vill, Khajurka, Palwal, Haryana - 121102',
    mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Khajurka+Palwal+Haryana+121102+India',
  },
  {
    num: '03',
    title: 'Unit 3 — IMT Faridabad',
    address: 'Plot No. 884, IMT Main Rd, Sector 69, Faridabad, Haryana - 121004',
    mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Plot+884+IMT+Sector+69+Faridabad+Haryana+121004+India',
  },
];

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section id="about" ref={ref} style={{ padding: '110px 0', background: '#fafaf8' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
        {/* Top header */}
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 40, height: 1, background: '#B8963E' }} />
              <span style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '3px', color: '#B8963E', textTransform: 'uppercase' }}>Our Story</span>
              <div style={{ width: 40, height: 1, background: '#B8963E' }} />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 700, color: '#0f0e0c', letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: 20 }}>
              Three Decades of <span style={{ background: 'linear-gradient(135deg,#B8963E,#CFA85A)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Precision & Trust</span>
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#6b6860', lineHeight: 1.85, maxWidth: 680, margin: '0 auto' }}>
              Sargo Tools Pvt. Ltd. was founded with a singular mission: to manufacture world-class precision components for the automotive industry. Today, three decades later, that commitment drives every component we produce.
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 80 }} className="values-grid">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              style={{
                background: '#fff',
                borderRadius: 16,
                padding: '32px 28px',
                border: '1px solid #eeece9',
                boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                transition: 'all 0.3s',
                cursor: 'default',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(184,150,62,0.12)'; e.currentTarget.style.borderColor = 'rgba(184,150,62,0.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.04)'; e.currentTarget.style.borderColor = '#eeece9'; }}
            >
              <div style={{ width: 52, height: 52, background: 'linear-gradient(135deg, #fdf7ec, #f5ead6)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, border: '1px solid rgba(184,150,62,0.2)' }}>
                <v.icon size={24} color="#B8963E" />
              </div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f0e0c', marginBottom: 10, letterSpacing: '-0.01em' }}>{v.title}</h3>
              <p style={{ fontSize: '0.85rem', color: '#8a877f', lineHeight: 1.7 }}>{v.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Two-col: story + units */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }} className="about-two-col">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.9rem', fontWeight: 600, color: '#0f0e0c', letterSpacing: '-0.02em', lineHeight: 1.2, marginBottom: 20 }}>
              Built on a foundation of<br />integrity and craftsmanship
            </h3>
            <p style={{ fontSize: '0.95rem', color: '#6b6860', lineHeight: 1.85, marginBottom: 16 }}>
              Headquartered in Faridabad, Haryana — India's industrial heartland — Sargo Tools has grown from a single manufacturing unit into a multi-facility operation serving 16+ global clients across automotive Tier-1 and OEM segments.
            </p>
            <p style={{ fontSize: '0.95rem', color: '#6b6860', lineHeight: 1.85, marginBottom: 32 }}>
              Our Maruti Tier-2 approved status, successful MACE activity program completion, and active pursuit of IATF 16949 certification reflect our relentless drive toward world-class quality standards.
            </p>
            <div style={{ display: 'flex', gap: 40 }}>
              {[['100%', 'On-Time Delivery'], ['Zero', 'Compromise on Quality'], ['3', 'Continents Served']].map(([val, lbl], i) => (
                <div key={i}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: 700, color: '#B8963E', lineHeight: 1 }}>{val}</div>
                  <div style={{ fontSize: '0.72rem', color: '#8a877f', letterSpacing: '1.5px', textTransform: 'uppercase', marginTop: 5, fontWeight: 500 }}>{lbl}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div style={{ background: '#fff', border: '1px solid #eeece9', borderRadius: 20, padding: 32, boxShadow: '0 8px 40px rgba(0,0,0,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                <div style={{ width: 4, height: 24, background: 'linear-gradient(to bottom, #B8963E, #D4AF6A)', borderRadius: 2 }} />
                <span style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#0f0e0c' }}>Manufacturing Units</span>
              </div>
              {units.map((u, i) => (
                <a
                  key={i}
                  href={u.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex', gap: 18, alignItems: 'flex-start',
                    padding: '18px 20px',
                    borderRadius: 12,
                    marginBottom: i < 2 ? 12 : 0,
                    background: '#fafaf8',
                    border: '1px solid #eeece9',
                    transition: 'all 0.3s',
                    cursor: 'pointer',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#fdf7ec'; e.currentTarget.style.borderColor = 'rgba(184,150,62,0.4)'; e.currentTarget.style.transform = 'translateX(6px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(184,150,62,0.12)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#fafaf8'; e.currentTarget.style.borderColor = '#eeece9'; e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', fontWeight: 700, color: '#B8963E', lineHeight: 1, minWidth: 32, paddingTop: 2 }}>{u.num}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0f0e0c', marginBottom: 4 }}>{u.title}</div>
                    <div style={{ fontSize: '0.8rem', color: '#8a877f', lineHeight: 1.5 }}>{u.address}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 8 }}>
                      <MapPin size={11} color="#B8963E" />
                      <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#B8963E', letterSpacing: '0.5px' }}>Open in Google Maps</span>
                      <ExternalLink size={10} color="#B8963E" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`
        @media(max-width:900px){.values-grid{grid-template-columns:1fr 1fr !important}.about-two-col{grid-template-columns:1fr !important}}
        @media(max-width:600px){.values-grid{grid-template-columns:1fr !important}}
      `}</style>
    </section>
  );
}
