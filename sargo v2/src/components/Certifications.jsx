import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import { certifications } from '../data';
import { useReveal } from '../hooks';

// Certificates are tabular data (standard, scope, site, issuer, number, expiry), so they get a real table.
export default function Certifications() {
  const ref = useReveal();
  const certified = certifications.filter(c => c.no !== '—');
  const approvals = certifications.filter(c => c.no === '—');
  const zed = certifications.find(c => c.featured);

  return (
    <section className="quality" id="certifications" ref={ref}>
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <p className="tagline">Quality &amp; certifications</p>
            <h2 className="h2">Independently audited.</h2>
          </div>
          <p className="section-aside">ZED Gold rated by the Government of India, with certified systems for quality, environment and safety and supplier approval from India's largest carmaker.</p>
        </div>

        {zed && (
          <article className="zed reveal" aria-labelledby="zed-title">
            <a className="zed__doc" href={zed.img} target="_blank" rel="noopener" aria-label="View the ZED Gold certificate (opens in a new tab)">
              <img src={zed.img} alt="ZED Gold certificate awarded to Sargo Tools Private Limited by the Ministry of MSME" loading="lazy" />
              <span className="zed__view"><ArrowUpRight size={16} aria-hidden="true" />View certificate</span>
            </a>
            <div className="zed__body">
              <p className="zed__badge">Government of India · Ministry of MSME</p>
              <h3 id="zed-title" className="zed__title">ZED <span>Gold</span> certified</h3>
              <p className="zed__text">
                Sargo Tools holds <b>ZED Gold</b> — the highest level of the MSME Sustainable (ZED) Certification Scheme.
                ZED stands for <i>Zero Defect, Zero Effect</i>: parts made right the first time, with minimal impact on the environment.
              </p>
              <dl className="zed__facts">
                <div><dt>Issued</dt><dd>{zed.issued}</dd></div>
                <div><dt>Valid until</dt><dd>{zed.valid}</dd></div>
                <div><dt>Assessed by</dt><dd>Quality Austria Central Asia</dd></div>
                <div><dt>Certificate no.</dt><dd className="num">{zed.no}</dd></div>
              </dl>
            </div>
          </article>
        )}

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
