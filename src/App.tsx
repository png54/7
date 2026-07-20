import React, { useState, useEffect } from 'react';
import { Application } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import WhoWeAre from './components/WhoWeAre';
import Impact from './components/Impact';
import PreviousWork from './components/PreviousWork';
import Gallery from './components/Gallery';
import OpenPositions from './components/OpenPositions';
import Footer from './components/Footer';
import RecruitmentWizard from './components/RecruitmentWizard';
import RecruiterDashboard from './components/RecruiterDashboard';
import { AnimatePresence } from 'motion/react';

// Seeding Initial High-Fidelity Algerian Medical Candidates
const MOCK_CANDIDATES: Application[] = [
  {
    id: 'cand-amine',
    fullname: 'Amine Meziane',
    email: 'amine.meziane@gmail.com',
    whatsapp: '0552489130',
    university: 'Alger — Université des Sciences de la Santé (Ziania)',
    statusYear: 'Interne',
    pathChoice: 'editorial',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    status: 'pending',
    edRoles: ['✍️ Rédacteur de livres', '📝 Rédacteur de QCM'],
    edLevels: ['4ème année', '5ème année'],
    edModules: ['❤️ Cardiologie', '🫁 Pneumologie', '👶 Pédiatrie'],
    edHours: '8–12h',
    edWhy: 'Passionné de pédagogie médicale depuis mon externat, je souhaite structurer et clarifier les modules cliniques difficiles pour aider les promotions futures. L\'Externe est le seul projet d\'édition en Algérie qui correspond à mon niveau d\'exigence visuelle et scientifique.',
    tmProject: 'J\'ai rédigé un polycopié d\'aide au diagnostic ECG de 40 pages pour mon externat de cardiologie qui a été photocopié et utilisé par plus de 300 étudiants de ma promotion.',
    tmLongterm: 'Oui',
    notes: 'Profil exceptionnel. Interne très motivé avec une expérience de rédaction déjà avérée. À convoquer très rapidement pour l\'entretien.',
  },
  {
    id: 'cand-khadidja',
    fullname: 'Khadidja Benelhadj',
    email: 'k.benelhadj@outlook.com',
    whatsapp: '0663152011',
    university: 'Constantine — Salah Boubnider',
    statusYear: '5ème année',
    pathChoice: 'editorial',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    status: 'review',
    edRoles: ['✍️ Rédacteur de livres', '🔄 Mise à jour des livres'],
    edLevels: ['3ème année', '5ème année'],
    edModules: ['🛡️ Immunologie', '🤰 Gynécologie', '👶 Pédiatrie'],
    edHours: '5–8h',
    edWhy: 'Je trouve que les supports actuels de Pédiatrie manquent de clarté en Algérie. Je veux apporter mes fiches de synthèse colorées et mes mnémotechniques à la collection officielle L\'Externe.',
    tmProject: 'J\'ai traduit en français et adapté au contexte algérien l\'arbre décisionnel de prise en charge de la malnutrition de l\'OMS pour notre club scientifique de Constantine.',
    tmLongterm: 'Peut-être',
    notes: 'Dossier intéressant. Le module d\'Immunologie en 3e année est en cours de refonte, elle pourrait nous aider sur ce volet.',
  },
  {
    id: 'cand-yanis',
    fullname: 'Yanis Belkacem',
    email: 'yanis.graphics@gmail.com',
    whatsapp: '0770339944',
    university: 'Oran — Ahmed Ben Bella',
    statusYear: 'Médecin généraliste',
    pathChoice: 'editorial',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    status: 'accepted',
    edRoles: ['🎨 Designer de livres'],
    edTools: ['Adobe InDesign', 'Figma', 'Photoshop'],
    edPortfolio: 'https://behance.net/yanisbelkacem_med',
    edHours: '12h+',
    edWhy: 'Je combine une double compétence : diplômé en médecine et designer graphique freelance depuis 4 ans. La mise en page sous InDesign de manuels scolaires et universitaires complexes est ma spécialité.',
    tmProject: 'Mise en page complète d\'un journal médical universitaire de 120 pages pour la faculté de médecine d\'Oran.',
    tmLongterm: 'Oui',
    notes: 'Excellente maîtrise d\'InDesign, profil hybride médecin-designer extrêmement rare et recherché. Sa candidature a été acceptée directement pour chapeauter la mise en page de la collection de 6e année.',
  },
  {
    id: 'cand-meriem',
    fullname: 'Meriem Kaddour',
    email: 'meriem.kad@gmail.com',
    whatsapp: '0555998811',
    university: 'Tizi Ouzou — Mouloud Mammeri',
    statusYear: '4ème année',
    pathChoice: 'community',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
    status: 'pending',
    coCommittee: 'Marketing & Communication',
    coHours: '2–4h',
    coWhy: 'Je gère déjà le compte Instagram de notre club scientifique de faculté (4 000 abonnés) et j\'adore créer des carrousels d\'informations clairs et percutants sous Canva. Je veux aider L\'Externe à rayonner encore plus.',
    tmProject: 'J\'ai organisé une campagne de sensibilisation au dépistage précoce du cancer du sein à Tizi Ouzou, qui a attiré plus de 600 femmes de la région.',
    tmLongterm: 'Oui',
    notes: 'Bon profil dynamique pour la communication et l\'animation de notre communauté Instagram.',
  },
  {
    id: 'cand-riad',
    fullname: 'Riad Bouabdallah',
    email: 'riad.dev@gmail.com',
    whatsapp: '0551122334',
    university: 'Sétif — Ferhat Abbas',
    statusYear: 'Autre',
    pathChoice: 'community',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days ago
    status: 'rejected',
    coCommittee: 'Technologie',
    coHours: '2–4h',
    coWhy: 'Étudiant en informatique à Sétif, je souhaite apporter mon aide pour le développement de votre futur site internet et de la plateforme de lecture.',
    tmProject: 'J\'ai développé un site e-commerce de vêtements sous WordPress.',
    tmLongterm: 'Non',
    notes: 'Profil rejeté car nous recherchons une maîtrise de React, Next.js et TypeScript pour notre plateforme sécurisée et non pas du WordPress simple. De plus, il n\'est disponible qu\'à court terme.',
  },
];

