import { lazy, Suspense, useRef } from 'react';
import { exportsTo, origin } from '../data';
import { useNear, useReveal } from '../hooks';

const GlobeCanvas = lazy(() => import('./GlobeCanvas'));

export default function Reach() {
  const ref = useReveal();
  const [nearRef, near] = useNear();
  const labelsRef = useRef(null);

  return (
    <section className="reach" id="reach" ref={ref}>
      <div className="wrap reach__inner">
        <div className="reach__copy reveal">
          <p className="tagline">Global reach</p>
          <h2 className="h2">From Faridabad to three continents.</h2>
          <p className="lede">Alongside OEM and Tier-1 customers across India, we export to Brazil, Thailand and Argentina.</p>
          <ul className="routes">
            {exportsTo.map(r => (
              <li key={r.country}>
                <span className="routes__dot" />
                <span className="routes__name">{r.country}</span>
                <span className="routes__meta">{r.region}</span>
                <span className="routes__km">{r.km}</span>
              </li>
            ))}
          </ul>
          <p className="hint">Drag the globe to rotate it</p>
        </div>
        <div className="globe reveal" ref={nearRef}>
          {/* the globe (three.js + map data) only loads when scrolled near */}
          {!near ? <div className="globe__loading" /> : <Suspense fallback={<div className="globe__loading" />}>
            <GlobeCanvas origin={origin} places={exportsTo} labelsRef={labelsRef} />
          </Suspense>}
          <div className="globe__labels" ref={labelsRef} aria-hidden="true">
            <span className="glabel glabel--home">Faridabad, India</span>
            {exportsTo.map(r => <span key={r.country} className="glabel">{r.country}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
