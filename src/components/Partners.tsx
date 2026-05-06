import React from 'react';
import { motion } from 'motion/react';

export default function Partners() {
  const banks = [
    { name: 'HDFC Bank', logo: 'https://logo.clearbit.com/hdfcbank.com' },
    { name: 'ICICI Bank', logo: 'https://logo.clearbit.com/icicibank.com' },
    { name: 'SBI', logo: 'https://logo.clearbit.com/onlinesbi.sbi' },
    { name: 'Axis Bank', logo: 'https://logo.clearbit.com/axisbank.com' },
    { name: 'Kotak Bank', logo: 'https://logo.clearbit.com/kotak.com' },
    { name: 'IDFC First', logo: 'https://logo.clearbit.com/idfcfirstbank.com' },
    { name: 'IndusInd', logo: 'https://logo.clearbit.com/indusind.com' },
    { name: 'Tata Capital', logo: 'https://logo.clearbit.com/tatacapital.com' },
  ];

  return (
    <section className="bg-white py-16 border-b border-slate-100 overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-12"
        >
          Trusted by India's Top Banking Partners
        </motion.p>
        
        <div className="relative group">
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
            {banks.map((bank, idx) => (
              <motion.div
                key={bank.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center gap-3 transition-all duration-300 transform grayscale hover:grayscale-0 hover:scale-110"
              >
                <img 
                  src={bank.logo} 
                  alt={bank.name} 
                  className="h-10 md:h-12 w-auto object-contain rounded-md shadow-sm"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${bank.name}&background=0B2C5F&color=fff&bold=true`;
                  }}
                />
                <span className="text-[10px] font-bold text-slate-400 hidden sm:block">{bank.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
