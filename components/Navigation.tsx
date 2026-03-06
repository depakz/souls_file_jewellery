import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../constants';
import { Menu, X, ShoppingBag } from 'lucide-react';

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // Dynamic text color based on scroll state
  // When transparent (not scrolled), text is 'soul' (light) to be visible on dark Hero
  // When scrolled (white bg), text is 'slate' (dark)
  const textColorClass = scrolled ? 'text-slate' : 'text-soul';
  const hoverColorClass = 'hover:text-gold';

  return (
    <nav
      className={`fixed top-0 w-full z-40 transition-all duration-700 ease-in-out px-6 md:px-12 py-4 ${
        scrolled ? 'bg-soul/90 backdrop-blur-md border-b border-gold/20 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/" className="z-50 group">
          <h1 className={`text-2xl font-sans tracking-[0.2em] font-medium ${textColorClass} transition-colors duration-500`}>
            SOULS
            <span className={`block text-[0.5rem] tracking-[0.4em] text-gold ${hoverColorClass} group-hover:text-current transition-colors duration-500`}>
              FINE JEWELLERY
            </span>
          </h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 lg:gap-12 items-center">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-xs tracking-[0.15em] uppercase ${textColorClass} ${hoverColorClass} transition-colors duration-300 relative group font-sans`}
            >
              {item.label}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full opacity-50" />
            </Link>
          ))}
          <button className={`relative group ${textColorClass} ${hoverColorClass} transition-colors`}>
             <ShoppingBag strokeWidth={1} className="w-5 h-5" />
             <span className="absolute -top-1 -right-1 w-2 h-2 bg-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={`md:hidden z-50 ${mobileMenuOpen ? 'text-slate' : textColorClass}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X strokeWidth={1} /> : <Menu strokeWidth={1} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-soul z-40 flex flex-col justify-center items-center gap-8 transition-transform duration-700 cubic-bezier(0.7, 0, 0.3, 1) ${
          mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="text-2xl font-serif italic text-slate hover:text-gold transition-colors duration-300"
          >
            {item.label}
          </Link>
        ))}
        <div className="mt-8 text-xs font-sans tracking-widest text-slate/50">
          ADORNMENT FOR THE INFINITE
        </div>
      </div>
    </nav>
  );
};

export default Navigation;