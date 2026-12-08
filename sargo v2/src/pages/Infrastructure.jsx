import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SystemVideo from '../components/SystemVideo';
import { QuoteBanner } from '../components/HomeSections';
import { capabilities, machineGroups, machines, plants } from '../data';
import { useReveal } from '../hooks';

// each row observes itself, so rows that mount after a filter change still animate in
function MachineRow({ m, i, no }) {
  const ref = useReveal();
  return (
    <article ref={ref} className={`machine reveal${i % 2 ? ' machine--flip' : ''}`}>
      <figure className={`machine__media${m.cover ? ' machine__media--cover' : ''}`}>
        <img src={m.img} alt={`${m.name} ${m.type.toLowerCase()} at Sargo Tools`} loading={i < 2 ? 'eager' : 'lazy'} />
        <span className="machine__no" aria-hidden="true">{String(no).padStart(2, '0')}</span>
      </figure>
      <div className="machine__body">
        <p className="tagline">{m.type}</p>
        <h3 className="machine__name">{m.name}</h3>
        <p className="machine__desc">{m.desc}</p>
        <ul className="machine__tags">
          {m.tags.map(t => <li key={t}><Check size={14} strokeWidth={3} aria-hidden="true" />{t}</li>)}
        </ul>
      </div>
    </article>
  );
}

export default function Infrastructure() {
  const ref = useReveal();
  const listRef = useRef(null);
  const [group, setGroup] = useState('all');
  const groups = [{ id: 'all', label: 'All' }, ...machineGroups];
  const count = id => (id === 'all' ? machines.length : machines.filter(m => m.group === id).length);
  const shown = group === 'all' ? machines : machines.filter(m => m.group === group);

  const pick = id => {
    setGroup(id);
    // if the reader is deep in the list, bring them back to its start
    const top = listRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.__lenis ? window.__lenis.scrollTo(listRef.current, { offset: -150 }) : listRef.current.scrollIntoView();
  };

  return (
    <main ref={ref} id="main" tabIndex={-1}>
      <PageHeader
        crumb="Infrastructure"
        title="Machines that make the parts."
        lede={`80+ machines — CNC turning, automatic lathes, cutting, forming and inspection — run by a team of 200+ across our ${plants.length} manufacturing units in Faridabad and Palwal, Haryana.`}
      />

      <section className="infra">
        <div className="wrap">
          <div className="section-head reveal">
            <div>
              <p className="tagline">Our machinery</p>
              <h2 className="h2">On our shop floor.</h2>
            </div>
            <p className="section-aside">The equipment we use to cut, turn, form, finish and check tubular, sheet metal and turned components.</p>
          </div>

          <div className="mfilter">
            <div className="seg" role="group" aria-label="Filter machines by type">
              {groups.map(g => (
                <button key={g.id} className={`seg__btn${group === g.id ? ' is-on' : ''}`} aria-pressed={group === g.id} onClick={() => pick(g.id)}>
                  {group === g.id && <motion.span layoutId="mseg" className="seg__pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="seg__txt">{g.label} <i>{count(g.id)}</i></span>
                </button>
              ))}
            </div>
          </div>
          <p className="visually-hidden" aria-live="polite">{`${shown.length} machines shown`}</p>

          <div className="machines" ref={listRef} key={group}>
            {shown.map((m, i) => <MachineRow key={m.name} m={m} i={i} no={machines.indexOf(m) + 1} />)}
          </div>
        </div>
      </section>

      <section className="caps">
        <div className="wrap">
          <div className="section-head reveal">
            <div>
              <p className="tagline tagline--light">Capabilities</p>
              <h2 className="h2 h2--light">From tube stock to finished part.</h2>
            </div>
            <SystemVideo className="btn btn--gold" />
          </div>
          <ol className="caps__list reveal">
            {capabilities.map(c => (
              <li key={c.title}><b>{c.title}</b><span>{c.desc}</span></li>
            ))}
          </ol>
        </div>
      </section>

      <QuoteBanner />
    </main>
  );
}
