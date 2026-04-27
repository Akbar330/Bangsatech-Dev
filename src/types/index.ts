export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export interface VisionMissionValue {
  id: string;
  title: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // References lucide-react icon Name
}

export type ProjectCategory = 'All' | 'Web' | 'Mobile' | 'Backend';

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  imageUrl: string;
  caseStudyUrl: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
}
