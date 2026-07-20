import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { POSITIONS } from '../data/positions';
import { Position } from '../types';
import { PenTool, Palette, BookOpen, Megaphone, Code, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

interface OpenPositionsProps {
  onApplyForPosition: (roleId: string) => void;
}

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  PenTool,
  Palette,
  BookOpen,
  Megaphone,
  Code
};

export default function OpenPositions({ onApplyForPosition }: OpenPositionsProps) {
  const [expandedRole, setExpandedRole] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    if (expandedRole === id) {
      setExpandedRole(null);
    } else {
      setExpandedRole(id);
    }
  };

  return (
    <section id="open-positions" className="py-24 bg-transparent transition-colors relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#00E5FF] uppercase">
            Recrutement Actif
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-3 mb-4 tracking-tight">
            Rejoignez l'Aventure L'EXTERNE.
          </h2>
          <p className="text-slate-300">
            Nous recherchons des profils d'élite passionnés par la santé et l'éducation. 
            Sélectionnez un rôle ci-dessous pour explorer les détails et postuler en quelques minutes.
          </p>
        </div>

        {/* Positions List */}
        <div className="max-w-4xl mx-auto flex flex-col gap-5">
          {POSITIONS.map((pos, idx) => {
            const Icon = ICON_MAP[pos.icon] || PenTool;
            const isExpanded = expandedRole === pos.id;

            return (
              <motion.div
                key={pos.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`rounded-[2rem] border text-left liquid-glass-panel transition-all duration-300 ${
                  isExpanded
                    ? 'border-[#00E5FF]/50 shadow-2xl shadow-cyan-500/5 scale-[1.01]'
                    : 'border-white/10 shadow-xl hover:shadow-2xl hover:border-[#00E5FF]/30'
                }`}
              >
                {/* Accordion Trigger */}
                <div
                  onClick={() => toggleExpand(pos.id)}
                  className="p-6 sm:p-8 flex items-center justify-between gap-6 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-4 sm:gap-5">
                    {/* Icon container */}
                    <div className="w-11 h-11 rounded-xl bg-[#00E5FF]/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#00E5FF]" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-mono font-bold tracking-widest text-[#00E5FF] uppercase">
                          {pos.category === 'editorial' ? '📚 Équipe Livres' : '🤝 Communauté'}
                        </span>
                        {pos.id === 'pos-writer' && (
                          <span className="px-2 py-0.5 rounded-md text-[8px] font-mono font-bold bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 uppercase tracking-wider">
                            Rémunéré
                          </span>
                        )}
                      </div>
                      <h3 className="font-display font-extrabold text-base sm:text-lg text-white leading-tight">
                        {pos.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-2 rounded-lg text-slate-400 bg-white/5 hover:bg-white/10 transition-colors shrink-0">
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-[#00E5FF]" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>

                {/* Accordion Content */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden border-t border-white/5 bg-white/1"
                    >
                      <div className="p-6 sm:p-8 flex flex-col gap-6">
                        {/* Description */}
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {pos.description}
                        </p>

                        {/* Requirements & Perks Split */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                          {/* Requirements */}
                          <div>
                            <h4 className="font-display font-extrabold text-xs text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]"></span>
                              Profil Recherché
                            </h4>
                            <ul className="flex flex-col gap-3">
                              {pos.requirements.map((req, rIdx) => (
                                <li key={rIdx} className="text-xs text-slate-300 leading-relaxed flex items-start gap-2.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]/30 mt-1.5 shrink-0"></span>
                                  <span>{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Perks */}
                          <div>
                            <h4 className="font-display font-extrabold text-xs text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                              Avantages & Évolution
                            </h4>
                            <ul className="flex flex-col gap-3">
                              {pos.perks.map((perk, pIdx) => (
                                <li key={pIdx} className="text-xs text-slate-300 leading-relaxed flex items-start gap-2.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/30 mt-1.5 shrink-0"></span>
                                  <span>{perk}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Apply CTA */}
                        <div className="pt-4 border-t border-white/5 flex justify-end">
                          <button
                            onClick={() => onApplyForPosition(pos.id)}
                            className="flex items-center gap-1.5 px-6 py-3 rounded-full text-xs font-bold bg-[#00E5FF] hover:bg-[#00E5FF]/90 text-stone-950 shadow-lg shadow-cyan-500/10 cursor-pointer transition-all hover:-translate-y-0.5 active:translate-y-0"
                          >
                            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                            Postuler pour ce rôle
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
