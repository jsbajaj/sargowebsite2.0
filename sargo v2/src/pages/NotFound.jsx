import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHeader crumb="Not found" title="This page doesn't exist." lede="The link may be old, or the address mistyped. Everything on the site is reachable from here:" />
      <section className="nf">
        <div className="wrap nf__links">
          <Link to="/" className="btn btn--dark">Go to the home page <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link to="/#parts" className="btn btn--line">Browse parts</Link>
          <Link to="/about" className="btn btn--line">About us</Link>
          <Link to="/#contact" className="btn btn--line">Contact the team</Link>
        </div>
      </section>
    </main>
  );
}
