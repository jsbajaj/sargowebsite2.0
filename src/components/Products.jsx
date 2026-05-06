import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ArrowUpRight, X, ImageOff } from 'lucide-react';

const products = [
  { name: 'Loops',                          category: 'Tubular',           desc: 'Standard precision loop components manufactured to exact tolerances for automotive suspension and chassis systems.',        img: '/loops.jpeg' },
  { name: 'Taper I/D Loop',                 category: 'Specialized',       desc: 'Specialized loops with tapered inner diameter, engineered for precision fit in complex multi-component assemblies.',         img: '/taper-id-loop.jpeg' },
  { name: 'Turned Rolled Loops',            category: 'Precision Machined', desc: 'Combination turned and rolled loops offering superior dimensional accuracy and premium surface finish quality.',              img: '/turned-rolled-loop.jpeg' },
  { name: 'Sheet Rolled Loop',              category: 'Sheet Metal',        desc: 'Sheet metal variant loops crafted through precision rolling processes for consistent wall thickness and form.',               img: '/sheet-rolled-loops.jpeg' },
  { name: 'Swaged Loops',                   category: 'Tubular',            desc: 'Swage-formed loop products providing enhanced structural integrity and dimensional repeatability at scale.',                 img: '/swagged loops.jpeg' },
  { name: 'Mounting Sleeves',               category: 'Tubular',            desc: 'Precision tubular mounting sleeves designed for reliable, long-life performance in critical automotive applications.',       img: '/mointing-sleeve.jpeg' },
  { name: 'Suspension Bushes',              category: 'Suspension System',  desc: 'Critical suspension components engineered for vibration damping, noise reduction, and extended service durability.',        img: '/suspension-bushes.jpeg' },
  { name: 'Turned Components',              category: 'CNC Machined',       desc: 'High-precision machined parts produced on CNC turning centers to demanding customer-specific tolerances.',                  img: '/turned-components.jpeg' },
  { name: 'Arm Shaft',                      category: 'Shaft Assembly',     desc: 'Shaft assembly components precision-machined for consistent geometry and reliable performance in service.',                 img: '/arm-shaft.jpeg' },
  { name: 'Piston Rod / Super Finished Shaft', category: 'High Precision',  desc: 'Super-finished shafts with Ra values meeting OEM standards — engineered for shock absorber applications.',                img: '/piston-rod.jpeg' },
  { name: 'Sheet Metal Parts',              category: 'Sheet Metal',        desc: 'Fabricated sheet metal components produced through precision stamping, forming, and welding operations.',                   img: "/sheet-metal-parts.jpeg" },
  { name: 'Casing Bottom Sub Assemblies',   category: 'Shock Absorber',     desc: 'Complete shock absorber casing bottom sub-assembly units manufactured to OEM quality and dimensional standards.',           img: '/casing-bottom.jpeg' },
  { name: 'Attachment Rings',               category: 'Fastening',          desc: 'Precision ring fastening components engineered for secure, reliable attachment across assembly configurations.',             img: '/attachment rings.jpeg' },
  { name: 'Retainer / Cylinder Ends',       category: 'Cylinder',           desc: 'Cylindrical end components manufactured to tight tolerances for hydraulic and pneumatic system applications.',              img: '/retainercylinder ends.jpeg' },
  { name: 'Retainer',                       category: 'Retention',          desc: 'Retention components precision machined for reliable component retention across diverse automotive assemblies.',             img: '/retainer.jpeg' },
];

const catColors = {
  'Tubular':           '#1a2744',
  'Specialized':       '#2d5a27',
  'Precision Machined':'#5a2d5a',
  'Sheet Metal':       '#5a4a1a',
  'Suspension System': '#1a4a4a',
  'CNC Machined':      '#3d2414',
  'Shaft Assembly':    '#1a3d4a',
  'High Precision':    '#4a1a1a',
  'Shock Absorber':    '#1a2a4a',
  'Fastening':         '#3a3a1a',
  'Cylinder':          '#1a3a2a',
  'Retention':         '#2a1a3a',
};

