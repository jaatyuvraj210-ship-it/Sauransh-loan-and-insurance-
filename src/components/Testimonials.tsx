import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Rahul Sharma",
      role: "Business Owner",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
      text: "The business loan process was incredibly smooth. I got the funds within 3 days to expand my store. Highly recommend Shauransh Capital!",
      rating: 5
    },
    {
      name: "Priya Patel",
      role: "Software Engineer",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop",
      text: "Helping me with my home loan when I was confused with multiple banks. Their expert advice saved me lakhs in interest.",
      rating: 5
    },
    {
      name: "Amit Verma",
      role: "Freelancer",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
      text: "Fast approval for vehicle loan with minimum paperwork. Even helped me with my health insurance renewal. Truly one-stop shop.",
      rating: 4
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-sm font-bold uppercase tracking-widest text-brand-gold mb-3">Client Stories</h2>
        <h3 className="text-4xl font-extrabold text-brand-blue mb-16">What Our Customers Say</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 flex flex-col items-center text-center relative"
            >
              <div className="absolute top-6 right-8 text-brand-gold/20">
                <Quote size={48} />
              </div>
              <img src={r.img} alt={r.name} className="w-20 h-20 rounded-full object-cover mb-4 border-4 border-white shadow-lg" />
              <div className="flex gap-1 mb-4">
                {[...Array(r.rating)].map((_, i) => <Star key={i} size={16} className="fill-brand-gold text-brand-gold" />)}
              </div>
              <p className="text-slate-600 mb-6 italic leading-relaxed">"{r.text}"</p>
              <div>
                <div className="font-bold text-brand-blue">{r.name}</div>
                <div className="text-xs font-medium text-slate-400 uppercase tracking-widest">{r.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
