import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Cog, Layers, Pause, PenTool, Phone, Play, Ruler } from 'lucide-react';
import { contact, headlineStats, products, drawingMailto } from '../data';
import SystemVideo from './SystemVideo';
import { useCount, useInView, useReveal } from '../hooks';

/* ---------- Service boxes that overlap the bottom of the hero ---------- */
const services = [
  { Icon: Layers, title: 'Tubular components', body: 'Loops, sleeves, rings and tubes — cut, rolled and swaged.', count: products.filter(p => p.cat === 'tubular').length },
  { Icon: Cog, title: 'Turned & Machined components', body: 'Shafts, bushes, retainers and cylinder tubes on CNC centres.', count: products.filter(p => p.cat === 'turned').length },
  { Icon: Ruler, title: 'Sheet metal parts', body: 'Stamped, formed and welded parts and sub-assemblies.', count: products.filter(p => p.cat === 'sheet').length },
  { Icon: PenTool, title: 'Build to drawing', body: 'Send your drawing — our engineers review it before tooling.', count: null },
];

export function Services() {
  const ref = useReveal();
  return (
    <section className="services" ref={ref} aria-label="What we make">
      <div className="wrap services__grid">
        {services.map((s, i) => (
          s.count === null ? (
            <a key={s.title} href={drawingMailto} className="svc reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
              <span className="svc__icon"><s.Icon size={28} strokeWidth={1.6} aria-hidden="true" /></span>
              <h2 className="svc__title">{s.title}</h2>
              <p className="svc__body">{s.body}</p>
              <span className="svc__more">Send a drawing <ArrowRight size={16} aria-hidden="true" /></span>
            </a>
          ) : (
            <Link key={s.title} to="/#parts" className="svc reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
              <span className="svc__icon"><s.Icon size={28} strokeWidth={1.6} aria-hidden="true" /></span>
              <h2 className="svc__title">{s.title}</h2>
              <p className="svc__body">{s.body}</p>
              <span className="svc__more">{`${s.count} product families`} <ArrowRight size={16} aria-hidden="true" /></span>
            </Link>
          )
        ))}
      </div>
    </section>
  );
}

/* ---------- About intro: real photos + experience badge + checklist ---------- */
const checks = [
  'IATF 16949, ISO 9001, ISO 14001 & ISO 45001 certified',
  'Approved Tier-2 supplier to Maruti Suzuki',
  'Three manufacturing units in Faridabad & Palwal',
  'Exporting to Brazil, Thailand and Argentina',
];

