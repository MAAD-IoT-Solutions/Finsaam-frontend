import { Link } from 'react-router';
import { brand, deskLinks } from '../content.js';
import { Icon, Mark } from './ui.jsx';

// A simple line drawing of the Charminar, for the Hyderabad tile.
const Charminar = () => (
  <svg className="charminar" viewBox="0 0 120 100" aria-hidden="true">
    <path d="M8 96V24h10v72M102 96V24h10v72M8 24q5-12 10 0M102 24q5-12 10 0M13 12V6M107 12V6M8 48h10M8 66h10M102 48h10M102 66h10" />
    <path d="M18 96V46h84v50M18 40h84v6H18zM42 96V72q18-26 36 0v24M28 58v-6M92 58v-6M4 96h112" />
  </svg>
);

// Pill centres sit at 1/6, 3/6 and 5/6 of the height; left pills end at x=30, right pills start at x=70.
const ys = [16.7, 50, 83.3];
const curve = (side, y) => side === 'l' ? `M50 50C40 50 40 ${y} 30 ${y}` : `M50 50C60 50 60 ${y} 70 ${y}`;

export default function LocalDesk() {
  const sides = [['l', deskLinks.slice(0, 3)], ['r', deskLinks.slice(3, 6)]];
  return (
    <section className="desk">
      <div className="wrap desk-grid">
        <div className="desk-text">
          <h2>Hyderabad compliance, handled in one place</h2>
          <p>One {brand.name} team takes care of your GST returns, income tax, Telangana professional tax and yearly company filings, and keeps a copy of every acknowledgement for you.</p>
          <p>We work with businesses across Hyderabad and Secunderabad, so we know the Telangana side of the work as well as the central side: state GST registration, professional tax under the state’s own slabs, and stamp duty on company and property papers.</p>
        </div>

        <div className="desk-map">
          <svg className="desk-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {sides.map(([side, items]) => items.map((d, i) => (
              <path key={d.name} d={curve(side, ys[i])} className={`ln ${d.tone}`} vectorEffect="non-scaling-stroke" />
            )))}
          </svg>
          {sides.map(([side, items]) => (
            <ul key={side} className={`desk-col ${side}`}>
              {items.map(d => (
                <li key={d.name}><Link to={d.to}><span className={`qi ${d.tone}`}><Icon name={d.icon} /></span>{d.name}</Link></li>
              ))}
            </ul>
          ))}
          <div className="desk-tile">
            <Charminar />
            <Mark />
            <b>{brand.name}</b>
            <span>Hyderabad desk</span>
          </div>
        </div>
      </div>
    </section>
  );
}
