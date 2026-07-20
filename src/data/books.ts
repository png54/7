import { Book } from '../types';

export const BOOKS: Book[] = [
  {
    id: 'anatomy-1',
    title: 'Anatomie Clinique: Membre Supérieur & Thorax',
    specialty: 'Anatomie',
    year: '1ère année',
    description: 'Une approche révolutionnaire de l\'anatomie humaine combinant des schémas vectoriels ultra-précis, des corrélations cliniques directes et des fiches mémos de révision rapide pour les examens de première année.',
    badge: 'Bestseller',
    stats: {
      readers: '4,500+ étudiants',
      rating: '4.9/5',
      pages: '280 pages'
    },
    objectives: [
      'Maîtriser l\'ostéologie, la myologie et l\'angio-neurologie du membre supérieur.',
      'Comprendre la mécanique respiratoire et l\'anatomie topographique du médiastin.',
      'Savoir appliquer l\'anatomie descriptive aux cas cliniques d\'urgence (fractures, luxations, pneumothorax).'
    ],
    coverUrl: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&q=80&w=400',
    previewPages: [
      'page-1-anatomy',
      'page-2-anatomy',
      'page-3-anatomy',
      'page-4-anatomy'
    ]
  },
  {
    id: 'immunology-3',
    title: 'Immunologie Fondamentale & Clinique',
    specialty: 'Immunologie',
    year: '3ème année',
    description: 'Un guide exhaustif pour décrypter le système immunitaire, du développement des lymphocytes aux dérèglements pathologiques (auto-immunité, hypersensibilités, déficits immunitaires).',
    badge: 'Nouveau',
    stats: {
      readers: '2,800+ étudiants',
      rating: '4.8/5',
      pages: '196 pages'
    },
    objectives: [
      'Différencier l\'immunité innée et adaptative à l\'échelle cellulaire et moléculaire.',
      'Comprendre le complexe majeur d\'histocompatibilité (CMH) et la présentation d\'antigènes.',
      'Analyser les mécanismes physiopathologiques des allergies et des maladies auto-immunes fréquentes en Algérie.'
    ],
    coverUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=400',
    previewPages: [
      'page-1-immuno',
      'page-2-immuno',
      'page-3-immuno'
    ]
  },
  {
    id: 'cardio-4',
    title: 'Cardiologie Thérapeutique & ECG',
    specialty: 'Cardiologie',
    year: '4ème année',
    description: 'Le compagnon idéal pour le stage et le module de cardiologie. Incorpore l\'interprétation méthodique des tracés ECG, la prise en charge de l\'insuffisance cardiaque et les urgences coronariennes selon les dernières recommandations internationales.',
    badge: 'Incontournable',
    stats: {
      readers: '6,200+ étudiants',
      rating: '4.95/5',
      pages: '340 pages'
    },
    objectives: [
      'Lire de façon systématique et rapide n\'importe quel tracé ECG aux urgences.',
      'Prendre en charge un syndrome coronaire aigu (SCA) et l\'œdème aigu du poumon (OAP).',
      'Assimiler l\'arbre décisionnel thérapeutique de l\'HTA et des valvulopathies.'
    ],
    coverUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=400',
    previewPages: [
      'page-1-cardio',
      'page-2-cardio',
      'page-3-cardio',
      'page-4-cardio'
    ]
  },
  {
    id: 'pediatrics-5',
    title: 'Pédiatrie Clinique: Du Nouveau-Né à l\'Adolescent',
    specialty: 'Pédiatrie',
    year: '5ème année',
    description: 'Un ouvrage chaleureux et didactique abordant la croissance, le développement psychomoteur, la nutrition et les pathologies infectieuses et métaboliques infantiles en Algérie.',
    badge: 'Recommandé',
    stats: {
      readers: '3,100+ étudiants',
      rating: '4.7/5',
      pages: '220 pages'
    },
    objectives: [
      'Évaluer la croissance staturo-pondérale et le développement psychomoteur selon les courbes algériennes.',
      'Maîtriser le calendrier national de vaccination et le traitement des diarrhées aiguës.',
      'Savoir diagnostiquer et traiter la déshydratation aiguë et la dénutrition protéino-énergétique.'
    ],
    coverUrl: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=400',
    previewPages: [
      'page-1-pedia',
      'page-2-pedia',
      'page-3-pedia'
    ]
  },
  {
    id: 'umc-6',
    title: 'Urgences Médico-Chirurgicales de l\'Adulte',
    specialty: 'Urgences',
    year: '6ème année',
    description: 'Conçu spécifiquement pour l\'interne de garde. Des protocoles de réanimation clairs, des gestes de chirurgie d\'urgence illustrés étape par étape et des conduites à tenir devant les grands syndromes de détresse vitale.',
    badge: 'Bestseller',
    stats: {
      readers: '5,500+ internes',
      rating: '4.92/5',
      pages: '410 pages'
    },
    objectives: [
      'Reconnaître et stabiliser un état de choc (septique, cardiogénique, anaphylactique, hypovolémique).',
      'Réaliser de manière sécurisée une intubation orotrachéale et une pose de voie centrale.',
      'Maîtriser les protocoles de triage et l\'interprétation des gaz du sang (GDS).'
    ],
    coverUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=400',
    previewPages: [
      'page-1-umc',
      'page-2-umc',
      'page-3-umc',
      'page-4-umc'
    ]
  }
];