export function AboutIntro() {
  const ref = useReveal();
  const [badgeRef, inView] = useInView(0.4);
  const years = useCount(30, inView, 1400);
  return (
    <section className="intro" ref={ref}>
      <div className="wrap intro__grid">
        <div className="intro__media reveal" ref={badgeRef}>
          <figure className="intro__main">
            <img src="/shopfloor/automatic-lathe.webp" alt="Automatic lathe turning parts under coolant on the Sargo Tools shop floor" loading="lazy" width="1100" height="1953" />
          </figure>
          <figure className="intro__inset">
            <img src="/turned-components.jpeg" alt="A turned and machined component made by Sargo Tools" loading="lazy" />
          </figure>
          <div className="intro__badge" aria-label="30 plus years of experience">
            <b>{years}+</b>
            <span>Years of<br />experience</span>
          </div>
        </div>

        <div className="intro__copy reveal">
          <p className="tagline">About Sargo Tools</p>
          <h2 className="h2">A trusted partner for precision automotive parts.</h2>
          <p className="lede">For more than three decades we have manufactured tubular components, sheet metal parts and turned &amp; machined components for OEM and Tier-1 suppliers of suspension and shock absorber systems.</p>
          <ul className="checks">
            {checks.map(c => <li key={c}><span><Check size={15} strokeWidth={3} aria-hidden="true" /></span>{c}</li>)}
          </ul>
          <div className="intro__cta">
            <Link to="/about" className="btn btn--dark btn--lg">More about us <ArrowRight size={18} aria-hidden="true" /></Link>
            <SystemVideo className="btn btn--outline-dark btn--lg" />
            <a href={contact.phones[0].href} className="intro__call">
              <span className="intro__call-icon"><Phone size={20} aria-hidden="true" /></span>
              <span><small>Call us</small><b>{contact.phones[0].label}</b></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Counter band over the factory photo ---------- */
function Counter({ value, suffix, label, start }) {
  const n = useCount(value, start, 1600);
  return (
    <div className="counter">
      <span className="counter__n">{n}<i className={suffix.trim().length > 1 ? 'is-word' : undefined}>{suffix}</i></span>
      <span className="counter__l">{label}</span>
    </div>
  );
}

export function Counters() {
  const [ref, inView] = useInView(0.35);
  return (
    <section className="counters" ref={ref} aria-label="Sargo Tools in numbers">
      <div className="counters__bg" aria-hidden="true" />
      <div className="wrap counters__grid">
        {headlineStats.map(s => <Counter key={s.label} {...s} start={inView} />)}
      </div>
    </section>
  );
}

/* ---------- Shop floor: real footage from our plant ---------- */
const clips = [
  { src: '/shopfloor/laser-tube-cutting.mp4', poster: '/shopfloor/laser-tube-cutting.webp', title: 'Laser tube cutting', body: 'Tube stock cut to length with a clean, square edge.' },
  { src: '/shopfloor/dual-head-chamfering.mp4', poster: '/shopfloor/dual-head-chamfering.webp', title: 'Dual-head chamfering', body: 'Both ends faced and chamfered in one pass.' },
];

function Clip({ src, poster, title, body }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const reduce = useRef(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // play only while on screen (and never automatically for reduced-motion users)
  useEffect(() => {
    const v = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused && !reduce.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [userPaused]);

  const toggle = () => {
    const v = ref.current;
    if (v.paused) { setUserPaused(false); v.play().catch(() => {}); }
    else { setUserPaused(true); v.pause(); }
  };

  return (
    <figure className="clip">
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-label={`${title} at Sargo Tools`} />
      <button className="clip__toggle" onClick={toggle} aria-label={playing ? `Pause ${title} video` : `Play ${title} video`}>
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
      <figcaption><b>{title}</b><span>{body}</span></figcaption>
    </figure>
  );
}

export function ShopFloor() {
  const ref = useReveal();
  return (
    <section className="recog" ref={ref}>
      <div className="wrap recog__grid">
        <div className="recog__copy reveal">
          <p className="tagline">Inside our plant</p>
          <h2 className="h2">See our machines at work.</h2>
          <p className="lede">Real footage from the Sargo Tools shop floor — from cutting raw tube to finishing every end before a part is turned and machined.</p>
          <Link to="/infrastructure" className="btn btn--dark">Our infrastructure <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        {clips.map((c, i) => (
          <div key={c.src} className={`recog__photo recog__photo--${i ? 'b' : 'a'} reveal`}>
            <Clip {...c} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Quote banner ---------- */
export function QuoteBanner() {
  const ref = useReveal();
  return (
    <section className="qbanner" ref={ref}>
      <div className="wrap qbanner__inner reveal">
        <div>
          <h2 className="qbanner__title">Have a drawing? Get a quote within 24 hours.</h2>
          <p>Tell us the part, quantity and timeline — our engineering team will get back to you.</p>
        </div>
        <div className="qbanner__actions">
          <Link to="/#contact" className="btn btn--dark btn--lg">Request a quote <ArrowRight size={18} aria-hidden="true" /></Link>
          <a href={contact.phones[0].href} className="btn btn--outline-dark btn--lg"><Phone size={18} aria-hidden="true" /> {contact.phones[0].label}</a>
        </div>
      </div>
    </section>
  );
}
