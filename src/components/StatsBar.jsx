import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';

const stats = [
  { value: 30, suffix: '+', label: 'Years in Business' },
  { value: 16, suffix: '+', label: 'Clients Worldwide' },
  { value: 15, suffix: '+', label: 'Product Categories' },
  { value: 3, suffix: '', label: 'Export Markets' },
];

function Counter({ target, suffix, start }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let c = 0;
    const step = target / (1600 / 16);
    const id = setInterval(() => {
      c = Math.min(c + step, target);
      setCount(Math.floor(c));
      if (c >= target) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [start, target]);
  return <>{count}{suffix}</>;
}

export default function StatsBar() {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      background: 'linear-gradient(135deg, #1a2744 0%, #243155 100%)',
      padding: '60px 0',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0 }} className="stats-bar-grid">
        {stats.map((s, i) => (
          <div key={i} style={{
            textAlign: 'center', padding: '16px 20px',
            borderRight: i < 3 ? '1px solid rgba(255,255,255,0.1)' : 'none',
          }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.2rem,4vw,3.5rem)', fontWeight: 700, color: '#D4AF6A', lineHeight: 1, marginBottom: 8 }}>
              <Counter target={s.value} suffix={s.suffix} start={inView} />
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'rgba(255,255,255,0.5)', letterSpacing: '2px', textTransform: 'uppercase' }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
      <style>{`@media(max-width:700px){.stats-bar-grid{grid-template-columns:1fr 1fr !important} .stats-bar-grid>div{border-right:none !important;border-bottom:1px solid rgba(255,255,255,0.1)}}`}</style>
    </div>
  );
}
