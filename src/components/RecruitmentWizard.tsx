import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Check,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Clock,
  Trash2,
  RefreshCw,
  User,
  Mail,
  Phone,
  BookOpen,
  Award,
  FileText,
  CheckCircle2,
  Lock,
  Heart,
  HelpCircle,
  Layers,
  ThumbsUp,
  Info,
  X,
  ChevronDown
} from 'lucide-react';
import { Application } from '../types';

interface RecruitmentWizardProps {
  onClose: () => void;
  onSubmit: (app: Omit<Application, 'id' | 'createdAt' | 'status'>) => void;
  preselectedRoleId?: string;
}

const DRAFT_KEY = 'lext_recruitment_draft';

const MED_FACULTIES = [
  'Alger — Université des Sciences de la Santé (Ziania)',
  'Blida — Saad Dahlab',
  'Oran — Ahmed Ben Bella',
  'Constantine — Salah Boubnider',
  'Annaba — Badji Mokhtar',
  'Batna — Batna 2',
  'Béjaïa — Abderrahmane Mira',
  'Sétif — Ferhat Abbas',
  'Sidi Bel Abbès — Djillali Liabès',
  'Tlemcen — Abou Bekr Belkaïd',
  'Tizi Ouzou — Mouloud Mammeri',
  'Mostaganem — Abdelhamid Ibn Badis',
  'Ouargla — Kasdi Merbah',
  'Béchar — Tahri Mohamed',
  'Djelfa — Ziane Achour',
  'Laghouat — Amar Telidji',
  'Tiaret — Ibn Khaldoun',
  'Adrar — Ahmed Draïa',
  'Autre'
];

const MODULES_BY_YEAR: Record<number, string[]> = {
  1: [
    '🦴 Anatomie',
    '🐣 Embryologie',
    '🔬 Histologie',
    '🧫 Cytologie',
    '🧬 Physiologie',
    '⚗️ Biochimie',
    '🧲 Biophysique',
    '📊 Biostatistique',
    '🧪 Chimie',
    '📖 SSH (Sciences Humaines et Sociales)'
  ],
  2: [
    '❤️ Unité : Appareil cardio-respiratoire',
    '🍽️ Unité : Appareil digestif',
    '🫘 Unité : Appareil urinaire',
    '🤰 Unité : Système endocrinien et reproduction',
    '🧠 Unité : Système nerveux',
    '🧬 Module : Génétique',
    '🛡️ Module : Immunologie'
  ],
  3: [
    '🩺 UEI1 : Psychologie médicale, sémiologie générale, appareil cardio-vasculaire et respiratoire',
    '🧠 UEI2 : Appareil neurologique, appareil locomoteur et cutané',
    '🤰 UEI3 : Appareil endocrinien, appareil de reproduction et appareil urinaire',
    '🍽️ UEI4 : Appareil digestif et organes hématopoïétiques',
    '💊 Pharmacologie',
    '🛡️ Immunologie',
    '🦠 Parasitologie',
    '🔬 Anatomie pathologique (ACP)',
    '🧫 Microbiologie'
  ],
  4: ['❤️ Cardiologie', '🫁 Pneumologie', '🤒 Maladies Infectieuses', '🍽️ Gastro-Entérologie', '🩸 Hématologie', '🧠 Neurologie'],
  5: ['🤰 Gynécologie', '🦿 Orthopédie', '👶 Pédiatrie', '🫘 Néphrologie', '🍬 Endocrinologie', '💭 Psychiatrie', '🦵 Rhumatologie'],
  6: ['🚑 Urgences UMC', '👁️ Ophtalmologie', '🧴 Dermatologie', '📈 Épidémiologie', '👷 Médecine du Travail', '⚖️ Médecine Légale', '👂 ORL']
};

