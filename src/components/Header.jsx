import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { hubs } from '../content.js';
import { Icon, Logo } from './ui.jsx';

export default function Header({ onSearch }) {
  const [open, setOpen] = useState(false);
  // After a menu click the pointer is still over the dropdown; keep it shut until the pointer leaves.
  const [quiet, setQuiet] = useState(false);
  const { pathname, hash } = useLocation();

  // Close the phone menu and dropdowns after moving to another page, and on Escape.
  const where = pathname + hash, last = useRef(where);
  useEffect(() => {
    if (last.current === where) return;
    last.current = where;
    setOpen(false);
    setQuiet(true);
    document.activeElement?.blur?.();
  }, [where]);
  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape') { setOpen(false); document.getElementById('burger')?.focus(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="top"><div className="bar">
      <Logo />
      <button className="ibtn burger" id="burger" aria-expanded={open} aria-controls="nav" aria-label="Menu" onClick={() => setOpen(o => !o)}>
        <Icon name="menu" />
      </button>
      <nav id="nav" className={[open && 'open', quiet && 'quiet'].filter(Boolean).join(' ')} aria-label="Main"
        onMouseLeave={() => setQuiet(false)} onFocus={() => setQuiet(false)}><ul>
        {hubs.map(h => (
          <li key={h.slug}>
            <NavLink to={`/${h.slug}`}>{h.nav}<Icon name="chevron" className="chev" /></NavLink>
            <div className="drop"><ul>
              {h.services.map(s => <li key={s.id}><Link to={`/${h.slug}#${s.id}`}>{s.name}</Link></li>)}
            </ul></div>
          </li>
        ))}
        <li><NavLink to="/auditors">For auditors</NavLink></li>
        <li className="mob"><NavLink to="/contact">Contact us</NavLink></li>
      </ul></nav>
      <button className="ibtn" id="searchBtn" aria-label="Search services" onClick={onSearch}><Icon name="search" /></button>
      <Link className="pill" to="/contact">Contact us</Link>
    </div></header>
  );
}
