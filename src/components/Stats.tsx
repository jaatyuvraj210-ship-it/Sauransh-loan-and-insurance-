import React from 'react';
import { motion } from 'motion/react';

export default function Stats() {
  const stats = [
    { value: "1000+", label: "Happy Customers" },
    { value: "50+", label: "Banking Partners" },
    { value: "99%", label: "Success Rate" },
    { value: "4.8/5", label: "Client Rating" },
  ];

  return (
    <section className="py-20 bg-brand-gold">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-brand-blue mb-2 tracking-tighter">
                {s.value}
              </div>
              <div className="text-sm font-bold uppercase tracking-widest text-brand-blue/70">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
