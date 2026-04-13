import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Blogs } from './pages/Blogs';
import { PortfolioPage } from './pages/PortfolioPage';
import { Contact } from './pages/Contact';
import { FloatingEnquiry } from './components/FloatingEnquiry';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { CookiePolicy } from './pages/CookiePolicy';
import { TermsOfService } from './pages/TermsOfService';
import { GlobalFootprint } from './pages/GlobalFootprint';

function App() {
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <FloatingEnquiry />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blogs" element={<Blogs />} />

        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="/terms-conditions" element={<TermsOfService />} />
        <Route path="/locations" element={<GlobalFootprint />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
