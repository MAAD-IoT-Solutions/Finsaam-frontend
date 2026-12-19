import { brand, contact, homeFaqs } from '../content.js';
import { Channels, Crumb, Faq, Seo } from '../components/ui.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';

export default function Contact() {
  return (
    <>
      <Seo title={`Contact | ${brand.name}`} desc={`Contact ${brand.name} about tax, company registration or loans.`} />
      <section className="hero sub-hero"><div className="wrap herogrid">
        <div>
          <Crumb here="Contact" />
          <h1>Talk to {brand.name}</h1>
          <p>Send the form, or use whichever of these suits you.</p>
          <Channels />
          {contact.address && <p>{contact.address}</p>}
          {contact.hours && <p>{contact.hours}</p>}
        </div>
        <EnquiryForm />
      </div></section>
      <Faq items={homeFaqs} />
    </>
  );
}
