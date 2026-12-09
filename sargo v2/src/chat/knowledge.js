// Knowledge base for the Sargo assistant. Built from data.js so answers stay in sync with the site.
import { drawingMailto, about, awards, capabilities, categories, certifications, clients, contact, exportsTo, machines, plants, products } from '../data';

const catLabel = Object.fromEntries(categories.map(c => [c.id, c.label]));
const list = arr => arr.join(', ').replace(/, ([^,]*)$/, ' and $1');
const emails = contact.emails.join(' or ');
const phones = contact.phones.map(p => p.label).join(' or ');

// Each topic: keywords (any match scores), an answer, optional links shown as buttons.
export const topics = [
  {
    id: 'about',
    keys: ['about', 'who', 'company', 'sargo', 'history', 'background', 'founded', 'experience', 'years', 'old', 'overview', 'tell me'],
    answer: () => `Sargo Tools Pvt. Ltd. has manufactured precision automotive components for 30+ years. We make tubular components, sheet metal parts and turned & machined parts for OEM and Tier-1 suppliers, from three plants in Faridabad and Palwal, Haryana, India. Our team of 250+ people runs 80+ machines and makes more than 25 lakh (2.5 million) pieces every month. We're an approved Tier-2 supplier to Maruti Suzuki and certified to IATF 16949.`,
    links: [{ label: 'About us', to: '/about' }],
  },
  {
    id: 'products',
    keys: ['product', 'products', 'make', 'manufacture', 'range', 'parts', 'items', 'catalog', 'catalogue', 'offer', 'components', 'what do you'],
    answer: () => {
      const by = id => products.filter(p => p.cat === id).map(p => p.name.toLowerCase());
      return `We make ${products.length} product families:\n• Tubular: ${list(by('tubular'))}\n• Turned & machined: ${list(by('turned'))}\n• Sheet metal: ${list(by('sheet'))}\n\nWe also build to your drawing.`;
    },
    links: [{ label: 'Browse parts', to: '/#parts' }],
  },
  {
    id: 'custom',
    keys: ['drawing', 'custom', 'design', 'build to', 'specification', 'spec', 'prototype', 'sample', 'new part', 'tolerance', 'develop'],
    answer: () => `Yes — we build to drawing. Send us your drawing with the quantity and timeline, and our engineers will review it before any tooling is made. Email it to us with the button below — it opens your mail app addressed to sargotools@yahoo.com — or use the quote form.`,
    links: [{ label: 'Email your drawing', to: drawingMailto }, { label: 'Quote form', to: '/#contact' }],
  },
  {
    id: 'process',
    keys: ['process', 'capabilities', 'capability', 'machine', 'machining', 'cnc', 'turning', 'forming', 'rolling', 'swaging', 'stamping', 'pressing', 'welding', 'how do you'],
    answer: () => `Our processes cover the full route: tube and sheet stock is cut, rolled, swaged and pressed, then turned and machined on CNC centres. Parts are inspected against the drawing under our IATF 16949 quality system before dispatch.`,
  },
  {
    id: 'infrastructure',
    keys: ['infrastructure', 'machine', 'machines', 'machinery', 'equipment', 'facility', 'facilities', 'shop floor', 'lathe', 'lathes', 'jaewoo', 'traub', 'projector', 'laser marking', 'spot welder', 'power press', 'chamfering', 'grinder', 'grinding', 'centreless', 'centerless', 'saw', 'compressor', 'generator', 'genset', 'what machines'],
    answer: () => `Our machinery includes:\n${machines.map(m => `• ${m.name} — ${m.type.toLowerCase()}`).join('\n')}\n\nCapabilities: ${list(capabilities.map(c => c.title.toLowerCase()))}.`,
    links: [{ label: 'See infrastructure', to: '/infrastructure' }],
  },
  {
    id: 'capacity',
    keys: ['capacity', 'volume', 'volumes', 'output', 'production', 'how many', 'pieces', 'per month', 'monthly', 'team', 'employees', 'staff', 'people', 'workers', 'size', 'big'],
    answer: () => `We make more than 25 lakh (2.5 million) pieces every month, with a team of 250+ people running 80+ machines across three manufacturing units in Faridabad and Palwal.`,
    links: [{ label: 'See infrastructure', to: '/infrastructure' }],
  },
  {
    id: 'quality',
    keys: ['quality', 'certified', 'certification', 'certifications', 'iso', 'iatf', '16949', '9001', '14001', '45001', 'standard', 'audit', 'approved', 'approval', 'mace', 'maruti', 'zero defect', 'zed', 'msme', 'zed gold'],
    answer: () => {
      const c = certifications.filter(x => x.no !== '—').map(x => `• ${x.std} — ${x.scope} (${x.site}, issued by ${x.issuer}, valid until ${x.valid})`).join('\n');
      return `Our certifications:\n${c}\n• ISO 9001:2015 — quality management\n\nWe're also an approved Tier-2 supplier to Maruti Suzuki and have completed Maruti's MACE programme.`;
    },
    links: [{ label: 'See certifications', to: '/#certifications' }],
  },
  {
    id: 'clients',
    keys: ['client', 'clients', 'customer', 'customers', 'supply', 'supplier', 'suppliers', 'who do you', 'oem', 'tier', 'brands', 'companies', 'work with', 'partners'],
    answer: () => `We supply ${clients.length}+ OEM and Tier-1 manufacturers, including ${list(clients.slice(0, 8).map(c => c.name))}, among others.`,
    links: [{ label: 'All customers', to: '/customers' }],
  },
  {
    id: 'export',
    keys: ['export', 'exports', 'international', 'abroad', 'overseas', 'countries', 'country', 'global', 'ship', 'shipping', 'brazil', 'thailand', 'argentina', 'worldwide'],
    answer: () => `Besides customers across India, we export to ${list(exportsTo.map(e => `${e.country} (${e.region})`))}.`,
    links: [{ label: 'Export map', to: '/#reach' }],
  },
  {
    id: 'location',
    keys: ['where do you', 'where is', 'where are', 'where', 'location', 'locations', 'address', 'plant', 'plants', 'unit', 'units', 'factory', 'factories', 'faridabad', 'palwal', 'haryana', 'visit', 'directions', 'office', 'map'],
    answer: () => `We have three manufacturing units in Haryana, India:\n${plants.map(p => `• ${p.tag} (${p.name}): ${p.address}`).join('\n')}`,
    links: [{ label: 'See on map', to: '/about' }],
  },
  {
    id: 'contact',
    keys: ['contact', 'email', 'mail', 'phone', 'call', 'number', 'reach', 'talk', 'speak', 'whatsapp', 'touch'],
    answer: () => `You can reach us at ${emails}, or call ${phones}. Or use the quote form — our team replies within 24 hours.`,
    links: [{ label: 'Contact form', to: '/#contact' }],
  },
  {
    id: 'quote',
    keys: ['quote', 'quotation', 'price', 'pricing', 'cost', 'rate', 'rates', 'order', 'buy', 'purchase', 'rfq', 'moq', 'minimum', 'quantity', 'lead time', 'delivery time'],
    answer: () => `Pricing, minimum quantities and lead times depend on the part, material and volume, so we quote per enquiry. Send the part (or drawing), quantity and timeline through the quote form, or email ${emails}. Our team replies within 24 hours.`,
    links: [{ label: 'Request a quote', to: '/#contact' }],
  },
  {
    id: 'awards',
    keys: ['award', 'awards', 'recognition', 'achievement', 'achievements', 'honour', 'honor', 'prize'],
    answer: () => `We've been recognised by our customers, including: ${list(awards.map(a => a.title))}.`,
    links: [{ label: 'See awards', to: '/#awards' }],
  },
  {
    id: 'values',
    keys: ['values', 'mission', 'vision', 'policy', 'culture', 'team', 'people', 'why choose', 'why you', 'different', 'trust'],
    answer: () => `${about.pillars.map(p => `• ${p.title}: ${p.desc}`).join('\n')}\n\nWe aim for zero defects, continuous improvement and long-term partnerships with our customers.`,
    links: [{ label: 'About us', to: '/about' }],
  },
  {
    id: 'jobs',
    keys: ['job', 'jobs', 'career', 'careers', 'hiring', 'vacancy', 'vacancies', 'work for', 'apply', 'internship', 'employment'],
    answer: () => `For job enquiries, email your CV to ${contact.emails[0]} with the role you're interested in.`,
  },
  {
    id: 'hello',
    keys: ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good afternoon', 'good evening'],
    answer: () => `Hello! I can answer questions about Sargo Tools — our parts, certifications, plants, clients and how to request a quote. What would you like to know?`,
  },
  {
    id: 'thanks',
    keys: ['thanks', 'thank you', 'thx', 'great', 'ok', 'okay', 'cool', 'perfect'],
    answer: () => `You're welcome! Anything else I can help with?`,
  },
];

