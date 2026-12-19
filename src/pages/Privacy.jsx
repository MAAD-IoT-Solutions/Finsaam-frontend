import { brand } from '../content.js';
import { Seo } from '../components/ui.jsx';

export default function Privacy() {
  return (
    <>
      <Seo title={`Privacy and disclaimer | ${brand.name}`} desc={`How the ${brand.name} website handles your details.`} />
      <section className="hero sub-hero slim"><div className="wrap"><h1>Privacy and disclaimer</h1></div></section>
      <section className="band"><div className="wrap prose">
        <h2>Your details</h2>
        <p>This website does not store what you type into the enquiry form. Pressing send opens WhatsApp or your email app with the message filled in, and nothing reaches us until you send it from there. After that, WhatsApp’s or your email provider’s own privacy terms also apply.</p>
        <p>The calculators run on your device. The site loads its fonts from Google Fonts, which receives your IP address when the page opens.</p>
        <h2 id="disclaimer">General information</h2>
        <p>The pages here explain tax and loan topics in general terms. They are not advice for your specific case. Rates, limits and due dates change, so confirm them on the official portal or with us before acting.</p>
        <h2 id="loans">Loans</h2>
        <p>{brand.name} is not a lender. Approval, loan amount, interest rate and charges are decided by the bank or finance company.</p>
      </div></section>
    </>
  );
}
