import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { awards } from '../data';
import { useDialog, useReveal } from '../hooks';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

// Drag-to-scroll carousel with arrow buttons; click an award to view it full size.
export default function Awards() {
  const ref = useReveal();
  const trackRef = useRef(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  useDialog(!!open, close);

  const by = d => {
    const t = trackRef.current;
    t.scrollBy({ left: d * t.clientWidth * 0.7, behavior: 'smooth' });
  };
  const down = e => {
    if (e.pointerType !== 'mouse') return;
    drag.current = { down: true, x: e.clientX, left: trackRef.current.scrollLeft, moved: false };
    trackRef.current.classList.add('is-drag');
  };
  const move = e => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    trackRef.current.scrollLeft = d.left - dx;
  };
  const up = () => { drag.current.down = false; trackRef.current?.classList.remove('is-drag'); };

  return (
    <section className="awards" id="awards" ref={ref}>
      <div className="wrap section-head reveal">
        <div>
          <p className="tagline">Awards</p>
          <h2 className="h2">Awarded by the people we supply.</h2>
        </div>
        <div className="arrows">
          <button onClick={() => by(-1)} aria-label="Previous awards"><ArrowLeft size={18} /></button>
          <button onClick={() => by(1)} aria-label="Next awards"><ArrowRight size={18} /></button>
        </div>
      </div>

      <div className="atrack" ref={trackRef} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up}>
        {awards.map(a => (
          <button key={a.img} className="acard" onClick={() => { if (!drag.current.moved) setOpen(a); }}>
            <span className="acard__img"><img src={a.img} alt="" draggable="false" loading="lazy" /></span>
            <span className="acard__tag">{a.tag}</span>
            <span className="acard__title">{a.title}</span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="viewer-backdrop" onClick={close} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.figure className="lightbox" role="dialog" aria-modal="true" aria-label={open.title} onClick={e => e.stopPropagation()}
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.97, opacity: 0 }}>
              <button className="viewer__close" onClick={close} aria-label="Close" autoFocus><X size={20} /></button>
              <img src={open.img} alt={open.title} />
              <figcaption>{open.title}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
