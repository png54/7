export interface Book {
  id: string;
  title: string;
  specialty: string;
  year: '1ère année' | '2ème année' | '3ème année' | '4ème année' | '5ème année' | '6ème année' | string;
  description: string;
  badge?: string;
  stats?: {
    readers?: string;
    rating?: string;
    pages?: string;
  };
  objectives: string[];
  previewPages: string[]; // Watermarked sample page images/placeholders
  coverUrl: string; // Dynamic high-res book covers
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'printing' | 'students' | 'events' | 'production' | 'team' | 'packaging';
  imageUrl: string;
  aspect: 'landscape' | 'portrait' | 'square';
  description: string;
}

export interface Application {
  id: string;
  createdAt: string;
  status: 'pending' | 'review' | 'accepted' | 'rejected';
  notes?: string;
  
  // Personal Info
  fullname: string;
  email: string;
  whatsapp: string;
  university: string;
  statusYear: string; // Year of study or graduate status

  // Path Choice
  pathChoice: 'editorial' | 'community' | 'both';

  // Editorial Info
  edRoles?: string[];
  edLevels?: string[];
  edModules?: string[];
  edTools?: string[];
  edPortfolio?: string;
  edHours?: string;
  edWhy?: string;

  // Community Info
  coCommittee?: string;
  coHours?: string;
  coWhy?: string;

  // Teammate Info
  tmProject: string;
  tmLongterm: 'Oui' | 'Peut-être' | 'Non';
}

export interface Position {
  id: string;
  title: string;
  category: 'editorial' | 'community';
  icon: string;
  description: string;
  requirements: string[];
  perks: string[];
}
