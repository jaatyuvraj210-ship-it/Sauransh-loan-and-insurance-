import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Loan', href: '#loan' },
    { name: 'Insurance', href: '#insurance' },
    { name: 'EMI Calculator', href: '#calculator' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-3',
        isScrolled ? 'bg-brand-blue shadow-lg py-2' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-brand-gold p-1.5 rounded-lg">
            <ShieldCheck className="text-brand-blue w-6 h-6" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className={cn("font-extrabold text-xl tracking-tight", isScrolled || mobileMenuOpen ? "text-white" : "text-brand-blue")}>
              SHAURANSH
            </span>
            <span className={cn("text-[10px] font-bold tracking-widest uppercase", isScrolled || mobileMenuOpen ? "text-brand-gold/80" : "text-brand-gold")}>
              Capital Services
            </span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-brand-gold',
                isScrolled ? 'text-white' : 'text-brand-blue'
              )}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-brand-gold hover:bg-brand-gold/90 text-brand-blue font-bold px-6 py-2.5 rounded-full text-sm transition-all transform hover:scale-105 active:scale-95 shadow-lg">
            Apply Now
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="text-white w-7 h-7" />
          ) : (
            <Menu className={cn("w-7 h-7", isScrolled ? "text-white" : "text-brand-blue")} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-brand-blue absolute top-full left-0 right-0 overflow-hidden shadow-2xl border-t border-white/10"
          >
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white text-lg font-medium hover:text-brand-gold border-b border-white/5 pb-2"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-4 pt-4">
                <button className="bg-brand-gold text-brand-blue font-bold py-3 rounded-xl shadow-lg">
                  Apply Now
                </button>
                <a href="tel:+910000000000" className="flex items-center justify-center gap-2 text-white font-medium">
                  <Phone className="w-5 h-5" />
                  +91-XXXX-XXX-XXX
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
