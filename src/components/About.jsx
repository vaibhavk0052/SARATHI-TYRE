import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Users, Briefcase, Trophy, Zap } from 'lucide-react';
import garageImg from '../assets/garage.png';

const stats = [
  { label: 'Happy Customers', value: '5000+', icon: <Users /> },
  { label: 'Vehicles Serviced', value: '12000+', icon: <Briefcase /> },
  { label: 'Tyres Sold', value: '25000+', icon: <Zap /> },
  { label: 'Years Excellence', value: '15+', icon: <Trophy /> },
];

const About = () => {
  return (
    <section id="about" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border-4 border-slate-100 shadow-2xl">
              <img src={garageImg} alt="Our Workshop" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-[80px]"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-[80px]"></div>
            
            {/* Experience Card */}
            <div className="absolute -bottom-6 -right-6 bg-primary p-6 rounded-xl shadow-2xl z-20 hidden md:block">
              <p className="text-4xl font-black text-white italic">15+</p>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/80">Years in Business</p>
            </div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-8 uppercase tracking-tighter text-slate-900"
            >
              WE CARE FOR YOUR <span className="text-primary">SAFETY ON ROAD</span>
            </motion.h2>
            
            <p className="text-slate-600 text-lg mb-8 leading-relaxed font-medium">
              SARATHI TYRES is a leading name in the automotive service industry, known for our commitment to quality, trust, and customer satisfaction. With over 15 years of experience, we have built a reputation for providing premium tyre solutions and expert vehicle maintenance.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {[
                'Authorized Brand Dealer',
                'Expert Certified Mechanics',
                'High-Tech Alignment Machinery',
                'Genuine Spare Parts',
                'Fast & Reliable Service',
                'Transparent Pricing'
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 text-slate-900 font-bold uppercase tracking-tight text-sm">
                  <CheckCircle2 size={18} className="text-primary" />
                  {item}
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-slate-100">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-primary mb-2 flex justify-center">{stat.icon}</div>
                  <p className="text-3xl font-black text-slate-900 mb-1 italic">{stat.value}</p>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
