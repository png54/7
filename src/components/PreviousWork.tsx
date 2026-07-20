import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  X,
  Eye,
  Star,
  Users,
  Award,
  Compass,
  CheckCircle2,
  AlertTriangle,
  Stethoscope,
  ArrowRight,
  Sparkles,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BOOKS, PREVIEW_CONTENTS } from '../data/books';
import { Book } from '../types';

// Interactive QCM questions database for L'EXTERNE preview
const MOCK_QCM_BY_BOOK: Record<string, {
  question: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}> = {
  'anatomy-1': {
    question: 'Quel est le siège de fracture électif le plus fréquent de la clavicule ?',
    options: [
      'Union du tiers interne et du tiers moyen',
      'Union du tiers moyen et du tiers externe (point de faiblesse où l\'os change de courbure)',
      'Extrémité acromiale externe directement en contact avec l\'acromion',
      'Extrémité sternale en regard du premier cartilage costal'
    ],
    correctIdx: 1,
    explanation: 'La fracture de clavicule est l\'une des plus courantes. Elle survient dans environ 80% des cas à l\'union du tiers moyen et du tiers externe, car c\'est la zone de transition entre les deux courbures de l\'os.'
  },
  'immunology-3': {
    question: 'Quelle est l\'anomalie embryonnaire principale à l\'origine du syndrome de DiGeorge ?',
    options: [
      'Défaut de développement des 1ère et 2ème poches pharyngiennes',
      'Aplasie médullaire globale avec atteinte de la lignée lymphocytaire B',
      'Défaut de développement des 3ème et 4ème poches pharyngiennes entraînant une aplasie thymique',
      'Mutations du gène RAG-1 et RAG-2 inhibant la recombinaison V(D)J'
    ],
    correctIdx: 2,
    explanation: 'Le syndrome de DiGeorge (microdélétion 22q11.2) se caractérise par une dysgénésie des 3ème et 4ème poches pharyngiennes embryonnaires, ce qui empêche le développement normal du thymus (immunodéficience T) et des parathyroïdes (hypocalcémie).'
  },
  'cardio-4': {
    question: 'Sur un tracé ECG aux urgences, quels sont les critères pathognomoniques du syndrome de Wolff-Parkinson-White (WPW) ?',
    options: [
      'Espace PR allongé supérieur à 200 ms associé à un bloc de branche gauche',
      'Espace PR court inférieur à 120 ms associé à une onde Delta d\'empâtement du QRS',
      'Segment ST sous-décalé en cuvette (cupule digitalique) dans toutes les dérivations',
      'Prolongement anormal de l\'intervalle QT supérieur à 480 ms avec ondes U inversées'
    ],
    correctIdx: 1,
    explanation: 'Le WPW est lié à un faisceau accessoire (faisceau de Kent) contournant le nœud AV. Cela provoque une pré-excitation ventriculaire visible par un PR court (<120ms) et l\'onde Delta caractéristique en pente douce au début du QRS.'
  },
  'pediatrics-5': {
    question: 'Selon la sémiologie pédiatrique en Algérie, quel paramètre clé définit l\'évaluation du développement psychomoteur global chez le nourrisson ?',
    options: [
      'Uniquement l\'acquisition de la marche et du langage verbal avant 18 mois',
      'L\'analyse simultanée des 4 secteurs : motricité globale, motricité fine, langage/communication et sociabilité',
      'Le poids et la taille comparés systématiquement aux courbes de référence de l\'OMS',
      'Le périmètre crânien et la fermeture de la fontanelle antérieure'
    ],
    correctIdx: 1,
    explanation: 'L\'évaluation du développement psychomoteur du nourrisson repose toujours sur quatre piliers fondamentaux interdépendants : la motricité globale (posture, équilibre), la motricité fine (préhension), le langage/communication, et la sociabilité (relationnel/jeux).'
  },
  'umc-6': {
    question: 'En cas de choc anaphylactique chez l\'adulte, quelle est la dose et la voie d\'administration préconisée en première intention pour l\'Adrénaline ?',
    options: [
      '1.0 mg par voie Intraveineuse directe (IVD) rapide',
      '0.5 mg par voie Intramusculaire (IM) (dilution 1/1000, soit 0.5 mL) répétée après 5-15 min si réfractaire',
      '2.0 mg par nébulisation d\'aérosols associés à des corticoïdes',
      '0.5 mg par voie Sous-cutanée (SC) stricte au niveau du deltoïde'
    ],
    correctIdx: 1,
    explanation: 'L\'adrénaline par voie intramusculaire (face antéro-latérale de la cuisse) est le pilier absolu du traitement du choc anaphylactique (0.5 mg chez l\'adulte). La voie IV est réservée aux spécialistes en réanimation sous scope en raison du risque de troubles du rythme.'
  }
};

