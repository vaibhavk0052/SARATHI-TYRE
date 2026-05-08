import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ShoppingCart, Wrench, Activity, Compass, Hammer, Shield, PhoneForwarded } from 'lucide-react';

const services = [
  {
    title: 'Tyre Selling',
    icon: <ShoppingCart className="w-8 h-8" />,
    desc: 'Wide range of tyres for all vehicle types from top international brands.',
    color: 'bg-red-600'
  },
  {
    title: 'Tyre Repairing',
    icon: <Hammer className="w-8 h-8" />,
    desc: 'Professional tyre repair services to extend the life of your tyres.',
    color: 'bg-blue-600'
  },
  {
    title: 'Wheel Alignment',
    icon: <Compass className="w-8 h-8" />,
    desc: 'Precision laser alignment for better handling and fuel efficiency.',
    color: 'bg-green-600'
  },
  {
    title: 'Wheel Balancing',
    icon: <Activity className="w-8 h-8" />,
    desc: 'Eliminate vibrations and ensure a smooth ride with our balancing.',
    color: 'bg-purple-600'
  },
  {
    title: 'Puncture Repair',
    icon: <Wrench className="w-8 h-8" />,
    desc: 'Quick and reliable puncture repairs for tubeless and tube tyres.',
    color: 'bg-yellow-600'
  },
  {
    title: 'Vehicle Maintenance',
    icon: <Wrench className="w-8 h-8" />,
    desc: 'Comprehensive servicing to keep your vehicle in peak condition.',
    color: 'bg-orange-600'
  },
  {
    title: 'Insurance Services',
    icon: <Shield className="w-8 h-8" />,
    desc: 'Instant vehicle insurance and renewal with claim assistance.',
    color: 'bg-indigo-600'
  },
  {
    title: 'Roadside Help',
    icon: <PhoneForwarded className="w-8 h-8" />,
    desc: '24/7 emergency roadside assistance for breakdown and towing.',
    color: 'bg-primary'
  }
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-slate-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -ml-48 -mb-48"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter text-slate-900"
          >
            OUR PROFESSIONAL <span className="text-primary">SERVICES</span>
          </motion.h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6"></div>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">
            We provide expert solutions for all your automotive needs with state-of-the-art technology and experienced mechanics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card flex flex-col items-center text-center group border border-slate-200"
            >
              <div className={`p-4 rounded-2xl mb-6 text-white transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-6 ${service.color} shadow-lg`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-black mb-3 text-slate-900 uppercase tracking-tight italic">{service.title}</h3>
              <p className="text-slate-500 mb-6 flex-grow font-medium leading-relaxed">{service.desc}</p>
              <Link to="contact" smooth={true} duration={500}>
                <button className="text-primary font-black text-sm uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                  Book Now <span className="text-xl">→</span>
                </button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
