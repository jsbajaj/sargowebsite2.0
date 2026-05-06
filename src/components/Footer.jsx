import { Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: '#0f0e0c', color: '#fff', padding: '72px 0 32px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr 1fr 1.2fr', gap: 60, marginBottom: 60 }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #B8963E, #D4AF6A)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>
              </div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', fontWeight: 700, color: '#fff', lineHeight: 1.1 }}>Sargo Tools</div>
                <div style={{ fontSize: '0.6rem', color: '#B8963E', letterSpacing: '2.5px', textTransform: 'uppercase' }}>Pvt. Ltd.</div>
              </div>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.85, maxWidth: 340, marginBottom: 24 }}>
              India's trusted manufacturer of tubular components, sheet metal parts, and precision machined components for the global automotive industry. ISO 9001:2015 certified. 30+ years of excellence.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { icon: Mail, href: 'mailto:info@sargotools.com', label: 'Email' },
                { icon: Phone, href: 'tel:+919891198363', label: 'Phone' },
              ].map(({ icon: Icon, href, label }, i) => (
                <a key={i} href={href} title={label} style={{
                  width: 36, height: 36,
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 8,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.3s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(184,150,62,0.2)'; e.currentTarget.style.borderColor = 'rgba(184,150,62,0.4)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                >
                  <Icon size={16} color="rgba(255,255,255,0.55)" />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#B8963E', marginBottom: 20 }}>Company</div>
            {['About Us', 'Products', 'Clients', 'Awards', 'Certifications', 'Contact'].map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(' us', '').replace(' ', '-')}`}
                style={{ display: 'block', fontSize: '0.875rem', color: 'rgba(255,255,255,0.45)', marginBottom: 12, transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#D4AF6A'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}
              >{l}</a>
            ))}
          </div>

          {/* Products */}
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#B8963E', marginBottom: 20 }}>Products</div>
            {['Loops', 'Mounting Sleeves', 'Suspension Bushes', 'Turned Components', 'Sheet Metal Parts', 'Piston Rods'].map(l => (
              <a key={l} href="#products"
                style={{ display: 'block', fontSize: '0.875rem', color: 'rgba(255,255,255,0.45)', marginBottom: 12, transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#D4AF6A'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}
              >{l}</a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#B8963E', marginBottom: 20 }}>Contact</div>
            {[
              { label: 'info@sargotools.com', href: 'mailto:info@sargotools.com' },
              { label: 'sargotools@yahoo.com', href: 'mailto:sargotools@yahoo.com' },
              { label: '+91-9891198363', href: 'tel:+919891198363' },
              { label: '+91-9810354860', href: 'tel:+919810354860' },
            ].map((c, i) => (
              <a key={i} href={c.href}
                style={{ display: 'block', fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', marginBottom: 12, transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#D4AF6A'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}
              >{c.label}</a>
            ))}
            <div style={{ marginTop: 20, padding: '14px 16px', background: 'rgba(184,150,62,0.08)', border: '1px solid rgba(184,150,62,0.2)', borderRadius: 10 }}>
              <div style={{ fontSize: '0.72rem', color: '#B8963E', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 6 }}>Headquarters</div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>12/2, Mathura Road<br/>Faridabad, Haryana - 121003<br/>India</div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)' }}>
            &copy; 2024 Sargo Tools Pvt. Ltd. All Rights Reserved. | Faridabad, Haryana, India
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map(l => (
              <a key={l} href="#" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#B8963E'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.3)'}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:1024px){.footer-grid{grid-template-columns:1fr 1fr!important}}@media(max-width:600px){.footer-grid{grid-template-columns:1fr!important}}`}</style>
    </footer>
  );
}
