import { Link } from 'react-router';
import { brand, homeFaqs, quickLinks } from '../content.js';
import { Channels, Faq, Icon, Seo, Steps, Tags } from '../components/ui.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import LocalDesk from '../components/LocalDesk.jsx';

export default function Home() {
  return (
    <>
      <Seo title={`${brand.name} | Finance, tax and loans`} desc="Income tax, GST, professional tax, company registration and loans for individuals and private limited companies in Hyderabad." />
      <section className="lead">
        <div className="lead-top">
          <Tags />
          <h1>Tax, Compliance &amp; Business Loans{' '}<br />Made Simple for Hyderabad Businesses</h1>
          <p>From income tax and GST returns to private limited registration and loan applications, {brand.name} handles the paperwork for Hyderabad businesses, with expert support at every step.</p>
          <Link className="btn-dark" to="/contact">Get Started<Icon name="arrow" /></Link>
        </div>
        <ul className="quick">
          {quickLinks.map(q => (
            <li key={q.name}>
              <Link to={q.to}><span className={`qi ${q.tone}`}><Icon name={q.icon} /></span><span><b>{q.name}</b><small>{q.desc}</small></span></Link>
            </li>
          ))}
        </ul>
      </section>

      <LocalDesk />

      <Steps />

      <section className="band tint"><div className="wrap two">
        <div><h2>Start with a short message</h2><p>Tell us what is on your mind, even if you are not sure which service it falls under.</p><Channels /></div>
        <EnquiryForm />
      </div></section>

      <Faq items={homeFaqs} />
    </>
  );
}
