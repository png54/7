import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, ShieldCheck, Milestone } from 'lucide-react';

export default function WhoWeAre() {
  const values = [
    {
      icon: Target,
      title: 'Notre Mission',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
      description: 'Démocratiser l\'accès au savoir médical de pointe en Algérie. Nous structurons des ressources d\'étude ultra-claires, allégeant la charge cognitive des futurs médecins lors de leurs stages cliniques et de leurs examens.'
    },
    {
      icon: Eye,
      title: 'Notre Vision',
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-500/10',
      description: 'Bâtir le premier écosystème numérique d\'apprentissage médical sécurisé en Algérie. Un espace d\'étude sans distractions, intégrant livres numériques, banque de QCM, flashcards mémos et intelligence artificielle.'
    },
    {
      icon: ShieldCheck,
      title: 'Crédibilité & Rigueur',
      color: 'text-indigo-500',
      bgColor: 'bg-indigo-500/10',
      description: 'Chaque contenu, chaque schéma et chaque corrigé de QCM subit une triple relecture par un comité d\'externes brillants, d\'internes rigoureux et de résidents qualifiés. L\'exactitude scientifique est notre absolu.'
    }
  ];

  const milestones = [
    {
      year: '2023',
      title: 'Genèse de l\'Aventure',
      desc: 'Lancement de notre toute première collection imprimée d\'Anatomie Descriptive à Alger. 1 500 exemplaires vendus en moins d\'un mois, confirmant un réel besoin d\'ouvrages médicaux modernes.'
    },
    {
      year: '2024',
      title: 'Expansion Nationale',
      desc: 'Distribution de la collection clinique à Oran, Constantine, Annaba et Sétif. Plus de 5 000 étudiants nous font confiance pour réussir leur externe.'
    },
    {
      year: '2025',
      title: 'Structuration de l\'Équipe',
      desc: 'Création d\'un pôle de rédacteurs et d\'illustrateurs spécialisés. Lancement des premiers séminaires cliniques physiques d\'interprétation ECG.'
    },
    {
      year: '2026',
      title: 'La Révolution Digitale',
      desc: 'Lancement du pôle technologie et de cette seconde campagne de recrutement nationale pour concevoir notre plateforme d\'apprentissage interactive (e-learning, MCQs, flashcards, IA).'
    }
  ];

  return (
    <section id="who-we-are" className="py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#00E5FF] uppercase">
            Qui Sommes-Nous ?
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-3 mb-4 tracking-tight">
            Redéfinir l'Étude de la Médecine.
          </h2>
          <p className="text-slate-300">
            L'EXTERNE est née de la volonté d'étudiants d'élite fatigués des polycopiés austères.
            Aujourd'hui, nous construisons la future référence de l'enseignement médical.
          </p>
        </div>

        {/* Values Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-[2rem] liquid-glass-panel border border-white/10 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 text-left"
              >
                <div className={`w-12 h-12 rounded-2xl ${v.bgColor} flex items-center justify-center mb-6`}>
                  <Icon className={`w-6 h-6 ${v.color}`} />
                </div>
                <h3 className="font-display font-extrabold text-lg text-white mb-3">
                  {v.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {v.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Timeline of our Journey */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#00E5FF]/10 text-[#00E5FF] border border-white/5">
              <Milestone className="w-3.5 h-3.5" />
              NOTRE FEUILLE DE ROUTE
            </div>
            <h3 className="font-display font-extrabold text-2xl text-white mt-4">
              Notre Trajectoire de Croissance
            </h3>
          </div>

          <div className="relative border-l-2 border-[#00E5FF]/20 pl-6 sm:pl-8 ml-4 sm:ml-8 py-4 flex flex-col gap-12 text-left">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                {/* Timeline node */}
                <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 h-6 rounded-full border-4 border-[#050E25] bg-[#00E5FF] flex items-center justify-center shadow-md">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#050E25]"></div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 sm:gap-6">
                  {/* Year */}
                  <span className="font-display font-extrabold text-xl text-[#00E5FF] tracking-tight leading-none sm:w-20 shrink-0">
                    {m.year}
                  </span>

                  {/* Text Content */}
                  <div className="-mt-1">
                    <h4 className="font-display font-bold text-lg text-white mb-2">
                      {m.title}
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
