import { Link } from 'react-router';
import { brand, social } from '../content.js';
import { Icon, Logo } from './ui.jsx';

const columns = [
  [brand.name, [['/about', `About ${brand.name}`], ['/auditors', 'For Auditors'], ['/contact', 'Contact Us']]],
  ['Tax', [['/income-tax', 'Income Tax'], ['/gst', 'GST'], ['/professional-tax', 'Professional Tax'], ['/state-central-tax', 'State & Central Tax']]],
  ['Business', [['/company-registration', 'Company Registration'], ['/loans', 'Loans'], ['/calculators', 'EMI & GST Calculators']]],
  ['Legal', [['/privacy', 'Privacy Policy'], ['/privacy#disclaimer', 'Disclaimer'], ['/privacy#loans', 'Loan Disclaimer']]],
];

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div className="foot-brand"><Logo /><p>Tax, company registration and loan support for Hyderabad businesses.</p></div>
        {columns.map(([title, links]) => (
          <div key={title}><h2>{title}</h2><ul>{links.map(([to, t]) => <li key={to}><Link to={to}>{t}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="wrap"><div className="foot-end">
        <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        {/* An icon becomes a link once its address is filled in, in content.js. */}
        <ul className="social">{social.map(s => (
          <li key={s.name}>{s.url
            ? <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${brand.name} on ${s.name}`}><Icon name={s.icon} /></a>
            : <span><Icon name={s.icon} /></span>}</li>
        ))}</ul>
      </div></div>
    </footer>
  );
}
