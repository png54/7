import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data/gallery';
import { GalleryItem } from '../types';
import { Image, X, ChevronLeft, ChevronRight, CornerDownRight, ZoomIn } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = useState('Tous');
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  const filters = [
    { label: 'Tous', value: 'Tous' },
    { label: '📚 Impression', value: 'printing' },
    { label: '✍️ Édition & Illust.', value: 'production' },
    { label: '🎓 Étudiants', value: 'students' },
    { label: '🎪 Événements', value: 'events' },
    { label: '📦 Logistique', value: 'packaging' },
    { label: '🤝 Équipe', value: 'team' },
  ];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (filter === 'Tous') return true;
    return item.category === filter;
  });

  const handleNextPhoto = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (activePhoto === null) return;
    setActivePhoto((activePhoto + 1) % filteredItems.length);
  };

  const handlePrevPhoto = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (activePhoto === null) return;
    setActivePhoto((activePhoto - 1 + filteredItems.length) % filteredItems.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhoto === null) return;
      if (e.key === 'ArrowRight') handleNextPhoto();
      if (e.key === 'ArrowLeft') handlePrevPhoto();
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhoto, filteredItems]);

  return (
    <section id="gallery" className="py-24 bg-transparent transition-colors relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#00E5FF] uppercase">
            Notre galerie d'images
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-3 mb-4 tracking-tight">
            Immersion dans l'Écosystème L'EXTERNE.
          </h2>
          <p className="text-slate-300">
            Du design de nos livres à l'émotion de nos séances de dédicaces, explorez les coulisses de nos lancements, salons, et sessions logistiques à travers le pays.
          </p>
        </div>

        {/* Filter chips */}
        <div className="mb-12 flex items-center justify-center flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => {
                setFilter(f.value);
                setActivePhoto(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition-all ${
                filter === f.value
                  ? 'bg-[#00E5FF] border-[#00E5FF] text-stone-950 shadow-md shadow-cyan-500/10'
                  : 'bg-white/5 border-white/5 text-slate-300 hover:border-white/10 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-[250px] sm:auto-rows-[280px]">
          <AnimatePresence>
            {filteredItems.map((item, index) => {
              // Standard Bento configuration based on specific images
              let colSpan = 'col-span-1';
              let rowSpan = 'row-span-1';

              if (item.id === 'gal-print' || item.id === 'gal-event-2') {
                colSpan = 'sm:col-span-2';
              }
              if (item.id === 'gal-study-1' || item.id === 'gal-packaging-1') {
                rowSpan = 'sm:row-span-2';
              }

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setActivePhoto(index)}
                  className={`${colSpan} ${rowSpan} relative rounded-[2rem] overflow-hidden cursor-pointer bg-slate-900 border border-white/10 group shadow-xl hover:scale-[1.01] transition-all duration-300`}
                >
                  {/* High quality Image */}
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Reflection & Gloss Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/30 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>

                  {/* Zoom indicator icon top-right */}
                  <div className="absolute top-4 right-4 p-2 rounded-lg bg-stone-950/40 backdrop-blur-md opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 z-20 text-white">
                    <ZoomIn className="w-4 h-4" />
                  </div>

                  {/* Title & Caption bottom info */}
                  <div className="absolute inset-x-0 bottom-0 p-5 z-20 text-left flex flex-col justify-end h-1/2">
                    <span className="text-[9px] font-mono text-[#00E5FF] font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                      <CornerDownRight className="w-3 h-3" />
                      {item.category.toUpperCase()}
                    </span>
                    <h4 className="font-display font-bold text-sm sm:text-base text-stone-50 leading-tight mb-1 group-hover:text-[#00E5FF] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-stone-300 line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-300 max-w-sm">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Premium Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Blurry Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePhoto(null)}
              className="absolute inset-0 bg-stone-950/90 backdrop-blur-xl"
            ></motion.div>

            {/* Lightbox Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl max-h-[85vh] flex flex-col items-center z-10"
            >
              {/* Close, Index Indicator */}
              <div className="absolute -top-12 left-0 right-0 flex items-center justify-between text-white font-semibold">
                <span className="text-xs font-mono">
                  {activePhoto + 1} / {filteredItems.length}
                </span>
                <button
                  onClick={() => setActivePhoto(null)}
                  className="p-1 rounded-md text-stone-400 hover:text-white hover:bg-white/10 cursor-pointer transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Central Viewer Image */}
              <div className="relative w-full h-[65vh] flex items-center justify-center group select-none" onContextMenu={(e)=>e.preventDefault()}>
                {/* Left navigation arrow */}
                <button
                  onClick={handlePrevPhoto}
                  className="absolute left-4 p-3 rounded-full bg-stone-950/40 backdrop-blur-md text-stone-300 hover:text-white border border-white/5 opacity-0 group-hover:opacity-100 hover:scale-105 transition-all cursor-pointer z-20"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Main Lightbox Image */}
                <img
                  src={filteredItems[activePhoto].imageUrl}
                  alt={filteredItems[activePhoto].title}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-full object-contain rounded-xl shadow-2xl select-none"
                />

                {/* Right navigation arrow */}
                <button
                  onClick={handleNextPhoto}
                  className="absolute right-4 p-3 rounded-full bg-stone-950/40 backdrop-blur-md text-stone-300 hover:text-white border border-white/5 opacity-0 group-hover:opacity-100 hover:scale-105 transition-all cursor-pointer z-20"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Bottom Caption Info */}
              <div className="mt-6 text-center max-w-xl text-white">
                <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider mb-1.5 block">
                  {filteredItems[activePhoto].category}
                </span>
                <h3 className="font-display font-bold text-lg leading-tight mb-2">
                  {filteredItems[activePhoto].title}
                </h3>
                <p className="text-xs text-stone-400 leading-relaxed">
                  {filteredItems[activePhoto].description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
