import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calculator, Info } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function EMICalculator() {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(10.5);
  const [tenure, setTenure] = useState(60); // 5 years
  const [emi, setEmi] = useState(0);

  useEffect(() => {
    const r = rate / 12 / 100;
    const n = tenure;
    const emiValue = (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setEmi(Math.round(emiValue) || 0);
  }, [amount, rate, tenure]);

  const totalPayable = emi * tenure;
  const totalInterest = totalPayable - amount;

  const chartData = [
    { name: 'Principal Amount', value: amount, color: '#0B2C5F' },
    { name: 'Total Interest', value: Math.max(0, totalInterest), color: '#F4B400' },
  ];

  return (
    <section id="calculator" className="py-28 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-brand-blue mb-4"
          >
            Plan Your <span className="text-brand-gold">Finances</span>
          </motion.h2>
          <p className="text-slate-500 max-w-xl mx-auto">Calculate your monthly outflows and total interest across different tenures and interest rates instantly.</p>
        </div>

        <div className="max-w-6xl mx-auto bg-slate-50 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-slate-100">
          
          {/* Inputs */}
          <div className="flex-1 p-8 md:p-14 bg-white">
            <div className="flex items-center gap-3 mb-10">
              <div className="bg-brand-blue/10 p-3 rounded-2xl text-brand-blue">
                <Calculator className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-brand-blue">EMI Parameters</h3>
            </div>

            <div className="space-y-10">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold uppercase tracking-wider text-slate-500">Loan Amount</label>
                  <span className="text-2xl font-black text-brand-blue">
                    ₹{amount.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="20000000"
                  step="50000"
                  className="w-full accent-brand-blue h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                  value={amount}
                  onChange={(e) => setAmount(parseInt(e.target.value))}
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold uppercase tracking-wider text-slate-500">Interest Rate (%)</label>
                  <span className="text-2xl font-black text-brand-blue">
                    {rate}%
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="20"
                  step="0.1"
                  className="w-full accent-brand-blue h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                  value={rate}
                  onChange={(e) => setRate(parseFloat(e.target.value))}
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold uppercase tracking-wider text-slate-500">Tenure (Months)</label>
                  <span className="text-2xl font-black text-brand-blue">
                    {tenure} Mo
                  </span>
                </div>
                <input
                  type="range"
                  min="12"
                  max="360"
                  step="12"
                  className="w-full accent-brand-blue h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                  value={tenure}
                  onChange={(e) => setTenure(parseInt(e.target.value))}
                />
              </div>
            </div>
          </div>

          {/* Results & Chart */}
          <div className="lg:w-[450px] bg-brand-blue p-8 md:p-14 text-white flex flex-col justify-between relative overflow-hidden">
            {/* Visual background element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold opacity-10 rounded-full -mr-32 -mt-32 blur-3xl" />
            
            <div className="relative z-10 text-center">
              <h4 className="text-xs font-extrabold uppercase tracking-[0.3em] text-brand-gold/80 mb-4">Monthly Installment</h4>
              <motion.div 
                key={emi}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-5xl md:text-6xl font-black mb-1 tracking-tighter"
              >
                ₹{emi.toLocaleString()}
              </motion.div>
              <div className="inline-flex items-center gap-1.5 text-[10px] bg-white/10 px-3 py-1 rounded-full text-brand-gold/90 font-bold mb-10">
                <Info size={12} /> DURATION: {tenure / 12} YEARS
              </div>

              {/* Chart */}
              <div className="h-48 w-full mb-10 flex justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={70}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0B2C5F', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
                      itemStyle={{ color: '#fff' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-5 w-full text-left">
                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-brand-gold" />
                    <span className="text-xs font-medium text-slate-400">Total Interest</span>
                  </div>
                  <span className="font-black">₹{totalInterest > 0 ? Math.round(totalInterest).toLocaleString() : 0}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-white" />
                    <span className="text-xs font-medium text-slate-400">Total Amount</span>
                  </div>
                  <span className="font-black">₹{Math.round(totalPayable).toLocaleString()}</span>
                </div>
              </div>

              <button className="mt-12 w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-blue font-black py-5 rounded-2xl shadow-2xl transition-all transform hover:scale-[1.03] active:scale-95 group flex items-center justify-center gap-2">
                APPLY FOR THIS LOAN
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
