import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import Home from './pages/Home';
import Collections from './pages/Collections';
import Bespoke from './pages/Bespoke';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <Cursor />
      <Navigation />
      {/* Removed bg-soul from main to allow fixed/sticky hero to be visible */}
      <main className="min-h-screen text-slate selection:bg-gold/30 selection:text-slate">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/bespoke" element={<Bespoke />} />
          {/* Fallback routes could go here */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;