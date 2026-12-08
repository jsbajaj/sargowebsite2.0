import { BadgeCheck } from 'lucide-react';
import { certifications } from '../data';
import { useReveal } from '../hooks';

// Certificates are tabular data (standard, scope, site, issuer, number, expiry), so they get a real table.
export default function Certifications() {
  const ref = useReveal();
  const certified = certifications.filter(c => c.no !== '—');
  const approvals = certifications.filter(c => c.no === '—');

  return (
    <section className="quality" id="certifications" ref={ref}>
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <p className="tagline">Quality &amp; certifications</p>
            <h2 className="h2">Independently audited.</h2>
          </div>
          <p className="section-aside">Certified systems for quality, environment and safety, plus supplier approval from India's largest carmaker.</p>
        </div>

        <div className="register reveal">
          <table>
            <caption className="visually-hidden">Sargo Tools certifications</caption>
            <thead>
              <tr>
                <th scope="col">Standard</th>
                <th scope="col">Scope</th>
                <th scope="col">Site</th>
                <th scope="col">Issued by</th>
                <th scope="col">Certificate no.</th>
                <th scope="col">Valid until</th>
              </tr>
            </thead>
            <tbody>
              {certified.map(c => (
                <tr key={c.std}>
                  <th scope="row">
                    <span className="register__std"><BadgeCheck size={20} aria-hidden="true" />{c.std}</span>
                  </th>
                  <td data-k="Scope">{c.scope}</td>
                  <td data-k="Site">{c.site}</td>
                  <td data-k="Issued by">{c.issuer}</td>
                  <td data-k="Certificate no." className="num">{c.no}</td>
                  <td data-k="Valid until" className="num">{c.valid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="approvals reveal">
          {approvals.map(a => (
            <li key={a.std}><b>{a.std}</b><span>{a.scope}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
