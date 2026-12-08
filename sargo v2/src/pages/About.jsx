import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { about, certifications, plants, stats } from '../data';
import { useCount, useInView, useReveal } from '../hooks';

function SpecRow({ value, suffix = '', label, start }) {
  const counts = typeof value === 'number';
  const n = useCount(counts ? value : 0, start && counts, 1200);
  return (
    <div className="spec__row">
      <dt>{label}</dt>
      <dd>{counts ? `${n}${suffix}` : value}</dd>
    </div>
  );
}

export default function About() {
  const ref = useReveal();
  const [specRef, specIn] = useInView(0.3);

  return (
    <main ref={ref} id="main" tabIndex={-1}>
      <PageHeader crumb="About" title="Three decades of precision & trust." lede={about.intro} />

      {/* Story + company datasheet */}
      <section className="ab-story">
        <div className="wrap ab-story__grid">
          <div className="ab-story__text reveal">
            <h2 className="h2">Built on integrity and craftsmanship.</h2>
            {about.story.map(p => <p key={p.slice(0, 24)} className="ab-p">{p}</p>)}
          </div>
          <aside className="ab-sheet reveal" aria-label="Company at a glance">
            <p className="ab-sheet__title">Sargo Tools at a glance</p>
            <dl className="spec spec--sheet" ref={specRef}>
              {stats.map(s => <SpecRow key={s.label} {...s} start={specIn} />)}
              {about.highlights.map(h => <SpecRow key={h.label} value={h.value} label={h.label} start={specIn} />)}
            </dl>
          </aside>
        </div>
      </section>

      {/* Values */}
      <section className="ab-values">
        <div className="wrap ab-values__grid">
          <div className="reveal">
            <h2 className="h2">What we stand for.</h2>
          </div>
          <dl className="values reveal">
            {about.values.map(v => (
              <div className="value" key={v.title}>
                <dt>{v.title}</dt>
                <dd>{v.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="wrap">
          <div className="pillars reveal">
            {about.pillars.map(p => (
              <div key={p.title}><h3>{p.title}</h3><p>{p.desc}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* Units */}
      <section className="ab-units">
        <div className="wrap">
          <div className="section-head reveal">
            <h2 className="h2">Three plants in Haryana.</h2>
            <p className="section-aside">Faridabad and Palwal, in India's automotive manufacturing belt south of Delhi.</p>
          </div>
          <div className="units-grid">
            {plants.map((u, i) => (
              <article className="unit reveal" key={u.tag} style={{ transitionDelay: `${i * 0.06}s` }}>
                <div className="unit__map">
                  <iframe title={`Map of Sargo ${u.tag}, ${u.name}`} src={u.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                </div>
                <div className="unit__body">
                  <h3><span className="unit__tag">{u.tag}</span>{u.name}</h3>
                  <p><MapPin size={15} aria-hidden="true" />{u.address}</p>
                  <a href={u.directions} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={15} aria-hidden="true" /><span className="visually-hidden"> (opens Google Maps)</span></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications summary + CTA */}
      <section className="ab-cta">
        <div className="wrap ab-cta__inner reveal">
          <div>
            <h2 className="ab-cta__title">Certified and approved.</h2>
            <ul className="ab-certs">
              {certifications.map(c => <li key={c.std}>{c.std}</li>)}
            </ul>
          </div>
          <div className="actions">
            <Link to="/#parts" className="btn btn--gold">See our parts <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link to="/#contact" className="btn btn--ghost">Request a quote</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
