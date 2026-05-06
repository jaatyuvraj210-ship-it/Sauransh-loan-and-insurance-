import React from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Briefcase, 
  Home, 
  Car, 
  Building, 
  Heart, 
  ShieldCheck, 
  Stethoscope, 
  HardHat,
  ArrowUpRight
} from 'lucide-react';

export default function Services() {
  const services = [
    { title: "Personal Loan", desc: "Unsecured funding for your immediate needs with zero collateral and fast processing.", icon: <User />, size: "col-span-1 md:col-span-2" },
    { title: "Business Loan", desc: "Fuel your business growth with our tailored capital solutions and flexible repayment.", icon: <Briefcase />, size: "col-span-1" },
    { title: "Home Loan", desc: "Step into your dream home with our low-interest rate options and expert guidance.", icon: <Home />, size: "col-span-1" },
    { title: "Vehicle Loan", desc: "Special financing for cars and bikes with instant approval for top-tier credit profiles.", icon: <Car />, size: "col-span-1" },
    { title: "Property Loan", desc: "Unlock massive value from your commercial or residential property for scaling high.", icon: <Building />, size: "col-span-1" },
    { title: "Insurance Pack", desc: "Combined medical, motor, and life insurance plans for holistic family protection.", icon: <ShieldCheck />, size: "col-span-1 md:col-span-2" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section id="services" className="py-32 bg-brand-light relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-[100px] -mr-48 -mt-48" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-block bg-brand-gold/10 px-4 py-2 rounded-full text-brand-gold text-xs font-black uppercase tracking-[0.3em] mb-6"
          >
            Our Expertise
          </motion.div>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black text-brand-blue mb-6 tracking-tighter"
          >
            Financial Excellence <br />
            <span className="text-slate-400">At Your Finger Tips.</span>
          </motion.h3>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {services.map((s, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ 
                rotateX: 2, 
                rotateY: -2, 
                z: 40,
                boxShadow: "0 25px 50px -12px rgba(11, 44, 95, 0.15)"
              }}
              style={{ transformStyle: "preserve-3d" }}
              className={`bg-white p-10 rounded-[2.5rem] border border-slate-100 flex flex-col justify-between group transition-all duration-300 ${s.size}`}
            >
              <div>
                <div className="bg-brand-blue/5 group-hover:bg-brand-gold p-4 w-16 h-16 rounded-2xl flex items-center justify-center text-brand-blue group-hover:text-brand-blue transition-all duration-500 mb-8 transform -rotate-3 group-hover:rotate-0">
                   {React.cloneElement(s.icon as React.ReactElement, { size: 30 })}
                </div>
                <h4 className="text-2xl font-black text-brand-blue mb-4 leading-tight">{s.title}</h4>
                <p className="text-slate-500 leading-relaxed text-sm mb-10 group-hover:text-slate-800 transition-colors">
                  {s.desc}
                </p>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-300 group-hover:text-brand-gold transition-colors">Premium Service</span>
                <div className="bg-slate-50 p-2 rounded-full text-slate-400 group-hover:bg-brand-blue group-hover:text-white transition-all">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
