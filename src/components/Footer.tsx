import React from 'react';
import { ShieldCheck, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

export default function Footer() {
  const links = {
    quick: ["Home", "About Us", "Services", "Contact"],
    loans: ["Personal Loan", "Business Loan", "Home Loan", "Vehicle Loan", "LAP"],
    insurance: ["Life Insurance", "Motor Insurance", "Health Insurance", "General Insurance"]
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-brand-gold p-1.5 rounded-lg">
                <ShieldCheck className="text-brand-blue w-6 h-6" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-extrabold text-white text-xl tracking-tight">SHAURANSH</span>
                <span className="text-[10px] font-bold text-brand-gold tracking-widest uppercase">Capital Services</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Trusted partner for all your financial needs. Fast, transparent and reliable financial services for a better tomorrow.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/5 p-2 rounded-lg hover:bg-brand-gold hover:text-brand-blue transition-all"><Facebook size={20} /></a>
              <a href="#" className="bg-white/5 p-2 rounded-lg hover:bg-brand-gold hover:text-brand-blue transition-all"><Twitter size={20} /></a>
              <a href="#" className="bg-white/5 p-2 rounded-lg hover:bg-brand-gold hover:text-brand-blue transition-all"><Instagram size={20} /></a>
              <a href="#" className="bg-white/5 p-2 rounded-lg hover:bg-brand-gold hover:text-brand-blue transition-all"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {links.quick.map(item => (
                <li key={item}>
                  <a href="#" className="hover:text-brand-gold transition-colors flex items-center gap-2 group text-sm">
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Loan Services</h4>
            <ul className="space-y-3">
              {links.loans.map(item => (
                <li key={item}>
                  <a href="#" className="hover:text-brand-gold transition-colors flex items-center gap-2 group text-sm">
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Newsletter</h4>
            <p className="text-xs mb-6 text-slate-500 leading-relaxed">
              Get the latest financial tips and loan interest rate updates directly in your inbox.
            </p>
            <form 
              className="flex flex-col gap-3"
              onSubmit={async (e) => {
                e.preventDefault();
                const email = (e.target as any).email.value;
                try {
                  const res = await fetch('/api/newsletter', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email })
                  });
                  if (res.ok) alert('Thank you for subscribing!');
                } catch (err) {
                  console.error(err);
                }
              }}
            >
              <input 
                name="email"
                type="email" 
                required
                placeholder="Your email address" 
                className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all"
              />
              <button 
                type="submit"
                className="bg-brand-gold text-brand-blue font-bold py-3 rounded-xl hover:scale-105 transition-all text-sm"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Shauransh Capital Services. All rights reserved.</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
