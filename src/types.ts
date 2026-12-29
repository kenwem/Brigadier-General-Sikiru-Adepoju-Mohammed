export type QuickFactIcon =
  | 'ShieldCheck'
  | 'GraduationCap'
  | 'Award'
  | 'Compass'
  | 'BookOpen'
  | 'Building2';

export interface QuickFact {
  id: string;
  icon: QuickFactIcon;
  title: string;
  desc: string;
}

export interface SiteSettings {
  siteName: string;
  shortName: string;
  rankTitle: string;
  heroRoleLine1: string;
  heroRoleLine2: string;
  heroRoleLine3: string;
  heroSubtitle: string;
  heroPortraitUrl: string;
  biographyPortraitUrl: string;
  commandBannerUrl: string;
  ndaCampusUrl?: string;
  naemeArmourUrl?: string;
  labImageUrl: string;
  keynoteHallUrl: string;
  awardsImageUrl: string;
  copyrightText: string;
  officialEmail: string;
  whatsappNumber?: string;
  primaryLocation: string;
  hometownLocation: string;
  corpsName: string;
  regularCourse: string;
  aboutFacts: QuickFact[];
}

export type CareerCategory = 'Command & Logistics' | 'Defence R&D' | 'Military Education' | 'International Assignment';

export interface CareerMilestone {
  id: string;
  period: string;
  title: string;
  institution: string;
  location: string;
  category: CareerCategory;
  summary: string;
  highlights: string[];
  position: number;
}

export interface EducationCredential {
  id: string;
  qualification: string;
  field: string;
  institution: string;
  country: string;
  category: 'Academic Degree' | 'Professional Qualification';
  yearLabel: string;
  details: string;
  position: number;
}

export type PublicationCategory =
  | 'Corrosion Engineering'
  | 'Defence Technology'
  | 'Keynote & STEM'
  | 'Additive Manufacturing';

export interface ResearchPublication {
  id: string;
  slug: string;
  title: string;
  category: PublicationCategory;
  author: string;
  date: string; // strict dd/mm/yyyy
  year: string;
  venue: string;
  excerpt: string;
  content: string;
  image: string;
  status: 'Published' | 'Draft';
  featured?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  position: number;
}

export type GalleryCategory =
  | 'Military & Command'
  | 'Defence Engineering'
  | 'Academic & Keynotes'
  | 'Awards & Recognition';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  year: string;
  location: string;
  caption: string;
  credit: string;
  imageUrl: string;
  featured?: boolean;
  position: number;
}

export type HonourType = 'Academic Award' | 'Military Commendation' | 'Global Alumni Award' | 'Professional Fellowship';

export interface HonourAward {
  id: string;
  year: string;
  title: string;
  conferringBody: string;
  type: HonourType;
  location: string;
  description: string;
  impactNote?: string;
  position: number;
}

export interface EndorsementItem {
  id: string;
  text: string;
  author: string;
  role: string;
  location: string;
  position: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  inquiryType: 'Official Protocol' | 'Keynote Speaking' | 'Engineering & R&D Advisory' | 'Academic Collaboration' | 'Media & Press';
  preferredDate?: string; // dd/mm/yyyy
  subject: string;
  message: string;
  status: 'Unread' | 'Read' | 'Responded';
  date: string; // dd/mm/yyyy
  createdAt: number;
}

export interface CommentRecord {
  id: string;
  collectionName: 'research';
  docId: string;
  docTitle: string;
  parentId?: string;
  userName: string;
  userEmail: string;
  isAdminAuthor: boolean;
  text: string;
  date: string; // dd/mm/yyyy
  createdAt: number;
  status: 'pending' | 'approved';
}

export interface ActivityEvent {
  id: string;
  type: 'message' | 'comment' | 'publication' | 'career' | 'honour' | 'settings';
  description: string;
  createdAt: number;
}

export interface ReferenceSource {
  id: string;
  title: string;
  publisher: string;
  summary: string;
  url?: string;
}
