import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { clients, exportsTo, stats } from '../data';
import { useReveal } from '../hooks';

function Logo({ c }) {
  return c.img ? <img src={c.img} alt={c.name} loading="lazy" className={c.tall ? 'is-tall' : undefined} /> : <span className="lwall__word">{c.name}</span>;
}

// two rows of logos drifting in opposite directions; the list is doubled so the loop is seamless
function LogoWall() {
  const half = Math.ceil(clients.length / 2);
  const rows = [clients.slice(0, half), clients.slice(half)];
  return (
    <section className="lwall" aria-label="Customer logos">
      {rows.map((row, r) => (
        <div className={`lwall__row${r ? ' lwall__row--rev' : ''}`} key={r}>
          <ul className="lwall__track" style={{ animationDuration: `${row.length * 4}s` }}>
            {[...row, ...row].map((c, k) => (
              <li key={k} aria-hidden={k >= row.length ? 'true' : undefined}><Logo c={c} /></li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default function ClientsPage() {
  const ref = useReveal();
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const shown = clients.filter(c => (c.name + ' ' + c.desc).toLowerCase().includes(query));

  return (
    <main ref={ref} id="main" tabIndex={-1}>
      <PageHeader
        crumb="Customers"
        title="Supplier to leading OEM & Tier-1 manufacturers."
        lede="We supply tubular, sheet metal and machined components to automotive manufacturers of suspension, ride control and anti-vibration systems in India and abroad."
      />

      <LogoWall />

      <section className="cl-facts">
        <div className="wrap">
          <ul className="cl-facts__list reveal">
            <li><b>{clients.length}</b><span>OEM & Tier-1 customers</span></li>
            <li><b>{stats[0].value}{stats[0].suffix}</b><span>{stats[0].label.toLowerCase()}</span></li>
            <li><b>{exportsTo.length + 1}</b><span>countries we ship to, India included</span></li>
            <li><b>Tier-2</b><span>approved supplier to Maruti Suzuki</span></li>
          </ul>
        </div>
      </section>

      <section className="cl-list">
        <div className="wrap">
          <div className="section-head reveal">
            <h2 className="h2">Who we supply.</h2>
            <div className="search">
              <label htmlFor="client-search" className="visually-hidden">Search customers</label>
              <Search size={17} className="search__icon" aria-hidden="true" />
              <input id="client-search" type="search" placeholder={`Search ${clients.length} customers`} value={q} onChange={e => setQ(e.target.value)} autoComplete="off" />
            </div>
          </div>
          <p className="visually-hidden" aria-live="polite">{query ? `${shown.length} customers match` : ''}</p>

          {shown.length ? (
            <ul className="cgrid">
              {shown.map((c, i) => (
                <li className="ccard" key={c.name} style={{ animationDelay: `${Math.min(i * 0.03, 0.3)}s` }}
                  onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`); }}>
                  <span className={`ccard__logo${c.img ? '' : ' ccard__logo--text'}`}>
                    {c.img ? <img src={c.img} alt="" loading="lazy" className={c.tall ? 'is-tall' : undefined} /> : <span aria-hidden="true">{c.name}</span>}
                  </span>
                  <span className="ccard__name">{c.name}</span>
                  <span className="ccard__desc">{c.desc}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty">
              <p>No customers match “{q.trim()}”.</p>
              <button className="btn btn--line btn--sm" onClick={() => setQ('')}><X size={15} aria-hidden="true" /> Clear search</button>
            </div>
          )}
        </div>
      </section>

      <section className="cl-export">
        <div className="wrap cl-export__grid">
          <div className="reveal">
            <h2 className="h2">Beyond India.</h2>
            <p className="lede">Parts shipped from Faridabad to customers in South America and Southeast Asia.</p>
            <Link to="/#reach" className="btn btn--line">See the export map <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <ul className="routes reveal">
            {exportsTo.map(r => (
              <li key={r.country}>
                <span className="routes__dot" />
                <span className="routes__name">{r.country}</span>
                <span className="routes__meta">{r.region}</span>
                <span className="routes__km">{r.km}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ab-cta">
        <div className="wrap ab-cta__inner reveal">
          <h2 className="ab-cta__title">Become our next customer.</h2>
          <div className="actions">
            <Link to="/#contact" className="btn btn--gold">Request a quote <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link to="/#parts" className="btn btn--ghost">Browse parts</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
