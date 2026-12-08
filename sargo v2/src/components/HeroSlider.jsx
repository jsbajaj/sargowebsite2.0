import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';

// Full-screen industrial hero. All motion is CSS (keyed re-mounts restart the keyframes),
// so the headline is never left invisible if JS animation frames are throttled.
const slides = [
  {
    kicker: '30+ years · Faridabad, India',
    title: ['Precision', 'tubular', 'components'],
    body: 'Tubular, sheet metal and turned & machined parts for the world’s suspension and shock absorber makers.',
    cta: { to: '/#parts', label: 'Explore products' },
    video: true,
  },
  {
    kicker: 'Zero-wait customer response',
    title: ['Your needs', 'always', 'come first'],
    body: 'We reply to every enquiry without delay, and we’re proud to make sure our customers’ needs are met first — from the first drawing to the final delivery.',
    cta: { to: '/#contact', label: 'Talk to us' },
    img: '/shopfloor/automatic-lathe.webp',
    pos: '50% 45%',
  },
  {
    kicker: 'IATF 16949 · ISO 9001 · ISO 14001 · ISO 45001',
    title: ['Quality', 'that ships', 'worldwide'],
    body: 'Approved Tier-2 supplier to Maruti Suzuki, trusted by 20+ OEM & Tier-1 manufacturers and exporting to three continents.',
    cta: { to: '/about', label: 'About Sargo' },
    img: '/photos/inspection.webp',
    pos: '62% 50%',
  },
];
const DURATION = 7000;

// shop-floor montage for the first slide: two clips, each shown twice at different points
const CLIPS = [
  { src: '/shopfloor/laser-tube-cutting.mp4', poster: '/shopfloor/laser-tube-cutting.webp' },
  { src: '/shopfloor/dual-head-chamfering.mp4', poster: '/shopfloor/dual-head-chamfering.webp' },
  { src: '/shopfloor/laser-tube-cutting.mp4#t=2.5', poster: '/shopfloor/laser-tube-cutting.webp', flip: true },
  { src: '/shopfloor/dual-head-chamfering.mp4#t=1.5', poster: '/shopfloor/dual-head-chamfering.webp', flip: true },
];

function HeroVideos({ on, reduce }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.querySelectorAll('video').forEach(v => {
      if (on && !reduce) v.play().catch(() => {});
      else v.pause();
    });
  }, [on, reduce]);
  return (
    <div className="hero__vids" ref={ref}>
      {CLIPS.map((c, k) => (
        <video key={k} src={c.src} poster={c.poster} muted loop playsInline preload={k < 2 ? 'auto' : 'metadata'}
          className={`${c.flip ? 'is-flip' : ''}${k > 1 ? ' is-extra' : ''}`} />
      ))}
    </div>
  );
}

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduce] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const go = useCallback(d => setI(n => (n + d + slides.length) % slides.length), []);
  const stopped = hover || userPaused || reduce;

  useEffect(() => {
    if (stopped) return;
    const t = setTimeout(() => go(1), DURATION);
    return () => clearTimeout(t);
  }, [i, stopped, go]);

  const s = slides[i];

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Sargo Tools highlights"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="hero__bg" aria-hidden="true">
        {slides.map((sl, k) => (
          sl.video
            ? <div key={k} className={`hero__img hero__img--video${k === i ? ' is-on' : ''}`}><HeroVideos on={k === i} reduce={reduce} /></div>
            : <div key={k} className={`hero__img${k === i ? ' is-on' : ''}`} style={{ backgroundImage: `url(${sl.img})`, backgroundPosition: sl.pos }} />
        ))}
        <div className="hero__shade" />
        <div className="hero__stripes" />
      </div>

      <div className="wrap hero__inner">
        <div className="hero__copy" key={i} aria-live={userPaused ? 'polite' : 'off'}>
          <p className="hero__kicker">{s.kicker}</p>
          <h1 className="hero__title">
            {s.title.map((w, k) => (
              <span className="hero__line" key={w}>
                <span style={{ animationDelay: `${0.08 + k * 0.09}s` }} className={k === s.title.length - 1 ? 'is-accent' : undefined}>{w}</span>
              </span>
            ))}
          </h1>
          <p className="hero__body">{s.body}</p>
          <div className="hero__actions">
            <Link to={s.cta.to} className="btn btn--gold btn--lg">{s.cta.label} <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link to="/#contact" className="btn btn--outline btn--lg">Get a quote</Link>
          </div>
        </div>
      </div>

      <div className="hero__controls wrap">
        <div className="hero__dots" role="tablist" aria-label="Choose slide">
          {slides.map((sl, k) => (
            <button key={k} role="tab" aria-selected={k === i} aria-label={`Slide ${k + 1}: ${sl.title.join(' ')}`} className={k === i ? 'is-on' : ''} onClick={() => setI(k)}>
              <span className="hero__dot-no">{String(k + 1).padStart(2, '0')}</span>
              <span className="hero__dot-bar"><span key={`${i}-${stopped}`} className={k === i && !stopped ? 'is-running' : ''} style={{ animationDuration: `${DURATION}ms` }} /></span>
            </button>
          ))}
        </div>
        <div className="hero__arrows">
          <button onClick={() => setUserPaused(p => !p)} aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}>{userPaused ? <Play size={18} /> : <Pause size={18} />}</button>
          <button onClick={() => go(-1)} aria-label="Previous slide"><ArrowLeft size={20} /></button>
          <button onClick={() => go(1)} aria-label="Next slide"><ArrowRight size={20} /></button>
        </div>
      </div>
    </section>
  );
}
