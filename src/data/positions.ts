import { Position } from '../types';

export const POSITIONS: Position[] = [
  {
    id: 'pos-writer',
    title: 'Rédacteur Médical — Livres & QCM',
    category: 'editorial',
    icon: 'PenTool',
    description: 'Vous êtes externe d\'année supérieure, interne ou résident et passionné d\'enseignement ? Rejoignez notre pôle de création scientifique pour rédiger des cours didactiques, concevoir des cas cliniques et formuler des QCM de haut niveau conformes aux programmes officiels.',
    requirements: [
      'Étudiant en médecine de 4ème, 5ème, 6ème année, interne ou résident.',
      'Excellente maîtrise académique des modules sélectionnés (notes d\'examens ou classement au concours de résidanat appréciés).',
      'Esprit de synthèse rigoureux et capacité à expliquer simplement des concepts pathologiques complexes.',
      'Français académique irréprochable.'
    ],
    perks: [
      'Contrat d\'auteur avec partage des bénéfices (royalties) sur chaque livre vendu auquel vous contribuez.',
      'Votre nom en couverture en tant que membre officiel du comité de rédaction L\'Externe.',
      'Revue par les pairs et encadrement par des résidents et assistants universitaires pour monter en compétences scientifiques.'
    ]
  },
  {
    id: 'pos-illustrator',
    title: 'Illustrateur Médical & Scientifique',
    category: 'editorial',
    icon: 'Palette',
    description: 'Donnez vie au savoir. Vous travaillerez main dans la main avec nos rédacteurs pour convertir des descriptions anatomiques ou des processus physiopathologiques complexes en schémas vectoriels élégants, clairs et ultra-pédagogiques.',
    requirements: [
      'Excellente maîtrise d\'un outil vectoriel (Adobe Illustrator, Figma, ou équivalent).',
      'Notions solides en anatomie humaine et en biologie cellulaire (profil médical ou paramédical très fortement apprécié).',
      'Portfolio démontrant une capacité à produire des dessins techniques ou des infographies claires.'
    ],
    perks: [
      'Rémunération compétitive à la tâche ou par projet d\'illustration de livre.',
      'Impact visuel direct sur des dizaines de milliers d\'étudiants en Algérie.',
      'Liberté créative totale dans l\'établissement de la charte visuelle des nouveaux modules.'
    ]
  },
  {
    id: 'pos-designer',
    title: 'Designer Graphique & Infographiste (InDesign)',
    category: 'editorial',
    icon: 'BookOpen',
    description: 'Prenez en charge l\'esthétique physique de nos livres. Vous serez responsable de la mise en page (layout) de nos manuels sur Adobe InDesign, en veillant à la clarté typographique, au respect des marges et au confort de lecture de nos lecteurs.',
    requirements: [
      'Maîtrise complète d\'Adobe InDesign (indispensable) et de la préparation de fichiers pré-presse.',
      'Sensibilité aiguë pour la typographie, la hiérarchie de l\'information et la mise en page de type "startup" (grilles aérées, design minimaliste).',
      'Rigueur extrême et souci du détail (zéro coquille, alignements parfaits).'
    ],
    perks: [
      'Rémunération par projet de livre mis en page.',
      'Possibilité de travailler de manière flexible et 100% à distance.',
      'Développement d\'une expertise rare dans l\'édition de manuels scolaires et universitaires haut de gamme.'
    ]
  },
  {
    id: 'pos-cm',
    title: 'Community Manager & Créateur de Contenu',
    category: 'community',
    icon: 'Megaphone',
    description: 'Animez notre communauté de plus de 50 000 lecteurs. Vous concevrez la stratégie éditoriale sur nos réseaux sociaux (Instagram, Facebook, Telegram), rédigerez des posts engageants, créerez des infographies pédagogiques ou des reels dynamiques pour promouvoir l\'excellence éducative.',
    requirements: [
      'Maîtrise des codes d\'Instagram (Stories, Reels, carrousels) et de Canva ou Figma.',
      'Excellente plume en français et en arabe dialectal (Darija) pour un ton authentique et inspirant.',
      'Passionné(e) de communication, créatif(ve) et autonome.'
    ],
    perks: [
      'Bénévole avec possibilité de rémunération selon la croissance de la marque et les campagnes de lancement.',
      'Accès exclusif à tous nos événements, salons et ateliers de formation interne.',
      'Rôle stratégique majeur au cœur d\'une des marques médicales les plus dynamiques d\'Algérie.'
    ]
  },
  {
    id: 'pos-dev',
    title: 'Développeur Web / Mobile (React)',
    category: 'community',
    icon: 'Code',
    description: 'Préparez l\'avenir numérique de L\'Externe. Vous participerez au développement de notre site web de recrutement, à notre future plateforme de lecture sécurisée en ligne et à nos futurs outils d\'apprentissage interactifs (flashcards, quiz).',
    requirements: [
      'Maîtrise de React, TypeScript et Tailwind CSS (la maîtrise de Next.js et de Node.js est un énorme plus).',
      'Intérêt pour la sécurité des données, l\'UX fluide et les micro-interactions élégantes (Framer Motion).',
      'Capacité à écrire du code propre, modulaire et documenté.'
    ],
    perks: [
      'Travail collaboratif dans une stack technique moderne et performante.',
      'Possibilité de transition vers un poste de Lead Developer rémunéré lors du lancement de la plateforme SaaS de L\'Externe.',
      'Une ligne d\'impact majeure pour votre portfolio de développeur (projet réel à fort trafic).'
    ]
  }
];
