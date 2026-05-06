import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageSquare, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-brand-blue text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-brand-gold mb-3">Get in Touch</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-8">Need Help? Our Experts Are Here for You</h3>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-brand-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Call Us</div>
                  <div className="text-xl font-bold">+91-98765-43210</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-brand-gold">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Email Us</div>
                  <div className="text-xl font-bold">contact@shauranshcapital.com</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-brand-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Office Address</div>
                  <div className="text-xl font-bold">123, Finance Tower, AB Road, Indore, MP - 452001</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-brand-gold">
                  <Clock size={24} />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Business Hours</div>
                  <div className="text-xl font-bold">Mon - Sat: 10:00 AM - 07:00 PM</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="bg-brand-gold text-brand-blue font-bold px-8 py-4 rounded-xl shadow-2xl flex items-center gap-2 hover:scale-105 transition-all">
                <Phone size={20} /> Call Now
              </button>
              <button className="bg-green-500 text-white font-bold px-8 py-4 rounded-xl shadow-2xl flex items-center gap-2 hover:scale-105 transition-all">
                <MessageSquare size={20} /> Chat on WhatsApp
              </button>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-brand-gold rounded-[2.5rem] blur-3xl opacity-20 group-hover:opacity-30 transition-opacity" />
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-[2.5rem] relative z-10 h-[450px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117763.55667341813!2d75.7938102377317!3d22.723911730006764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcad1b4cbd13%3A0x6d11fca340632d43!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                className="w-full h-full rounded-[2rem] border-none grayscale contrast-125"
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
