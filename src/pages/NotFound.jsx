import { Link } from 'react-router';
import { brand } from '../content.js';
import { Seo } from '../components/ui.jsx';

export default function NotFound() {
  return (
    <>
      <Seo title={`Page not found | ${brand.name}`} desc="This page does not exist." />
      <section className="hero sub-hero slim"><div className="wrap">
        <h1>This page does not exist</h1>
        <p>The link may be old or mistyped.</p>
        <p className="acts"><Link className="btn-dark" to="/">Go to the home page</Link><Link className="btn-light" to="/contact">Contact us</Link></p>
      </div></section>
    </>
  );
}
