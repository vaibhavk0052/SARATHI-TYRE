import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Home, ShoppingCart, Wrench, Shield, Info, Image, MessageSquare, Settings } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', to: 'home', icon: <Home size={18} /> },
    { name: 'Services', to: 'services', icon: <Wrench size={18} /> },
    { name: 'Tyres', to: 'tyres', icon: <ShoppingCart size={18} /> },
    { name: 'Insurance', to: 'insurance', icon: <Shield size={18} /> },
    { name: 'About', to: 'about', icon: <Info size={18} /> },
    { name: 'Gallery', to: 'gallery', icon: <Image size={18} /> },
    { name: 'Contact', to: 'contact', icon: <MessageSquare size={18} /> },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md py-3 shadow-md border-b border-slate-100' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <Link to="home" smooth={true} duration={500}>
              <div className="flex items-center gap-2">
                <img src={logo} alt="Sarathi Tyres Logo" className="h-10 md:h-12 w-auto" />
                <span className="text-xl md:text-2xl font-black tracking-tighter text-slate-900 transition-colors">
                  SARATHI <span className="text-primary">TYRES</span>
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  smooth={true}
                  duration={500}
                  spy={true}
                  activeClass="text-primary border-b-2 border-primary"
                  className="nav-link px-1 py-2 text-sm uppercase tracking-wider font-black text-slate-600 hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link to="contact" smooth={true} duration={500}>
                <button className="bg-primary hover:bg-red-700 text-white px-5 py-2 rounded-md text-sm font-black transition-all duration-300 hover:shadow-lg hover:shadow-red-500/30 italic">
                  BOOK SERVICE
                </button>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(true)}
              className="text-slate-900 hover:text-primary p-2 transition-colors"
              aria-label="Open Menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden fixed inset-0 z-[100] bg-white w-screen h-screen transition-transform duration-500 ease-in-out transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ backgroundColor: '#ffffff', opacity: 1 }}
      >
        {/* Mobile Menu Header */}
        <div className="flex justify-between items-center px-6 py-5 border-b border-slate-100 bg-white">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-8 w-auto" />
            <span className="text-lg font-black tracking-tighter text-slate-900">
              SARATHI <span className="text-primary">TYRES</span>
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-900 hover:text-primary p-2 transition-colors"
            aria-label="Close Menu"
          >
            <X size={32} />
          </button>
        </div>

        {/* Mobile Menu Links */}
        <div className="flex flex-col px-8 py-10 space-y-6 overflow-y-auto h-[calc(100vh-80px)] bg-white">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              spy={true}
              onClick={() => setIsOpen(false)}
              className="text-xl font-black text-slate-800 hover:text-primary transition-all flex items-center gap-4 py-2 border-b border-slate-50"
            >
              <span className="text-primary bg-red-50 p-2 rounded-lg">{link.icon}</span>
              {link.name}
            </Link>
          ))}
          
          <div className="pt-6 bg-white">
            <Link to="contact" smooth={true} duration={500} onClick={() => setIsOpen(false)}>
              <button className="btn-primary w-full py-4 text-lg italic shadow-xl">
                BOOK SERVICE NOW
              </button>
            </Link>
            
            <div className="mt-10 pt-10 border-t border-slate-100 text-center">
              <p className="text-slate-400 text-sm font-medium italic">Premium Tyre & Service Solutions</p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