// Interactive Clinical Cases database for L'EXTERNE preview
const MOCK_CAS_CLINIQUE_BY_BOOK: Record<string, {
  title: string;
  history: string;
  vitals: string;
  challenge: string;
  options: string[];
  correctIdx: number;
  revealText: string;
}> = {
  'anatomy-1': {
    title: 'Cas Clinique : Traumatisme Scapulaire au Service des Urgences',
    history: 'Un externe de garde reçoit un jeune homme de 22 ans victime d\'une chute de vélo avec réception directe sur le moignon de l\'épaule droite. Il se présente en position de Dessault (soutenant son bras blessé avec son autre main).',
    vitals: 'Épaule douloureuse, déformation visible à l\'union du tiers moyen et externe de la clavicule droite avec saillie sous-cutanée du fragment interne tiré vers le haut.',
    challenge: 'Quel muscle principal est responsable de la traction supérieure du fragment interne de la clavicule fracturée ?',
    options: [
      'Le muscle Grand Pectoral (Pectoralis Major)',
      'Le muscle Deltoïde (faisceau claviculaire)',
      'Le muscle Sterno-cléido-mastoïdien (SCM)',
      'Le muscle Trapèze supérieur'
    ],
    correctIdx: 2,
    revealText: 'C\'est le muscle Sterno-cléido-mastoïdien (SCM). En raison de son insertion sur le tiers interne de la clavicule, sa contraction tire le fragment interne fracturé vers le haut et l\'arrière, tandis que le fragment externe tombe sous le poids du membre supérieur.'
  },
  'immunology-3': {
    title: 'Cas Clinique : Hypocalcémie Néonatale chez un Nouveau-Né dysmorphique',
    history: 'Un nouveau-né de 3 jours présente des secousses musculaires anormales évoquant des crises convulsives. L\'examen clinique retrouve une dysmorphie faciale discrète (oreilles bas insérées, fente palatine) et un souffle cardiaque systolique.',
    vitals: 'Biologie : Hypocalcémie sévère (1.5 mmol/L) et taux d\'Hormone Parathyroïdienne (PTH) indétectable. L\'échographie cardiaque révèle une tétralogie de Fallot.',
    challenge: 'Quel examen complémentaire d\'imagerie permettrait d\'orienter vers une aplasie d\'origine thymique caractéristique du syndrome suspecté ?',
    options: [
      'Échographie thyroïdienne de haute résolution',
      'Une radiographie du thorax de face à la recherche de l\'absence d\'ombre thymique',
      'Un scanner cérébral à la recherche de calcifications des noyaux gris centraux',
      'Une biopsie ganglionnaire cervicale'
    ],
    correctIdx: 1,
    revealText: 'La radiographie pulmonaire montrant l\'absence d\'index/silhouette thymique (ou ombre thymique) est un élément d\'orientation diagnostique classique et rapide pour le syndrome de DiGeorge, qui s\'associe à une cardiopathie congénitale et à une hypoparathyroïdie (hypocalcémie).'
  },
  'cardio-4': {
    title: 'Cas Clinique : Palpitations Paroxystiques chez une Interne de 26 ans',
    history: 'Une interne en médecine de 26 ans ressent une accélération brutale du rythme cardiaque survenant au repos, accompagnée d\'une légère angoisse et de polyurie.',
    vitals: 'Fréquence Cardiaque : 175 bpm régulière. Tension Artérielle : 110/70 mmHg. L\'ECG montre une tachycardie régulière à QRS fins, sans ondes P visibles de façon nette (ondes P rétrogrades noyées dans le QRS).',
    challenge: 'Quelle est la première manœuvre non pharmacologique recommandée aux urgences pour ralentir ce rythme ?',
    options: [
      'Un coup de poing sternal vigoureux',
      'Les manœuvres vagales (massage du sinus carotidien ou manœuvre de Valsalva)',
      'Une injection rapide de Bêta-bloquants',
      'Un choc électrique externe d\'urgence à 100 Joules'
    ],
    correctIdx: 1,
    revealText: 'Les manœuvres vagales (comme la manœuvre de Valsalva ou le massage carotidien unilatéral) constituent le premier geste thérapeutique de choix en l\'absence de signes de choc. Elles augmentent le tonus vagal et ralentissent la conduction dans le nœud auriculo-ventriculaire, ce qui peut stopper la crise de tachycardie supraventriculaire (Bouveret).'
  },
  'pediatrics-5': {
    title: 'Cas Clinique : Retard Staturo-Pondéral chez un Nourrisson de 14 mois',
    history: 'Une maman consulte pour son fils de 14 mois qu\'elle trouve trop petit pour son âge et fatigué lors des repas depuis l\'introduction des bouillies de blé.',
    vitals: 'Poids : -2.5 Déviations Standards (DS). Taille : -2 DS. Abdomen très distendu contrastant avec une amyotrophie importante des membres supérieurs (fesses en "tablier de sac"). Selles fréquentes, molles, fétides.',
    challenge: 'Quelle pathologie digestive auto-immune, fréquente en Algérie, doit être suspectée en priorité ?',
    options: [
      'La mucoviscidose à expression intestinale dominante',
      'L\'intolérance congénitale au lactose du lait maternel',
      'La maladie cœliaque (entéropathie au gluten)',
      'La sténose hypertrophique du pylore'
    ],
    correctIdx: 2,
    revealText: 'Il s\'agit de la Maladie Cœliaque. L\'apparition du syndrome de malabsorption (retard de croissance, selles fétides, abdomen distendu, fonte musculaire) après l\'introduction du gluten (vers 6 mois) est typique. Le diagnostic repose sur le dosage des anticorps anti-transglutaminase IgA et la biopsie duodénale.'
  },
  'umc-6': {
    title: 'Cas Clinique : Détresse respiratoire brutale après piqûre d\'insecte',
    history: 'Une patiente de 34 ans est amenée aux UMC suite à une piqûre de guêpe survenue il y a 20 minutes. Elle décrit des démangeaisons intenses généralisées, une gêne respiratoire s\'aggravant rapidement et une voix enrouée.',
    vitals: 'Fréquence respiratoire : 28 cycles/min avec sifflements (wheezing) expiratoires. TA : 80/40 mmHg (hypotension). FC : 124 bpm. Présence d\'un érythème généralisé avec plaques d\'urticaire prurigineuses.',
    challenge: 'Quel diagnostic syndromique d\'extrême urgence doit guider votre prise en charge thérapeutique immédiate ?',
    options: [
      'Crise d\'asthme aiguë sévère (état de mal asthmatique)',
      'Choc anaphylactique de grade III (avec défaillance respiratoire et hémodynamique)',
      'Choc cardiogénique sur infarctus aigu du myocarde',
      'Pneumothorax compressif suffocant gauche'
    ],
    correctIdx: 1,
    revealText: 'Le tableau clinique associant une atteinte cutanée diffuse, un bronchospasme sévère (détresse respiratoire) et une hypotension artérielle (défaillance circulatoire) signe un choc anaphylactique (Grade III). L\'injection immédiate d\'Adrénaline par voie IM (0.5 mg) est le traitement salvateur absolu.'
  }
};

