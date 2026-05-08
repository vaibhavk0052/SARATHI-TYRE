import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, MessageSquare, Send, Clock, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [msgId, setMsgId] = useState('');

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 10) {
      setPhone(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = 'ST-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    setMsgId(id);
    setIsSubmitted(true);
  };
  return (
    <section id="contact" className="section-padding bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-8 uppercase tracking-tighter text-slate-900">
              GET IN <span className="text-primary">TOUCH</span>
            </h2>
            <p className="text-slate-500 text-lg mb-10 font-medium">
              Ready to give your vehicle the best treatment? Book a service or visit our showroom today. We are always here to help.
            </p>

            <div className="space-y-8">
              {[
                { icon: <Phone className="text-primary" />, title: 'Call Us', value: '+91 98765 43210' },
                { icon: <MessageSquare className="text-primary" />, title: 'WhatsApp', value: '+91 98765 43210' },
                { icon: <Mail className="text-primary" />, title: 'Email', value: 'info@sarathityres.com' },
                { icon: <MapPin className="text-primary" />, title: 'Location', value: '123 Tyre Street, Automotive Zone, Mumbai' },
                { icon: <Clock className="text-primary" />, title: 'Opening Hours', value: 'Mon - Sat: 9:00 AM - 8:00 PM' },
              ].map((item, index) => (
                <div key={index} className="flex gap-6 items-center group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center group-hover:bg-red-50 group-hover:border-primary/30 transition-all duration-300 shadow-sm group-hover:shadow-md">
                    <div className="transition-colors">
                      {item.icon}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{item.title}</p>
                    <p className="text-xl font-black text-slate-900 group-hover:text-slate-700 transition-all italic tracking-tight transform group-hover:translate-x-1 duration-300">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Floating Buttons for Mobile */}
            <div className="mt-12 flex gap-4">
              <a href="#" className="btn-primary p-4 rounded-full"><Phone size={24} /></a>
              <a href="#" className="bg-green-600 hover:bg-green-700 p-4 rounded-full transition-all text-white shadow-lg shadow-green-500/20"><MessageSquare size={24} /></a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-3xl border border-slate-200 shadow-2xl shadow-slate-200/50 relative overflow-hidden min-h-[500px] flex flex-col justify-center"
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <h3 className="text-2xl font-black mb-8 uppercase tracking-tight italic text-slate-900">Book Your Service</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input 
                        required
                        type="text" 
                        placeholder="Your Name" 
                        className="bg-slate-50 border border-slate-200 p-4 rounded-lg focus:border-primary outline-none text-slate-900 transition-all w-full font-medium"
                      />
                      <input 
                        required
                        type="tel" 
                        placeholder="Phone Number" 
                        value={phone}
                        onChange={handlePhoneChange}
                        className="bg-slate-50 border border-slate-200 p-4 rounded-lg focus:border-primary outline-none text-slate-900 transition-all w-full font-medium"
                      />
                    </div>
                    <select required className="bg-slate-50 border border-slate-200 p-4 rounded-lg focus:border-primary outline-none text-slate-500 transition-all w-full appearance-none font-medium">
                      <option value="">Select Service</option>
                      <option value="alignment">Wheel Alignment</option>
                      <option value="tyres">New Tyres</option>
                      <option value="insurance">Insurance</option>
                      <option value="maintenance">Maintenance</option>
                    </select>
                    <textarea 
                      required
                      placeholder="How can we help?" 
                      rows="4" 
                      className="bg-slate-50 border border-slate-200 p-4 rounded-lg focus:border-primary outline-none text-slate-900 transition-all w-full font-medium"
                    ></textarea>
                    <button type="submit" className="btn-primary w-full flex justify-center items-center gap-3 text-lg font-black italic uppercase tracking-widest">
                      SEND MESSAGE <Send size={20} />
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 mb-4 uppercase tracking-tighter">THANK YOU!</h3>
                  <p className="text-slate-500 text-lg mb-8 font-medium">
                    Your request has been received. Our team will contact you within 24 hours.
                  </p>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 inline-block mb-8">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Your Message ID</p>
                    <p className="text-xl font-black text-primary tracking-widest">{msgId}</p>
                  </div>
                  <br />
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-primary font-black uppercase tracking-widest text-sm hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Map Embed Placeholder */}
        <div className="mt-20 h-96 rounded-3xl overflow-hidden border-4 border-white shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120612.55375549069!2d72.825656!3d19.076090!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1683472000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
