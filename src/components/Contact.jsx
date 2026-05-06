import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Mail, Phone, MapPin, ExternalLink, Navigation, Send, CheckCircle2 } from 'lucide-react';

const contactInfo = [
  {
    Icon: Mail,
    label: 'Email',
    lines: ['info@sargotools.com', 'sargotools@yahoo.com'],
    href: ['mailto:info@sargotools.com', 'mailto:sargotools@yahoo.com'],
  },
  {
    Icon: Phone,
    label: 'Phone',
    lines: ['+91-9891198363', '+91-9810354860'],
    href: ['tel:+919891198363', 'tel:+919810354860'],
  },
];

const units = [
  {
    num: '01',
    title: 'Unit 1 — Mathura Road',
    address: '12/2, Mathura Road, Faridabad, Haryana - 121003',
    embedSrc: 'https://maps.google.com/maps?q=12%2F2+Mathura+Road+Faridabad+Haryana+121003&output=embed&z=15',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=12%2F2+Mathura+Road+Faridabad+Haryana+121003+India',
  },
  {
    num: '02',
    title: 'Unit 2 — Palwal',
    address: 'Palwal Rd, Vill, Khajurka, Palwal, Haryana - 121102',
    embedSrc: 'https://maps.google.com/maps?q=Khajurka+Palwal+Haryana+121102+India&output=embed&z=14',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Khajurka+Palwal+Haryana+121102+India',
  },
  {
    num: '03',
    title: 'Unit 3 — IMT Faridabad',
    address: 'Plot No. 884, IMT Main Rd, Sector 69, Faridabad, Haryana - 121004',
    embedSrc: 'https://maps.google.com/maps?q=IMT+Sector+69+Faridabad+Haryana+121004&output=embed&z=15',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=IMT+Sector+69+Faridabad+Haryana+121004+India',
  },
];

const productOptions = [
  'Loops (Standard / Taper / Turned / Sheet / Swaged)',
  'Mounting Sleeves',
  'Suspension Bushes',
  'Turned Components',
  'Arm Shaft',
  'Piston Rod / Super Finished Shaft',
  'Sheet Metal Parts',
  'Casing Bottom Sub Assemblies',
  'Attachment Rings',
  'Retainer / Cylinder Ends',
  'General Enquiry',
];

const inputStyle = {
  width: '100%',
  background: '#fafaf8',
  border: '1px solid #e0ddd8',
  borderRadius: 8,
  padding: '12px 16px',
  fontFamily: "'Inter', sans-serif",
  fontSize: '0.9rem',
  color: '#0f0e0c',
  outline: 'none',
  transition: 'all 0.25s',
};

function Field({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <label style={{ fontSize: '0.78rem', fontWeight: 600, color: '#4a4845', letterSpacing: '0.5px' }}>{label}</label>
      {children}
    </div>
  );
}

function MapCard({ unit }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        borderRadius: 14,
        overflow: 'hidden',
        border: `1px solid ${hovered ? 'rgba(184,150,62,0.5)' : '#e8e5e0'}`,
        boxShadow: hovered ? '0 16px 40px rgba(184,150,62,0.14)' : '0 2px 10px rgba(0,0,0,0.05)',
        transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        background: '#fff',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Map embed */}
      <div style={{ position: 'relative', height: 180, overflow: 'hidden' }}>
        <iframe
          title={unit.title}
          src={unit.embedSrc}
          width="100%"
          height="180"
          style={{ border: 'none', display: 'block', filter: 'grayscale(15%)' }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        {/* Click overlay that opens directions */}
        <a
          href={unit.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: hovered ? 'rgba(26,39,68,0.35)' : 'transparent',
            transition: 'background 0.3s',
            cursor: 'pointer',
          }}
        >
          {hovered && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'linear-gradient(135deg,#1a2744,#243155)',
              color: '#fff',
              padding: '10px 20px',
              borderRadius: 100,
              fontSize: '0.82rem',
              fontWeight: 700,
              boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
              letterSpacing: '0.3px',
            }}>
              <Navigation size={14} />
              Get Directions
              <ExternalLink size={12} />
            </div>
          )}
        </a>
      </div>

      {/* Info bar */}
      <a
        href={unit.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'flex', alignItems: 'center', gap: 14,
          padding: '14px 16px',
          textDecoration: 'none',
          background: hovered ? '#fdf7ec' : '#fff',
          transition: 'background 0.3s',
          borderTop: '1px solid #f0ede8',
        }}
      >
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: 'linear-gradient(135deg,#fdf7ec,#f5ead6)',
          border: '1px solid rgba(184,150,62,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '0.8rem', fontWeight: 700, color: '#B8963E' }}>
            {unit.num}
          </span>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0f0e0c', marginBottom: 2 }}>{unit.title}</div>
          <div style={{ fontSize: '0.75rem', color: '#8a877f', lineHeight: 1.4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{unit.address}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
          <MapPin size={13} color="#B8963E" />
          <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#B8963E' }}>Navigate</span>
        </div>
      </a>
    </div>
  );
}

