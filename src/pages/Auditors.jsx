import { brand } from '../content.js';
import { Channels, Crumb, Seo } from '../components/ui.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';

const topics = [
  ['GST differences', 'Sales in GSTR-1 and GSTR-3B do not match the books, or credit is missing from GSTR-2B.'],
  ['Income tax and TDS', 'Tax credits are not showing, a deductor used the wrong PAN, or the new 2026 form numbers are unclear.'],
  ['Professional tax', 'Your client has staff in a state you do not usually work with.'],
  ['State or central', 'It is not clear whether a sale should carry IGST, or CGST and SGST.'],
  ['Company records', 'You need a filing date, an acknowledgement or a form we handled for a shared client.'],
  ['Loan files', 'A lender has asked your client for a paper or a figure that needs explaining.'],
];
const tips = [
  'Name the tax, the period and the state',
  'Say what you expected and what you found',
  'Remove your client’s PAN and bank details from the first message',
  'For a shared client, get their written consent before we discuss their file',
];

export default function Auditors() {
  return (
    <>
      <Seo title={`For auditors | ${brand.name}`} desc={`Auditors and accountants can contact ${brand.name} directly with questions on GST, income tax, TDS, professional tax and loan files.`} />
      <section className="hero sub-hero"><div className="wrap herogrid">
        <div>
          <Crumb here="For auditors" />
          <h1>Auditors, ask us directly</h1>
          <p>Stuck on a figure, a filing or a state rule? Call, message or write to the {brand.name} team. You do not need to be a client.</p>
          <Channels />
        </div>
        <EnquiryForm who="An auditor or accountant" title="Send your question" />
      </div></section>

      <section className="band"><div className="wrap"><h2>Questions we can help with</h2>
        <div className="rows three">{topics.map(([a, b]) => <article key={a}><h3>{a}</h3><p>{b}</p></article>)}</div>
      </div></section>

      <section className="band tint"><div className="wrap two"><h2>To get a useful answer quickly</h2>
        <ul className="checks">{tips.map(t => <li key={t}>{t}</li>)}</ul>
      </div></section>
    </>
  );
}
