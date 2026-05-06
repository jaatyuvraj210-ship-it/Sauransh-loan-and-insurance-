import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Users, Headphones, MessageSquare, Phone } from 'lucide-react';
import LeadForm from './LeadForm';

export default function Hero() {
  const trustPoints = [
    { icon: <Zap className="w-5 h-5" />, text: "Quick Approval" },
    { icon: <Users className="w-5 h-5" />, text: "Trusted Partners" },
    { icon: <Headphones className="w-5 h-5" />, text: "Expert Support" },
    { icon: <ShieldCheck className="w-5 h-5" />, text: "Hassle-Free Process" },
  ];

  return (
    <section className="relative min-h-screen pt-24 pb-12 overflow-hidden flex items-center">
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-brand-blue/85 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue via-brand-blue/60 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 xl:gap-20">
          
          {/* Left Content */}
          <div className="flex-1 text-white text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl sm:text-5xl xl:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
                Shauransh <br />
                <span className="text-brand-gold">Capital Services</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-brand-gold/90 mb-4 italic">
                Partnering Your Financial Growth
              </p>
              <p className="text-lg text-slate-300 mb-10 max-w-2xl leading-relaxed">
                Unlock your dreams with fast approval for Loans, Insurance & customized Financial Solutions tailored to your needs.
              </p>

              {/* Trust Points Grid */}
              <div className="grid grid-cols-2 gap-4 mb-10 max-w-md mx-auto lg:mx-0">
                {trustPoints.map((point, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/10">
                    <div className="text-brand-gold">{point.icon}</div>
                    <span className="text-sm font-medium">{point.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <button className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold/90 text-brand-blue font-bold px-10 py-4 rounded-xl text-lg shadow-2xl transition-all transform hover:scale-105 active:scale-95">
                  Apply Loan Now
                </button>
                <div className="flex gap-4">
                  <a href="https://wa.me/910000000000" target="_blank" rel="noreferrer" className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-xl shadow-xl transition-all transform hover:scale-110 active:scale-90">
                    <MessageSquare className="w-6 h-6" />
                  </a>
                  <a href="tel:+910000000000" className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white p-4 rounded-xl shadow-xl transition-all transform hover:scale-110 active:scale-90 border border-white/20">
                    <Phone className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Content - Lead Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-lg"
          >
            <LeadForm />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
