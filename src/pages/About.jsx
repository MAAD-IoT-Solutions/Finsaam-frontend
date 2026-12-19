import { brand } from '../content.js';
import { Seo, Steps, Tags } from '../components/ui.jsx';

export default function About() {
  return (
    <>
      <Seo title={`About us | ${brand.name}`} desc={`What ${brand.name} does and how we work.`} />
      <section className="hero sub-hero slim"><div className="wrap">
        <Tags />
        <h1>About {brand.name}</h1>
        <p>We work where finance, tax and loans meet, because for most people and small companies they are the same set of papers.</p>
      </div></section>
      <section className="band"><div className="wrap two"><h2>Why we keep the three together</h2>
        <div className="prose">
          <p>The return you file this year is the proof of income a lender asks for next year. The company you register decides which returns you file. When separate people handle each part, details slip between them.</p>
          <p>At {brand.name} the same file carries through: registration, income tax, GST, professional tax, and then the loan application when you need one.</p>
          <p>We are not a bank and we do not lend. We prepare your application, and the lender decides.</p>
        </div>
      </div></section>
      <Steps />
    </>
  );
}
