import { Link } from 'react-router';
import { brand, contact, tagline } from '../content.js';

const paths = {
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  percent: '<path d="M5 3h14v18l-2.3-1.6L14.3 21 12 19.4 9.7 21l-2.4-1.6L5 21z"/><path d="m9 14 6-6"/><circle cx="9.3" cy="8.6" r="1"/><circle cx="14.7" cy="13.4" r="1"/>',
  id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.6-1.6 1.7-2.3 3-2.3s2.4.7 3 2.3M14.5 10H18M14.5 14H18"/>',
  split: '<path d="M12 21v-7M12 14 5 7M12 14l7-7M5 12V7h5M19 12V7h-5"/>',
  building: '<path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3"/>',
  loan: '<circle cx="12" cy="12" r="9"/><path d="M8.5 7.5h7M8.5 10.5h7M8.5 7.5h2.2a3 3 0 0 1 0 6H8.5l4.5 4"/>',
  finance: '<path d="M4 20h16M6 16v-5M11 16V6M16 16V9"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  phone: '<path d="M6 3h3l1.5 5-2 1.5a12 12 0 0 0 6 6l1.5-2 5 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
  chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m4 7 8 6 8-6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  twitter: '<path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.600 7-3.800 1.100 0 3-1.200 3-1.200z"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  landmark: '<path d="M3 21h18M5 21v-10M9.5 21v-10M14.5 21v-10M19 21v-10M2.5 10 12 4l9.5 6z"/>',
  banknote: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
};

export const Icon = ({ name, className = '' }) => (
  <svg className={`i ${className}`} viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: paths[name] }} />
);

export const Mark = () => (
  <svg className="mark" viewBox="0 0 40 40" aria-hidden="true">
    <rect width="40" height="40" rx="7" fill="#a3162e" />
    <path d="M8 0v40" stroke="#f4b41a" strokeWidth="2.5" />
    <path d="M16 31V10h15M16 20.5h11" fill="none" stroke="#fff" strokeWidth="5" />
  </svg>
);

export const Logo = () => (
  <Link className="logo" to="/" aria-label={`${brand.name} home`}>
    <Mark /><span><b>{brand.name}</b></span>
  </Link>
);

// The three tagline labels look like buttons but are plain text: no link, no focus, no hover.
const tagIcons = { Finance: 'finance', Tax: 'doc', Loans: 'loan' };
export const Tags = () => (
  <ul className="tags" aria-label="What we do">
    {tagline.map(t => <li key={t}><Icon name={tagIcons[t]} />{t}</li>)}
  </ul>
);

export function Seo({ title, desc }) {
  return <><title>{title}</title><meta name="description" content={desc} /></>;
}

const tel = contact.phone.replace(/[^\d+]/g, '');
const channels = [
  { k: 'Call', i: 'phone', v: contact.phone, ph: '+91 XXXXX XXXXX', href: tel && `tel:${tel}` },
  { k: 'WhatsApp', i: 'chat', v: contact.whatsapp && `+${contact.whatsapp}`, ph: '+91 XXXXX XXXXX', href: contact.whatsapp && `https://wa.me/${contact.whatsapp}` },
  { k: 'Email', i: 'mail', v: contact.email, ph: 'Email to be added', href: contact.email && `mailto:${contact.email}` },
];
export const Channels = () => (
  <ul className="channels">
    {channels.map(c => {
      const inner = <><Icon name={c.i} /><span><b>{c.k}</b>{c.v || c.ph}</span></>;
      return <li key={c.k}>{c.href ? <a href={c.href}>{inner}</a> : <span className="ch">{inner}</span>}</li>;
    })}
  </ul>
);

export const Faq = ({ items, title = 'Common questions' }) => (
  <section className="band"><div className="wrap two"><h2>{title}</h2>
    <div>{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </div></section>
);

export const DataTable = ({ head, rows }) => (
  <div className="scroll"><table className="stack">
    <thead><tr>{head.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.map(r => <tr key={r[0]}>{r.map((c, i) => i ? <td key={i} data-l={head[i]}>{c}</td> : <th scope="row" key={i}>{c}</th>)}</tr>)}</tbody>
  </table></div>
);

export const Crumb = ({ here }) => <nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / {here}</nav>;

const steps = [
  ['Tell us', 'Send the form or call. Say what you need and which state you are in.'],
  ['Share papers', 'You get a short list of documents, only for your case.'],
  ['Check the draft', 'We prepare the return or file. You read it and approve it.'],
  ['Get the proof', 'We submit it and send you the acknowledgement to keep.'],
];
export const Steps = () => (
  <section className="band"><div className="wrap"><h2>How the work moves</h2>
    <ol className="steps">{steps.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}</ol>
  </div></section>
);
