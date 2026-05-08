import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Phone, Calendar, ArrowRight, Shield, Award, Wrench } from 'lucide-react';
import heroImg from '../assets/hero.png';
import tyreImg from '../assets/tyre.png';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-white">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImg} 
          alt="Showroom" 
          className="w-full h-full object-cover opacity-10 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 px-4 py-2 rounded-full text-primary mb-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              <span className="text-xs md:text-sm font-black uppercase tracking-wider">Premium Tyre Services</span>
            </div>
            
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-slate-900 leading-tight mb-4 tracking-tighter">
              SARATHI <span className="text-primary">TYRES</span>
            </h1>
            
            <h2 className="text-lg md:text-2xl text-slate-600 font-bold mb-6 max-w-xl mx-auto lg:mx-0 leading-tight">
              Complete Tyre Sales, Service & Insurance Solutions
            </h2>
            
            <p className="text-slate-500 text-base md:text-lg mb-8 max-w-lg mx-auto lg:mx-0 font-medium">
              Best tyre shop for cars, bikes, SUVs, and commercial vehicles with professional maintenance and roadside support.
            </p>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-16">
              <Link to="contact" smooth={true} duration={500}>
                <button className="btn-primary w-full sm:w-auto flex justify-center items-center gap-2 shadow-xl shadow-red-500/20 italic px-8">
                  <Calendar size={20} />
                  BOOK SERVICE
                </button>
              </Link>
              <Link to="contact" smooth={true} duration={500}>
                <button className="btn-outline w-full sm:w-auto flex justify-center items-center gap-2 italic px-8">
                  <Phone size={20} />
                  CONTACT NOW
                </button>
              </Link>
            </div>

            {/* Quick Stats/Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-10 border-t border-slate-200 pt-10 max-w-lg mx-auto lg:mx-0">
              {[
                { icon: <Award size={24} />, label: "Quality Products" },
                { icon: <Wrench size={24} />, label: "Expert Service" },
                { icon: <Shield size={24} />, label: "Certified Insurance" }
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  <div className="text-primary mb-2">{item.icon}</div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500 font-black leading-tight">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Animated Tyre Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex justify-center items-center py-10 lg:py-0"
          >
            {/* Glow Background */}
            <div className="absolute w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary/5 blur-[120px] rounded-full"></div>
            
            {/* Tyre Container - CIRCULAR MASK */}
            <div className="relative w-[280px] h-[280px] md:w-[450px] md:h-[450px] rounded-full overflow-hidden border-4 border-slate-100 shadow-2xl z-10 bg-white">
              <motion.img 
                src={tyreImg} 
                alt="Premium Tyre" 
                className="w-full h-full object-cover mix-blend-multiply"
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Quick Services Strip - RESPONSIVE SCROLL */}
      <div className="absolute bottom-0 w-full bg-slate-50 border-t border-slate-200 py-6 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-4 min-w-[700px] lg:min-w-0">
          <div className="flex justify-between items-center gap-10 lg:gap-4">
            {['Tyre Sales', 'Repairing', 'Insurance', 'Wheel Alignment', 'Oil Change', 'Emergency Support'].map((service, idx) => (
              <div key={idx} className="flex items-center gap-2 text-[10px] md:text-xs font-black text-slate-400 hover:text-primary transition-colors uppercase tracking-widest cursor-default whitespace-nowrap">
                <div className="h-2 w-2 bg-primary rounded-full"></div>
                {service}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
