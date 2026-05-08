import React from 'react';
import { motion } from 'framer-motion';
import heroImg from '../assets/hero.png';
import garageImg from '../assets/garage.png';
import tyreImg from '../assets/tyre.png';
import loungeImg from '../assets/lounge.png';
import repairImg from '../assets/repair.png';
import testImg from '../assets/test.png';

const galleryItems = [
  { img: heroImg, title: 'Our Showroom', category: 'SHOWROOM' },
  { img: garageImg, title: 'Precision Alignment', category: 'SERVICE' },
  { img: tyreImg, title: 'Premium Inventory', category: 'PRODUCTS' },
  { img: loungeImg, title: 'Customer Lounge', category: 'FACILITIES' },
  { img: repairImg, title: 'Expert Repairing', category: 'MAINTENANCE' },
  { img: testImg, title: 'Tyre Testing', category: 'DIAGNOSTICS' },
];

const Gallery = () => {
  return (
    <section id="gallery" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter text-slate-900"
          >
            OUR WORK <span className="text-primary">GALLERY</span>
          </motion.h2>
          <div className="w-20 h-1.5 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group aspect-[4/3] md:h-80 overflow-hidden rounded-2xl cursor-pointer"
            >
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-8">
                <p className="text-primary font-black text-[10px] uppercase tracking-[0.2em] mb-1">{item.category}</p>
                <h3 className="text-white text-xl font-black uppercase tracking-tighter italic leading-none">{item.title}</h3>
                <div className="w-10 h-1 bg-primary mt-2"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