export interface PreviewContent {
  title: string;
  chapter: string;
  pageNumber: number;
  sections: {
    heading?: string;
    text: string;
    isClinical?: boolean;
    isKeyPoints?: boolean;
    bulletPoints?: string[];
  }[];
}

export const PREVIEW_CONTENTS: Record<string, PreviewContent> = {
  'page-1-anatomy': {
    title: 'Anatomie Descriptive de la Clavicule',
    chapter: 'Chapitre I : Squelette du Membre Supérieur',
    pageNumber: 15,
    sections: [
      {
        heading: '1. Introduction et Situation',
        text: 'La clavicule est un os long, pair et asymétrique, situé à la partie antéro-supérieure du thorax. Allongée transversalement entre le sternum en dedans et l\'acromion en dehors, elle dessine un "S" italique étiré, convexe en dedans et concave en dehors.'
      },
      {
        heading: '2. Morphologie Externe',
        text: 'On lui décrit deux faces (supérieure et inférieure), deux bords (antérieur et postérieur) et deux extrémités (médiale et latérale) :',
        bulletPoints: [
          'Face supérieure : Lisse dans sa partie moyenne, elle donne insertion au muscle deltoïde en dehors et au grand pectoral en dedans.',
          'Face inférieure : Présente la gouttière du muscle sous-clavier à sa partie moyenne et l\'empreinte du ligament costo-claviculaire en dedans.',
          'Extrémité médiale (sternale) : Volumineuse, elle s\'articule avec le sternum et le premier cartilage costal.',
          'Extrémité latérale (acromiale) : Aplatie de haut en bas, elle s\'articule avec l\'acromion.'
        ]
      },
      {
        heading: 'Clinique — Fractures de la Clavicule',
        text: 'La clavicule est l\'os le plus fréquemment fracturé de l\'organisme (environ 5% de toutes les fractures). Le siège le plus électif est l\'union du tiers moyen et du tiers externe (point de faiblesse où l\'os change de courbure). Le fragment interne est généralement tiré vers le haut par le muscle sterno-cléido-mastoïdien (SCM), tandis que le fragment externe est abaissé par le poids du membre supérieur.',
        isClinical: true
      }
    ]
  },
  'page-2-anatomy': {
    title: 'Le Muscle Grand Pectoral (Pectoralis Major)',
    chapter: 'Chapitre II : Myologie de la Ceinture Scapulaire',
    pageNumber: 38,
    sections: [
      {
        heading: '1. Origine et Insertions',
        text: 'Le muscle grand pectoral est un muscle large, puissant et triangulaire, formant la paroi antérieure de l\'aisselle. Il se compose de trois faisceaux distincts :',
        bulletPoints: [
          'Faisceau claviculaire : S\'insère sur les 2/3 médiaux du bord antérieur de la clavicule.',
          'Faisceau sterno-costal : S\'insère sur la face antérieure du sternum et les cartilages costaux de la 1ère à la 6ème côte.',
          'Faisceau abdominal : S\'insère sur la partie supérieure de la gaine du muscle droit de l\'abdomen.'
        ]
      },
      {
        heading: '2. Trajet et Terminaison',
        text: 'Les fibres convergent en un tendon plat en forme de "U" ouvert en haut qui s\'insère sur la lèvre externe de la coulisse bicipitale (sillon intertuberculaire) de l\'humérus.'
      },
      {
        heading: 'Points Clés à Retenir',
        text: 'L\'action principale du grand pectoral est l\'adduction et la rotation interne du bras au niveau de l\'articulation scapulo-humérale. Il est également élévateur du tronc lorsque les bras sont fixés (muscle de la grimpe). Il est innervé par les nerfs pectoraux latéral et médial (C5-T1).',
        isKeyPoints: true
      }
    ]
  },
  'page-1-immuno': {
    title: 'Les Organes Lymphoïdes Primaires',
    chapter: 'Chapitre I : Organisation Générale du Système Immunitaire',
    pageNumber: 12,
    sections: [
      {
        heading: '1. Le Thymus et la T-Lymphopoïèse',
        text: 'Le thymus est un organe lympho-épithélial bilobé situé dans le médiastin antérieur supérieur. C\'est le site de maturation et de sélection des lymphocytes T. Il subit une involution physiologique après la puberté, mais conserve une activité résiduelle tout au long de la vie.'
      },
      {
        heading: '2. La Moelle Osseuse : Origine de l\'Hématopoïèse',
        text: 'La moelle osseuse (red marrow) est présente dans les os plats (sternum, côtes, bassin) et les épiphyses des os longs. C\'est l\'organe central de production de toutes les cellules sanguines, y compris les lymphocytes B (B-Lymphopoïèse) qui y subissent leur sélection négative.'
      },
      {
        heading: 'Focus Clinique — Syndrome de DiGeorge',
        text: 'Le syndrome de DiGeorge (microdélétion 22q11.2) entraîne une aplasie ou hypoplasie thymique par défaut de développement des 3ème et 4ème poches pharyngiennes. Cliniquement, il se manifeste par un déficit immunitaire cellulaire profond (absence de lymphocytes T), des cardiopathies congénitales et une hypocalcémie néonatale (par hypoplasie des glandes parathyroïdes).',
        isClinical: true
      }
    ]
  },
  'page-1-cardio': {
    title: 'Interprétation Systématique de l\'ECG',
    chapter: 'Chapitre III : Sémiologie Électrocardiographique',
    pageNumber: 42,
    sections: [
      {
        heading: '1. L\'Analyse Fondamentale en 6 Étapes',
        text: 'Pour ne passer à côté d\'aucune anomalie, chaque tracé ECG doit être analysé de manière stricte et séquentielle :',
        bulletPoints: [
          'Le Rythme : Est-il sinusal ? (Onde P positive en D1-D2, suivie d\'un QRS, régulière).',
          'La Fréquence : Rythme de dépolarisation ventriculaire (Fréquence = 300 / nombre de grands carreaux entre deux QRS).',
          'L\'Axe des QRS : Normalement situé entre -30° et +90° (Positif en D1 et en D2/aVF).',
          'L\'Onde P : Témoin de la dépolarisation auriculaire (durée < 120ms, amplitude < 2.5mm).',
          'L\'Espace PR : Temps de conduction auriculo-ventriculaire (normalement entre 120ms et 200ms).',
          'Le Complexe QRS & Segment ST : Recherche d\'hypertrophie, de bloc de branche ou de syndrome coronaire aigu.'
        ]
      },
      {
        heading: 'Clinique — Le Syndrome de Wolff-Parkinson-White',
        text: 'Le syndrome de WPW est causé par la présence d\'une voie de conduction accessoire (le faisceau de Kent) reliant directement l\'oreillette au ventricule sans passer par le nœud auriculo-ventriculaire. L\'ECG caractéristique montre un espace PR court (< 120ms) associé à un empâtement du début du QRS appelé "Onde Delta", traduisant la pré-excitation ventriculaire. Risque élevé de tachyarythmies réentrantes.',
        isClinical: true
      }
    ]
  },
  'page-1-umc': {
    title: 'Le Choc Anaphylactique : Reconnaître et Agir',
    chapter: 'Chapitre II : Protocoles de Réanimation Immédiate',
    pageNumber: 24,
    sections: [
      {
        heading: '1. Diagnostic Clinique d\'Urgence',
        text: 'Le choc anaphylactique est une urgence vitale absolue causée par une réaction d\'hypersensibilité systémique immédiate (Type I médiée par les IgE). Il associe une défaillance circulatoire (hypotension, tachycardie) à des signes cutanéo-muqueux (urticaire géante, œdème de Quincke) et/ou respiratoires (bronchospasme, stridor par œdème laryngé).'
      },
      {
        heading: 'Protocole de Prise en Charge Immédiate',
        text: 'L\'Adrénaline par voie intramusculaire (IM) est le traitement de première ligne incontestable. Ne jamais retarder son administration !',
        bulletPoints: [
          'Adrénaline IM : 0.5 mg chez l\'adulte (dilution 1/1000, soit 0.5 mL) à répéter toutes les 5 à 15 minutes si nécessaire.',
          'Positionnement : Décubitus dorsal avec surélévation des membres inférieurs (sauf détresse respiratoire majeure).',
          'Oxygénothérapie : 10 à 15 L/min au masque à haute concentration.',
          'Remplissage vasculaire rapide : Cristalloïdes (Sérum Salé Isotonique 0.9%) de 1 à 2 Litres chez l\'adulte.'
        ],
        isKeyPoints: true
      }
    ]
  }
};
