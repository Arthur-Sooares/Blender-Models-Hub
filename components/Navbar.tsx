import React, { useState, useEffect } from 'react';
import { Menu, X, Box, Download, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check if we are on the home page for specific styling or logic if needed
  const isHome = location.pathname === '/';

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Models', href: '/models' },
    { label: 'About', href: '/about' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || !isHome ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className={`p-2 rounded-lg ${scrolled || !isHome ? 'bg-brand-orange text-white' : 'bg-white text-brand-orange'}`}>
              <Box size={24} strokeWidth={2.5} />
            </div>
            <span className={`text-xl font-bold tracking-tight ${scrolled || !isHome ? 'text-slate-900' : 'text-white'}`}>
              Blender<span className="font-light">Hub</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`text-sm font-medium transition-colors hover:text-brand-orange ${
                  scrolled || !isHome ? 'text-slate-600' : 'text-white/90'
                } ${location.pathname === link.href ? 'text-brand-orange font-bold' : ''}`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Admin Link */}
            <Link
                to="/admin"
                className={`text-sm font-medium transition-colors hover:text-brand-orange ${
                  scrolled || !isHome ? 'text-slate-600' : 'text-white/90'
                } ${location.pathname === '/admin' ? 'text-brand-orange font-bold' : ''}`}
            >
              Admin
            </Link>

            <Link
              to="/models"
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                scrolled || !isHome
                  ? 'bg-brand-blue text-white hover:bg-brand-blue/90'
                  : 'bg-white text-brand-blue hover:bg-gray-100'
              }`}
            >
              <Download size={16} />
              <span>Get Models</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${scrolled || !isHome ? 'text-slate-900' : 'text-white'}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-xl absolute top-full left-0 w-full animate-fade-in-down">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-medium hover:bg-slate-50 ${
                  location.pathname === link.href ? 'text-brand-orange bg-slate-50' : 'text-slate-700 hover:text-brand-orange'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-brand-orange hover:bg-slate-50"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
