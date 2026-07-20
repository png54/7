import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowDown, BookOpen } from 'lucide-react';
import { BOOKS } from '../data/books';

interface HeroProps {
  onOpenWizard: () => void;
}

export default function Hero({ onOpenWizard }: HeroProps) {
  const featuredBooks = BOOKS.slice(0, 3);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen pt-24 pb-16 flex items-center justify-center overflow-hidden bg-radial from-[#00E5FF]/5 via-transparent to-transparent">
      {/* Background Animated Blurry Blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-[#00E5FF]/10 blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left: Text & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 mb-6 w-fit"
          >
            <Sparkles className="w-3.5 h-3.5 glow-cyan text-[#00E5FF] animate-pulse" />
            L'EXTERNE ÉDITION MÉDICALE D'ÉLITE
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.08] mb-6"
          >
            Construisons l'Avenir de l'Éducation{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-emerald-400 font-extrabold">
              Médicale.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-slate-300 leading-relaxed max-w-xl mb-8"
          >
            Nous ne vendons pas simplement des livres. Nous créons une expérience
            d'apprentissage clinique premium, alliant rigueur scientifique algérienne,
            illustrations vectorielles modernes et outils numériques de pointe.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={onOpenWizard}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold bg-[#00E5FF] hover:bg-[#00E5FF]/90 text-stone-950 shadow-xl shadow-cyan-500/10 hover:shadow-cyan-500/20 transition-all hover:-translate-y-0.5 active:translate-y-0 text-sm cursor-pointer"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              Rejoindre l'Équipe
            </button>
            <button
              onClick={() => scrollToSection('previous-work')}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold border border-white/10 hover:border-[#00E5FF]/50 text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 backdrop-blur-md transition-all text-sm cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              Découvrir Notre Travail
            </button>
          </motion.div>
        </div>

        {/* Right: Premium Isometric 3D Books Fan Mockup */}
        <div className="lg:col-span-5 relative h-[380px] sm:h-[450px] flex items-center justify-center perspective-[1200px]">
          {/* Abstract SVG Medical Graph Background */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40 dark:opacity-20">
            <svg width="400" height="400" viewBox="0 0 200 200" fill="none" className="glow-emerald animate-pulse-slow">
              <circle cx="100" cy="100" r="80" stroke="url(#gradient)" strokeWidth="0.5" strokeDasharray="3 3" />
              <circle cx="100" cy="100" r="50" stroke="url(#gradient)" strokeWidth="0.5" />
              <path d="M50 100 Q 75 40, 100 100 T 150 100" stroke="url(#gradient)" strokeWidth="1" />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Realistic 3D floating layered books stack */}
          <div className="relative w-56 h-80 sm:w-64 sm:h-96 transform-style-3d">
            {featuredBooks.map((book, index) => {
              // Rotation and shifts to create isometric fan
              const rotY = -25 + index * 10;
              const rotZ = -10 + index * 10;
              const shiftX = -40 + index * 40;
              const shiftZ = -50 + index * 50;

              return (
                <motion.div
                  key={book.id}
                  initial={{ opacity: 0, scale: 0.8, rotateY: 0 }}
                  animate={{ opacity: 1, scale: 1, rotateY: rotY, rotateZ: rotZ, x: shiftX, z: shiftZ }}
                  transition={{ duration: 0.8, delay: 0.4 + index * 0.15 }}
                  whileHover={{ 
                    y: -25, 
                    z: shiftZ + 30,
                    rotateY: rotY + 5,
                    transition: { duration: 0.2 } 
                  }}
                  onClick={() => scrollToSection('previous-work')}
                  className={`absolute inset-0 rounded-2xl overflow-hidden cursor-pointer shadow-2xl transition-shadow duration-300 origin-bottom-left group`}
                  style={{
                    boxShadow: '10px 10px 30px rgba(0,0,0,0.4), -5px -5px 15px rgba(255,255,255,0.05)',
                  }}
                >
                  {/* Book Spine Shadow Left */}
                  <div className="absolute inset-y-0 left-0 w-3 bg-black/30 z-20 shadow-[inset_-3px_0_5px_rgba(0,0,0,0.5)]"></div>

                  {/* High res Cover Image */}
                  <img
                    src={book.coverUrl}
                    alt={book.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Gloss & Reflections overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-white/20 z-10"></div>
                  
                  {/* Spine Highlight */}
                  <div className="absolute inset-y-0 left-3 w-1 bg-white/10 z-15"></div>

                  {/* Book Text Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent z-25 text-left flex flex-col justify-end h-1/2">
                    <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider mb-1">
                      {book.specialty}
                    </span>
                    <h3 className="font-display font-bold text-sm sm:text-base text-stone-100 leading-tight mb-0.5 drop-shadow-md">
                      {book.title}
                    </h3>
                    <span className="text-[10px] text-stone-300 font-medium">
                      {book.year}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div 
        onClick={() => scrollToSection('who-we-are')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer opacity-70 hover:opacity-100 transition-opacity z-20 group"
      >
        <span className="text-[10px] font-mono tracking-widest text-stone-500 dark:text-stone-400 uppercase font-semibold">
          Découvrir
        </span>
        <div className="w-8 h-8 rounded-full border border-stone-200 dark:border-white/10 flex items-center justify-center bg-white/50 dark:bg-white/5 backdrop-blur-sm group-hover:translate-y-1 transition-transform">
          <ArrowDown className="w-4 h-4 text-stone-600 dark:text-stone-400" />
        </div>
      </div>
    </section>
  );
}