export default function PreviousWork() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Tous');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [previewPage, setPreviewPage] = useState(0);

  // Interaction Tabs in detail view
  const [activeTab, setActiveTab] = useState<'extrait' | 'qcm' | 'clinique'>('extrait');

  // Interactive Quiz States
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);

  // Clinical Case States
  const [selectedCaseAnswer, setSelectedCaseAnswer] = useState<number | null>(null);
  const [isCaseSubmitted, setIsCaseSubmitted] = useState(false);

  // Carousel ref & auto scroll
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);

  useEffect(() => {
    if (isCarouselHovered || !carouselRef.current) return;
    const interval = setInterval(() => {
      if (carouselRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          carouselRef.current.scrollBy({ left: 320, behavior: 'smooth' });
        }
      }
    }, 4500);
    return () => clearInterval(interval);
  }, [isCarouselHovered]);

  const categories = [
    'Tous',
    '1ère année',
    '3ème année',
    '4ème année',
    '5ème année',
    '6ème année',
    'Anatomie',
    'Immunologie',
    'Cardiologie',
    'Urgences'
  ];

  const filteredBooks = BOOKS.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedFilter === 'Tous') return matchesSearch;
    const matchesFilter =
      book.year === selectedFilter || book.specialty === selectedFilter;

    return matchesSearch && matchesFilter;
  });

  const handleOpenBook = (book: Book) => {
    setSelectedBook(book);
    setPreviewPage(0);
    setActiveTab('extrait');
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setSelectedCaseAnswer(null);
    setIsCaseSubmitted(false);
  };

  const handleApplyShortcut = (bookId: string) => {
    // We dispatch a custom event that App.tsx can listen to if needed, or trigger wizard click
    const button = document.getElementById('header-apply-btn');
    if (button) {
      button.click();
    }
  };

  const currentPreview = selectedBook && PREVIEW_CONTENTS[selectedBook.previewPages[previewPage]];
  const activeQCM = selectedBook && MOCK_QCM_BY_BOOK[selectedBook.id];
  const activeCase = selectedBook && MOCK_CAS_CLINIQUE_BY_BOOK[selectedBook.id];

  return (
    <section id="previous-work" className="py-24 bg-transparent transition-colors relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest text-[#00E5FF] dark:text-[#00E5FF] bg-[#00E5FF]/10 uppercase">
            BIBLIOTHÈQUE L'EXTERNE
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mt-4 mb-4 tracking-tight">
            Notre Univers de Publications Médicales.
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            L'EXTERNE conçoit des manuels d'excellence pour les facultés algériennes. Explorez en ligne nos extraits, testez nos QCM intégrés et résolvez nos cas cliniques réels pour apprécier notre pédagogie.
          </p>
        </div>

        {/* Highlighted 3D Showcase Carousel */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#00E5FF]" />
              <h3 className="font-display font-extrabold text-lg text-slate-950 dark:text-white">
                Titres Vedettes & Références Académiques
              </h3>
            </div>
            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium hidden sm:inline-block">
              Faites glisser pour faire défiler le carrousel
            </span>
          </div>

          <div
            ref={carouselRef}
            onMouseEnter={() => setIsCarouselHovered(true)}
            onMouseLeave={() => setIsCarouselHovered(false)}
            className="flex gap-6 overflow-x-auto no-scrollbar pb-6 scroll-smooth snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {BOOKS.map((book) => (
              <div
                key={book.id + '-carousel'}
                onClick={() => handleOpenBook(book)}
                className="flex-shrink-0 w-80 snap-start p-6 rounded-[2rem] bg-white dark:bg-[#071026]/40 border border-slate-200 dark:border-white/10 cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* 3D perspective cover container */}
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-5 bg-stone-900 shadow-md [perspective:800px]">
                    <div className="absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/40 to-transparent z-10" />
                    <img
                      src={book.coverUrl}
                      alt={book.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] group-hover:[transform:rotateY(-5deg)]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-white/10" />
                    {book.badge && (
                      <span className="absolute top-3 right-3 px-2 py-1 rounded bg-[#00E5FF] text-stone-950 text-[9px] font-mono font-extrabold uppercase tracking-widest">
                        {book.badge}
                      </span>
                    )}
                  </div>

                  <span className="text-[10px] font-mono text-[#00E5FF] font-bold uppercase tracking-widest block mb-1">
                    {book.specialty} — {book.year}
                  </span>
                  <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-tight mb-2 group-hover:text-[#00E5FF] transition-colors">
                    {book.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-300 line-clamp-2 leading-relaxed mb-4">
                    {book.description}
                  </p>
                </div>

                {/* Footer Micro statistics */}
                <div className="pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[10px] text-slate-400 font-mono font-bold">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    {book.stats?.readers}
                  </span>
                  <span>{book.stats?.pages}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Toolbar & Search Panel */}
        <div className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Categories Chips */}
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-all ${
                  selectedFilter === cat
                    ? 'bg-[#00E5FF] border-[#00E5FF] text-stone-950 shadow-md shadow-[#00E5FF]/20'
                    : 'bg-white/50 dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/10 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input bar */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher un manuel, une spécialité..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#00E5FF]/40 focus:ring-1 focus:ring-[#00E5FF]/10 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Books Shelf Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredBooks.map((book) => (
              <motion.div
                key={book.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => handleOpenBook(book)}
                className="group p-6 rounded-[2rem] bg-white dark:bg-[#071026]/30 border border-slate-200 dark:border-white/10 shadow-md hover:shadow-xl hover:-translate-y-1.5 cursor-pointer transition-all duration-300 flex flex-col justify-between text-left"
              >
                <div>
                  {/* Card 3D book perspective design */}
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-slate-100 dark:bg-stone-900 shadow-sm [perspective:1000px]">
                    <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/40 via-black/10 to-transparent z-10" />
                    <img
                      src={book.coverUrl}
                      alt={book.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-white/10 z-10" />
                    <div className="absolute bottom-4 left-5 right-5 z-20">
                      <span className="text-[9px] font-mono text-[#00E5FF] font-extrabold uppercase tracking-wider block mb-1">
                        {book.specialty}
                      </span>
                      <h4 className="font-display font-bold text-sm text-white leading-tight drop-shadow">
                        {book.title}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 dark:text-slate-500 font-bold uppercase mb-2">
                    <span>{book.year}</span>
                    <span className="text-amber-500 flex items-center gap-0.5">
                      {book.stats?.rating} <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed line-clamp-3 mb-6">
                    {book.description}
                  </p>
                </div>

                {/* Card Specs Footer */}
                <div className="pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <BookOpen className="w-4 h-4 text-slate-400" />
                    {book.stats?.pages}
                  </span>
                  <span className="text-[#00E5FF] group-hover:underline flex items-center gap-0.5 text-xs font-extrabold">
                    Consulter <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty Search results */}
          {filteredBooks.length === 0 && (
            <div className="col-span-full py-20 flex flex-col items-center justify-center text-center">
              <BookOpen className="w-14 h-14 text-slate-300 dark:text-slate-700 mb-4 animate-bounce" />
              <h4 className="font-display font-extrabold text-slate-900 dark:text-slate-200 text-base mb-1">
                Aucun manuel disponible
              </h4>
              <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs">
                Ajustez vos filtres ou effectuez une recherche sur d'autres spécialités.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Immersive & Interactive Publication Showcase Modal Detail */}
      <AnimatePresence>
        {selectedBook && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-stone-950/80 backdrop-blur-md">
            
            {/* Modal Backdrop */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setSelectedBook(null)} />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 15 }}
              className="relative w-full h-full sm:h-[90vh] sm:max-h-[750px] max-w-5xl bg-[#FCFDFE] dark:bg-[#070F21] sm:rounded-[2rem] shadow-2xl border border-slate-200 dark:border-white/10 flex flex-col md:flex-row overflow-hidden z-10 text-left"
            >
              
              {/* Left Column: Cover & Book Specifications */}
              <div className="w-full md:w-[38%] p-6 sm:p-8 bg-slate-50 dark:bg-black/20 border-r border-slate-200 dark:border-white/5 flex flex-col justify-between overflow-y-auto h-[40%] md:h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded bg-emerald-500/10 dark:bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold uppercase tracking-wider">
                      {selectedBook.specialty}
                    </span>
                    <span className="text-xs font-mono text-slate-400 dark:text-slate-500 font-bold">
                      {selectedBook.year}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white leading-snug mb-4">
                    {selectedBook.title}
                  </h3>

                  {/* 3D Realistic Cover render with spine */}
                  <div className="relative aspect-[3/4] w-40 sm:w-44 mx-auto rounded-xl overflow-hidden shadow-xl mb-6 bg-stone-900 border border-slate-200/50 dark:border-white/5 shrink-0 [perspective:1000px] hover:scale-105 transition-transform duration-300">
                    <div className="absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/40 via-black/10 to-transparent z-10" />
                    <img
                      src={selectedBook.coverUrl}
                      alt={selectedBook.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-stone-950/20 to-transparent" />
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed mb-6">
                    {selectedBook.description}
                  </p>

                  {/* Key Stats Cards */}
                  <div className="grid grid-cols-3 gap-2.5 mb-6">
                    <div className="p-2.5 rounded-xl bg-white dark:bg-[#071026]/40 border border-slate-100 dark:border-white/5 text-center">
                      <Users className="w-4 h-4 mx-auto text-[#00E5FF] mb-1" />
                      <span className="block text-[10px] text-slate-400 dark:text-slate-500 font-mono font-semibold">LECTEURS</span>
                      <span className="text-[11px] font-bold text-slate-800 dark:text-white truncate block">{selectedBook.stats?.readers?.split(' ')[0]}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white dark:bg-[#071026]/40 border border-slate-100 dark:border-white/5 text-center">
                      <Star className="w-4 h-4 mx-auto text-amber-500 mb-1 fill-amber-500/20" />
                      <span className="block text-[10px] text-slate-400 dark:text-slate-500 font-mono font-semibold">NOTE</span>
                      <span className="text-[11px] font-bold text-slate-800 dark:text-white block">{selectedBook.stats?.rating}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white dark:bg-[#071026]/40 border border-slate-100 dark:border-white/5 text-center">
                      <BookOpen className="w-4 h-4 mx-auto text-emerald-500 mb-1" />
                      <span className="block text-[10px] text-slate-400 dark:text-slate-500 font-mono font-semibold">PAGES</span>
                      <span className="text-[11px] font-bold text-slate-800 dark:text-white block">{selectedBook.stats?.pages?.split(' ')[0]}</span>
                    </div>
                  </div>

                  {/* Educational Goals */}
                  <div className="space-y-3">
                    <h4 className="font-display font-bold text-xs text-slate-800 dark:text-slate-200 tracking-wider uppercase flex items-center gap-1.5">
                      <Compass className="w-4 h-4 text-emerald-500" /> Objectifs Pédagogiques
                    </h4>
                    <ul className="space-y-2">
                      {selectedBook.objectives.map((obj, idx) => (
                        <li key={idx} className="text-xs text-slate-600 dark:text-slate-300 leading-normal flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Interactive recruitment bridge CTA */}
                <div className="mt-8 pt-4 border-t border-slate-200 dark:border-white/5 hidden md:block">
                  <button
                    onClick={() => {
                      setSelectedBook(null);
                      handleApplyShortcut(selectedBook.id);
                    }}
                    className="w-full py-3 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-white flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/10 hover:opacity-95 transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Zap className="w-4 h-4 animate-bounce" /> Postuler pour rédiger ou designer
                  </button>
                </div>
              </div>

              {/* Right Column: Interactive Secure Preview / Quiz / Clinical Case */}
              <div className="w-full md:w-[62%] p-6 sm:p-8 flex flex-col justify-between h-[60%] md:h-full overflow-hidden bg-white dark:bg-transparent">
                
                {/* Upper row: Watermark title & Close */}
                <div className="flex items-center justify-between mb-4 shrink-0">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#00E5FF] animate-pulse" />
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-[#00E5FF] uppercase tracking-widest">
                      Bac à sable interactif de l'extrait
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedBook(null)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-stone-100 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Middle interactive selector tabs */}
                <div className="flex gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 mb-4 shrink-0 select-none">
                  <button
                    onClick={() => setActiveTab('extrait')}
                    className={`flex-1 py-2 text-center rounded-lg text-xs font-bold cursor-pointer transition-all ${
                      activeTab === 'extrait'
                        ? 'bg-white dark:bg-[#071026] text-slate-900 dark:text-[#00E5FF] shadow'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                    }`}
                  >
                    📖 Lire l'Extrait
                  </button>
                  <button
                    disabled={!activeQCM}
                    onClick={() => setActiveTab('qcm')}
                    className={`flex-1 py-2 text-center rounded-lg text-xs font-bold cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                      activeTab === 'qcm'
                        ? 'bg-white dark:bg-[#071026] text-slate-900 dark:text-[#00E5FF] shadow'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                    }`}
                  >
                    📝 QCM d'Évaluation
                  </button>
                  <button
                    disabled={!activeCase}
                    onClick={() => setActiveTab('clinique')}
                    className={`flex-1 py-2 text-center rounded-lg text-xs font-bold cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                      activeTab === 'clinique'
                        ? 'bg-white dark:bg-[#071026] text-slate-900 dark:text-[#00E5FF] shadow'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                    }`}
                  >
                    🩺 Cas Clinique
                  </button>
                </div>

                {/* Interactive Content Viewer Container */}
                <div className="flex-grow bg-slate-50 dark:bg-[#050C1B]/40 border border-slate-200/50 dark:border-white/5 rounded-2xl overflow-hidden flex flex-col relative select-none">
                  
                  {/* Subtle watermark overlay (anti-leak protection) */}
                  <div className="absolute inset-0 pointer-events-none z-5 flex items-center justify-center opacity-[0.03] dark:opacity-[0.015] rotate-[-22deg] select-none">
                    <span className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 dark:text-white uppercase tracking-widest text-center leading-none">
                      L'EXTERNE EDITIONS<br />APERÇU SECURISÉ
                    </span>
                  </div>

                  {/* Tab 1: Extrait de cours */}
                  {activeTab === 'extrait' && (
                    <div className="flex-grow flex flex-col justify-between h-full overflow-hidden relative z-10">
                      
                      {/* Course Header */}
                      <div className="px-4 py-2 bg-slate-100/50 dark:bg-white/5 border-b border-slate-200/40 dark:border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400 select-none">
                        <span>{currentPreview?.chapter}</span>
                        <span>Page {currentPreview?.pageNumber}</span>
                      </div>

                      {/* Course text contents */}
                      <div className="flex-grow p-6 overflow-y-auto no-scrollbar space-y-4">
                        {currentPreview ? (
                          <div className="space-y-4 text-left">
                            <h4 className="font-display font-extrabold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-white/5 pb-2">
                              {currentPreview.title}
                            </h4>
                            
                            {currentPreview.sections.map((sect, sIdx) => {
                              const isClinical = sect.isClinical;
                              const isKeyPoints = sect.isKeyPoints;

                              return (
                                <div
                                  key={sIdx}
                                  className={`p-4 rounded-xl ${
                                    isClinical
                                      ? 'bg-amber-500/10 border-l-4 border-amber-500 text-slate-900 dark:text-white'
                                      : isKeyPoints
                                      ? 'bg-indigo-500/10 border-l-4 border-indigo-500 text-slate-900 dark:text-white'
                                      : 'bg-white dark:bg-[#071026]/10 border border-slate-100 dark:border-white/2'
                                  }`}
                                >
                                  {sect.heading && (
                                    <h5 className="font-display font-bold text-xs text-slate-800 dark:text-white mb-2 uppercase tracking-wide flex items-center gap-1.5">
                                      {isClinical && <Stethoscope className="w-3.5 h-3.5 text-amber-500" />}
                                      {sect.heading}
                                    </h5>
                                  )}
                                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-1.5">
                                    {sect.text}
                                  </p>
                                  {sect.bulletPoints && (
                                    <ul className="space-y-1.5 pl-3 pt-1">
                                      {sect.bulletPoints.map((bp, bpIdx) => (
                                        <li key={bpIdx} className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed flex items-start gap-2">
                                          <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] mt-1.5 shrink-0" />
                                          <span>{bp}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                            <BookOpen className="w-8 h-8 mb-2 animate-spin" />
                            <span className="text-xs">Chargement du contenu...</span>
                          </div>
                        )}
                      </div>

                      {/* Course Page Controls */}
                      <div className="px-4 py-3 bg-slate-100/50 dark:bg-white/5 border-t border-slate-200/40 dark:border-white/5 flex items-center justify-between text-xs font-semibold">
                        <button
                          disabled={previewPage === 0}
                          onClick={() => setPreviewPage(previewPage - 1)}
                          className="p-1 rounded bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>

                        <span className="font-mono text-[11px] text-slate-400">
                          {previewPage + 1} / {selectedBook.previewPages.length}
                        </span>

                        <button
                          disabled={previewPage === selectedBook.previewPages.length - 1}
                          onClick={() => setPreviewPage(previewPage + 1)}
                          className="p-1 rounded bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Tab 2: QCM d'auto-évaluation */}
                  {activeTab === 'qcm' && activeQCM && (
                    <div className="flex-grow p-6 overflow-y-auto no-scrollbar relative z-10 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-indigo-500">
                          <Award className="w-4 h-4" />
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                            QCM d'entraînements officiels L'EXTERNE
                          </span>
                        </div>

                        <h4 className="font-display font-extrabold text-sm text-slate-900 dark:text-white leading-normal">
                          {activeQCM.question}
                        </h4>

                        <div className="space-y-2.5 pt-2">
                          {activeQCM.options.map((opt, oIdx) => {
                            const isSelected = selectedAnswer === oIdx;
                            const isCorrect = oIdx === activeQCM.correctIdx;
                            let btnStyle = 'border-slate-200 dark:border-white/5 bg-white dark:bg-[#071026]/20 hover:border-slate-300 dark:hover:border-white/10 text-slate-700 dark:text-slate-300';
                            
                            if (isAnswerSubmitted) {
                              if (isCorrect) {
                                btnStyle = 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400';
                              } else if (isSelected) {
                                btnStyle = 'border-red-500 bg-red-500/10 text-red-600 dark:text-red-400';
                              } else {
                                btnStyle = 'border-slate-200 dark:border-white/5 opacity-55 text-slate-500';
                              }
                            } else if (isSelected) {
                              btnStyle = 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400';
                            }

                            return (
                              <button
                                key={oIdx}
                                disabled={isAnswerSubmitted}
                                onClick={() => setSelectedAnswer(oIdx)}
                                className={`w-full p-3.5 text-xs rounded-xl border flex items-start gap-3 text-left transition-all cursor-pointer ${btnStyle}`}
                              >
                                <span className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 font-mono font-bold text-[10px] uppercase">
                                  {String.fromCharCode(65 + oIdx)}
                                </span>
                                <span className="leading-relaxed">{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Quiz validation feedback drawer */}
                      <div className="pt-6 mt-6 border-t border-slate-200 dark:border-white/5">
                        {!isAnswerSubmitted ? (
                          <button
                            disabled={selectedAnswer === null}
                            onClick={() => setIsAnswerSubmitted(true)}
                            className="w-full py-2.5 rounded-xl text-xs font-bold bg-indigo-500 hover:bg-indigo-400 text-white disabled:opacity-40 disabled:cursor-not-allowed shadow-md transition-all cursor-pointer"
                          >
                            Valider ma réponse
                          </button>
                        ) : (
                          <div className="p-4 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-xs leading-relaxed space-y-2">
                            <span className="font-bold flex items-center gap-1.5">
                              {selectedAnswer === activeQCM.correctIdx ? (
                                <>
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                  <span className="text-emerald-600 dark:text-emerald-400">Excellente réponse !</span>
                                </>
                              ) : (
                                <>
                                  <AlertTriangle className="w-4 h-4 text-red-500" />
                                  <span className="text-red-600 dark:text-red-400">Réponse incorrecte</span>
                                </>
                              )}
                            </span>
                            <p className="text-slate-600 dark:text-slate-300">{activeQCM.explanation}</p>
                            <button
                              onClick={() => {
                                setSelectedAnswer(null);
                                setIsAnswerSubmitted(false);
                              }}
                              className="mt-2 text-[10px] font-mono font-bold uppercase text-[#00E5FF] hover:underline cursor-pointer block"
                            >
                              Réessayer le QCM
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Tab 3: Cas Clinique Pratique */}
                  {activeTab === 'clinique' && activeCase && (
                    <div className="flex-grow p-6 overflow-y-auto no-scrollbar relative z-10 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-amber-500">
                          <Stethoscope className="w-4 h-4" />
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                            Résolution de cas clinique immersif
                          </span>
                        </div>

                        <h4 className="font-display font-extrabold text-sm text-slate-900 dark:text-white leading-normal border-b border-slate-200 dark:border-white/5 pb-2">
                          {activeCase.title}
                        </h4>

                        <div className="p-3 rounded-xl bg-slate-100 dark:bg-white/2 border border-slate-200 dark:border-white/5 space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          <p><strong>Anamnèse :</strong> {activeCase.history}</p>
                          <p><strong>Examen & Constantes :</strong> {activeCase.vitals}</p>
                        </div>

                        <div className="space-y-2.5 pt-2">
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                            Défi Diagnostique : {activeCase.challenge}
                          </span>
                          {activeCase.options.map((opt, cIdx) => {
                            const isSelected = selectedCaseAnswer === cIdx;
                            const isCorrect = cIdx === activeCase.correctIdx;
                            let btnStyle = 'border-slate-200 dark:border-white/5 bg-white dark:bg-[#071026]/20 hover:border-slate-300 dark:hover:border-white/10 text-slate-700 dark:text-slate-300';
                            
                            if (isCaseSubmitted) {
                              if (isCorrect) {
                                btnStyle = 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400';
                              } else if (isSelected) {
                                btnStyle = 'border-red-500 bg-red-500/10 text-red-600 dark:text-red-400';
                              } else {
                                btnStyle = 'border-slate-200 dark:border-white/5 opacity-55 text-slate-500';
                              }
                            } else if (isSelected) {
                              btnStyle = 'border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400';
                            }

                            return (
                              <button
                                key={cIdx}
                                disabled={isCaseSubmitted}
                                onClick={() => setSelectedCaseAnswer(cIdx)}
                                className={`w-full p-3 text-[11px] rounded-xl border flex items-start gap-2.5 text-left transition-all cursor-pointer ${btnStyle}`}
                              >
                                <span className="w-4 h-4 rounded-full border flex items-center justify-center shrink-0 font-mono font-bold text-[9px] uppercase">
                                  {cIdx + 1}
                                </span>
                                <span className="leading-relaxed">{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Clinical case validation feedback */}
                      <div className="pt-6 mt-6 border-t border-slate-200 dark:border-white/5">
                        {!isCaseSubmitted ? (
                          <button
                            disabled={selectedCaseAnswer === null}
                            onClick={() => setIsCaseSubmitted(true)}
                            className="w-full py-2.5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-[#050E25] disabled:opacity-40 disabled:cursor-not-allowed shadow-md transition-all cursor-pointer"
                          >
                            Soumettre mon hypothèse clinique
                          </button>
                        ) : (
                          <div className="p-4 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-xs leading-relaxed space-y-2">
                            <span className="font-bold flex items-center gap-1.5">
                              {selectedCaseAnswer === activeCase.correctIdx ? (
                                <>
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                  <span className="text-emerald-600 dark:text-emerald-400">Hypothèse Confirmée !</span>
                                </>
                              ) : (
                                <>
                                  <AlertTriangle className="w-4 h-4 text-red-500" />
                                  <span className="text-red-600 dark:text-red-400">Erreur d'évaluation clinique</span>
                                </>
                              )}
                            </span>
                            <p className="text-slate-600 dark:text-slate-300"><strong>Explications de l'équipe :</strong> {activeCase.revealText}</p>
                            <button
                              onClick={() => {
                                setSelectedCaseAnswer(null);
                                setIsCaseSubmitted(false);
                              }}
                              className="mt-2 text-[10px] font-mono font-bold uppercase text-[#00E5FF] hover:underline cursor-pointer block"
                            >
                              Réinitialiser l'étude de cas
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                </div>

                {/* Mobile View CTA Bridge (only visible when scrolled down on smaller viewports) */}
                <div className="pt-4 border-t border-slate-200 dark:border-white/5 md:hidden shrink-0 mt-4">
                  <button
                    onClick={() => {
                      setSelectedBook(null);
                      handleApplyShortcut(selectedBook.id);
                    }}
                    className="w-full py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-white flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5" /> Postuler pour rejoindre l'équipe
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
