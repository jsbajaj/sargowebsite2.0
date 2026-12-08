import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { headlineStats } from '../data';
import ProcessJourney from './ProcessJourney';
import { useCount, useNear } from '../hooks';

const StoryPart = lazy(() => import('./StoryPart'));

const chapters = [
  { id: 'intro', label: 'The part' },
  { id: 'turn', label: 'Turned to drawing' },
  { id: 'inspect', label: 'Inspected inside & out' },
  { id: 'ship', label: 'Shipped worldwide' },
];
// progress at which each chapter becomes active
const BREAKS = [0, 0.2, 0.47, 0.75];

function Stat({ value, suffix, label, start }) {
  const n = useCount(value, start, 1200);
  return (
    <div className="spec__row">
      <dt>{label}</dt>
      <dd>{n}{suffix}</dd>
    </div>
  );
}

export default function Story() {
  const sectionRef = useRef(null);
  const [nearRef, near] = useNear();
  const progressRef = useRef(0);
  const calloutsRef = useRef(null);
  const barRef = useRef(null);
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = Math.min(Math.max(-r.top / span, 0), 1);
      progressRef.current = p;
      if (barRef.current) barRef.current.style.transform = `scaleY(${p})`;
      let c = 0;
      BREAKS.forEach((b, i) => { if (p >= b) c = i; });
      setChapter(c);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const jump = i => {
    const el = sectionRef.current;
    const span = el.offsetHeight - window.innerHeight;
    const y = el.offsetTop + span * (BREAKS[i] + (i ? 0.06 : 0));
    window.__lenis ? window.__lenis.scrollTo(y) : window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <section className="story" id="process" ref={sectionRef} aria-label="How a Sargo part is made">
      <div className="story__stage" ref={nearRef}>
        <div className="story__bg" aria-hidden="true" />
        {/* three.js loads only when the section is near, so it never delays the first scroll */}
        {near && <Suspense fallback={null}><StoryPart progressRef={progressRef} calloutsRef={calloutsRef} /></Suspense>}

        <div className="callouts" ref={calloutsRef} aria-hidden="true">
          <div className="callout callout--od" data-anchor="od" data-range="0.23,0.42"><b>OD</b> outer dimension</div>
          <div className="callout callout--len" data-anchor="len" data-range="0.23,0.42"><b>L</b> length</div>
          <div className="callout callout--id" data-anchor="bore" data-range="0.23,0.42"><b>ID</b> inner dimension</div>
          <div className="callout" data-anchor="wall" data-range="0.54,0.7"><b>WALL</b> thickness</div>
          <div className="callout" data-anchor="inner" data-range="0.54,0.7"><b>ID</b> inner dimension</div>
        </div>

        <div className="story__copy">
          <div className={`chap${chapter === 0 ? ' is-on' : ''}`}>
            <p className="tagline">How a part is made</p>
            <h2 className="display">Inside a Sargo <em>turned sleeve</em>.</h2>
            <p className="lede">Scroll to follow one part from bar stock to dispatch — turned on the lathe, measured, cut open for inspection and shipped.</p>
          </div>

          <div className={`chap${chapter === 1 ? ' is-on' : ''}`}>
            <h2 className="display display--md">Every bore, groove and chamfer, made to your drawing.</h2>
            <p className="lede">Tube and sheet stock is cut, rolled, swaged and pressed, then turned and machined on CNC centres to your tolerances.</p>
          </div>

          <div className={`chap${chapter === 2 ? ' is-on' : ''}`}>
            <h2 className="display display--md">Checked against the drawing before it moves on.</h2>
            <p className="lede">Our quality system is certified to IATF 16949, ISO 9001, ISO 14001 and ISO 45001, and we're an approved Tier-2 supplier to Maruti Suzuki.</p>
          </div>

          <div className={`chap${chapter === 3 ? ' is-on' : ''}`}>
            <h2 className="display display--md">On assembly lines across three continents.</h2>
            <dl className="spec">
              {headlineStats.map(s => <Stat key={s.label} {...s} start={chapter === 3} />)}
            </dl>
            <div className="chap__cta"><ProcessJourney /></div>
          </div>
        </div>

        <nav className="rail" aria-label="Story chapters">
          <span className="rail__track"><span className="rail__fill" ref={barRef} /></span>
          {chapters.map((c, i) => (
            <button key={c.id} className={`rail__item${chapter === i ? ' is-on' : ''}`} onClick={() => jump(i)}>
              <span className="rail__dot" />
              <span className="rail__label">{c.label}</span>
            </button>
          ))}
        </nav>

        <div className={`scrollcue${chapter === 0 ? '' : ' is-gone'}`} aria-hidden="true">
          <span>Scroll to explore</span><i />
        </div>
      </div>
    </section>
  );
}
