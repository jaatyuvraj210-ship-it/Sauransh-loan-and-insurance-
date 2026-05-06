import React from 'react';
import { motion } from 'motion/react';
import { Landmark, FastForward, UserCheck, MapPin, BadgeCheck, FileText } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    { title: "50+ Bank Tie-ups", desc: "Access to multiple lenders for best interest rates.", icon: <Landmark /> },
    { title: "Fast Processing", desc: "Swift document verification and disbursement.", icon: <FastForward /> },
    { title: "Low CIBIL Assistance", desc: "Special solutions for customers with lower scores.", icon: <UserCheck /> },
    { title: "Doorstep Documentation", desc: "No need to visit banks; we come to you.", icon: <MapPin /> },
    { title: "Expert Advisors", desc: "Personalized guidance through the entire process.", icon: <BadgeCheck /> },
    { title: "Renewal Support", desc: "Timely reminders and hassle-free insurance renewals.", icon: <FileText /> },
  ];

  return (
    <section id="about" className="py-24 bg-brand-blue text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/2">
            <h2 className="text-sm font-bold uppercase tracking-widest text-brand-gold mb-3">Commitment to Excellence</h2>
            <h3 className="text-4xl sm:text-5xl font-extrabold mb-8 leading-tight">
              Why Shauransh <br />
              <span className="text-brand-gold">Capital is Different</span>
            </h3>
            <p className="text-slate-300 mb-10 text-lg leading-relaxed">
              We don't just provide loans; we build lasting financial relationships. Our goal is to make high-end financial services accessible to everyone with transparency and speed.
            </p>
            <div className="flex items-center gap-4 p-6 bg-white/5 rounded-2xl border border-white/10">
              <div className="bg-brand-gold text-brand-blue p-3 rounded-xl font-bold text-2xl">
                10+
              </div>
              <div className="text-sm font-medium">
                Years of Excellence in Financial Consultations <br />
                <span className="text-slate-400">Trusted by thousands across the nation</span>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-3xl border border-white/10 hover:border-brand-gold/50 transition-all"
              >
                <div className="text-brand-gold mb-4">
                  {React.cloneElement(f.icon as React.ReactElement, { size: 28 })}
                </div>
                <h4 className="text-lg font-bold mb-2">{f.title}</h4>
                <p className="text-slate-400 text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