export default function RecruitmentWizard({ onClose, onSubmit, preselectedRoleId }: RecruitmentWizardProps) {
  // Wizard Steps Layout
  const [currentStep, setCurrentStep] = useState(0);

  // Form State fields
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [university, setUniversity] = useState('');
  const [statusYear, setStatusYear] = useState('');
  const [pathChoice, setPathChoice] = useState<'editorial' | 'community' | 'both'>('editorial');

  // Editorial Path Specifics
  const [edRoles, setEdRoles] = useState<string[]>([]);
  const [edLevels, setEdLevels] = useState<string[]>([]);
  const [edModules, setEdModules] = useState<string[]>([]);
  const [customModuleInput, setCustomModuleInput] = useState('');
  const [collapsedYears, setCollapsedYears] = useState<Record<number, boolean>>({});

  const addCustomModule = () => {
    const trimmed = customModuleInput.trim();
    if (trimmed) {
      if (!edModules.includes(trimmed)) {
        setEdModules([...edModules, trimmed]);
      }
      setCustomModuleInput('');
      clearError('edModules');
    }
  };

  const removeCustomModule = (mod: string) => {
    setEdModules(edModules.filter((x) => x !== mod));
  };

  const getCustomModulesSelected = (): string[] => {
    const visible = getVisibleModules();
    return edModules.filter((mod) => !visible.includes(mod));
  };
  const [edTools, setEdTools] = useState<string[]>([]);
  const [edPortfolio, setEdPortfolio] = useState('');
  const [edHours, setEdHours] = useState('');
  const [edWhy, setEdWhy] = useState('');

  // Community Path Specifics
  const [coCommittee, setCoCommittee] = useState('');
  const [coHours, setCoHours] = useState('');
  const [coWhy, setCoWhy] = useState('');

  // Teammate & Agreement
  const [tmProject, setTmProject] = useState('');
  const [tmLongterm, setTmLongterm] = useState<'Oui' | 'Peut-être' | 'Non' | ''>('');
  const [agreeA1, setAgreeA1] = useState(false);
  const [agreeA2, setAgreeA2] = useState(false);
  const [agreeA3, setAgreeA3] = useState(false);

  // Validation & Draft States
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [draftData, setDraftData] = useState<any>(null);
  const [showRestorePrompt, setShowRestorePrompt] = useState(false);

  // Auto pre-populate roles if they come from open positions page
  useEffect(() => {
    if (preselectedRoleId === 'pos-writer') {
      setPathChoice('editorial');
      if (!edRoles.includes('✍️ Rédacteur de livres')) {
        setEdRoles(['✍️ Rédacteur de livres']);
      }
    } else if (preselectedRoleId === 'pos-illustrator') {
      setPathChoice('editorial');
      if (!edRoles.includes('🎨 Designer de livres')) {
        setEdRoles(['🎨 Designer de livres']);
      }
    } else if (preselectedRoleId === 'pos-designer') {
      setPathChoice('editorial');
      if (!edRoles.includes('🎨 Designer de livres')) {
        setEdRoles(['🎨 Designer de livres']);
      }
    } else if (preselectedRoleId === 'pos-cm') {
      setPathChoice('community');
      setCoCommittee('Marketing & Communication');
    } else if (preselectedRoleId === 'pos-dev') {
      setPathChoice('community');
      setCoCommittee('Technologie');
    }
  }, [preselectedRoleId]);

  // Load candidate progress draft on mount
  useEffect(() => {
    const saved = localStorage.getItem(DRAFT_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.fullname || parsed.email || parsed.whatsapp) {
          setDraftData(parsed);
          setShowRestorePrompt(true);
        }
      } catch (e) {
        console.error('Failed to parse recruitment draft', e);
      }
    }
  }, []);

  // Sync candidate progress draft to localStorage
  useEffect(() => {
    if (submitted || showRestorePrompt) return;

    const stateToSave = {
      fullname,
      email,
      whatsapp,
      university,
      statusYear,
      pathChoice,
      edRoles,
      edLevels,
      edModules,
      edTools,
      edPortfolio,
      edHours,
      edWhy,
      coCommittee,
      coHours,
      coWhy,
      tmProject,
      tmLongterm,
      currentStep,
      updatedAt: new Date().toISOString()
    };

    localStorage.setItem(DRAFT_KEY, JSON.stringify(stateToSave));
  }, [
    fullname, email, whatsapp, university, statusYear, pathChoice,
    edRoles, edLevels, edModules, edTools, edPortfolio, edHours, edWhy,
    coCommittee, coHours, coWhy, tmProject, tmLongterm, currentStep,
    submitted, showRestorePrompt
  ]);

  const handleRestoreDraft = () => {
    if (draftData) {
      setFullname(draftData.fullname || '');
      setEmail(draftData.email || '');
      setWhatsapp(draftData.whatsapp || '');
      setUniversity(draftData.university || '');
      setStatusYear(draftData.statusYear || '');
      setPathChoice(draftData.pathChoice || 'editorial');
      setEdRoles(draftData.edRoles || []);
      setEdLevels(draftData.edLevels || []);
      setEdModules(draftData.edModules || []);
      setEdTools(draftData.edTools || []);
      setEdPortfolio(draftData.edPortfolio || '');
      setEdHours(draftData.edHours || '');
      setEdWhy(draftData.edWhy || '');
      setCoCommittee(draftData.coCommittee || '');
      setCoHours(draftData.coHours || '');
      setCoWhy(draftData.coWhy || '');
      setTmProject(draftData.tmProject || '');
      setTmLongterm(draftData.tmLongterm || '');
      setCurrentStep(draftData.currentStep || 0);
    }
    setShowRestorePrompt(false);
  };

  const handleDiscardDraft = () => {
    localStorage.removeItem(DRAFT_KEY);
    setShowRestorePrompt(false);
  };

  const hasWriter = edRoles.some((r) => r.includes('Rédacteur') || r.includes('Mise à jour'));
  const hasDesigner = edRoles.some((r) => r.includes('Designer'));

  // Steps definition
  const steps = [
    { id: 'welcome', label: 'Bienvenue', icon: Sparkles, desc: 'Introduction' },
    { id: 'about', label: 'Profil', icon: User, desc: 'Identité & Cursus' },
    { id: 'path', label: 'Votre Voie', icon: Layers, desc: 'Choix de parcours' },
    ...(pathChoice === 'editorial' || pathChoice === 'both' ? [{ id: 'editorial', label: 'Équipe Livres', icon: BookOpen, desc: 'Auteur & Design' }] : []),
    ...(pathChoice === 'community' || pathChoice === 'both' ? [{ id: 'community', label: 'Communauté', icon: Award, desc: 'Volontariat' }] : []),
    { id: 'teammate', label: 'En Équipe', icon: FileText, desc: 'Vos Réalisations' },
    { id: 'agreement', label: 'Engagement', icon: Lock, desc: 'Charte finale' },
  ];

  const statusYearToYearNumber = (status: string): number => {
    const map: Record<string, number> = {
      '1ère année': 1,
      '2ème année': 2,
      '3ème année': 3,
      '4ème année': 4,
      '5ème année': 5,
      '6ème année': 6,
      'Interne': 6,
      'Résident': 6,
      'Généraliste / Spécialiste': 6,
      'Internat': 6,
      'Résidanat': 6,
    };
    return map[status] || 0;
  };

  const levelToYear = (level: string): number => {
    const map: Record<string, number> = {
      '1ère année': 1,
      '2ème année': 2,
      '3ème année': 3,
      '4ème année': 4,
      '5ème année': 5,
      '6ème année': 6,
      'Internat': 6,
      'Résidanat': 6,
    };
    return map[level] || 0;
  };

  // Keep edLevels and edModules filtered automatically based on the chosen statusYear
  useEffect(() => {
    const maxYear = statusYearToYearNumber(statusYear);
    if (maxYear > 0) {
      // 1. Filter out levels that are higher than candidate's current year of study
      setEdLevels((prev) => {
        const filtered = prev.filter((lvl) => levelToYear(lvl) <= maxYear);
        // Automatically pre-select their current year if they are within standard undergraduate years
        if (['1ère année', '2ème année', '3ème année', '4ème année', '5ème année', '6ème année'].includes(statusYear)) {
          if (!filtered.includes(statusYear)) {
            return [...filtered, statusYear];
          }
        }
        return filtered;
      });

      // 2. Filter out modules that are higher than candidate's current year of study
      setEdModules((prev) => {
        return prev.filter((mod) => {
          // Find which year list contains this module
          const modYearStr = Object.keys(MODULES_BY_YEAR).find((key) => 
            MODULES_BY_YEAR[Number(key)].includes(mod)
          );
          if (modYearStr) {
            const modYear = Number(modYearStr);
            return modYear <= maxYear;
          }
          return true; // Keep custom added modules
        });
      });
    }
  }, [statusYear]);

  const getVisibleModules = (): string[] => {
    if (edLevels.length === 0) return [];
    const maxYearAllowed = statusYearToYearNumber(statusYear);
    const selectedYears = edLevels.map(levelToYear);
    const allowedYears = maxYearAllowed > 0 
      ? selectedYears.filter(y => y <= maxYearAllowed)
      : selectedYears;

    if (allowedYears.length === 0) return [];
    const maxY = Math.max(...allowedYears);
    const list: string[] = [];
    for (let y = 1; y <= maxY; y++) {
      if (MODULES_BY_YEAR[y]) {
        list.push(...MODULES_BY_YEAR[y]);
      }
    }
    return list;
  };

  const toggleArrayItem = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, item: string) => {
    if (list.includes(item)) {
      setList(list.filter((x) => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  // Step validation before advancing
  const validateStep = (): boolean => {
    const errors: Record<string, string> = {};
    const activeStepId = steps[currentStep].id;

    if (activeStepId === 'about') {
      if (!fullname.trim()) {
        errors.fullname = 'Le nom complet est obligatoire.';
      } else if (fullname.trim().length < 3) {
        errors.fullname = 'Veuillez saisir un nom valide (min. 3 caractères).';
      }

      if (!email.trim()) {
        errors.email = 'L\'adresse email est obligatoire.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = 'Veuillez entrer une adresse email valide.';
      }

      if (!whatsapp.trim()) {
        errors.whatsapp = 'Le numéro WhatsApp est obligatoire.';
      } else {
        // Algerian phone numbers regex: starts with 05, 06, 07, or +213, 00213, or 5, 6, 7.
        const cleanPhone = whatsapp.replace(/[\s.-]/g, '');
        if (!/^(0|\+213|00213)?[567]\d{8}$/.test(cleanPhone)) {
          errors.whatsapp = 'Veuillez entrer un numéro de téléphone algérien valide (ex: 0550123456).';
        }
      }

      if (!university) {
        errors.university = 'Veuillez sélectionner votre faculté.';
      }

      if (!statusYear) {
        errors.statusYear = 'Veuillez sélectionner votre année ou statut actuel.';
      }
    }

    if (activeStepId === 'editorial') {
      if (edRoles.length === 0) {
        errors.edRoles = 'Sélectionnez au moins un rôle de contribution.';
      }
      if (hasWriter) {
        if (edLevels.length === 0) {
          errors.edLevels = 'Veuillez spécifier au moins un niveau d\'étude ciblé.';
        }
        if (edModules.length === 0) {
          errors.edModules = 'Veuillez spécifier au moins un module de prédilection.';
        } else {
          // Validation: Ensure at least one module corresponds to their statusYear
          const candidateYear = statusYearToYearNumber(statusYear);
          const isUndergrad = ['1ère année', '2ème année', '3ème année', '4ème année', '5ème année', '6ème année'].includes(statusYear);
          if (isUndergrad && candidateYear > 0 && MODULES_BY_YEAR[candidateYear]) {
            const correspondingModules = MODULES_BY_YEAR[candidateYear];
            const hasSelectedCorresponding = edModules.some((mod) => correspondingModules.includes(mod));
            if (!hasSelectedCorresponding) {
              errors.edModules = `Veuillez sélectionner au moins un module correspondant à votre année d'études actuelle (${statusYear}).`;
            }
          }
        }
      }
      if (hasDesigner) {
        if (!edPortfolio.trim()) {
          errors.edPortfolio = 'Le lien vers votre portfolio ou travaux est obligatoire.';
        } else if (!/^https?:\/\/.+/i.test(edPortfolio)) {
          errors.edPortfolio = 'Veuillez entrer un lien URL valide (commençant par http:// ou https://).';
        }
      }
      if (!edHours) {
        errors.edHours = 'Veuillez indiquer votre disponibilité.';
      }
      if (!edWhy.trim()) {
        errors.edWhy = 'Vos motivations sont obligatoires.';
      } else if (edWhy.trim().length < 15) {
        errors.edWhy = 'Expliquez vos motivations en quelques phrases complémentaires (min. 15 caractères).';
      }
    }

    if (activeStepId === 'community') {
      if (!coCommittee) {
        errors.coCommittee = 'Veuillez sélectionner un comité.';
      }
      if (!coHours) {
        errors.coHours = 'Veuillez spécifier votre disponibilité.';
      }
      if (!coWhy.trim()) {
        errors.coWhy = 'Vos motivations sont obligatoires.';
      } else if (coWhy.trim().length < 15) {
        errors.coWhy = 'Veuillez étoffer un peu plus votre description (min. 15 caractères).';
      }
    }

    if (activeStepId === 'teammate') {
      if (!tmProject.trim()) {
        errors.tmProject = 'Cette question est obligatoire pour évaluer votre esprit d\'équipe.';
      } else if (tmProject.trim().length < 15) {
        errors.tmProject = 'Veuillez décrire votre projet de façon plus claire (min. 15 caractères).';
      }
      if (!tmLongterm) {
        errors.tmLongterm = 'Veuillez vous prononcer sur l\'engagement de long terme.';
      }
    }

    if (activeStepId === 'agreement') {
      if (!agreeA1 || !agreeA2 || !agreeA3) {
        errors.agreement = 'Vous devez approuver les trois engagements d\'éthique pour postuler.';
      }
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep()) {
      return;
    }

    const activeStepId = steps[currentStep].id;

    if (activeStepId === 'agreement') {
      // Complete form submit
      onSubmit({
        fullname: fullname.trim(),
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        university,
        statusYear,
        pathChoice,
        ...(pathChoice === 'editorial' || pathChoice === 'both'
          ? { edRoles, edLevels, edModules, edTools, edPortfolio, edHours, edWhy }
          : {}),
        ...(pathChoice === 'community' || pathChoice === 'both' ? { coCommittee, coHours, coWhy } : {}),
        tmProject: tmProject.trim(),
        tmLongterm: tmLongterm as 'Oui' | 'Peut-être' | 'Non',
      });
      setSubmitted(true);
      localStorage.removeItem(DRAFT_KEY);
      return;
    }

    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setValidationErrors({});
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  // Safe field-specific error clear
  const clearError = (field: string) => {
    if (validationErrors[field]) {
      setValidationErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const activeStep = steps[currentStep];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-stone-950/80 backdrop-blur-md">
      {/* Tap outside backdrop */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Main wizard wrapper */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 15 }}
        className="relative w-full h-full sm:h-[85vh] sm:max-h-[750px] max-w-4xl bg-[#FCFDFE] dark:bg-[#080F21] sm:rounded-[2rem] shadow-2xl border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col md:flex-row text-left z-10"
      >
        
        {/* Left Side: Modern Stepper Navigation (Desktop Only) */}
        <div className="hidden md:flex md:w-80 shrink-0 bg-[#F1F5F9] dark:bg-[#0B152E] border-r border-slate-200 dark:border-white/5 p-8 flex-col justify-between select-none">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#00E5FF] to-teal-400 flex items-center justify-center shadow-md shadow-[#00E5FF]/20">
                <Sparkles className="w-4 h-4 text-[#050E25]" />
              </div>
              <div>
                <h4 className="font-display font-extrabold text-sm text-slate-950 dark:text-white tracking-tight">
                  L'EXTERNE
                </h4>
                <span className="text-[10px] font-mono text-slate-500 dark:text-[#00E5FF] font-bold uppercase tracking-wider">
                  Recrutement 2026
                </span>
              </div>
            </div>

            {/* Stepper Dots & Labels */}
            <div className="space-y-6 relative pl-3">
              {/* Connecting vertical line */}
              <div className="absolute left-[23px] top-3 bottom-3 w-0.5 bg-slate-300 dark:bg-slate-800" />

              {steps.map((s, idx) => {
                const isCompleted = idx < currentStep;
                const isActive = idx === currentStep;
                const StepIcon = s.icon;

                return (
                  <button
                    key={s.id}
                    disabled={idx > currentStep && !submitted}
                    onClick={() => {
                      if (idx < currentStep) {
                        setCurrentStep(idx);
                        setValidationErrors({});
                      }
                    }}
                    className={`flex items-start gap-4 text-left w-full group relative transition-colors ${
                      idx <= currentStep ? 'cursor-pointer' : 'cursor-not-allowed opacity-45'
                    }`}
                  >
                    {/* Circle Node */}
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center border-2 z-10 transition-all duration-300 shrink-0 ${
                        isCompleted
                          ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/10'
                          : isActive
                          ? 'bg-[#00E5FF] border-[#00E5FF] text-[#050E25] scale-110 shadow-lg shadow-cyan-500/20'
                          : 'bg-[#F1F5F9] dark:bg-[#0B152E] border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 group-hover:border-slate-400 dark:group-hover:border-slate-500'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      ) : (
                        <span className="text-[10px] font-bold font-mono">{idx + 1}</span>
                      )}
                    </div>

                    {/* Meta labels */}
                    <div className="flex flex-col -mt-0.5">
                      <span
                        className={`text-xs font-bold transition-colors ${
                          isActive
                            ? 'text-[#00E5FF]'
                            : isCompleted
                            ? 'text-emerald-500'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {s.label}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                        {s.desc}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Secure & Privacy badge */}
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-200/50 dark:bg-white/2 border border-slate-300/30 dark:border-white/5 text-[10px] text-slate-500 dark:text-slate-400 leading-normal font-medium">
            <Lock className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Données de recrutement sécurisées et confidentielles.</span>
          </div>
        </div>

        {/* Right Side: Step Contents Panel */}
        <div className="flex-grow flex flex-col h-full bg-transparent overflow-hidden">
          
          {/* Mobile Header indicator */}
          <div className="md:hidden bg-slate-100 dark:bg-[#0B152E] border-b border-slate-200 dark:border-white/5 px-6 py-4 shrink-0 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              </div>
              <div>
                <h5 className="font-display font-extrabold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
                  L'EXTERNE RECRUTEMENT
                </h5>
                <span className="text-[9px] font-mono text-slate-500 dark:text-[#00E5FF] font-bold">
                  Étape {submitted ? steps.length : currentStep + 1} / {steps.length} : {activeStep?.label}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-xs font-semibold text-slate-400 hover:text-slate-700 dark:hover:text-stone-100 px-2.5 py-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-white/5 cursor-pointer"
            >
              Fermer
            </button>
          </div>

          {/* Top Progress bar (Highly visible on both mobile & desktop) */}
          <div className="w-full h-1 bg-slate-200 dark:bg-white/5 shrink-0 relative">
            <div
              className="absolute h-full bg-gradient-to-r from-emerald-500 to-[#00E5FF] transition-all duration-500"
              style={{ width: `${submitted ? 100 : ((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>

          {/* Main content viewport */}
          <div className="flex-grow p-6 sm:p-10 overflow-y-auto relative flex flex-col justify-start">
            
            {/* Draft Recovery Overlay Prompt */}
            <AnimatePresence>
              {showRestorePrompt && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="absolute inset-x-6 sm:inset-x-10 top-6 sm:top-10 p-5 rounded-2xl bg-amber-500/10 dark:bg-amber-500/5 border border-amber-500/20 z-20 shadow-xl backdrop-blur-md flex flex-col gap-4 text-left"
                >
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display font-extrabold text-xs text-slate-900 dark:text-white uppercase tracking-wide">
                        CANDIDATURE EN COURS DETECTÉE
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-1">
                        Nous avons retrouvé un brouillon commencé par <strong>{draftData.fullname || 'vous'}</strong>. Souhaitez-vous restaurer vos réponses pour terminer la saisie ?
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 self-end">
                    <button
                      onClick={handleDiscardDraft}
                      className="px-3.5 py-2 rounded-xl text-[11px] font-bold border border-slate-300 dark:border-white/5 hover:bg-red-500/10 text-slate-500 dark:text-slate-300 hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer"
                    >
                      Non, recommencer
                    </button>
                    <button
                      onClick={handleRestoreDraft}
                      className="px-4 py-2 rounded-xl text-[11px] font-bold bg-amber-500 hover:bg-amber-400 text-[#050E25] shadow-md shadow-amber-500/10 transition-transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      Oui, restaurer mon brouillon
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Stepper Body Container with crossfade animation */}
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key={activeStep.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col text-left space-y-6"
                >
                  
                  {/* Step 1: Welcome / Introduction */}
                  {activeStep.id === 'welcome' && (
                    <div className="space-y-4">
                      <span className="inline-flex px-2.5 py-1 rounded-md text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 dark:bg-emerald-500/5 uppercase tracking-widest">
                        Rejoignez L'EXTERNE Édition
                      </span>
                      <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight tracking-tight">
                        Faites partie de la révolution éducative médicale en Algérie.
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        L'EXTERNE est devenue la référence incontournable de l'édition médicale grâce à notre engagement absolu pour la clarté pédagogique et la rigueur visuelle. 
                        Aujourd'hui, nous ouvrons la 2ème campagne de recrutement pour enrichir notre équipe nationale d'auteurs cliniques, de designers graphiques et de passionnés de communauté.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0E1B38]/40 border border-slate-200/50 dark:border-white/5 flex flex-col gap-1.5">
                          <span className="text-[#00E5FF] font-bold text-lg font-display">7–10 m</span>
                          <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-400 tracking-wider">
                            Temps de saisie
                          </span>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0E1B38]/40 border border-slate-200/50 dark:border-white/5 flex flex-col gap-1.5">
                          <span className="text-emerald-500 font-bold text-lg font-display">Sauvegarde</span>
                          <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-400 tracking-wider">
                            Auto en arrière-plan
                          </span>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0E1B38]/40 border border-slate-200/50 dark:border-white/5 flex flex-col gap-1.5">
                          <span className="text-purple-500 font-bold text-lg font-display">100% Clarté</span>
                          <span className="text-[10px] font-bold uppercase text-slate-400 dark:text-slate-400 tracking-wider">
                            Évaluation transparente
                          </span>
                        </div>
                      </div>

                      <div className="pt-4 p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-start gap-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                        <span>
                          <strong>Prochaine étape :</strong> Nous allons vous poser des questions clés pour cerner vos points forts académiques ou créatifs. Prenez le temps de soigner vos réponses rédigées.
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Step 2: About / Personal Profil */}
                  {activeStep.id === 'about' && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                          Identité & Cursus Académique
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Présentez-vous brièvement pour nous aider à catégoriser votre dossier.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            Nom Complet <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={fullname}
                            onChange={(e) => {
                              setFullname(e.target.value);
                              clearError('fullname');
                            }}
                            placeholder="Ex: Amine Meziane"
                            className={`px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-[#0E1B38]/40 border ${
                              validationErrors.fullname
                                ? 'border-red-500 focus:border-red-500'
                                : 'border-slate-200 dark:border-white/5 focus:border-[#00E5FF]/40'
                            } text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#00E5FF]/20`}
                          />
                          {validationErrors.fullname && (
                            <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> {validationErrors.fullname}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            Adresse Email <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              clearError('email');
                            }}
                            placeholder="Ex: amine.meziane@gmail.com"
                            className={`px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-[#0E1B38]/40 border ${
                              validationErrors.email
                                ? 'border-red-500 focus:border-red-500'
                                : 'border-slate-200 dark:border-white/5 focus:border-[#00E5FF]/40'
                            } text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#00E5FF]/20`}
                          />
                          {validationErrors.email && (
                            <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> {validationErrors.email}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                          Numéro WhatsApp <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          value={whatsapp}
                          onChange={(e) => {
                            setWhatsapp(e.target.value);
                            clearError('whatsapp');
                          }}
                          placeholder="Ex: 0552489130"
                          className={`px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-[#0E1B38]/40 border ${
                            validationErrors.whatsapp
                              ? 'border-red-500 focus:border-red-500'
                              : 'border-slate-200 dark:border-white/5 focus:border-[#00E5FF]/40'
                          } text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#00E5FF]/20`}
                        />
                        <span className="text-[10px] text-slate-400 dark:text-slate-500">
                          Sert exclusivement à l'envoi des invitations pour les tests d'aptitude.
                        </span>
                        {validationErrors.whatsapp && (
                          <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {validationErrors.whatsapp}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            Faculté de Rattachement <span className="text-red-500">*</span>
                          </label>
                          <select
                            value={university}
                            onChange={(e) => {
                              setUniversity(e.target.value);
                              clearError('university');
                            }}
                            className={`px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-[#0E1B38]/40 border ${
                              validationErrors.university
                                ? 'border-red-500'
                                : 'border-slate-200 dark:border-white/5'
                            } text-slate-900 dark:text-white focus:outline-none`}
                          >
                            <option value="">Sélectionner votre faculté...</option>
                            {MED_FACULTIES.map((fac) => (
                              <option key={fac} value={fac} className="bg-white dark:bg-[#0B152E]">
                                {fac}
                              </option>
                            ))}
                          </select>
                          {validationErrors.university && (
                            <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> {validationErrors.university}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            Année d'étude / Statut Actuel <span className="text-red-500">*</span>
                          </label>
                          <select
                            value={statusYear}
                            onChange={(e) => {
                              setStatusYear(e.target.value);
                              clearError('statusYear');
                            }}
                            className={`px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-[#0E1B38]/40 border ${
                              validationErrors.statusYear
                                ? 'border-red-500'
                                : 'border-slate-200 dark:border-white/5'
                            } text-slate-900 dark:text-white focus:outline-none`}
                          >
                            <option value="">Sélectionner...</option>
                            {['1ère année', '2ème année', '3ème année', '4ème année', '5ème année', '6ème année', 'Interne', 'Résident', 'Généraliste / Spécialiste', 'Autre'].map((st) => (
                              <option key={st} value={st} className="bg-white dark:bg-[#0B152E]">
                                {st}
                              </option>
                            ))}
                          </select>
                          {validationErrors.statusYear && (
                            <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> {validationErrors.statusYear}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Path Choice / Orientation */}
                  {activeStep.id === 'path' && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                          Sélectionnez votre parcours de contribution
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Choisissez la voie qui correspond le mieux à vos talents et compétences actuels.
                        </p>
                      </div>

                      <div className="flex flex-col gap-3">
                        {[
                          {
                            id: 'editorial',
                            title: '✍️ Équipe Éditoriale & Livres Cliniques',
                            desc: 'Idéal pour les étudiants/médecins excellant en pédagogie clinique : rédaction de cours, rédaction de QCM d\'entraînements, relecture scientifique, ou design/mise en page vectorielle sous InDesign.',
                          },
                          {
                            id: 'community',
                            title: '🤝 Comité Communauté & Volontariat',
                            desc: 'Idéal pour les profils créatifs et dynamiques : animation de nos réseaux sociaux (Instagram, Facebook), design Canva, développement web/tech (React), marketing de marque ou partenariats.',
                          },
                          {
                            id: 'both',
                            title: '🌟 Profil Hybride (Les deux voies)',
                            desc: 'Pour les esprits polyvalents souhaitant rédiger du contenu médical d\'excellence tout en s\'investissant dans l\'organisation opérationnelle de L\'EXTERNE.',
                          },
                        ].map((item) => (
                          <label
                            key={item.id}
                            className={`p-4 rounded-2xl border flex gap-4 cursor-pointer select-none transition-all ${
                              pathChoice === item.id
                                ? 'border-emerald-500 bg-emerald-500/5 dark:bg-emerald-500/2'
                                : 'border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-[#0E1B38]/20 hover:border-slate-300 dark:hover:border-white/10'
                            }`}
                          >
                            <input
                              type="radio"
                              name="pathChoice"
                              checked={pathChoice === item.id}
                              onChange={() => {
                                setPathChoice(item.id as any);
                                setValidationErrors({});
                              }}
                              className="mt-1 accent-emerald-500 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-xs font-extrabold text-slate-950 dark:text-white">
                                {item.title}
                              </span>
                              <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                                {item.desc}
                              </span>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 4: Editorial Specifics (Auteurs / Designers) */}
                  {activeStep.id === 'editorial' && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                          Détails du profil d'Édition Clinique
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Précisez vos préférences pour optimiser votre attribution sur nos collections en cours de rédaction.
                        </p>
                      </div>

                      {/* Roles selection */}
                      <div className="flex flex-col gap-2">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                          Quels rôles souhaitez-vous endosser ? (Plusieurs choix possibles) <span className="text-red-500">*</span>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {[
                            '✍️ Rédacteur de livres',
                            '📝 Rédacteur de QCM',
                            '🔄 Mise à jour des livres',
                            '🎨 Designer de livres'
                          ].map((role) => {
                            const active = edRoles.includes(role);
                            return (
                              <button
                                key={role}
                                type="button"
                                onClick={() => {
                                  toggleArrayItem(edRoles, setEdRoles, role);
                                  clearError('edRoles');
                                }}
                                className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                  active
                                    ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/10'
                                    : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/10'
                                }`}
                              >
                                {role}
                              </button>
                            );
                          })}
                        </div>
                        {validationErrors.edRoles && (
                          <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {validationErrors.edRoles}
                          </span>
                        )}
                      </div>

                      {/* Study level & Modules (Only for Writers/Editors) */}
                      {hasWriter && (
                        <div className="space-y-4 pt-1">
                          <div className="flex flex-col gap-2">
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                              Niveaux d'études ciblés pour vos contributions <span className="text-red-500">*</span>
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {['1ère année', '2ème année', '3ème année', '4ème année', '5ème année', '6ème année', 'Internat', 'Résidanat']
                                .filter((lvl) => {
                                  const maxYear = statusYearToYearNumber(statusYear);
                                  if (maxYear === 0) return true; // Show all if 'Autre'
                                  return levelToYear(lvl) <= maxYear;
                                })
                                .map((lvl) => {
                                  const active = edLevels.includes(lvl);
                                  return (
                                    <button
                                      key={lvl}
                                      type="button"
                                      onClick={() => {
                                        toggleArrayItem(edLevels, setEdLevels, lvl);
                                        clearError('edLevels');
                                      }}
                                      className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                        active
                                          ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/10'
                                          : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/10'
                                      }`}
                                    >
                                      {lvl}
                                    </button>
                                  );
                                })}
                            </div>
                            {validationErrors.edLevels && (
                              <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" /> {validationErrors.edLevels}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-col gap-2">
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                              Modules de prédilection <span className="text-red-500">*</span>
                            </span>
                            {edLevels.length === 0 ? (
                              <p className="text-[11px] text-slate-400 dark:text-slate-500 italic">
                                Sélectionnez d'abord au moins un niveau d'études ci-dessus pour faire apparaître les modules correspondants.
                              </p>
                            ) : (
                              <div className="space-y-3">
                                <div className="flex flex-col gap-2.5">
                                  {(() => {
                                    const getVisibleYears = (): number[] => {
                                      if (edLevels.length === 0) return [];
                                      const maxYearAllowed = statusYearToYearNumber(statusYear);
                                      const selectedYears = edLevels.map(levelToYear);
                                      const allowedYears = maxYearAllowed > 0 
                                        ? selectedYears.filter(y => y <= maxYearAllowed)
                                        : selectedYears;

                                      if (allowedYears.length === 0) return [];
                                      const maxY = Math.max(...allowedYears);
                                      const years: number[] = [];
                                      for (let y = 1; y <= maxY; y++) {
                                        if (MODULES_BY_YEAR[y] && MODULES_BY_YEAR[y].length > 0) {
                                          years.push(y);
                                        }
                                      }
                                      return years;
                                    };

                                    const getYearLabel = (y: number): string => {
                                      const map: Record<number, string> = {
                                        1: '1ère Année',
                                        2: '2ème Année',
                                        3: '3ème Année',
                                        4: '4ème Année',
                                        5: '5ème Année',
                                        6: '6ème Année & Plus',
                                      };
                                      return map[y] || `${y}ème Année`;
                                    };

                                    const getSelectedCountForYear = (y: number): number => {
                                      const yearModules = MODULES_BY_YEAR[y] || [];
                                      return edModules.filter((mod) => yearModules.includes(mod)).length;
                                    };

                                    const getSortedModulesForYear = (y: number): string[] => {
                                      const yearModules = MODULES_BY_YEAR[y] || [];
                                      return [...yearModules].sort((a, b) => a.localeCompare(b, 'fr'));
                                    };

                                    const years = getVisibleYears();

                                    return years.map((y) => {
                                      const isCollapsed = collapsedYears[y];
                                      const sortedModules = getSortedModulesForYear(y);
                                      const selectedCount = getSelectedCountForYear(y);
                                      const label = getYearLabel(y);

                                      return (
                                        <div key={y} className="border border-slate-200/60 dark:border-white/10 rounded-2xl overflow-hidden bg-slate-50/50 dark:bg-black/10">
                                          {/* Header Button */}
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setCollapsedYears(prev => ({
                                                ...prev,
                                                [y]: !prev[y]
                                              }));
                                            }}
                                            className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-100 dark:bg-white/5 hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors text-left cursor-pointer"
                                          >
                                            <div className="flex items-center gap-2">
                                              <span className="font-sans font-bold text-xs text-slate-800 dark:text-slate-200">
                                                📚 {label}
                                              </span>
                                              {selectedCount > 0 && (
                                                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/10 animate-pulse">
                                                  {selectedCount} sélectionné{selectedCount > 1 ? 's' : ''}
                                                </span>
                                              )}
                                            </div>
                                            <ChevronDown className={`w-3.5 h-3.5 text-slate-400 dark:text-slate-500 transition-transform duration-200 ${isCollapsed ? '-rotate-90' : ''}`} />
                                          </button>

                                          {/* Modules List Grid */}
                                          <AnimatePresence initial={false}>
                                            {!isCollapsed && (
                                              <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="overflow-hidden"
                                              >
                                                <div className="flex flex-wrap gap-1.5 p-3 bg-white dark:bg-[#060F2B]/40 border-t border-slate-200/50 dark:border-white/5 max-h-[140px] overflow-y-auto no-scrollbar">
                                                  {sortedModules.map((mod) => {
                                                    const active = edModules.includes(mod);
                                                    return (
                                                      <button
                                                        key={mod}
                                                        type="button"
                                                        onClick={() => {
                                                          toggleArrayItem(edModules, setEdModules, mod);
                                                          clearError('edModules');
                                                        }}
                                                        className={`px-2.5 py-1.5 rounded-lg text-[10px] font-semibold border transition-all cursor-pointer ${
                                                          active
                                                            ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/10'
                                                            : 'bg-slate-100 dark:bg-white/5 border-slate-200/80 dark:border-white/5 text-slate-700 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10'
                                                        }`}
                                                      >
                                                        {mod}
                                                      </button>
                                                    );
                                                  })}
                                                </div>
                                              </motion.div>
                                            )}
                                          </AnimatePresence>
                                        </div>
                                      );
                                    });
                                  })()}
                                </div>

                                {/* Custom/Other modules entry section */}
                                <div className="p-3.5 rounded-2xl border border-dashed border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/2 flex flex-col gap-2">
                                  <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                                    <span>➕ Ajouter d'autres modules (non listés ci-dessus)</span>
                                  </label>
                                  <div className="flex gap-2">
                                    <input
                                      type="text"
                                      value={customModuleInput}
                                      onChange={(e) => setCustomModuleInput(e.target.value)}
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                          e.preventDefault();
                                          addCustomModule();
                                        }
                                      }}
                                      placeholder="Saisissez un module (ex: Pharmacologie clinique) et cliquez sur Ajouter..."
                                      className="flex-grow px-3 py-2 text-xs rounded-xl bg-white dark:bg-[#0E1B38]/60 border border-slate-200 dark:border-white/5 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#00E5FF]/20"
                                    />
                                    <button
                                      type="button"
                                      onClick={addCustomModule}
                                      className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md shadow-emerald-500/10 hover:-translate-y-0.5 cursor-pointer"
                                    >
                                      Ajouter
                                    </button>
                                  </div>

                                  {/* User-added custom modules display tags */}
                                  {getCustomModulesSelected().length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 mt-1 pt-2 border-t border-slate-200/50 dark:border-white/5">
                                      {getCustomModulesSelected().map((cMod) => (
                                        <span
                                          key={cMod}
                                          className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                                        >
                                          {cMod}
                                          <button
                                            type="button"
                                            onClick={() => removeCustomModule(cMod)}
                                            className="p-0.5 rounded-full hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer"
                                          >
                                            <X className="w-3 h-3" />
                                          </button>
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                            {validationErrors.edModules && (
                              <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" /> {validationErrors.edModules}
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Design specific tools & portfolio link (Only if Designer) */}
                      {hasDesigner && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                          <div className="flex flex-col gap-1.5">
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                              Outils logiciels maîtrisés
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {['Adobe InDesign', 'Adobe Illustrator', 'Figma', 'Photoshop', 'Canva'].map((tool) => {
                                const active = edTools.includes(tool);
                                return (
                                  <button
                                    key={tool}
                                    type="button"
                                    onClick={() => toggleArrayItem(edTools, setEdTools, tool)}
                                    className={`px-2.5 py-1.5 rounded-lg text-[10px] font-semibold border transition-all cursor-pointer ${
                                      active
                                        ? 'bg-[#00E5FF] border-[#00E5FF] text-[#050E25]'
                                        : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/10'
                                    }`}
                                  >
                                    {tool}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="flex flex-col gap-1.5 text-left">
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                              Lien Portfolio / Réalisations <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="url"
                              value={edPortfolio}
                              onChange={(e) => {
                                setEdPortfolio(e.target.value);
                                clearError('edPortfolio');
                              }}
                              placeholder="Ex: behance.net/monprofil"
                              className={`px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-[#0E1B38]/40 border ${
                                validationErrors.edPortfolio ? 'border-red-500' : 'border-slate-200 dark:border-white/5'
                              } text-slate-900 dark:text-white focus:outline-none`}
                            />
                            {validationErrors.edPortfolio && (
                              <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" /> {validationErrors.edPortfolio}
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Availability & Motivational pitch */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 items-end">
                        <div className="flex flex-col gap-1.5 sm:col-span-1">
                          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            Volume Horaire Hebdomadaire <span className="text-red-500">*</span>
                          </span>
                          <div className="flex gap-1.5">
                            {['2–4h', '5–8h', '8–12h', '12h+'].map((h) => {
                              const active = edHours === h;
                              return (
                                <button
                                  key={h}
                                  type="button"
                                  onClick={() => {
                                    setEdHours(h);
                                    clearError('edHours');
                                  }}
                                  className={`flex-grow py-2 rounded-lg text-[10px] font-mono font-bold border transition-all cursor-pointer ${
                                    active
                                      ? 'bg-emerald-500 border-emerald-500 text-white'
                                      : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/10'
                                  }`}
                                >
                                  {h}
                                </button>
                              );
                            })}
                          </div>
                          {validationErrors.edHours && (
                            <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> {validationErrors.edHours}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5 sm:col-span-2">
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            Pourquoi rejoindre l'équipe d'édition L'EXTERNE ? <span className="text-red-500">*</span>
                          </label>
                          <textarea
                            value={edWhy}
                            onChange={(e) => {
                              setEdWhy(e.target.value);
                              clearError('edWhy');
                            }}
                            placeholder="Vos motivations, votre vision pédagogique..."
                            className={`px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-[#0E1B38]/40 border ${
                              validationErrors.edWhy ? 'border-red-500' : 'border-slate-200 dark:border-white/5'
                            } text-slate-900 dark:text-white h-11 min-h-[44px] focus:outline-none resize-y leading-tight`}
                          />
                          {validationErrors.edWhy && (
                            <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> {validationErrors.edWhy}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 5: Community Specifics (Marketing, Tech, events) */}
                  {activeStep.id === 'community' && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                          Parcours de Volontariat Communautaire
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Aidez-nous à accroître l'impact social et digital de nos publications à l'échelle nationale.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            Comité Souhaité <span className="text-red-500">*</span>
                          </label>
                          <select
                            value={coCommittee}
                            onChange={(e) => {
                              setCoCommittee(e.target.value);
                              clearError('coCommittee');
                            }}
                            className={`px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-[#0E1B38]/40 border ${
                              validationErrors.coCommittee ? 'border-red-500' : 'border-slate-200 dark:border-white/5'
                            } text-slate-900 dark:text-white focus:outline-none`}
                          >
                            <option value="">Sélectionner un comité...</option>
                            {[
                              'Marketing & Communication (Réseaux Sociaux)',
                              'Design & Création (Affiches, Canva)',
                              'Technologie (Développement de plateformes)',
                              'Ressources Humaines (Gestion des équipes)',
                              'Événements & Partenariats (Facultés de médecine)',
                              'Opérations & Logistique de distribution',
                              'Support éditorial (Correction d\'épreuves)',
                            ].map((com) => (
                              <option key={com} value={com} className="bg-white dark:bg-[#0B152E]">
                                {com}
                              </option>
                            ))}
                          </select>
                          {validationErrors.coCommittee && (
                            <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> {validationErrors.coCommittee}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            Disponibilité hebdomadaire de bénévolat <span className="text-red-500">*</span>
                          </span>
                          <div className="flex gap-1.5">
                            {['2–4h', '5–8h', '8–12h', '12h+'].map((h) => {
                              const active = coHours === h;
                              return (
                                <button
                                  key={h}
                                  type="button"
                                  onClick={() => {
                                    setCoHours(h);
                                    clearError('coHours');
                                  }}
                                  className={`flex-grow py-2.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                                    active
                                      ? 'bg-emerald-500 border-emerald-500 text-white'
                                      : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/10'
                                  }`}
                                >
                                  {h}
                                </button>
                              );
                            })}
                          </div>
                          {validationErrors.coHours && (
                            <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> {validationErrors.coHours}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                          Quelles compétences ou expériences souhaitez-vous mettre en valeur ? <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          value={coWhy}
                          onChange={(e) => {
                            setCoWhy(e.target.value);
                            clearError('coWhy');
                          }}
                          placeholder="Ex: j'ai animé la page de notre club scientifique, j'ai géré l'accueil de séminaires, j'adore programmer en React..."
                          className={`px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-[#0E1B38]/40 border ${
                            validationErrors.coWhy ? 'border-red-500' : 'border-slate-200 dark:border-white/5'
                          } text-slate-900 dark:text-white h-24 focus:outline-none resize-y leading-relaxed`}
                        />
                        {validationErrors.coWhy && (
                          <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {validationErrors.coWhy}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Step 6: Teammate Experience (Project Showcase) */}
                  {activeStep.id === 'teammate' && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                          Expérience & Collaboration
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          L'EXTERNE est un projet collectif. Nous recherchons des personnes engagées et fiables.
                        </p>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                          Racontez-nous un projet ou une réalisation dont vous êtes fier(e) <span className="text-red-500">*</span>
                        </label>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 -mt-1 leading-normal">
                          (Ex: rédaction d'un résumé de cours partagé à votre promo, organisation d'une campagne de sensibilisation, etc. Précisez votre rôle précis).
                        </span>
                        <textarea
                          value={tmProject}
                          onChange={(e) => {
                            setTmProject(e.target.value);
                            clearError('tmProject');
                          }}
                          placeholder="Décrivez brièvement le contexte, vos actions et l'issue du projet..."
                          className={`px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-[#0E1B38]/40 border ${
                            validationErrors.tmProject ? 'border-red-500' : 'border-slate-200 dark:border-white/5'
                          } text-slate-900 dark:text-white h-28 focus:outline-none resize-y leading-relaxed`}
                        />
                        {validationErrors.tmProject && (
                          <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {validationErrors.tmProject}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                          Êtes-vous ouvert(e) à un engagement à long terme au sein de la structure ? <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={tmLongterm}
                          onChange={(e) => {
                            setTmLongterm(e.target.value as any);
                            clearError('tmLongterm');
                          }}
                          className={`px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-[#0E1B38]/40 border ${
                            validationErrors.tmLongterm ? 'border-red-500' : 'border-slate-200 dark:border-white/5'
                          } text-slate-900 dark:text-white focus:outline-none`}
                        >
                          <option value="">Sélectionner...</option>
                          <option value="Oui">Oui, je souhaite m'investir sur plusieurs semestres / années</option>
                          <option value="Peut-être">Peut-être, selon ma charge de travail d'externe / d'interne</option>
                          <option value="Non">Non, je recherche plutôt une mission ponctuelle à court terme</option>
                        </select>
                        {validationErrors.tmLongterm && (
                          <span className="text-[10px] font-semibold text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {validationErrors.tmLongterm}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Step 7: Agreement / Ethical Honor Code */}
                  {activeStep.id === 'agreement' && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                          Charte d'Engagement & d'Éthique
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Veuillez lire et approuver les règles fondamentales régissant la collaboration avec L'EXTERNE.
                        </p>
                      </div>

                      <div className="flex flex-col gap-3">
                        {[
                          {
                            id: 'a1',
                            text: 'Je certifie sur l\'honneur que toutes les informations fournies dans ce formulaire sont sincères et le reflet de mon parcours académique ou créatif.',
                            checked: agreeA1,
                            onChange: setAgreeA1,
                          },
                          {
                            id: 'a2',
                            text: 'Je comprends que L\'EXTERNE applique une politique de tolérance zéro concernant le plagiat ou l\'utilisation inappropriée d\'outils d\'IA sans validation clinique rigoureuse.',
                            checked: agreeA2,
                            onChange: setAgreeA2,
                          },
                          {
                            id: 'a3',
                            text: 'Je m\'engage à communiquer de manière constructive, collaborative, courtoise et bienveillante avec les autres membres de l\'équipe éditoriale nationale.',
                            checked: agreeA3,
                            onChange: setAgreeA3,
                          },
                        ].map((item) => (
                          <label
                            key={item.id}
                            className={`p-4 rounded-xl border flex gap-3.5 items-start cursor-pointer select-none transition-all ${
                              item.checked
                                ? 'border-emerald-500 bg-emerald-500/5 dark:bg-emerald-500/2'
                                : 'border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-[#0E1B38]/20 hover:border-slate-300 dark:hover:border-white/10'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={item.checked}
                              onChange={(e) => {
                                item.onChange(e.target.checked);
                                clearError('agreement');
                              }}
                              className="mt-1 accent-emerald-500 shrink-0"
                            />
                            <span className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                              {item.text}
                            </span>
                          </label>
                        ))}
                      </div>

                      {validationErrors.agreement && (
                        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-semibold flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{validationErrors.agreement}</span>
                        </div>
                      )}
                    </div>
                  )}

                </motion.div>
              ) : (
                
                // Final Success / Confirmation screen
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-8 text-center space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 dark:bg-emerald-500/5 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                    <CheckCircle2 className="w-10 h-10 stroke-[2]" />
                  </div>
                  
                  <div className="space-y-2 max-w-md">
                    <h3 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">
                      Candidature enregistrée !
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-[#00E5FF] font-mono uppercase tracking-wider">
                      Dossier de {fullname}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
                      Merci pour votre candidature et pour l'intérêt que vous portez au projet éducatif L'EXTERNE. Votre dossier a été injecté de manière sécurisée dans notre base de données.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/15 max-w-md text-left text-xs leading-relaxed text-slate-600 dark:text-slate-300 space-y-2">
                    <span className="font-bold text-emerald-500 block">Et maintenant, quelles sont les étapes ?</span>
                    <ul className="space-y-1.5 list-disc pl-4 text-[11px]">
                      <li><strong>Revue administrative (2 à 3 jours) :</strong> Vérification de votre statut d'externe ou d'interne.</li>
                      <li><strong>Test d'aptitude en ligne (sous 5 jours) :</strong> Vous recevrez un lien d'évaluation par WhatsApp pour tester votre esprit de synthèse clinique ou de conception graphique.</li>
                      <li><strong>Entretien de motivation (visioconférence) :</strong> Pour sceller les modalités d'intégration à l'équipe nationale.</li>
                    </ul>
                  </div>

                  <button
                    onClick={onClose}
                    className="px-6 py-3 rounded-xl text-xs font-bold bg-slate-950 dark:bg-white text-white dark:text-[#050E25] hover:opacity-90 transition-transform active:translate-y-0 hover:-translate-y-0.5 shadow-md shadow-slate-950/20 cursor-pointer"
                  >
                    Fermer le formulaire
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action buttons footer drawer */}
          {!submitted && (
            <div className="px-6 sm:px-10 py-5 border-t border-slate-200 dark:border-white/5 flex items-center justify-between bg-slate-50/50 dark:bg-[#0B152E]/30 shrink-0">
              
              {currentStep > 0 ? (
                <button
                  onClick={handleBack}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-300 dark:border-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Retour
                </button>
              ) : (
                <div /> // spacing layout guard
              )}

              <button
                onClick={handleNext}
                className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/10 hover:opacity-95 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                {activeStep.id === 'agreement' ? 'Soumettre ma candidature' : 'Continuer'}
                {activeStep.id !== 'agreement' && <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          )}

        </div>

      </motion.div>
    </div>
  );
}
