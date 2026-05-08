import React from 'react';
import { Link } from 'react-scroll';
import { Globe, Camera, Send, Play, ArrowUp } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Sarathi Tyres Logo" className="h-10" />
              <span className="text-2xl font-black text-slate-900 tracking-tighter uppercase">
                SARATHI <span className="text-primary">TYRES</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed font-medium">
              Premium automotive tyre showroom and service center providing top-tier maintenance, insurance, and tyre solutions since 2009.
            </p>
            <div className="flex gap-4">
              {[Globe, Camera, Send, Play].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-all duration-300 shadow-sm"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-900 font-black uppercase tracking-widest text-sm mb-8 italic">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'Tyres', 'Insurance', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item.toLowerCase()} 
                    smooth={true} 
                    duration={500}
                    className="text-slate-500 hover:text-primary transition-colors cursor-pointer text-sm font-black uppercase tracking-wider"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-slate-900 font-black uppercase tracking-widest text-sm mb-8 italic">Services</h4>
            <ul className="space-y-4">
              {[
                'Tyre Selling',
                'Wheel Alignment',
                'Wheel Balancing',
                'Puncture Repair',
                'Insurance Services',
                'Roadside Help'
              ].map((item) => (
                <li key={item} className="text-slate-500 text-sm font-black uppercase tracking-wider hover:text-primary transition-colors cursor-default">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-slate-900 font-black uppercase tracking-widest text-sm mb-8 italic">Newsletter</h4>
            <p className="text-slate-500 text-sm mb-6 font-medium">Get updates on new tyre brands and seasonal maintenance tips.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-slate-50 border border-slate-200 px-4 py-3 rounded-lg outline-none focus:border-primary text-slate-900 text-sm flex-1 font-medium"
              />
              <button className="bg-primary hover:bg-red-700 p-3 rounded-lg transition-all text-white shadow-lg shadow-red-500/20">
                <ArrowUp size={20} className="rotate-45" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
            © {currentYear} SARATHI TYRES. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-slate-400 hover:text-primary text-[10px] font-black uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-primary text-[10px] font-black uppercase tracking-widest">Terms of Service</a>
          </div>
          <Link to="home" smooth={true} duration={500}>
            <button className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white hover:scale-110 transition-transform shadow-2xl shadow-red-500/30">
              <ArrowUp size={24} />
            </button>
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
