import { Link } from 'react-router';
import { brand } from '../content.js';
import { Crumb, DataTable, Faq, Seo } from '../components/ui.jsx';
import { EmiTool, GstTool, LoanSegments } from '../components/Tools.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';

const Band = ({ title, sub, tint = true, children }) => (
  <section className={`band${tint ? ' tint' : ''}`}><div className="wrap">
    {title && <h2>{title}</h2>}{sub && <p className="sub">{sub}</p>}{children}
  </div></section>
);

// The extra section each service page carries, picked by `feature` in content.js.
const features = {
  itr: () => (
    <Band title="Which return form fits you" sub="The usual match. Some cases differ, so we confirm it before filing.">
      <DataTable head={['Form', 'For', 'Typical income']} rows={[
        ['ITR-1', 'Resident individuals', 'Salary, pension and interest, up to ₹50 lakh in total'],
        ['ITR-2', 'Individuals and HUFs', 'Capital gains, higher income or foreign assets, with no business income'],
        ['ITR-3', 'Individuals and HUFs', 'Business or professional income from regular books'],
        ['ITR-4', 'Individuals, HUFs and firms', 'Presumptive business income, up to ₹50 lakh in total'],
        ['ITR-5', 'Partnership firms and LLPs', 'Business income of the firm'],
        ['ITR-6', 'Private limited and other companies', 'Company income'],
      ]} />
    </Band>
  ),
  gst: () => <Band title="Who gets the GST you collect" sub="Change the amount, rate and customer location to see where the money goes."><GstTool /></Band>,
  pt: () => (
    <Band title="Professional tax in three facts">
      <dl className="facts">
        <div><dt>₹2,500</dt><dd>The most one person can be charged in a year, under Article 276 of the Constitution.</dd></div>
        <div><dt>State</dt><dd>Your state or local body collects it, with its own slabs, forms and dates.</dd></div>
        <div><dt>Employer</dt><dd>The employer deducts it from salary and pays it in. Self-employed people pay their own.</dd></div>
      </dl>
    </Band>
  ),
  split: () => (
    <>
      <Band title="Example: what a private limited company deals with">
        <DataTable head={['What', 'Collected by', 'When it applies']} rows={[
          ['Income tax', 'Centre', 'Every year, on the company’s profit. A return is filed even in a loss year.'],
          ['TDS', 'Centre', 'When you pay salary, rent, contractors or professionals above the set limits.'],
          ['CGST', 'Centre', 'On sales within your state, alongside SGST.'],
          ['IGST', 'Centre', 'On sales to another state. The centre passes on the destination state’s share.'],
          ['SGST', 'State', 'On sales within your state, alongside CGST.'],
          ['Professional tax', 'State', 'On staff salaries, in states that levy it.'],
          ['Stamp duty', 'State', 'On share certificates, rent agreements and property papers.'],
        ]} />
      </Band>
      <Band tint={false}><GstTool as="h2" /></Band>
    </>
  ),
  entity: () => (
    <Band title="Compare the structures">
      <DataTable head={['Structure', 'Owners', 'Personal liability', 'Yearly MCA filing', 'Suits']} rows={[
        ['Private limited', '2 to 200', 'Limited', 'Yes', 'Growth and outside investors'],
        ['LLP', '2 or more', 'Limited', 'Yes, lighter', 'Professional and service firms'],
        ['One person company', '1, plus a nominee', 'Limited', 'Yes', 'Solo founders'],
        ['Partnership', '2 to 50', 'Unlimited', 'No', 'Small family or local businesses'],
        ['Proprietorship', '1', 'Unlimited', 'No', 'Testing an idea, small shops'],
      ]} />
    </Band>
  ),
  loans: () => (
    <>
      <Band title="Find your segment" sub="Pick the one that describes the borrower."><LoanSegments /></Band>
      <Band tint={false}><EmiTool as="h2" /></Band>
    </>
  ),
};

export default function Hub({ hub: h }) {
  const Feature = features[h.feature];
  return (
    <>
      <Seo title={`${h.name} | ${brand.name}`} desc={h.lead} />
      <section className="hero sub-hero"><div className="wrap herogrid">
        <div>
          <Crumb here={h.name} />
          <h1>{h.h1}</h1>
          <p>{h.lead}</p>
          <p className="acts"><a className="btn-light" href="#list">See {h.services.length} services</a></p>
        </div>
        <EnquiryForm key={h.slug} service={h.services[0].id} who={h.who} />
      </div></section>

      <section className="band" id="list"><div className="wrap"><h2>{h.name} services</h2>
        <div className="rows">{h.services.map(s => (
          <article key={s.id} id={s.id}>
            <h3>{s.name}</h3><p>{s.desc}</p>
            <ul>{s.inc.map(x => <li key={x}>{x}</li>)}</ul>
            <Link className="btn small ghost" to={`/contact?service=${s.id}`} aria-label={`Enquire about ${s.name}`}>Enquire</Link>
          </article>
        ))}</div>
      </div></section>

      <Feature />

      <section className="band"><div className="wrap two"><h2>Papers to keep ready</h2>
        <ul className="checks">{h.docs.map(d => <li key={d}>{d}</li>)}</ul>
      </div></section>

      <Faq items={h.faqs} />
    </>
  );
}
