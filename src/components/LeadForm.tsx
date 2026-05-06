import React, { useState } from 'react';
import { motion } from 'motion/react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/errorHandler';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function LeadForm() {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    loanType: '',
    monthlyIncome: '',
    city: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const loanTypes = [
    'Personal Loan',
    'Business Loan',
    'Home Loan',
    'Vehicle Loan',
    'Loan Against Property',
    'Gold Loan',
    'Other',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const collectionPath = 'leads';
    try {
      // Basic validation
      if (!formData.name || !formData.mobile || !formData.loanType || !formData.monthlyIncome || !formData.city) {
        throw new Error('Please fill all fields');
      }

      await addDoc(collection(db, collectionPath), {
        ...formData,
        monthlyIncome: parseFloat(formData.monthlyIncome),
        createdAt: serverTimestamp(),
      });

      // Call API for secondary processing (e.g. email notification log)
      try {
        await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...formData,
            monthlyIncome: parseFloat(formData.monthlyIncome)
          })
        });
      } catch (apiErr) {
        console.warn("API logging failed, but Firestore worked", apiErr);
      }

      setStatus('success');
      setFormData({
        name: '',
        mobile: '',
        loanType: '',
        monthlyIncome: '',
        city: '',
      });
    } catch (err) {
      if (err instanceof Error && err.message.includes('permission')) {
        handleFirestoreError(err, OperationType.CREATE, collectionPath);
      }
      console.error('Error submitting lead:', err);
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-3xl shadow-2xl text-center border-2 border-green-100"
      >
        <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="text-green-600 w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Registration Successful!</h3>
        <p className="text-slate-600 mb-6">Our financial expert will call you shortly to discuss your requirements.</p>
        <button 
          onClick={() => setStatus('idle')}
          className="text-brand-blue font-bold underline"
        >
          Submit another request
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white/95 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-2xl border border-white/20">
      <div className="mb-6">
        <h3 className="text-2xl font-extrabold text-brand-blue">Check Eligibility</h3>
        <p className="text-slate-500 text-sm">Quick 1-minute application process</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 ml-1">Full Name</label>
          <input
            type="text"
            required
            placeholder="John Doe"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 ml-1">Mobile Number</label>
            <input
              type="tel"
              required
              placeholder="+91 0000000000"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all"
              value={formData.mobile}
              onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 ml-1">Loan Type</label>
            <select
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all appearance-none"
              value={formData.loanType}
              onChange={(e) => setFormData({ ...formData, loanType: e.target.value })}
            >
              <option value="">Select Type</option>
              {loanTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 ml-1">Monthly Income (₹)</label>
            <input
              type="number"
              required
              placeholder="50000"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all"
              value={formData.monthlyIncome}
              onChange={(e) => setFormData({ ...formData, monthlyIncome: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 ml-1">City</label>
            <input
              type="text"
              required
              placeholder="Indore"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            />
          </div>
        </div>

        {status === 'error' && (
          <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg border border-red-100">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white font-bold py-4 rounded-xl shadow-xl transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            'Check Eligibility Now'
          )}
        </button>

        <p className="text-[10px] text-center text-slate-400 mt-4 leading-relaxed">
          By clicking, you agree to our Terms and consent to be contacted for financial services.
        </p>
      </form>
    </div>
  );
}
