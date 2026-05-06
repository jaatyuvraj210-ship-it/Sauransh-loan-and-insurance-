import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function EligibilityChecker() {
  const [data, setData] = useState({ salary: '', cibil: '', amount: '' });
  const [result, setResult] = useState<boolean | null>(null);

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy logic: Eligible if salary > 20000 and CIBIL > 650
    const isEligible = parseInt(data.salary) > 20000 && parseInt(data.cibil) > 650;
    setResult(isEligible);
  };

  return (
    <section className="py-24 bg-brand-light relative overflow-hidden">
      <div className="absolute top-0 right-0 p-24 opacity-5 pointer-events-none">
        <Sparkles size={400} className="text-brand-gold" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-sm font-bold uppercase tracking-widest text-brand-gold mb-3">Instant Check</h2>
            <h3 className="text-4xl font-extrabold text-brand-blue">Am I Eligible?</h3>
          </div>

          <AnimatePresence mode="wait">
            {result === null ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={check}
                className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-100 space-y-6"
              >
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Monthly Net Salary (₹)</label>
                    <input
                      type="number"
                      required
                      className="w-full bg-slate-50 border px-6 py-4 rounded-2xl focus:ring-2 focus:ring-brand-gold outline-none"
                      placeholder="e.g. 45000"
                      value={data.salary}
                      onChange={(e) => setData({ ...data, salary: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Estimated CIBIL Score</label>
                    <input
                      type="number"
                      required
                      className="w-full bg-slate-50 border px-6 py-4 rounded-2xl focus:ring-2 focus:ring-brand-gold outline-none"
                      placeholder="e.g. 750"
                      value={data.cibil}
                      onChange={(e) => setData({ ...data, cibil: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Required Loan Amount (₹)</label>
                    <input
                      type="number"
                      required
                      className="w-full bg-slate-50 border px-6 py-4 rounded-2xl focus:ring-2 focus:ring-brand-gold outline-none"
                      placeholder="e.g. 500000"
                      value={data.amount}
                      onChange={(e) => setData({ ...data, amount: e.target.value })}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-brand-blue text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-2 group tracking-wide"
                >
                  Verify Eligibility
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-12 rounded-[2.5rem] shadow-2xl border-4 border-brand-gold text-center"
              >
                <div className="bg-brand-gold/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="text-brand-gold w-10 h-10" />
                </div>
                <h4 className="text-3xl font-black text-brand-blue mb-4 leading-tight">
                  {result ? "Great News! You have High Eligibility" : "We can still help you!"}
                </h4>
                <p className="text-slate-600 mb-8 max-w-sm mx-auto text-lg">
                  {result 
                    ? "Based on your data, you qualify for our premium loan offers with lowest interest rates." 
                    : "Even with lower scores, our experts can guide you to specific lenders who approve such profiles."}
                </p>
                <button
                  onClick={() => {
                    const el = document.getElementById('root');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-brand-blue text-white font-bold px-10 py-5 rounded-2xl shadow-xl hover:scale-105 transition-all w-full sm:w-auto"
                >
                  Complete Full Application
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
