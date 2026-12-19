import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router';
import { hubs } from './content.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SearchDialog from './components/SearchDialog.jsx';
import Home from './pages/Home.jsx';
import Hub from './pages/Hub.jsx';
import Auditors from './pages/Auditors.jsx';
import Contact from './pages/Contact.jsx';
import Calculators from './pages/Calculators.jsx';
import About from './pages/About.jsx';
import Privacy from './pages/Privacy.jsx';
import NotFound from './pages/NotFound.jsx';

// New page: start at the top. Link with #id: scroll to that service.
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const el = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    // 'instant': a smooth scroll gets cut short while the new page is still rendering.
    if (el) el.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
}

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  useScrollOnNavigate();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header onSearch={() => setSearchOpen(true)} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          {hubs.map(h => <Route key={h.slug} path={`/${h.slug}`} element={<Hub hub={h} />} />)}
          <Route path="/auditors" element={<Auditors />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/calculators" element={<Calculators />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
