import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Mail, MapPin, Paperclip, Phone } from 'lucide-react';
import { contact, drawingMailto, plants, productOptions } from '../data';
import { useReveal } from '../hooks';

// The form is sent with Web3Forms, which emails every enquiry to sargotools@yahoo.com
// (the inbox this access key was created for). The key is public by design — it only allows sending to that inbox.
// Drawings aren't uploaded here: "Email your drawing" opens the visitor's mail app instead, so any file size works.
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
const WEB3FORMS_KEY = '6e58e150-22bb-44d5-aff6-fc9a869b61f5';
const INBOX = 'sargotools@yahoo.com';
const empty = { name: '', company: '', email: '', phone: '', product: '', message: '' };
const ORDER = ['name', 'email', 'message'];

const rules = {
  name: v => (v.trim() ? '' : 'Enter your name.'),
  email: v => (/^\S+@\S+\.\S+$/.test(v) ? '' : 'Enter an email address we can reply to, like name@company.com.'),
  message: v => (v.trim().length >= 10 ? '' : 'Tell us the part, quantity and timeline (at least a short sentence).'),
};

export default function Contact() {
  const ref = useReveal();
  const formRef = useRef(null);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', msg: '' });
  const [unit, setUnit] = useState(0);

  const set = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    // once a field has shown an error, re-check it as the user fixes it
    if (errors[name] && rules[name]) setErrors(er => ({ ...er, [name]: rules[name](value) }));
  };
  const blur = e => {
    const { name, value } = e.target;
    if (rules[name] && value) setErrors(er => ({ ...er, [name]: rules[name](value) }));
  };

  const submit = async e => {
    e.preventDefault();
    const found = Object.fromEntries(ORDER.map(k => [k, rules[k](form[k])]));
    setErrors(found);
    const first = ORDER.find(k => found[k]);
    if (first) {
      setStatus({ state: 'error', msg: 'Check the highlighted fields, then send again.' });
      formRef.current.querySelector(`#${first}`)?.focus();
      return;
    }
    setStatus({ state: 'sending', msg: '' });
    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New enquiry from ${form.name}${form.company ? ` (${form.company})` : ''} — Sargo Tools website`,
          from_name: 'Sargo Tools Website',
          replyto: form.email,
          botcheck: formRef.current.querySelector('[name=botcheck]')?.checked || false,
          Name: form.name,
          Company: form.company || '—',
          Email: form.email,
          Phone: form.phone || '—',
          'Part of interest': form.product || '—',
          Message: form.message,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error('send failed');
      setForm(empty);
      setStatus({ state: 'sent', msg: '' });
    } catch {
      setStatus({ state: 'error', msg: `Your request didn't send. Try again, or email it to ${INBOX}.` });
    }
  };

  const field = (name, label, { as, required, hint, ...props } = {}) => {
    const err = errors[name];
    const describedBy = [err && `${name}-err`, hint && `${name}-hint`].filter(Boolean).join(' ') || undefined;
    const common = { id: name, name, placeholder: ' ', value: form[name], onChange: set, onBlur: blur, 'aria-invalid': !!err, 'aria-required': required || undefined, 'aria-describedby': describedBy };
    return (
      <div className={`field${err ? ' is-bad' : ''}`}>
        {as === 'textarea' ? <textarea rows="4" {...common} /> : <input {...common} {...props} />}
        <label htmlFor={name}>{label}{required && <span className="req" aria-hidden="true"> *</span>}</label>
        {hint && !err && <span id={`${name}-hint`} className="field__hint">{hint}</span>}
        {err && <span id={`${name}-err`} className="field__err" role="alert">{err}</span>}
      </div>
    );
  };

  const u = plants[unit];

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="wrap contact__grid">
        <div className="contact__left reveal">
          <p className="tagline tagline--light">Contact us</p>
          <h2 className="h2 h2--light">Request a quote.</h2>
          <p className="lede lede--light">Tell us the part, the volume and the timeline. Our team replies within 24 hours.</p>
          <a href={drawingMailto} className="btn btn--gold contact__drawing"><Paperclip size={17} aria-hidden="true" /> Email your drawing</a>
          <p className="contact__drawing-note">Opens your email app addressed to {INBOX} — attach your PDF, image or CAD file and send.</p>

          <div className="contact__lines">
            {contact.emails.map(m => <a key={m} href={`mailto:${m}`}><Mail size={17} aria-hidden="true" /><span>{m}</span></a>)}
            {contact.phones.map(p => <a key={p.href} href={p.href}><Phone size={17} aria-hidden="true" /><span>{p.label}</span></a>)}
          </div>

          <div className="units">
            <div className="units__tabs" role="tablist" aria-label="Manufacturing units">
              {plants.map((p, i) => (
                <button key={p.tag} role="tab" id={`unit-tab-${i}`} aria-selected={i === unit} aria-controls="unit-panel" className={i === unit ? 'is-on' : ''} onClick={() => setUnit(i)}>{p.tag}</button>
              ))}
            </div>
            <div className="units__card" role="tabpanel" id="unit-panel" aria-labelledby={`unit-tab-${unit}`}>
              <div className="units__map">
                <iframe key={u.embed} title={`Map of Sargo ${u.tag}, ${u.name}`} src={u.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
              <div className="units__info">
                <b>{u.tag} · {u.name}</b>
                <span><MapPin size={15} aria-hidden="true" />{u.address}</span>
                <a href={u.directions} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={15} aria-hidden="true" /><span className="visually-hidden"> (opens Google Maps)</span></a>
              </div>
            </div>
          </div>
        </div>

        {status.state === 'sent' ? (
          <div className="rfq rfq--done reveal is-in" role="status">
            <CheckCircle2 size={44} className="rfq__ok" aria-hidden="true" />
            <h3>Request sent.</h3>
            <p>Thanks — your enquiry has reached our team, and we’ll reply by email within 24 hours. For anything urgent, call {contact.phones[0].label}.</p>
            <p>Have a drawing? <a href={drawingMailto}>Email it to us</a> and mention your name so we can match it to this request.</p>
            <button className="btn btn--dark" onClick={() => setStatus({ state: 'idle', msg: '' })}>Send another request</button>
          </div>
        ) : (
          <form className="rfq reveal" onSubmit={submit} noValidate ref={formRef} aria-labelledby="rfq-title">
            {/* Web3Forms honeypot: bots tick it, people never see it */}
            <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <h3 id="rfq-title">Your enquiry</h3>
            <p className="rfq__note"><span aria-hidden="true">*</span> Required</p>
            {field('name', 'Your name', { required: true, autoComplete: 'name' })}
            {field('company', 'Company', { autoComplete: 'organization' })}
            <div className="field-row">
              {field('email', 'Email', { required: true, type: 'email', autoComplete: 'email', inputMode: 'email' })}
              {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' })}
            </div>
            <div className="field field--select">
              <select id="product" name="product" value={form.product} onChange={set} className={form.product ? 'has-value' : ''}>
                <option value="" disabled hidden></option>
                {productOptions.map(o => <option key={o}>{o}</option>)}
              </select>
              <label htmlFor="product">Part of interest</label>
            </div>
            {field('message', 'Part, quantity and timeline', { as: 'textarea', required: true, hint: 'e.g. 5,000 mounting sleeves per month, drawing ready, start in March.' })}
            <p className={`rfq__status is-${status.state}`} role="status" aria-live="polite">{status.msg}</p>
            <button type="submit" className="btn btn--gold btn--wide" disabled={status.state === 'sending'} aria-busy={status.state === 'sending'}>
              {status.state === 'sending' ? <><span className="spinner" aria-hidden="true" /> Sending…</> : <>Send request <ArrowRight size={17} aria-hidden="true" /></>}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
