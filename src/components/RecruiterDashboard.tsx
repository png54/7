import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Trash, Check, X, AlertCircle, FileText, Download, LockOpen, ArrowLeft, RefreshCw, UserCheck, CheckCircle, Clock, BarChart3, TrendingUp, Users, LayoutGrid, List, Sun, Moon, FileSpreadsheet, LogOut, Loader2 } from 'lucide-react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { initAuth, googleSignIn, logout } from '../lib/googleAuth';
import { exportToGoogleSheets, ExportResult } from '../lib/googleSheets';
import { Application } from '../types';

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

interface RecruiterDashboardProps {
  applications: Application[];
  onUpdateStatus: (id: string, status: Application['status']) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onDeleteApplication: (id: string) => void;
  onSeedMockData: () => void;
  onClose: () => void;
  dark: boolean;
  toggleTheme: () => void;
}

export default function RecruiterDashboard({
  applications,
  onUpdateStatus,
  onUpdateNotes,
  onDeleteApplication,
  onSeedMockData,
  onClose,
  dark,
  toggleTheme,
}: RecruiterDashboardProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('Tous');
  const [pathFilter, setPathFilter] = useState<string>('Tous');
  const [selectedAppId, setSelectedAppId] = useState<string | null>(
    applications.length > 0 ? applications[0].id : null
  );
  const [showStats, setShowStats] = useState(true);
  const [viewMode, setViewMode] = useState<'kanban' | 'split'>('kanban');
  const [draggedOverCol, setDraggedOverCol] = useState<Application['status'] | null>(null);
  
  const [savingStatus, setSavingStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  // Google Sheets Export States
  const [googleUser, setGoogleUser] = useState<any | null>(null);
  const [googleToken, setGoogleToken] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [exportResult, setExportResult] = useState<ExportResult | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [showConfirmExport, setShowConfirmExport] = useState(false);

  // Initialize Google Auth state listener
  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        setGoogleUser(user);
        setGoogleToken(token);
      },
      () => {
        setGoogleUser(null);
        setGoogleToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleGoogleExport = async () => {
    let tokenToUse = googleToken;
    let userToUse = googleUser;

    if (!tokenToUse) {
      try {
        const result = await googleSignIn();
        if (result) {
          tokenToUse = result.accessToken;
          userToUse = result.user;
          setGoogleToken(result.accessToken);
          setGoogleUser(result.user);
        } else {
          return;
        }
      } catch (err: any) {
        console.error('Google Auth Error:', err);
        setExportError("L'authentification avec Google a échoué. Veuillez réessayer.");
        return;
      }
    }

    if (!tokenToUse) return;

    setExporting(true);
    setExportError(null);
    setExportResult(null);

    try {
      const res = await exportToGoogleSheets(tokenToUse, applications);
      setExportResult(res);
    } catch (err: any) {
      console.error('Export Error:', err);
      setExportError(err.message || "Une erreur est survenue lors de l'exportation vers Google Sheets.");
    } finally {
      setExporting(false);
    }
  };

  const handleGoogleLogout = async () => {
    try {
      await logout();
      setGoogleUser(null);
      setGoogleToken(null);
      setExportResult(null);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  // Track state updates to trigger the 'Auto-saved' indicator
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setSavingStatus('saving');
    const timer = setTimeout(() => {
      setSavingStatus('saved');
      const idleTimer = setTimeout(() => {
        setSavingStatus('idle');
      }, 2000);
      return () => clearTimeout(idleTimer);
    }, 600);
    return () => clearTimeout(timer);
  }, [applications]);

  const statusCounts = applications.reduce((acc, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1;
    return acc;
  }, { pending: 0, review: 0, accepted: 0, rejected: 0 } as Record<Application['status'], number>);

  const chartData = [
    { name: 'En attente', value: statusCounts.pending, key: 'pending', color: '#F59E0B' },
    { name: "À l'étude", value: statusCounts.review, key: 'review', color: '#6366F1' },
    { name: 'Accepté', value: statusCounts.accepted, key: 'accepted', color: '#10B981' },
    { name: 'Refusé', value: statusCounts.rejected, key: 'rejected', color: '#EF4444' },
  ];

  const getMailToLink = (app: Application) => {
    let subject = '';
    let body = '';

    const greeting = `Bonjour ${app.fullname},\n\n`;
    const signature = `\n\nCordialement,\nL'équipe de recrutement L'EXTERNE ED-TECH\nZiania, Alger\nhttps://lexterne.com`;

    switch (app.status) {
      case 'pending':
        subject = `Candidature reçue - L'EXTERNE ED-TECH`;
        body = `${greeting}Nous avons bien reçu votre candidature pour rejoindre l'équipe L'EXTERNE en tant que collaborateur (${
          app.pathChoice === 'editorial' ? 'Équipe Livres Médicaux' : app.pathChoice === 'community' ? 'Comité Communauté' : 'Double Contribution'
        }).\n\nVotre dossier est actuellement enregistré dans notre base de données. Nous reviendrons vers vous dès que nous entamerons la phase d'évaluation des profils.${signature}`;
        break;
      case 'review':
        subject = `Mise à jour de votre candidature - L'EXTERNE ED-TECH`;
        body = `${greeting}Nous avons le plaisir de vous informer que votre dossier est actuellement à l'étude par notre équipe de recrutement.\n\nVotre profil a retenu notre attention et nous évaluons en détail vos réponses ainsi que votre parcours (${app.statusYear}, ${app.university}). Nous vous contacterons très prochainement pour un entretien ou une étape d'évaluation complémentaire.${signature}`;
        break;
      case 'accepted':
        subject = `Félicitations ! Votre candidature est acceptée - L'EXTERNE ED-TECH`;
        body = `${greeting}Nous avons l'immense plaisir de vous annoncer que votre candidature pour rejoindre l'écosystème L'EXTERNE a été ACCEPTÉE !\n\nNous avons été impressionnés par la qualité de votre parcours et votre motivation. Nous aimerions organiser une première réunion de cadrage et d'accueil pour vous présenter vos futurs collaborateurs et planifier les étapes à venir.\n\nMerci de nous indiquer vos disponibilités pour un appel WhatsApp ou une réunion dans les prochains jours.${signature}`;
        break;
      case 'rejected':
        subject = `Votre candidature chez L'EXTERNE ED-TECH`;
        body = `${greeting}Nous vous remercions chaleureusement pour l'intérêt que vous portez à L'EXTERNE ED-TECH et pour le temps consacré à votre candidature.\n\nAprès une étude attentive de votre dossier, nous avons le regret de vous informer que nous ne pouvons pas y donner une suite favorable pour le moment.\n\nNous conservons néanmoins vos coordonnées si d'autres opportunités correspondant à votre profil se présentent à l'avenir. Nous vous souhaitons une excellente continuation dans vos études médicales et vos projets professionnels.${signature}`;
        break;
    }

    return `mailto:${app.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const activeApp = applications.find((a) => a.id === selectedAppId) || applications[0] || null;

  const filteredApps = applications.filter((app) => {
    const matchesSearch =
      app.fullname.toLowerCase().includes(search.toLowerCase()) ||
      app.email.toLowerCase().includes(search.toLowerCase()) ||
      app.university.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'Tous' || app.status === statusFilter;
    const matchesPath = pathFilter === 'Tous' || app.pathChoice === pathFilter;

    return matchesSearch && matchesStatus && matchesPath;
  });

  const getStatusBadge = (status: Application['status']) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-amber-500/10 text-amber-600 border border-amber-500/20 uppercase tracking-wider">
            <Clock className="w-3 h-3" /> En attente
          </span>
        );
      case 'review':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-600 border border-indigo-500/20 uppercase tracking-wider">
            <RefreshCw className="w-3 h-3" /> À l'étude
          </span>
        );
      case 'accepted':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 uppercase tracking-wider">
            <CheckCircle className="w-3 h-3" /> Accepté
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-red-500/10 text-red-600 border border-red-500/20 uppercase tracking-wider">
            <AlertCircle className="w-3 h-3" /> Refusé
          </span>
        );
    }
  };

  const columns: { id: Application['status']; title: string; color: string; bg: string; border: string; accent: string }[] = [
    { id: 'pending', title: 'En attente', color: 'text-amber-400', bg: 'bg-amber-500/5', border: 'border-amber-500/10', accent: '#F59E0B' },
    { id: 'review', title: "À l'étude", color: 'text-indigo-400', bg: 'bg-indigo-500/5', border: 'border-indigo-500/10', accent: '#6366F1' },
    { id: 'accepted', title: 'Accepté', color: 'text-emerald-400', bg: 'bg-[#10B981]/5', border: 'border-[#10B981]/10', accent: '#10B981' },
    { id: 'rejected', title: 'Refusé', color: 'text-red-400', bg: 'bg-red-500/5', border: 'border-red-500/10', accent: '#EF4444' },
  ];

  const getKanbanColumnApps = (colId: Application['status']) => {
    return applications.filter((app) => {
      const matchesSearch =
        app.fullname.toLowerCase().includes(search.toLowerCase()) ||
        app.email.toLowerCase().includes(search.toLowerCase()) ||
        app.university.toLowerCase().includes(search.toLowerCase());

      const matchesPath = pathFilter === 'Tous' || app.pathChoice === pathFilter;
      const matchesStatus = app.status === colId;

      return matchesSearch && matchesPath && matchesStatus;
    });
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDragEnter = (colId: Application['status']) => {
    setDraggedOverCol(colId);
  };

  const handleDragLeave = () => {
    setDraggedOverCol(null);
  };

  const handleDrop = (e: React.DragEvent, targetStatus: Application['status']) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    if (id) {
      onUpdateStatus(id, targetStatus);
    }
    setDraggedOverCol(null);
  };

  const renderDetailedInspection = (app: Application) => {
    return (
      <div className="flex flex-col gap-6 text-left">
        {/* Header card */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/10 shrink-0">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#00B4CC] dark:text-[#00E5FF] uppercase tracking-widest block mb-1">
              Candidat ID: {app.id.slice(0, 8)}
            </span>
            <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              {app.fullname}
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-300">
              {app.statusYear} — {app.university}
            </span>
          </div>

          {/* Recruiter Evaluation Controls */}
          <div className="flex items-center gap-2">
            <select
              value={app.status}
              onChange={(e) => onUpdateStatus(app.id, e.target.value as any)}
              className="px-3 py-1.5 text-xs rounded-xl bg-slate-100 dark:bg-[#060F2B] border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white focus:outline-none cursor-pointer font-bold"
            >
              <option value="pending">En attente</option>
              <option value="review">À l'étude</option>
              <option value="accepted">Accepté</option>
              <option value="rejected">Refusé</option>
            </select>

            <button
              onClick={() => {
                if (confirm('Voulez-vous supprimer cette candidature définitivement ?')) {
                  onDeleteApplication(app.id);
                  setSelectedAppId(null);
                }
              }}
              title="Supprimer la candidature"
              className="p-1.5 rounded-xl border border-red-500/30 hover:border-red-500 text-red-500 bg-red-500/5 hover:bg-red-500/10 cursor-pointer transition-colors"
            >
              <Trash className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Details grid split */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Contact specifications with clickable mailto */}
          <div className="flex flex-col gap-2 bg-slate-50 dark:bg-white/5 p-4 rounded-2xl border border-slate-200 dark:border-white/10">
            <h4 className="text-xs font-mono font-bold text-[#00B4CC] dark:text-[#00E5FF] uppercase">Coordonnées</h4>
            <span className="text-xs text-slate-600 dark:text-slate-300">
              <strong>Email: </strong>
              <a 
                href={getMailToLink(app)} 
                className="underline text-[#00B4CC] dark:text-[#00E5FF] hover:opacity-85 font-semibold transition-colors inline-flex items-center gap-1"
                title="Ouvrir l'e-mail officiel pré-rempli pour ce statut"
              >
                {app.email}
              </a>
            </span>
            <span className="text-xs text-slate-600 dark:text-slate-300">
              <strong>WhatsApp: </strong>
              <a href={`https://wa.me/${app.whatsapp}`} target="_blank" rel="noreferrer" className="underline text-[#00B4CC] dark:text-[#00E5FF] hover:opacity-85 transition-colors font-semibold">
                {app.whatsapp}
              </a>
            </span>
          </div>

          {/* Submission Vitals */}
          <div className="flex flex-col gap-2 bg-slate-50 dark:bg-white/5 p-4 rounded-2xl border border-slate-200 dark:border-white/10">
            <h4 className="text-xs font-mono font-bold text-[#00B4CC] dark:text-[#00E5FF] uppercase">Parcours Sélectionné</h4>
            <span className="text-xs text-slate-600 dark:text-slate-300">
              <strong>Choix: </strong>
              {app.pathChoice === 'editorial'
                ? 'Équipe Livres Médicaux'
                : app.pathChoice === 'community'
                ? 'Comité Communauté'
                : 'Double Contribution (Les deux)'}
            </span>
            <span className="text-xs text-slate-600 dark:text-slate-300">
              <strong>Soumis le: </strong>
              {new Date(app.createdAt).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
        </div>

        {/* Professional Email Action Box */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-mono font-bold text-[#00B4CC] dark:text-[#00E5FF] uppercase">Communication Email</h4>
            <span className="text-[10px] bg-[#00E5FF]/10 text-[#00E5FF] px-2 py-0.5 rounded-md font-mono uppercase font-bold">Statut : {app.status === 'pending' ? 'En attente' : app.status === 'review' ? "À l'étude" : app.status === 'accepted' ? 'Accepté' : 'Refusé'}</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Cliquez ci-dessous pour ouvrir un e-mail officiel pré-rempli correspondant à l'état actuel de la candidature :
          </p>
          <a
            href={getMailToLink(app)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#00E5FF] hover:bg-[#00E5FF]/90 text-stone-950 shadow-md shadow-cyan-500/10 cursor-pointer transition-all hover:-translate-y-0.5 active:translate-y-0 text-center"
          >
            <FileText className="w-4 h-4" />
            Rédiger l'e-mail officiel ({app.status === 'accepted' ? 'Acceptation' : app.status === 'rejected' ? 'Refus' : app.status === 'review' ? 'Suivi/Étude' : 'Réception'})
          </a>
        </div>

        {/* Conditional details: Editorial Block */}
        {(app.pathChoice === 'editorial' || app.pathChoice === 'both') && (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex flex-col gap-4 text-left">
            <h4 className="text-xs font-mono font-bold text-[#00B4CC] dark:text-[#00E5FF] uppercase">
              Dossier Équipe Livres
            </h4>

            {/* Roles chosen */}
            <div className="text-xs text-slate-600 dark:text-slate-300">
              <strong>Rôle(s) ciblé(s): </strong>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {app.edRoles?.map((r) => (
                  <span key={r} className="px-2 py-0.5 rounded bg-[#00E5FF]/10 text-[#00B4CC] dark:text-[#00E5FF] text-[10px] font-bold border border-[#00E5FF]/20">
                    {r}
                  </span>
                ))}
              </div>
            </div>

            {/* Levels and modules if writer */}
            {app.edLevels && app.edLevels.length > 0 && (
              <div className="text-xs text-slate-600 dark:text-slate-300">
                <strong>Niveau(x) d'études d'intérêt: </strong>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {app.edLevels.map((lvl) => (
                    <span key={lvl} className="px-2 py-0.5 rounded bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-white text-[10px] font-semibold">
                      {lvl}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {app.edModules && app.edModules.length > 0 && (
              <div className="text-xs text-slate-600 dark:text-slate-300 flex flex-col gap-2">
                <strong>Module(s) de prédilection (groupés par année) :</strong>
                <div className="flex flex-col gap-2 max-h-[220px] overflow-y-auto pr-1">
                  {(() => {
                    const grouped: Record<string, string[]> = {};
                    const otherModules: string[] = [];

                    app.edModules!.forEach((m) => {
                      let found = false;
                      for (let y = 1; y <= 6; y++) {
                        if (MODULES_BY_YEAR[y] && MODULES_BY_YEAR[y].includes(m)) {
                          const label = y === 1 ? '1ère Année' : `${y}ème Année`;
                          if (!grouped[label]) grouped[label] = [];
                          grouped[label].push(m);
                          found = true;
                          break;
                        }
                      }
                      if (!found) {
                        otherModules.push(m);
                      }
                    });

                    const yearsKeys = ['1ère Année', '2ème Année', '3ème Année', '4ème Année', '5ème Année', '6ème Année'];
                    const sortedGrouped: { label: string; modules: string[] }[] = [];
                    yearsKeys.forEach((key) => {
                      if (grouped[key] && grouped[key].length > 0) {
                        sortedGrouped.push({
                          label: key,
                          modules: [...grouped[key]].sort((a, b) => a.localeCompare(b, 'fr')),
                        });
                      }
                    });
                    if (otherModules.length > 0) {
                      sortedGrouped.push({
                        label: 'Autres / Personnalisés',
                        modules: [...otherModules].sort((a, b) => a.localeCompare(b, 'fr')),
                      });
                    }

                    return sortedGrouped.map((grp) => (
                      <div key={grp.label} className="p-2 rounded-xl border border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/2">
                        <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block mb-1">
                          📚 {grp.label}
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {grp.modules.map((m) => (
                            <span key={m} className="px-2 py-0.5 rounded bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-white text-[10px] font-medium">
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>
                    ));
                  })()}
                </div>
              </div>
            )}

            {/* Designer Details */}
            {app.edPortfolio && (
              <div className="text-xs text-slate-600 dark:text-slate-300 flex flex-col gap-1">
                <strong>Portfolio Designer: </strong>
                <a href={app.edPortfolio} target="_blank" rel="noreferrer" className="underline text-[#00B4CC] dark:text-[#00E5FF] hover:opacity-80 truncate font-semibold">
                  {app.edPortfolio}
                </a>
                {app.edTools && app.edTools.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {app.edTools.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-white text-[10px]">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Availability & Motivation */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 dark:text-slate-300">
              <div>
                <strong>Dispo hebdomadaire: </strong>
                <span className="block font-mono font-bold text-[#00B4CC] dark:text-[#00E5FF] mt-1">{app.edHours}</span>
              </div>
              <div className="sm:col-span-2">
                <strong>Motivation (Livres): </strong>
                <p className="mt-1 italic leading-relaxed text-slate-700 dark:text-slate-300 bg-white dark:bg-[#050E25] p-3 rounded-lg border border-slate-200 dark:border-white/10">
                  "{app.edWhy}"
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Conditional details: Community Block */}
        {(app.pathChoice === 'community' || app.pathChoice === 'both') && (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex flex-col gap-4 text-left">
            <h4 className="text-xs font-mono font-bold text-[#00B4CC] dark:text-[#00E5FF] uppercase">
              Dossier Comité Communauté
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 dark:text-slate-300">
              <div>
                <strong>Comité sollicité: </strong>
                <span className="block font-semibold mt-1 text-[#00B4CC] dark:text-[#00E5FF]">{app.coCommittee}</span>
              </div>
              <div>
                <strong>Dispo hebdomadaire: </strong>
                <span className="block font-mono font-bold text-[#00B4CC] dark:text-[#00E5FF] mt-1">{app.coHours}</span>
              </div>
            </div>

            <div className="text-xs text-slate-600 dark:text-slate-300">
              <strong>Motivation / Compétences (Communauté): </strong>
              <p className="mt-1.5 italic leading-relaxed text-slate-700 dark:text-slate-300 bg-white dark:bg-[#050E25] p-3 rounded-lg border border-slate-200 dark:border-white/10">
                "{app.coWhy}"
              </p>
            </div>
          </div>
        )}

        {/* Common Teammate & Project Section */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex flex-col gap-4 text-left">
          <h4 className="text-xs font-mono font-bold text-[#00B4CC] dark:text-[#00E5FF] uppercase">Questions de Coopération</h4>

          <div className="text-xs text-slate-600 dark:text-slate-300">
            <strong>Réalisation / Projet dont fier(e) :</strong>
            <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300 bg-white dark:bg-[#050E25] p-3 rounded-lg border border-slate-200 dark:border-white/10">
              {app.tmProject}
            </p>
          </div>

          <div className="text-xs text-slate-600 dark:text-slate-300">
            <strong>Engagement long terme : </strong>
            <span className={`px-2 py-0.5 rounded font-semibold ${app.tmLongterm === 'Oui' ? 'bg-[#00E5FF]/10 text-[#00E5FF]' : 'bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-300'}`}>
              {app.tmLongterm}
            </span>
          </div>
        </div>

        {/* Recruiter Notes Area */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase">
            Notes d'évaluation du recruteur
          </label>
          <textarea
            value={app.notes || ''}
            onChange={(e) => onUpdateNotes(app.id, e.target.value)}
            placeholder="Saisissez vos observations, impressions de test ou résultats d'entretien..."
            className="w-full px-4 py-3 text-xs rounded-xl bg-white dark:bg-[#050E25] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white h-24 resize-y leading-relaxed focus:outline-none focus:border-[#00E5FF]"
          />
          <span className="text-[10px] text-slate-400 italic">
            * Les notes sont enregistrées instantanément en local.
          </span>
        </div>
      </div>
    );
  };

  const renderKanbanBoard = () => {
    return (
      <div className="flex-grow p-4 sm:p-6 overflow-x-auto bg-slate-100/50 dark:bg-[#020817]/30 flex flex-col h-full">
        {/* Kanban Board Description / Guide */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 shrink-0 bg-white dark:bg-[#060F2B]/50 border border-slate-200 dark:border-white/5 rounded-xl p-3">
          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-[#00E5FF]/10 text-[#00B4CC] dark:text-[#00E5FF] text-[10px] font-bold">ℹ</span>
            <span>Faites glisser et déposez les candidats d'une colonne à l'autre pour mettre à jour instantanément leur statut.</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span> En attente
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span> À l'étude
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Accepté
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span> Refusé
            </div>
          </div>
        </div>

        <div className="flex gap-4 h-full min-w-[900px] flex-1 overflow-y-hidden">
          {columns.map((col) => {
            const colApps = getKanbanColumnApps(col.id);
            const isDraggedOver = draggedOverCol === col.id;

            return (
              <div
                key={col.id}
                onDragOver={handleDragOver}
                onDragEnter={() => handleDragEnter(col.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, col.id)}
                className={`flex-1 flex flex-col h-full rounded-2xl border transition-all duration-200 ${
                  isDraggedOver
                    ? 'bg-[#00E5FF]/5 border-[#00E5FF]/40 ring-2 ring-[#00E5FF]/10'
                    : 'bg-slate-50/70 dark:bg-[#060F2B]/40 border-slate-200 dark:border-white/5'
                }`}
              >
                {/* Column Header */}
                <div className="p-3 border-b border-slate-200 dark:border-white/5 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col.accent }} />
                    <h3 className="font-display font-bold text-xs text-slate-800 dark:text-white">
                      {col.title}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-slate-200/50 dark:bg-white/5 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full">
                    {colApps.length}
                  </span>
                </div>

                {/* Column Cards Container */}
                <div className="flex-grow overflow-y-auto p-2.5 flex flex-col gap-2.5 min-h-[150px] no-scrollbar">
                  {colApps.map((app) => {
                    const isSelected = selectedAppId === app.id;
                    return (
                      <div
                        key={app.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, app.id)}
                        onClick={() => setSelectedAppId(app.id)}
                        className={`p-3.5 rounded-xl border cursor-grab active:cursor-grabbing text-left transition-all duration-150 relative overflow-hidden group ${
                          isSelected
                            ? 'bg-[#00E5FF]/10 border-[#00E5FF]/30 shadow-md shadow-[#00E5FF]/5'
                            : 'bg-white dark:bg-[#050E25] border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 hover:bg-slate-50 dark:hover:bg-white/[0.02] shadow-sm'
                        }`}
                      >
                        {/* Status Accent Left Bar */}
                        <div 
                          className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl" 
                          style={{ backgroundColor: col.accent }}
                        />

                        {/* Card Content */}
                        <div className="pl-1.5 flex flex-col gap-2">
                          <div className="flex items-start justify-between gap-1.5">
                            <h4 className="font-sans font-bold text-xs text-slate-800 dark:text-white group-hover:text-[#00B4CC] dark:group-hover:text-[#00E5FF] transition-colors leading-snug line-clamp-1">
                              {app.fullname}
                            </h4>
                          </div>

                          <div className="flex flex-col gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                            <span className="line-clamp-1 font-mono">{app.statusYear}</span>
                            <span className="line-clamp-1">{app.university.split('—')[0]}</span>
                          </div>

                          <div className="flex items-center justify-between mt-1 pt-2 border-t border-slate-100 dark:border-white/5">
                            {/* Choice Badge */}
                            <span className="font-mono text-[9px] uppercase font-bold text-[#00B4CC] dark:text-[#00E5FF] bg-cyan-500/10 px-1.5 py-0.5 rounded">
                              {app.pathChoice === 'editorial'
                                ? '📚 Livres'
                                : app.pathChoice === 'community'
                                ? '🤝 Comm'
                                : '🌟 Double'}
                            </span>

                            {/* Hover info indicator */}
                            <span className="text-[9px] font-medium text-slate-400 dark:text-slate-500 group-hover:text-[#00B4CC] dark:group-hover:text-[#00E5FF] transition-colors font-mono">
                              Détails →
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {colApps.length === 0 && (
                    <div className="flex-grow flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 py-10 px-4 border border-dashed border-slate-200 dark:border-white/5 rounded-xl">
                      <span className="text-[10px] text-center italic font-medium">Déposez un candidat ici</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const handleExportCSV = () => {
    const csvEscape = (val: string | number | null | undefined): string => {
      if (val === null || val === undefined) return '""';
      const str = String(val);
      // Escape double quotes by doubling them
      const escaped = str.replace(/"/g, '""');
      return `"${escaped}"`;
    };

    const headers = [
      'ID Candidat',
      'Nom Complet',
      'Email',
      'WhatsApp/Téléphone',
      'Faculté/Université',
      'Année d\'études actuelle',
      'Parcours choisi',
      'Statut candidature',
      'Date de soumission',
      'Rôles Rédactionnels',
      'Niveaux d\'études ciblés',
      'Modules de prédilection',
      'Portfolio Designer',
      'Outils Designer',
      'Heures disponibles (Édition)',
      'Motivation (Édition)',
      'Comité sollicité (Communauté)',
      'Heures disponibles (Communauté)',
      'Motivation (Communauté)',
      'Projet dont fier(e)',
      'Engagement long terme',
      'Notes d\'évaluation',
    ].join(',');

    const rows = applications.map((app) => {
      const pathLabel =
        app.pathChoice === 'editorial'
          ? 'Équipe Livres Médicaux'
          : app.pathChoice === 'community'
          ? 'Comité Communauté'
          : 'Double Contribution';

      const statusLabel =
        app.status === 'pending'
          ? 'En attente'
          : app.status === 'review'
          ? "À l'étude"
          : app.status === 'accepted'
          ? 'Accepté'
          : 'Refusé';

      const formattedDate = new Date(app.createdAt).toLocaleString('fr-FR');

      const fields = [
        app.id,
        app.fullname,
        app.email,
        app.whatsapp,
        app.university,
        app.statusYear,
        pathLabel,
        statusLabel,
        formattedDate,
        app.edRoles ? app.edRoles.join(', ') : '',
        app.edLevels ? app.edLevels.join(', ') : '',
        app.edModules ? app.edModules.join(', ') : '',
        app.edPortfolio || '',
        app.edTools ? app.edTools.join(', ') : '',
        app.edHours || '',
        app.edWhy || '',
        app.coCommittee || '',
        app.coHours || '',
        app.coWhy || '',
        app.tmProject || '',
        app.tmLongterm || '',
        app.notes || '',
      ];

      return fields.map((f) => csvEscape(f)).join(',');
    });

    // \uFEFF is the UTF-8 Byte Order Mark (BOM) to force Excel to read UTF-8 correctly
    const csvContent = '\uFEFF' + [headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `candidatures_lexterne_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div onClick={onClose} className="absolute inset-0 bg-stone-950/80 backdrop-blur-md"></div>

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        className="relative w-full max-w-7xl h-[90vh] bg-white dark:bg-[#050E25] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-white/10 rounded-3xl shadow-2xl flex flex-col text-left overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50/95 dark:bg-[#060F2B]/95 border-b border-slate-200 dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-1.5 text-[#00B4CC] dark:text-[#00E5FF]">
                <LockOpen className="w-4 h-4 animate-pulse" />
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase">
                  Espace Recruteur L'EXTERNE
                </span>

                {/* Auto-saved indicator */}
                <div className="ml-4 flex items-center gap-1 shrink-0">
                  {savingStatus === 'saving' && (
                    <span className="flex h-1.5 w-1.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00B4CC] dark:bg-[#00E5FF]"></span>
                    </span>
                  )}
                  {savingStatus === 'saved' && (
                    <Check className="w-2.5 h-2.5 text-emerald-500 dark:text-emerald-400 animate-bounce" />
                  )}
                  <span className={`text-[9px] font-mono transition-opacity duration-300 font-bold ${
                    savingStatus === 'saving' ? 'text-cyan-500 dark:text-[#00E5FF] opacity-100' :
                    savingStatus === 'saved' ? 'text-emerald-500 dark:text-emerald-400 opacity-100' : 'text-slate-400 dark:text-slate-500 opacity-60'
                  }`}>
                    {savingStatus === 'saving' ? 'Enregistrement...' :
                     savingStatus === 'saved' ? 'Enregistré' : 'Sauvegarde auto'}
                  </span>
                </div>
              </div>
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white whitespace-nowrap">
                Gestion des Candidatures
              </h2>
            </div>
          </div>

          {/* Prominent Search Bar at the Top */}
          <div className="flex-1 max-w-md mx-0 md:mx-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00B4CC] dark:text-[#00E5FF]" />
            <input
              type="text"
              placeholder="Rechercher par nom, université ou adresse e-mail..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-[#050E25] border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#00B4CC] dark:focus:border-[#00E5FF] focus:ring-1 focus:ring-[#00B4CC]/20 transition-all"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-amber-500 dark:hover:text-amber-400 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 transition-all cursor-pointer mr-1"
              title="Changer de thème (Clair / Sombre)"
              aria-label="Toggle Theme"
            >
              {dark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#00B4CC]" />}
            </button>

            {applications.length === 0 && (
              <button
                onClick={onSeedMockData}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border border-[#00B4CC]/40 text-[#00B4CC] dark:border-[#00E5FF]/40 dark:text-[#00E5FF] bg-cyan-500/5 hover:bg-cyan-500/10 cursor-pointer transition-colors"
              >
                Générer des candidats de test
              </button>
            )}
            
            <button
              onClick={() => setShowStats(!showStats)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-[#00E5FF]/20 hover:border-[#00B4CC]/40 text-slate-700 dark:text-[#00E5FF] bg-slate-100 dark:bg-[#00E5FF]/5 hover:bg-slate-200 dark:hover:bg-[#00E5FF]/10 cursor-pointer transition-colors"
            >
              <BarChart3 className="w-4 h-4" />
              {showStats ? 'Masquer Analyses' : 'Afficher Analyses'}
            </button>

            {applications.length > 0 && (
              <div className="flex bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-0.5 shrink-0">
                <button
                  onClick={() => setViewMode('kanban')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    viewMode === 'kanban'
                      ? 'bg-[#00E5FF] text-stone-950 shadow-md shadow-[#00E5FF]/10'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/5'
                  }`}
                  title="Vue Tableau Kanban"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline font-sans">Tableau Kanban</span>
                </button>
                <button
                  onClick={() => setViewMode('split')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                    viewMode === 'split'
                      ? 'bg-[#00E5FF] text-stone-950 shadow-md shadow-[#00E5FF]/10'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/5'
                  }`}
                  title="Vue Split (Liste + Détails)"
                >
                  <List className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline font-sans">Liste + Détails</span>
                </button>
              </div>
            )}

            <button
              onClick={handleExportCSV}
              disabled={applications.length === 0}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#00B4CC] hover:bg-[#00B4CC]/90 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-stone-950 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <Download className="w-4 h-4" />
              Exporter (CSV)
            </button>

            <button
              onClick={() => {
                setExportError(null);
                setExportResult(null);
                setShowConfirmExport(true);
              }}
              disabled={applications.length === 0}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-600/90 text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors shrink-0"
              title="Exporter toutes les candidatures vers Google Sheets"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Exporter (Google Sheets)
            </button>
          </div>
        </div>

        {/* Analytics Collapsible Panel */}
        <AnimatePresence>
          {showStats && applications.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden bg-slate-50 dark:bg-[#020817]/60 border-b border-slate-200 dark:border-white/10 shrink-0"
            >
              <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                {/* Metric cards */}
                <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 flex flex-col justify-between shadow-sm">
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#00B4CC] dark:text-[#00E5FF]" /> Candidats Totaux
                    </span>
                    <span className="text-xl font-display font-extrabold text-slate-800 dark:text-white mt-1">
                      {applications.length}
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Acceptés
                    </span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-xl font-display font-extrabold text-emerald-600 dark:text-emerald-400">
                        {statusCounts.accepted}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                        ({Math.round((statusCounts.accepted / applications.length) * 100) || 0}%)
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-1">
                      <RefreshCw className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400 animate-spin-slow" /> À l'étude
                    </span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-xl font-display font-extrabold text-indigo-600 dark:text-indigo-400">
                        {statusCounts.review}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                        ({Math.round((statusCounts.review / applications.length) * 100) || 0}%)
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-amber-500/5 border border-amber-500/10 flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> En attente
                    </span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-xl font-display font-extrabold text-amber-600 dark:text-amber-400">
                        {statusCounts.pending}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                        ({Math.round((statusCounts.pending / applications.length) * 100) || 0}%)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Recharts Bar Chart */}
                <div className="lg:col-span-7 h-[140px] w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-2xl p-4 flex flex-col justify-between shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-[#00B4CC] dark:text-[#00E5FF]" /> Distribution des Candidats par Statut
                    </span>
                    <span className="text-[9px] text-slate-500 dark:text-slate-400 font-mono bg-slate-100 dark:bg-white/5 px-2 py-0.5 rounded-md">Analyses en Temps Réel</span>
                  </div>
                  <div className="w-full h-[95px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsBarChart data={chartData} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                        <XAxis 
                          dataKey="name" 
                          tick={{ fill: '#64748b', fontSize: 10, fontWeight: 500 }} 
                          axisLine={false} 
                          tickLine={false} 
                        />
                        <YAxis 
                          tick={{ fill: '#64748b', fontSize: 10, fontWeight: 500 }} 
                          axisLine={false} 
                          tickLine={false} 
                          allowDecimals={false} 
                        />
                        <Tooltip
                          cursor={{ fill: 'rgba(0, 0, 0, 0.03)' }}
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-white dark:bg-[#050E25] border border-slate-200 dark:border-white/15 rounded-xl p-2.5 shadow-xl text-[11px] text-slate-800 dark:text-slate-200">
                                  <span className="font-semibold block mb-0.5">{data.name}</span>
                                  <span className="font-mono text-[#00B4CC] dark:text-[#00E5FF]">{data.value} candidat(s)</span>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </RechartsBarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dashboard layout */}
        {viewMode === 'kanban' ? (
          renderKanbanBoard()
        ) : (
          /* Dashboard split screen layout */
          <div className="flex-grow flex flex-col md:flex-row overflow-hidden bg-white dark:bg-[#050E25]">
            {/* Left Column: Candidates list */}
            <div className="w-full md:w-5/12 border-r border-slate-200 dark:border-white/10 flex flex-col h-1/2 md:h-auto overflow-hidden">
              {/* Search and filter bar */}
              <div className="p-4 bg-slate-50 dark:bg-[#060F2B]/50 border-b border-slate-200 dark:border-white/10 flex flex-col gap-3">
                <div className="relative w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Rechercher nom, email, fac..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-white dark:bg-[#060F2B] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#00B4CC] dark:focus:border-[#00E5FF]/30"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {/* Status Filter */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase">Statut</label>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-[#060F2B] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white focus:outline-none focus:border-[#00B4CC] dark:focus:border-[#00E5FF]/30 [&>option]:bg-white [&>option]:text-slate-800 dark:[&>option]:bg-[#060F2B] dark:[&>option]:text-white"
                    >
                      <option value="Tous">Tous</option>
                      <option value="pending">En attente</option>
                      <option value="review">À l'étude</option>
                      <option value="accepted">Accepté</option>
                      <option value="rejected">Refusé</option>
                    </select>
                  </div>

                  {/* Path Filter */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase">Parcours</label>
                    <select
                      value={pathFilter}
                      onChange={(e) => setPathFilter(e.target.value)}
                      className="px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-[#060F2B] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white focus:outline-none focus:border-[#00B4CC] dark:focus:border-[#00E5FF]/30 [&>option]:bg-white [&>option]:text-slate-800 dark:[&>option]:bg-[#060F2B] dark:[&>option]:text-white"
                    >
                      <option value="Tous">Tous</option>
                      <option value="editorial">Livres</option>
                      <option value="community">Communauté</option>
                      <option value="both">Les deux</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Candidates scrolling list */}
              <div className="flex-grow overflow-y-auto no-scrollbar">
                {filteredApps.map((app) => (
                  <div
                    key={app.id}
                    onClick={() => setSelectedAppId(app.id)}
                    className={`p-4 border-b border-slate-100 dark:border-white/5 cursor-pointer text-left transition-all ${
                      selectedAppId === app.id
                        ? 'bg-[#00E5FF]/5 dark:bg-[#00E5FF]/5 border-l-4 border-l-[#00B4CC] dark:border-l-[#00E5FF]'
                        : 'hover:bg-slate-50 dark:hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <h4 className="font-sans font-bold text-sm text-slate-800 dark:text-white truncate">
                        {app.fullname}
                      </h4>
                      {getStatusBadge(app.status)}
                    </div>

                    <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 gap-2">
                      <span className="truncate max-w-[20ch]">{app.university.split('—')[0]}</span>
                      <span className="font-mono text-[10px] uppercase font-bold text-[#00B4CC] dark:text-[#00E5FF] bg-cyan-500/10 px-2 py-0.5 rounded">
                        {app.pathChoice === 'editorial'
                          ? '📚 Livres'
                          : app.pathChoice === 'community'
                          ? '🤝 Comm'
                          : '🌟 Double'}
                      </span>
                    </div>
                  </div>
                ))}

                {filteredApps.length === 0 && (
                  <div className="py-16 flex flex-col items-center justify-center text-stone-400">
                    <FileText className="w-10 h-10 mb-2" />
                    <span className="text-xs font-semibold">Aucun candidat ne correspond</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Candidate detailed inspection */}
            <div className="w-full md:w-7/12 flex flex-col h-1/2 md:h-auto overflow-y-auto p-6 sm:p-8 bg-white dark:bg-[#050E25]">
              {activeApp ? (
                renderDetailedInspection(activeApp)
              ) : (
                <div className="flex-grow flex flex-col items-center justify-center text-slate-400 text-center py-20 bg-white dark:bg-[#050E25]">
                  <FileText className="w-12 h-12 mb-3" />
                  <h4 className="font-display font-bold text-slate-800 dark:text-white mb-1">
                    Aucun candidat sélectionné
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
                    Veuillez cliquer sur un candidat dans la liste de gauche ou générer des données de test si la liste est vide.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Kanban Drawer Details */}
        <AnimatePresence>
          {viewMode === 'kanban' && selectedAppId && activeApp && (
            <div className="fixed inset-0 z-50 flex justify-end">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedAppId(null)}
                className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm"
              />

              {/* Drawer Container */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 26, stiffness: 220 }}
                className="relative w-full max-w-2xl h-full bg-white dark:bg-[#050E25] border-l border-slate-200 dark:border-white/10 flex flex-col shadow-2xl z-10 overflow-hidden text-left"
              >
                {/* Header */}
                <div className="px-6 py-4 bg-slate-50 dark:bg-[#060F2B]/95 border-b border-slate-200 dark:border-white/10 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-[#00B4CC] dark:text-[#00E5FF] bg-cyan-500/10 px-2.5 py-1 rounded-md uppercase tracking-wider">
                      Dossier Complet
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedAppId(null)}
                    className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 cursor-pointer transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Content */}
                <div className="flex-grow overflow-y-auto p-6 sm:p-8 bg-white dark:bg-[#050E25]">
                  {renderDetailedInspection(activeApp)}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Google Sheets Export Modal */}
        <AnimatePresence>
          {showConfirmExport && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="w-full max-w-lg bg-white dark:bg-[#06112C] border border-slate-200 dark:border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col text-left relative overflow-hidden"
              >
                {/* Background Accent Deco */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

                {/* Header */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-white/5">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
                      <FileSpreadsheet className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                        Exporter vers Google Sheets
                      </h3>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">
                        Google Workspace Integration
                      </p>
                    </div>
                  </div>
                  {!exporting && (
                    <button
                      onClick={() => setShowConfirmExport(false)}
                      className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Content based on state */}
                {!exportResult && !exportError && !exporting && (
                  <div className="flex flex-col gap-4">
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Vous vous apprêtez à exporter <strong>{applications.length} candidatures</strong> de l'écosystème L'EXTERNE vers une nouvelle feuille de calcul Google Sheets sur votre compte Google Drive.
                    </p>

                    {/* Auth Status Check */}
                    {googleUser ? (
                      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wide">Compte Google</span>
                          <span className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate max-w-[240px]">
                            {googleUser.email}
                          </span>
                        </div>
                        <button
                          onClick={handleGoogleLogout}
                          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-mono font-bold text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                          title="Déconnecter mon compte Google"
                        >
                          <LogOut className="w-3.5 h-3.5" /> Disconnect
                        </button>
                      </div>
                    ) : (
                      <div className="p-3.5 rounded-2xl bg-amber-500/5 border border-amber-500/10 flex flex-col gap-2">
                        <p className="text-[11px] text-amber-600 dark:text-amber-400 leading-normal font-medium">
                          Une authentification avec votre compte Google est requise pour créer et éditer la feuille de calcul avec votre permission.
                        </p>
                        <span className="text-[10px] text-slate-400 italic">
                          * Un pop-up sécurisé s'ouvrira pour vous connecter.
                        </span>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-2.5 mt-2">
                      <button
                        onClick={() => setShowConfirmExport(false)}
                        className="px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        Annuler
                      </button>
                      <button
                        onClick={handleGoogleExport}
                        className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-600/95 text-white transition-all shadow-md shadow-emerald-500/10 cursor-pointer"
                      >
                        <FileSpreadsheet className="w-4 h-4" />
                        {googleUser ? "Créer et Exporter" : "Se connecter & Exporter"}
                      </button>
                    </div>
                  </div>
                )}

                {/* Loading State */}
                {exporting && (
                  <div className="flex flex-col items-center justify-center py-8 text-center gap-4">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full border-4 border-slate-200 dark:border-white/5 border-t-emerald-500 animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center text-emerald-500">
                        <FileSpreadsheet className="w-5 h-5 animate-pulse" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-slate-800 dark:text-white">Exportation en cours</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed max-w-xs">
                        Création d'un nouveau classeur sur votre Google Drive et transfert des données des candidats...
                      </p>
                    </div>
                  </div>
                )}

                {/* Success State */}
                {exportResult && (
                  <div className="flex flex-col gap-4 text-center items-center py-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                      <Check className="w-6 h-6 animate-bounce" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">Exportation Réussie !</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs leading-relaxed">
                        Le classeur a été créé et formaté avec succès sur votre compte Google Drive.
                      </p>
                    </div>

                    <div className="w-full p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 text-left flex flex-col gap-1 my-1.5">
                      <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wide">Fichier créé</span>
                      <span className="text-xs font-bold text-slate-800 dark:text-white truncate">
                        Candidatures L'EXTERNE - {new Date().toLocaleDateString('fr-FR')}
                      </span>
                    </div>

                    <div className="flex w-full items-center gap-2.5">
                      <button
                        onClick={() => {
                          setShowConfirmExport(false);
                          setExportResult(null);
                        }}
                        className="flex-1 px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        Fermer
                      </button>
                      <a
                        href={exportResult.spreadsheetUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-600/90 text-white transition-all text-center shadow-lg shadow-emerald-500/10 cursor-pointer"
                      >
                        <FileSpreadsheet className="w-4 h-4" />
                        Ouvrir Google Sheets
                      </a>
                    </div>
                  </div>
                )}

                {/* Error State */}
                {exportError && (
                  <div className="flex flex-col gap-4 text-center items-center py-4">
                    <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center">
                      <AlertCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-red-600 dark:text-red-400">Échec de l'exportation</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs leading-relaxed">
                        {exportError}
                      </p>
                    </div>

                    <div className="flex w-full items-center gap-2.5 mt-2">
                      <button
                        onClick={() => {
                          setShowConfirmExport(false);
                          setExportError(null);
                        }}
                        className="flex-1 px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        Annuler
                      </button>
                      <button
                        onClick={handleGoogleExport}
                        className="flex-1 px-4 py-2.5 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white transition-all cursor-pointer"
                      >
                        Réessayer
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