export default function Contact() {
  const [ref, inView] = useInView();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', product: '', message: '' });

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '7225b0d0-1cf0-43f0-b740-ef917ce94a9e',
          subject: `New Enquiry from ${form.name} — Sargo Tools`,
          from_name: 'Sargo Tools Website',
          name: form.name,
          email: form.email,
          phone: form.phone || 'Not provided',
          company: form.company || 'Not provided',
          product: form.product || 'Not selected',
          message: form.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSent(true);
      } else {
        alert('Something went wrong. Please try again or email us directly at sargotools@yahoo.com');
      }
    } catch {
      alert('Network error. Please try again or email us directly at sargotools@yahoo.com');
    } finally {
      setSending(false);
    }
  };
  const focusStyle = e => { e.target.style.borderColor = '#B8963E'; e.target.style.background = '#fff'; e.target.style.boxShadow = '0 0 0 3px rgba(184,150,62,0.1)'; };
  const blurStyle  = e => { e.target.style.borderColor = '#e0ddd8'; e.target.style.background = '#fafaf8'; e.target.style.boxShadow = 'none'; };

  return (
    <section id="contact" ref={ref} style={{ padding: '110px 0', background: '#fff' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 72 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 40, height: 1, background: '#B8963E' }} />
            <span style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '3px', color: '#B8963E', textTransform: 'uppercase' }}>Get In Touch</span>
            <div style={{ width: 40, height: 1, background: '#B8963E' }} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, color: '#0f0e0c', letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: 16 }}>
            Let's{' '}
            <span style={{ background: 'linear-gradient(135deg,#B8963E,#CFA85A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Work Together
            </span>
          </h2>
          <p style={{ fontSize: '1rem', color: '#6b6860', maxWidth: 560, margin: '0 auto', lineHeight: 1.8 }}>
            Whether you have a project in mind, a technical requirement, or simply want to learn more — our team responds within 24 hours.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 60, alignItems: 'start' }} className="contact-grid">

          {/* Left — contact info + maps */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
          >
            {/* Email & Phone */}
            {contactInfo.map((c, i) => (
              <div key={i} style={{
                display: 'flex', gap: 18, alignItems: 'flex-start',
                padding: '18px 20px',
                background: '#fafaf8',
                border: '1px solid #eeece9',
                borderRadius: 14,
                transition: 'all 0.3s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(184,150,62,0.35)'; e.currentTarget.style.background = '#fdf7ec'; e.currentTarget.style.transform = 'translateX(5px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#eeece9'; e.currentTarget.style.background = '#fafaf8'; e.currentTarget.style.transform = 'translateX(0)'; }}
              >
                <div style={{ width: 42, height: 42, background: 'linear-gradient(135deg,#fdf7ec,#f5ead6)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid rgba(184,150,62,0.2)' }}>
                  <c.Icon size={18} color="#B8963E" />
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#B8963E', marginBottom: 5 }}>{c.label}</div>
                  {c.lines.map((line, j) => (
                    <a key={j} href={c.href[j]} style={{ display: 'block', fontSize: '0.875rem', color: '#4a4845', lineHeight: 1.6, transition: 'color 0.2s' }}
                      onMouseEnter={e => e.target.style.color = '#B8963E'}
                      onMouseLeave={e => e.target.style.color = '#4a4845'}
                    >{line}</a>
                  ))}
                </div>
              </div>
            ))}

            {/* Divider label */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 0' }}>
              <div style={{ flex: 1, height: 1, background: '#eeece9' }} />
              <span style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', color: '#8a877f' }}>Manufacturing Units</span>
              <div style={{ flex: 1, height: 1, background: '#eeece9' }} />
            </div>

            {/* 3 Map Cards */}
            {units.map((u, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              >
                <MapCard unit={u} />
              </motion.div>
            ))}
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              background: '#fafaf8',
              border: '1px solid #eeece9',
              borderRadius: 20,
              padding: '44px',
              boxShadow: '0 8px 40px rgba(0,0,0,0.05)',
              position: 'sticky',
              top: 100,
            }}
          >
            {!sent ? (
              <>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 600, color: '#0f0e0c', marginBottom: 6, letterSpacing: '-0.02em' }}>Send Us a Message</h3>
                <p style={{ fontSize: '0.875rem', color: '#8a877f', marginBottom: 32, lineHeight: 1.6 }}>We'll get back to you within one business day.</p>
                <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="form-row">
                    <Field label="Full Name *">
                      <input type="text" name="name" value={form.name} onChange={handle} placeholder="John Smith" required style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                    </Field>
                    <Field label="Email Address *">
                      <input type="email" name="email" value={form.email} onChange={handle} placeholder="john@company.com" required style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                    </Field>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="form-row">
                    <Field label="Phone Number">
                      <input type="tel" name="phone" value={form.phone} onChange={handle} placeholder="+91 98XXXXXXXX" style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                    </Field>
                    <Field label="Company">
                      <input type="text" name="company" value={form.company} onChange={handle} placeholder="Your Company" style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                    </Field>
                  </div>
                  <Field label="Product / Service Interest">
                    <select name="product" value={form.product} onChange={handle} style={{ ...inputStyle, appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%238a877f' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px', paddingRight: 40 }} onFocus={focusStyle} onBlur={blurStyle}>
                      <option value="">Select a category...</option>
                      {productOptions.map(o => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                  <Field label="Message *">
                    <textarea name="message" value={form.message} onChange={handle} rows={4} placeholder="Tell us about your requirements..." required style={{ ...inputStyle, resize: 'vertical', minHeight: 110 }} onFocus={focusStyle} onBlur={blurStyle} />
                  </Field>
                  <button
                    type="submit"
                    disabled={sending}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                      padding: '14px 32px',
                      background: sending ? '#cac7c0' : 'linear-gradient(135deg, #1a2744, #243155)',
                      color: '#fff', borderRadius: 8, fontSize: '0.95rem', fontWeight: 600,
                      border: 'none', cursor: sending ? 'not-allowed' : 'pointer',
                      boxShadow: sending ? 'none' : '0 8px 24px rgba(26,39,68,0.25)',
                      transition: 'all 0.3s', letterSpacing: '0.02em',
                    }}
                    onMouseEnter={e => !sending && (e.currentTarget.style.transform = 'translateY(-2px)')}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    {sending ? 'Sending...' : <><Send size={16} /> Send Message</>}
                  </button>
                </form>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '48px 20px' }}>
                <div style={{ width: 72, height: 72, background: '#d8f3dc', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                  <CheckCircle2 size={36} color="#2d6a4f" />
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 600, color: '#0f0e0c', marginBottom: 12 }}>Message Sent!</h3>
                <p style={{ fontSize: '0.95rem', color: '#6b6860', lineHeight: 1.75, maxWidth: 380, margin: '0 auto' }}>
                  Thank you for reaching out to Sargo Tools. Our team will review your enquiry and respond within one business day.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
      <style>{`
        @media(max-width:900px){.contact-grid{grid-template-columns:1fr!important}}
        @media(max-width:600px){.form-row{grid-template-columns:1fr!important}}
      `}</style>
    </section>
  );
}
