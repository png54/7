import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Users, GraduationCap, UsersRound } from 'lucide-react';

interface CountUpProps {
  end: number;
  suffix?: string;
}

function CountUp({ end, suffix = '' }: CountUpProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    let active = true;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && active) {
          let start = 0;
          const duration = 2000; // 2 seconds
          const stepTime = Math.abs(Math.floor(duration / end));
          const timer = setInterval(() => {
            start += Math.ceil(end / 100);
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, Math.max(stepTime, 20));
          
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [end]);

  return <span ref={elementRef}>{count.toLocaleString()}{suffix}</span>;
}

export default function Impact() {
  const stats = [
    {
      icon: BookOpen,
      end: 12,
      suffix: '+',
      label: 'Livres Publiés',
      description: 'Ouvrages rédigés par notre comité éditorial couvrant les modules fondamentaux et cliniques.',
    },
    {
      icon: Users,
      end: 15000,
      suffix: '+',
      label: 'Étudiants Aidés',
      description: 'Futurs médecins, internes et résidents qui utilisent quotidiennement nos ouvrages en Algérie.',
    },
    {
      icon: GraduationCap,
      end: 45,
      suffix: '+',
      label: 'Sujets Médicaux',
      description: 'De l\'anatomie descriptive de première année aux urgences médico-chirurgicales de sixième année.',
    },
    {
      icon: UsersRound,
      end: 50000,
      suffix: '+',
      label: 'Membres Communauté',
      description: 'Une communauté de passionnés d\'éducation médicale sur nos différents réseaux sociaux.',
    },
  ];

  return (
    <section id="impact" className="py-24 bg-transparent transition-colors relative overflow-hidden">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none text-cyan-500">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#00E5FF] uppercase">
            Notre Impact réel
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-3 mb-4 tracking-tight">
            Des Chiffres qui Racontent notre Engagement.
          </h2>
          <p className="text-slate-300">
            L'EXTERNE n'est plus seulement une idée. C'est un projet concret à impact national, 
            déjà utilisé par des milliers de futurs médecins dans les plus grandes facultés du pays.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-[2rem] liquid-glass-panel border border-white/10 relative overflow-hidden group text-left hover:scale-[1.02] transition-all duration-300"
              >
                {/* Accent line */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#00E5FF] to-emerald-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#00E5FF]" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                    L'E
                  </span>
                </div>

                <div className="font-display font-extrabold text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-emerald-400 tracking-tight mb-2">
                  <CountUp end={s.end} suffix={s.suffix} />
                </div>

                <h3 className="font-display font-bold text-sm text-white mb-2">
                  {s.label}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {s.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