export const suggestions = ['What do you make?', 'Certifications', 'Where are your plants?', 'Who are your clients?', 'Request a quote'];

const norm = s => ` ${s.toLowerCase().replace(/[^a-z0-9/& ]+/g, ' ').replace(/\s+/g, ' ')} `;

// Product-specific questions ("do you make swaged loops?")
// Prefers the most specific name: more matched words wins, then a higher share of the name matched.
const generic = new Set(['parts', 'components', 'precision', 'machined']);
function matchProduct(q) {
  let best = null, bestHits = 0, bestRatio = 0;
  for (const p of products) {
    const words = p.name.toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).filter(w => w.length > 3 && !generic.has(w));
    const hits = words.filter(w => q.includes(` ${w.replace(/s$/, '')}`));
    const ratio = hits.length / words.length;
    // a single distinctive word ("piston", "retainer") is enough; otherwise half the name must match
    const ok = hits.length && (ratio >= 0.5 || hits.some(w => w.length >= 6));
    if (ok && (hits.length > bestHits || (hits.length === bestHits && ratio > bestRatio))) {
      best = p; bestHits = hits.length; bestRatio = ratio;
    }
  }
  return best;
}

export function answer(input) {
  const q = norm(input);
  const product = matchProduct(q);
  if (product) {
    return {
      text: `Yes — ${product.name} (${catLabel[product.cat].toLowerCase()}). ${product.desc}\n\nWant a quote? Share the drawing, quantity and timeline.`,
      links: [{ label: 'View parts', to: '/#parts' }, { label: 'Request a quote', to: '/#contact' }],
    };
  }
  let best = null, bestScore = 0;
  for (const t of topics) {
    // phrases weigh most, then long words, then short words
    const score = t.keys.reduce((s, k) => {
      const hit = k.includes(' ') ? q.includes(` ${k} `) || q.includes(k) : q.includes(` ${k} `);
      return s + (hit ? (k.includes(' ') ? 3 : k.length > 5 ? 2 : 1) : 0);
    }, 0);
    if (score > bestScore) { bestScore = score; best = t; }
  }
  if (best) return { text: best.answer(), links: best.links };
  return {
    text: `I'm not sure about that one. I can help with our parts, certifications, plants, clients, exports and quotes — or you can ask our team directly at ${emails} or ${phones}.`,
    links: [{ label: 'Contact the team', to: '/#contact' }],
  };
}
