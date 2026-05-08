import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'SUV Owner',
    text: 'Best experience for wheel alignment. The staff is very professional and the equipment is state-of-the-art. Highly recommended!',
    rating: 5
  },
  {
    name: 'Amit Patel',
    role: 'Bike Enthusiast',
    text: 'Found the exact Michelin tyres I was looking for. Fast service and very competitive pricing. Will visit again!',
    rating: 5
  },
  {
    name: 'Priya Verma',
    role: 'Car Owner',
    text: 'The insurance renewal process was so smooth. I got my policy within 10 minutes while my car was being serviced.',
    rating: 4
  },
];

const Reviews = () => {
  return (
    <section id="reviews" className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter text-slate-900"
          >
            CUSTOMER <span className="text-primary">FEEDBACK</span>
          </motion.h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-50 p-8 rounded-3xl relative border border-slate-200 hover:border-primary/30 hover:shadow-xl transition-all group"
            >
              <div className="absolute top-8 right-8 text-slate-200 group-hover:text-primary/10 transition-colors">
                <Quote size={80} />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < item.rating ? "#dc2626" : "none"} className={i < item.rating ? "text-primary" : "text-slate-300"} />
                ))}
              </div>
              
              <p className="text-slate-600 italic text-lg mb-8 relative z-10 font-medium leading-relaxed">"{item.text}"</p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-black text-primary uppercase shadow-inner">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-black text-slate-900 uppercase tracking-tight italic">{item.name}</h4>
                  <p className="text-[10px] text-primary font-black uppercase tracking-widest">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