export default function App() {
  const [dark, setDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true; // Default to dark mode for premium feel
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('applications');
    return saved ? JSON.parse(saved) : MOCK_CANDIDATES;
  });

  const [wizardOpen, setWizardOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [preselectedRoleId, setPreselectedRoleId] = useState<string | undefined>(undefined);

  // Sync theme with DOM
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);

  // Sync applications to localStorage
  useEffect(() => {
    localStorage.setItem('applications', JSON.stringify(applications));
  }, [applications]);

  const toggleTheme = () => setDark(!dark);

  const handleOpenWizard = (roleId?: string) => {
    setPreselectedRoleId(roleId);
    setWizardOpen(true);
  };

  const handleApplyForPosition = (roleId: string) => {
    handleOpenWizard(roleId);
  };

  const handleCloseWizard = () => {
    setWizardOpen(false);
    setPreselectedRoleId(undefined);
  };

  const handleFormSubmit = (formData: Omit<Application, 'id' | 'createdAt' | 'status'>) => {
    const newApp: Application = {
      ...formData,
      id: 'cand-' + Math.random().toString(36).substring(2, 11),
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    setApplications([newApp, ...applications]);
  };

  const handleUpdateStatus = (id: string, status: Application['status']) => {
    setApplications(
      applications.map((app) => (app.id === id ? { ...app, status } : app))
    );
  };

  const handleUpdateNotes = (id: string, notes: string) => {
    setApplications(
      applications.map((app) => (app.id === id ? { ...app, notes } : app))
    );
  };

  const handleDeleteApplication = (id: string) => {
    setApplications(applications.filter((app) => app.id !== id));
  };

  const handleSeedMockData = () => {
    setApplications(MOCK_CANDIDATES);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 dark:bg-[#050E25] dark:text-slate-100 transition-colors duration-500 relative overflow-hidden selection:bg-[#00E5FF]/20 selection:text-[#00E5FF]">
      {/* Floating morphing background blobs (Liquid Glass effect) */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#00E5FF]/10 blur-[120px] pointer-events-none liquid-blob-1"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-emerald-500/10 blur-[140px] pointer-events-none liquid-blob-2"></div>
      <div className="absolute top-[40%] right-[15%] w-[35vw] h-[35vw] rounded-full bg-indigo-500/10 blur-[110px] pointer-events-none liquid-blob-1"></div>

      {/* Header */}
      <Header
        dark={dark}
        toggleTheme={toggleTheme}
        onOpenWizard={() => handleOpenWizard()}
        onOpenDashboard={() => setDashboardOpen(true)}
      />

      {/* Main Contents */}
      <main className="relative z-10">
        {/* 1. Hero Landing Section */}
        <Hero onOpenWizard={() => handleOpenWizard()} />

        {/* 2. Who We Are Timeline Section */}
        <WhoWeAre />

        {/* 3. Our Impact Count-up Stats Section */}
        <Impact />

        {/* 4. Previous Work Bookshelf & page previews */}
        <PreviousWork />

        {/* 5. Bento Grid Gallery */}
        <Gallery />

        {/* 6. Active Careers / Vacancies Directory */}
        <OpenPositions onApplyForPosition={handleApplyForPosition} />
      </main>

      {/* Footer */}
      <Footer
        onOpenWizard={() => handleOpenWizard()}
        onOpenDashboard={() => setDashboardOpen(true)}
      />

      {/* Fullscreen Multistep Application Onboarding Wizard */}
      <AnimatePresence>
        {wizardOpen && (
          <RecruitmentWizard
            onClose={handleCloseWizard}
            onSubmit={handleFormSubmit}
            preselectedRoleId={preselectedRoleId}
          />
        )}
      </AnimatePresence>

      {/* Recruiter Backoffice Control Panel Dashboard */}
      <AnimatePresence>
        {dashboardOpen && (
          <RecruiterDashboard
            applications={applications}
            onUpdateStatus={handleUpdateStatus}
            onUpdateNotes={handleUpdateNotes}
            onDeleteApplication={handleDeleteApplication}
            onSeedMockData={handleSeedMockData}
            onClose={() => setDashboardOpen(false)}
            dark={dark}
            toggleTheme={toggleTheme}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
