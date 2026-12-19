import { brand } from '../content.js';
import { Crumb, Seo } from '../components/ui.jsx';
import { EmiTool, GstTool } from '../components/Tools.jsx';

export default function Calculators() {
  return (
    <>
      <Seo title={`Calculators | ${brand.name}`} desc="EMI and GST calculators for Indian borrowers and businesses." />
      <section className="hero sub-hero slim"><div className="wrap">
        <Crumb here="Calculators" />
        <h1>Loan EMI and GST calculators</h1>
        <p>Nothing you enter here leaves your device.</p>
      </div></section>
      <section className="band"><div className="wrap"><EmiTool as="h2" /></div></section>
      <section className="band tint"><div className="wrap"><GstTool as="h2" /></div></section>
    </>
  );
}