function Lightbox({ product, onClose }) {
  const [imgError, setImgError] = useState(false);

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

          {imgError ? (
            <div style={{
              height: 340, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 12,
              color: 'rgba(255,255,255,0.4)', borderRadius: 14,
            }}>
              <ImageOff size={48} />
              <span style={{ fontSize: '0.9rem' }}>Image not available yet</span>
            </div>
          ) : (
            <img
              src={product.img}
              alt={product.name}
              onError={() => setImgError(true)}
              style={{
                width: '100%',
                maxHeight: '80vh',
                objectFit: 'contain',
                borderRadius: 14,
                display: 'block',
              }}
            />
          )}

          <div style={{ padding: '14px 16px 10px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#D4AF6A', letterSpacing: '1.5px', textTransform: 'uppercase' }}>{product.category}</div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', marginTop: 4 }}>{product.name}</div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Products() {
  const [ref, inView] = useInView();
  const [selected, setSelected] = useState(null);

  return (
    <section id="products" ref={ref} style={{ padding: '110px 0', background: '#fff' }}>
      {selected && <Lightbox product={selected} onClose={() => setSelected(null)} />}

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
            <span style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '3px', color: '#B8963E', textTransform: 'uppercase' }}>What We Make</span>
            <div style={{ width: 40, height: 1, background: '#B8963E' }} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#0f0e0c', letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: 16 }}>
            Our Product <span style={{ background: 'linear-gradient(135deg,#B8963E,#CFA85A)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Portfolio</span>
          </h2>
          <p style={{ fontSize: '1rem', color: '#6b6860', maxWidth: 560, margin: '0 auto', lineHeight: 1.8 }}>
            A comprehensive range of precision-engineered components designed for the most demanding automotive applications worldwide.
          </p>
        </motion.div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="products-grid">
          {products.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: Math.floor(i / 3) * 0.1 }}
              style={{
                background: '#fff',
                border: '1px solid #eeece9',
                borderRadius: 16,
                padding: '28px 28px 24px',
                cursor: 'pointer',
                transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 24px 60px rgba(184,150,62,0.13)';
                e.currentTarget.style.borderColor = 'rgba(184,150,62,0.4)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = '#eeece9';
              }}
            >
              {/* Product image thumbnail */}
              <div
                onClick={() => p.img && setSelected(p)}
                style={{
                  width: '100%',
                  height: 180,
                  borderRadius: 10,
                  overflow: 'hidden',
                  marginBottom: 20,
                  background: '#f5f3ef',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: p.img ? 'zoom-in' : 'default',
                  flexShrink: 0,
                }}
              >
                {p.img ? (
                  <img
                    src={p.img}
                    alt={p.name}
                    onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'flex'; }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
                  />
                ) : null}
                <div style={{ display: p.img ? 'none' : 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, color: '#c8c4bb' }}>
                  <ImageOff size={32} />
                  <span style={{ fontSize: '0.72rem', fontWeight: 500 }}>Image coming soon</span>
                </div>
              </div>


              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.15rem', fontWeight: 600, color: '#0f0e0c', marginBottom: 10, letterSpacing: '-0.01em', lineHeight: 1.3 }}>
                {p.name}
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#8a877f', lineHeight: 1.7, marginBottom: 20, flex: 1 }}>{p.desc}</p>

              {/* Buttons row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                {p.img && <button
                  onClick={() => setSelected(p)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    padding: '8px 16px',
                    background: '#fdf7ec',
                    border: '1px solid rgba(184,150,62,0.35)',
                    borderRadius: 8, cursor: 'pointer',
                    fontSize: '0.8rem', fontWeight: 600, color: '#B8963E',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(184,150,62,0.15)'; e.currentTarget.style.borderColor = '#B8963E'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#fdf7ec'; e.currentTarget.style.borderColor = 'rgba(184,150,62,0.35)'; }}
                >
                  View Full Image
                </button>}

                <button
                  onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 4,
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: '#B8963E', fontSize: '0.8rem', fontWeight: 600, padding: 0,
                  }}
                >
                  Enquire <ArrowUpRight size={13} />
                </button>
              </div>

              {/* Subtle corner accent */}
              <div style={{
                position: 'absolute', bottom: 0, right: 0,
                width: 60, height: 60,
                background: 'linear-gradient(225deg, rgba(184,150,62,0.06), transparent)',
                borderRadius: '16px 0 16px 0',
                pointerEvents: 'none',
              }} />
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media(max-width:1024px){.products-grid{grid-template-columns:1fr 1fr !important}}
        @media(max-width:600px){.products-grid{grid-template-columns:1fr !important}}
      `}</style>
    </section>
  );
}
