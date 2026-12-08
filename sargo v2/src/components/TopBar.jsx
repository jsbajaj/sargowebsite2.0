import { BadgeCheck, Mail, MapPin, Phone } from 'lucide-react';
import { contact } from '../data';

// Thin info strip above the header, as industrial sites use for quick contact.
export default function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap topbar__inner">
        <ul className="topbar__info">
          <li><MapPin size={15} aria-hidden="true" /> Faridabad &amp; Palwal, Haryana, India</li>
          <li><a href={`mailto:${contact.emails[0]}`}><Mail size={15} aria-hidden="true" /> {contact.emails[0]}</a></li>
          <li><a href={contact.phones[0].href}><Phone size={15} aria-hidden="true" /> {contact.phones[0].label}</a></li>
        </ul>
        <p className="topbar__badge"><BadgeCheck size={15} aria-hidden="true" /> IATF 16949:2016 certified</p>
      </div>
    </div>
  );
}
