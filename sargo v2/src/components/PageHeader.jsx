import { Link } from 'react-router-dom';

// Dark header band shared by the inner pages (About, Customers, Infrastructure)
export default function PageHeader({ title, lede, crumb }) {
  return (
    <header className="phead">
      <div className="phead__bg" aria-hidden="true" />
      <div className="wrap phead__inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{crumb}</span>
        </nav>
        <h1 className="display phead__title">{title}</h1>
        {lede && <p className="lede lede--light">{lede}</p>}
      </div>
    </header>
  );
}
