export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  verificationUrl?: string;
  category: 'AI & Machine Learning' | 'Cloud & DevOps' | 'Cybersecurity' | 'Software Engineering';
  image?: string;
  skillsCovered: string[];
  isPlaceholder?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  category: 'Competition / Hackathon' | 'Academic' | 'Open Source / Community' | 'Recognition';
  date: string;
  organization: string;
  description: string;
  link?: string;
  badgeText?: string;
  isPlaceholder?: boolean;
}

export const certificationCategories = [
  'All Certifications',
  'AI & Machine Learning',
  'Cloud & DevOps',
  'Cybersecurity',
  'Software Engineering'
] as const;

export const certificationsData: Certification[] = [
  {
    id: "cert-ai-ml-placeholder",
    title: "Machine Learning & Deep Learning Specialization",
    issuer: "[Issuing Platform / Institution - Editable Placeholder]",
    issueDate: "2024",
    credentialId: "CERT-ML-2024-PLACEHOLDER",
    verificationUrl: "https://example.com/verify-cert",
    category: "AI & Machine Learning",
    image: "/images/certificates/cert-placeholder.svg",
    skillsCovered: ["Supervised Learning", "Neural Networks", "TensorFlow / PyTorch", "Model Evaluation"],
    isPlaceholder: true
  },
  {
    id: "cert-cloud-placeholder",
    title: "Cloud Computing Fundamentals & Architecture",
    issuer: "[Cloud Provider / Platform - Editable Placeholder]",
    issueDate: "2024",
    credentialId: "CERT-CLOUD-2024-PLACEHOLDER",
    verificationUrl: "https://example.com/verify-cert",
    category: "Cloud & DevOps",
    image: "/images/certificates/cert-placeholder.svg",
    skillsCovered: ["Cloud Concepts", "Virtual Machines", "Containerization", "Storage & IAM"],
    isPlaceholder: true
  },
  {
    id: "cert-security-placeholder",
    title: "Cybersecurity Fundamentals & Network Defense",
    issuer: "[Security Institute / Academy - Editable Placeholder]",
    issueDate: "2023",
    credentialId: "CERT-SEC-2023-PLACEHOLDER",
    verificationUrl: "https://example.com/verify-cert",
    category: "Cybersecurity",
    image: "/images/certificates/cert-placeholder.svg",
    skillsCovered: ["Threat Modeling", "Network Protocols", "Defensive Hardening", "OWASP Standards"],
    isPlaceholder: true
  },
  {
    id: "cert-python-placeholder",
    title: "Advanced Python & Software Engineering Practices",
    issuer: "[Professional Academy - Editable Placeholder]",
    issueDate: "2023",
    credentialId: "CERT-PY-2023-PLACEHOLDER",
    verificationUrl: "https://example.com/verify-cert",
    category: "Software Engineering",
    image: "/images/certificates/cert-placeholder.svg",
    skillsCovered: ["Object-Oriented Design", "Async Programming", "Testing & Debugging", "REST APIs"],
    isPlaceholder: true
  }
];

export const achievementsData: Achievement[] = [
  {
    id: "achievement-hackathon-1",
    title: "Technical Hackathon Finalist / Participant",
    category: "Competition / Hackathon",
    date: "2024",
    organization: "[Hackathon Name / Organizer - Editable Placeholder]",
    description: "Designed and built an AI-powered prototype within 36 hours addressing automated workflow intelligence, collaborating with fellow engineers.",
    badgeText: "Finalist (Editable)",
    link: "https://example.com",
    isPlaceholder: true
  },
  {
    id: "achievement-academic-1",
    title: "M.Tech Academic Excellence & Research Entry",
    category: "Academic",
    date: "2024",
    organization: "[University Name - Editable Placeholder]",
    description: "Admitted into advanced Master of Technology degree program focusing on specialized Artificial Intelligence, Machine Learning, and Software Systems.",
    badgeText: "M.Tech Scholar",
    isPlaceholder: true
  },
  {
    id: "achievement-community-1",
    title: "Technical Community Contributor & Peer Mentor",
    category: "Open Source / Community",
    date: "2023 - Present",
    organization: "[Student Chapter / Developer Club - Editable Placeholder]",
    description: "Conducted peer code walkthrough sessions on Python programming, Git workflows, and modern machine learning foundations for junior students.",
    badgeText: "Community Mentor",
    isPlaceholder: true
  }
];
