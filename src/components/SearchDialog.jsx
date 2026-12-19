import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { hubs } from '../content.js';

const all = hubs.flatMap(h => h.services.map(s => ({ ...s, hub: h.name, to: `/${h.slug}#${s.id}`, text: `${s.name} ${s.desc} ${h.name}`.toLowerCase() })));

export default function SearchDialog({ open, onClose }) {
  const ref = useRef(null);
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) { setQ(''); d.showModal(); }
    if (!open && d.open) d.close();
  }, [open]);

  const hits = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return all.filter(s => words.every(w => s.text.includes(w))).slice(0, words.length ? 12 : 6);
  }, [q]);

  return (
    <dialog id="search" ref={ref} aria-label="Search services" onClose={onClose} onClick={e => e.target === ref.current && onClose()}>
      <form method="dialog" onSubmit={e => { if (hits[0] && q) { e.preventDefault(); navigate(hits[0].to); onClose(); } }}>
        <label htmlFor="q">Search services</label>
        <div className="qrow">
          <input id="q" type="search" autoComplete="off" placeholder="Try GST return or Mudra loan" value={q} onChange={e => setQ(e.target.value)} autoFocus />
          <button type="button" className="btn small ghost" onClick={onClose}>Close</button>
        </div>
      </form>
      <ul id="results">
        {hits.length ? hits.map(s => <li key={s.id}><Link to={s.to} onClick={onClose}>{s.name}<small>{s.hub}</small></Link></li>)
          : <li>No service matches that. Try a shorter word, or contact us.</li>}
      </ul>
    </dialog>
  );
}
