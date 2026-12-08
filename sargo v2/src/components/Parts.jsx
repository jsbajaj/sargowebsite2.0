import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { categories, products, drawingMailto } from '../data';
import { useDialog, useReveal } from '../hooks';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';

const catLabel = Object.fromEntries(categories.map(c => [c.id, c.label]));

// Card: spotlight follows the cursor, card tilts slightly toward it
function PartCard({ part, onOpen }) {
  const ref = useRef(null);
  const onMove = e => {
    const el = ref.current, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - y) * 6}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
  };
  const onLeave = () => { const el = ref.current; el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };

  return (
    <button ref={ref} className="pcard" onPointerMove={onMove} onPointerLeave={onLeave} onClick={onOpen}>
      <span className="pcard__img"><img src={encodeURI(part.img)} alt="" loading="lazy" /></span>
      <span className="pcard__meta">
        <span className="pcard__cat">{catLabel[part.cat]}</span>
        <span className="pcard__name">{part.name}</span>
      </span>
      <span className="pcard__go" aria-hidden="true"><ArrowUpRight size={16} /></span>
    </button>
  );
}

// Viewer: magnifier lens on hover, prev/next with arrow keys
function Viewer({ list, index, setIndex, onClose }) {
  const part = list[index];
  const [lens, setLens] = useState(null);
  const go = useCallback(d => setIndex(i => (i + d + list.length) % list.length), [list.length, setIndex]);

  useEffect(() => {
    const onKey = e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const onMove = e => {
    const r = e.currentTarget.getBoundingClientRect();
    setLens({ x: e.clientX - r.left, y: e.clientY - r.top, px: ((e.clientX - r.left) / r.width) * 100, py: ((e.clientY - r.top) / r.height) * 100 });
  };

  return (
    <motion.div className="viewer-backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="viewer" role="dialog" aria-modal="true" aria-label={part.name} onClick={e => e.stopPropagation()}
        initial={{ y: 30, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 20, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 30 }}>
        <div className="viewer__stage" onPointerMove={onMove} onPointerLeave={() => setLens(null)}>
          <AnimatePresence mode="wait">
            <motion.img key={part.img} src={encodeURI(part.img)} alt={part.name}
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }} />
          </AnimatePresence>
          {lens && (
            <span className="lens" style={{
              left: lens.x, top: lens.y,
              backgroundImage: `url("${encodeURI(part.img)}")`,
              backgroundPosition: `${lens.px}% ${lens.py}%`,
            }} />
          )}
          <span className="viewer__hint">Hover to magnify</span>
        </div>
        <div className="viewer__body">
          <button className="viewer__close" onClick={onClose} aria-label="Close" autoFocus><X size={20} /></button>
          <p className="pcard__cat">{catLabel[part.cat]} · {String(index + 1).padStart(2, '0')} / {list.length}</p>
          <h3>{part.name}</h3>
          <p className="viewer__desc">{part.desc}</p>
          <a href="#contact" className="btn btn--dark" onClick={onClose}>Ask about this part <ArrowRight size={16} aria-hidden="true" /></a>
          <div className="viewer__nav">
            <button onClick={() => go(-1)} aria-label="Previous part"><ArrowLeft size={18} /></button>
            <button onClick={() => go(1)} aria-label="Next part"><ArrowRight size={18} /></button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Parts() {
  const ref = useReveal();
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(null);
  const close = useCallback(() => setIndex(null), []);
  useDialog(index !== null, close);
  const shown = products.filter(p => filter === 'all' || p.cat === filter);
  const count = id => (id === 'all' ? products.length : products.filter(p => p.cat === id).length);

  return (
    <section className="parts" id="parts" ref={ref}>
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <p className="tagline">Our products</p>
            <h2 className="h2">{products.length} Product families, One standard.</h2>
          </div>
          <div className="seg" role="group" aria-label="Filter parts by process">
            {categories.map(c => (
              <button key={c.id} className={`seg__btn${filter === c.id ? ' is-on' : ''}`} aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
                {filter === c.id && <motion.span layoutId="seg" className="seg__pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className="seg__txt">{c.label} <i>{count(c.id)}</i></span>
              </button>
            ))}
          </div>
        </div>

        <motion.ul className="pgrid" layout>
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.li key={p.name} layout
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.025, 0.3) }}>
                <PartCard part={p} onOpen={() => setIndex(i)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="buildto reveal">
          <div>
            <h3>Don't see your part?</h3>
            <p>We build to drawing. Send us yours and our engineers will review it.</p>
          </div>
          <a href={drawingMailto} className="btn btn--dark">Send a drawing</a>
        </div>
      </div>

      <AnimatePresence>
        {index !== null && <Viewer list={shown} index={index} setIndex={setIndex} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
