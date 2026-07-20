import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Sparkles, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

interface HeaderProps {
  dark: boolean;
  toggleTheme: () => void;
  onOpenWizard: () => void;
  onOpenDashboard: () => void;
}

export default function Header({ dark, toggleTheme, onOpenWizard, onOpenDashboard }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Qui sommes-nous ?', sectionId: 'who-we-are' },
    { label: 'Nos Publications', sectionId: 'previous-work' },
    { label: 'Notre Impact', sectionId: 'impact' },
    { label: 'Galerie', sectionId: 'gallery' },
    { label: 'Recrutement', sectionId: 'open-positions' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 glass-navbar shadow-lg'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brandmark */}
        <div 
          className="flex items-center gap-2.5 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <Logo className="w-9 h-9" isDarkBackground={true} />
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg tracking-tight text-white transition-colors group-hover:text-[#00E5FF]">
              L'EXTERNE
            </span>
            <span className="text-[10px] font-mono tracking-widest text-[#00E5FF] font-semibold uppercase -mt-1">
              ED-TECH
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollToSection(link.sectionId)}
              className="text-sm font-medium text-slate-300 hover:text-[#00E5FF] transition-all cursor-pointer relative group/item"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00E5FF] group-hover/item:w-full transition-all duration-300"></span>
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Dashboard Secret Entry */}
          <button
            onClick={onOpenDashboard}
            title="Espace Recruteur L'Externe"
            className="p-2 rounded-lg text-slate-400 hover:text-[#00E5FF] bg-white/5 hover:bg-white/10 border border-white/5 hover:border-cyan-500/25 transition-all cursor-pointer"
          >
            <Lock className="w-4 h-4" />
          </button>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-400 hover:text-amber-400 bg-white/5 hover:bg-white/10 border border-white/5 transition-all cursor-pointer"
            aria-label="Toggle Theme"
          >
            {dark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#00E5FF]" />}
          </button>

          {/* Apply CTA */}
          <button
            onClick={onOpenWizard}
            className="hidden md:flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#00E5FF] hover:bg-[#00E5FF]/90 text-stone-950 shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/25 cursor-pointer transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            Nous Rejoindre
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 md:hidden rounded-lg text-slate-400 hover:text-white bg-white/5 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden w-full bg-[#050E25]/95 backdrop-blur-xl border-b border-white/5"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.sectionId)}
                  className="text-left py-2 text-sm font-semibold text-slate-300 hover:text-[#00E5FF] transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWizard();
                }}
                className="w-full flex items-center justify-center gap-1.5 py-3 rounded-lg text-sm font-semibold bg-[#00E5FF] text-stone-950 shadow-md cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Nous Rejoindre
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
