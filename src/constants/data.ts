import type { NavLink, Stat, VisionMissionValue, Service, Project, ProjectCategory } from '../types';

export const Akbar330 = 'Akbar330';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export const COMPANY_STORY = "Founded on the belief that great software starts with great understanding. Bangsa Tech Dev bridges the gap between complex business challenges and elegant, scalable digital solutions.";

export const ABOUT_CARDS: VisionMissionValue[] = [
  {
    id: "vision",
    title: "Our Vision",
    description: "To be the architectural cornerstone for transformative digital platforms globally."
  },
  {
    id: "mission",
    title: "Our Mission",
    description: "Empowering businesses through clean code, modern architecture, and exceptional user experiences."
  },
  {
    id: "values",
    title: "Core Values",
    description: "Integrity, minimal complexity, extreme ownership, and relentless innovation."
  }
];

export const STATS: Stat[] = [
  { id: 'projects', label: 'Projects', value: 50, suffix: '+' },
  { id: 'clients', label: 'Clients', value: 12, suffix: '+' },
  { id: 'years', label: 'Years', value: 3, suffix: '+' },
  { id: 'engineers', label: 'Engineers', value: 10, suffix: '+' },
];

export const SERVICES: Service[] = [
  {
    id: 'web',
    title: 'Web Application Development',
    description: 'Scalable, performant React and Next.js applications tailored to complex business workflows.',
    iconName: 'Layout'
  },
  {
    id: 'mobile',
    title: 'Mobile App Development',
    description: 'Native-feel iOS and Android applications built with React Native and modern frameworks.',
    iconName: 'Smartphone'
  },
  {
    id: 'backend',
    title: 'Backend & API Engineering',
    description: 'Robust REST and GraphQL APIs architected with Node.js, Python, and Go.',
    iconName: 'Server'
  },
  {
    id: 'uiux',
    title: 'UI/UX Design & Prototyping',
    description: 'User-centric wireframing and high-fidelity prototyping driven by data.',
    iconName: 'Layers'
  },
  {
    id: 'cloud',
    title: 'Cloud Infrastructure & DevOps',
    description: 'Automated CI/CD, AWS/GCP deployments, and secure scalable containerization.',
    iconName: 'Cloud'
  },
  {
    id: 'audit',
    title: 'Technical Consulting & Code Audit',
    description: 'Deep-dive security architecture auditing and legacy system modernization.',
    iconName: 'Code'
  }
];

export const PROJECT_CATEGORIES: ProjectCategory[] = ['All', 'Web', 'Mobile', 'Backend'];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'FinTech Dashboard',
    description: 'Real-time financial analytics application with dynamic data visualization.',
    category: 'Web',
    tags: ['React', 'TypeScript', 'Tailwind'],
    imageUrl: 'fintech-mock',
    caseStudyUrl: '#'
  },
  {
    id: 'p2',
    title: 'HealthTrack App',
    description: 'Patient monitoring platform enabling remote consultations and metric tracking.',
    category: 'Mobile',
    tags: ['React Native', 'Firebase', 'Node'],
    imageUrl: 'health-mock',
    caseStudyUrl: '#'
  },
  {
    id: 'p3',
    title: 'Logistics Core API',
    description: 'High-throughput microservices backend routing global supply chain queries.',
    category: 'Backend',
    tags: ['Go', 'PostgreSQL', 'Docker'],
    imageUrl: 'logistics-mock',
    caseStudyUrl: '#'
  },
  {
    id: 'p4',
    title: 'EduPlatform Frontend UX',
    description: 'Overhaul of a massive e-learning portal serving 100k+ concurrent students.',
    category: 'Web',
    tags: ['Vue 3', 'Pinia', 'Vite'],
    imageUrl: 'edu-mock',
    caseStudyUrl: '#'
  },
  {
    id: 'p5',
    title: 'SmartCity IoT Gateway',
    description: 'Data ingestion server pipeline bridging edge sensors to central dashboards.',
    category: 'Backend',
    tags: ['Python', 'MQTT', 'AWS'],
    imageUrl: 'iot-mock',
    caseStudyUrl: '#'
  },
  {
    id: 'p6',
    title: 'Retail POS System',
    description: 'Hybrid tablet application for modern storefront interactions and inventory.',
    category: 'Mobile',
    tags: ['Swift', 'Kotlin', 'React Native'],
    imageUrl: 'retail-mock',
    caseStudyUrl: '#'
  }
];

// Framer Motion shared animation tokens
export const ANIMATION_TOKENS = {
  fadeUp: {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.6, ease: "easeOut" }
  },
  fadeIn: {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.5 }
  },
  staggerContainer: {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, amount: 0.15 },
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  },
  staggerItem: {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" }
  },
  scaleUp: {
    initial: { scale: 0.95, opacity: 0 },
    whileInView: { scale: 1, opacity: 1 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.5 }
  }
};
