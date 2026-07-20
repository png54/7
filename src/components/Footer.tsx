import React from 'react';
import { BookOpen, Sparkles, Instagram, Facebook, Heart } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onOpenWizard: () => void;
  onOpenDashboard: () => void;
}

export default function Footer({ onOpenWizard, onOpenDashboard }: FooterProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#050E25]/60 backdrop-blur-xl border-t border-white/5 py-16 transition-colors relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Left: Brand copy */}
        <div className="md:col-span-5 flex flex-col items-start text-left">
          <div 
            className="flex items-center gap-2.5 cursor-pointer group mb-5"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <Logo className="w-8 h-8" isDarkBackground={true} />
            <div className="flex flex-col">
              <span className="font-display font-bold text-base tracking-tight text-white group-hover:text-[#00E5FF] transition-colors">
                L'EXTERNE
              </span>
              <span className="text-[9px] font-mono tracking-widest text-[#00E5FF] font-semibold uppercase -mt-1">
                ED-TECH
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed mb-6 max-w-sm">
            Une entreprise algérienne d'éducation médicale engagée à repousser les limites de la transmission du savoir. Nos manuels d'excellence imprimés font déjà référence. Notre avenir s'écrit en ligne.
          </p>
          <div className="flex items-center gap-4 text-slate-400">
            <a
              href="https://instagram.com/lexterne_series"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#00E5FF] transition-colors"
              aria-label="Instagram L'Externe"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#00E5FF] transition-colors"
              aria-label="Facebook L'Externe"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Middle: Links */}
        <div className="md:col-span-4 grid grid-cols-2 gap-8 text-left">
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
              Navigation
            </h4>
            {/* Quick anchors */}
            {[
              { label: 'Qui sommes-nous ?', id: 'who-we-are' },
              { label: 'Nos Publications', id: 'previous-work' },
              { label: 'Notre Impact', id: 'impact' },
              { label: 'Galerie d\'images', id: 'gallery' },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-xs font-semibold text-slate-300 hover:text-[#00E5FF] text-left cursor-pointer transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
              Opportunités
            </h4>
            <button
              onClick={() => scrollToSection('open-positions')}
              className="text-xs font-semibold text-slate-300 hover:text-[#00E5FF] text-left cursor-pointer transition-colors"
            >
              Postes disponibles
            </button>
            <button
              onClick={onOpenWizard}
              className="text-xs font-semibold text-slate-300 hover:text-[#00E5FF] text-left cursor-pointer transition-colors flex items-center gap-1"
            >
              Candidature spontanée <Sparkles className="w-3 h-3 text-[#00E5FF] animate-pulse" />
            </button>
          </div>
        </div>

        {/* Right: Coordinates / Secret Portal */}
        <div className="md:col-span-3 flex flex-col items-start md:items-end text-left md:text-right justify-between">
          <div>
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-4">
              Localisation
            </h4>
            <address className="not-italic text-xs text-slate-300 leading-relaxed">
              L'EXTERNE ED-TECH<br />
              Ziania, Alger<br />
              Algérie (16000)
            </address>
          </div>

          <div className="mt-8 md:mt-0 flex flex-col items-start md:items-end gap-1.5">
            <button
              onClick={onOpenDashboard}
              className="text-[10px] font-mono font-bold text-slate-400 hover:text-white uppercase tracking-widest cursor-pointer flex items-center gap-1.5"
            >
              Espace Administrateur / Recruteur
            </button>
            <span className="text-[10px] text-slate-400 flex items-center gap-1">
              Fait avec <Heart className="w-3 h-3 text-rose-500 fill-rose-500 animate-pulse" /> pour les futurs médecins d'Algérie.
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} L'EXTERNE ÉDITION MÉDICALE. Tous droits réservés.
      </div>
    </footer>
  );
}
