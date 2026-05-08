import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import tyreImg from '../assets/tyre.png';

const brands = [
  { name: 'MRF', price: '₹2,500+', type: 'All-Season' },
  { name: 'CEAT', price: '₹2,200+', type: 'Performance' },
  { name: 'Apollo', price: '₹2,800+', type: 'Off-Road' },
  { name: 'Michelin', price: '₹4,500+', type: 'Premium' },
  { name: 'Bridgestone', price: '₹4,200+', type: 'Touring' },
  { name: 'JK Tyre', price: '₹1,900+', type: 'Economy' },
  { name: 'Goodyear', price: '₹3,500+', type: 'Wet Grip' },
];

const TyreBrands = () => {
  return (
    <section id="tyres" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-slate-900"
            >
              PREMIUM <span className="text-primary">TYRE BRANDS</span>
            </motion.h2>
            <div className="w-20 h-1.5 bg-primary mt-4"></div>
          </div>
          <p className="text-slate-500 max-w-md text-right hidden md:block font-medium">
            Authorized dealer of world-class tyre brands for passenger cars, luxury SUVs, and high-performance bikes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {brands.map((brand, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-50 p-4 rounded-2xl border border-slate-200 group hover:border-primary/50 hover:shadow-xl transition-all"
            >
              <div className="relative aspect-square mb-6 overflow-hidden rounded-xl bg-white flex items-center justify-center p-4 md:p-8 border border-slate-100">
                <img 
                  src={tyreImg} 
                  alt={brand.name} 
                  className="w-full h-full object-contain group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500 mix-blend-multiply"
                />
                <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  NEW
                </div>
              </div>
              
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight italic">{brand.name}</h3>
                  <p className="text-primary text-xs font-black uppercase tracking-widest">{brand.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 uppercase font-black">Starts from</p>
                  <p className="text-xl font-black text-slate-900">{brand.price}</p>
                </div>
              </div>
              
              <div className="pt-4 border-t border-slate-200 flex gap-2">
                <Link to="contact" smooth={true} duration={500} className="flex-1">
                  <button className="w-full btn-primary py-2 px-0 text-xs font-black italic">BUY NOW</button>
                </Link>
                <button className="flex-1 btn-outline py-2 px-0 text-xs font-black italic">SPECS</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TyreBrands;
