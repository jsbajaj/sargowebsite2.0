import { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, BadgeCheck, Cog, Droplets, Factory, FileText, FlaskConical, Handshake,
  IndianRupee, Layers, PackageCheck, Pause, Play, Ruler, Scissors, Truck, Workflow, Wrench, X,
} from 'lucide-react';
import { journey } from '../data';
import { useDialog } from '../hooks';

const ICONS = { BadgeCheck, Cog, Droplets, Factory, FileText, FlaskConical, Handshake, IndianRupee, Layers, PackageCheck, Ruler, Scissors, Truck, Wrench };
const STEP_MS = 2600;

/*
  "View our process": a metro-line map of the customer journey.
  Two lines (Order & approval → Production) joined by a turn; a gold line fills station by station
  as it auto-plays, and any station can be clicked to jump to it. Plating is an optional station.
*/
function Journey({ onClose }) {
  const flat = useMemo(() => journey.flatMap((lane, li) => lane.steps.map((s, si) => ({ ...s, lane: li, laneLabel: lane.label, idx: si }))), []);
  const total = flat.length;
  const firstLen = journey[0].steps.length;
  const [reduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [active, setActive] = useState(reduce ? total - 1 : 0);
  const [playing, setPlaying] = useState(!reduce);

  const go = useCallback(d => { setPlaying(false); setActive(a => Math.min(Math.max(a + d, 0), total - 1)); }, [total]);

  useEffect(() => {
    if (!playing) return;
    if (active >= total - 1) { setPlaying(false); return; }
    const t = setTimeout(() => setActive(a => a + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [active, playing, total]);

  useEffect(() => {
    const onKey = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowDown') go(1); if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') go(-1); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const step = flat[active];
  const Icon = ICONS[step.icon];
  const laneFill = li => {
    const n = journey[li].steps.length;
    const local = li === 0 ? active : active - firstLen;
    return Math.min(Math.max(local / (n - 1), 0), 1);
  };
  const turnOn = active >= firstLen;

  const togglePlay = () => {
    if (active >= total - 1) { setActive(0); setPlaying(true); return; }
    setPlaying(p => !p);
  };

  return (
    <motion.div className="jr-backdrop" onClick={onClose} data-lenis-prevent
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="jr" role="dialog" aria-modal="true" aria-labelledby="jr-title" onClick={e => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}>
        <header className="jr__head">
          <div>
            <p className="tagline tagline--light">Our process</p>
            <h2 id="jr-title" className="jr__title">From first call to delivery.</h2>
          </div>
          <button className="jr__close" onClick={onClose} aria-label="Close process map" autoFocus><X size={20} /></button>
        </header>

        <div className="jr__map">
          {journey.map((lane, li) => (
            <div key={lane.id} className={`jr__lane jr__lane--${li}${li === 0 && turnOn ? ' turn-on' : ''}`} style={{ '--fill': laneFill(li), '--n': lane.steps.length }}>
              <p className="jr__lane-label"><span>{String(li + 1).padStart(2, '0')}</span>{lane.label}</p>
              <ol className="jr__stations">
                <span className="jr__track" aria-hidden="true"><span className="jr__track-fill" /></span>
                {lane.steps.map((s, si) => {
                  const g = li === 0 ? si : firstLen + si;
                  const S = ICONS[s.icon];
                  const state = g < active ? 'is-done' : g === active ? 'is-active' : '';
                  return (
                    <li key={s.title} className={`jr__st ${state}${s.optional ? ' is-optional' : ''}`}>
                      <button onClick={() => { setPlaying(false); setActive(g); }} aria-current={g === active ? 'step' : undefined}
                        aria-label={`Step ${g + 1} of ${total}: ${s.title}${s.optional ? ' (if required)' : ''}`}>
                        <span className="jr__node"><S size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                        <span className="jr__name">{s.title}</span>
                        {s.optional && <span className="jr__opt">if required</span>}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>

        <div className="jr__detail">
          <AnimatePresence mode="wait">
            <motion.div key={active} className="jr__card"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              <span className="jr__card-icon"><Icon size={30} strokeWidth={1.6} aria-hidden="true" /></span>
              <div>
                <p className="jr__card-meta">Step {active + 1} of {total} · {step.laneLabel}{step.optional ? ' · if required' : ''}</p>
                <h3 className="jr__card-title">{step.title}</h3>
                <p className="jr__card-body">{step.body}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="jr__controls">
            <button onClick={() => go(-1)} disabled={active === 0} aria-label="Previous step"><ArrowLeft size={18} /></button>
            <button className="jr__play" onClick={togglePlay} aria-label={playing ? 'Pause' : active >= total - 1 ? 'Replay' : 'Play'}>
              {playing ? <Pause size={18} /> : <Play size={18} />}<span>{playing ? 'Pause' : active >= total - 1 ? 'Replay' : 'Play'}</span>
            </button>
            <button onClick={() => go(1)} disabled={active === total - 1} aria-label="Next step"><ArrowRight size={18} /></button>
          </div>
          <div className="jr__progress" aria-hidden="true"><span style={{ transform: `scaleX(${(active + 1) / total})` }} /></div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// The trigger button + the overlay it opens.
export default function ProcessJourney({ className = 'btn btn--dark', label = 'View our process' }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useDialog(open, close);
  return (
    <>
      <button className={className} onClick={() => setOpen(true)} aria-haspopup="dialog">
        <Workflow size={17} aria-hidden="true" /> {label}
      </button>
      {/* portal: the trigger sits inside transformed containers, which would trap a fixed overlay */}
      {createPortal(<AnimatePresence>{open && <Journey onClose={close} />}</AnimatePresence>, document.body)}
    </>
  );
}
