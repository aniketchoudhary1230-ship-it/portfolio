export interface SkillItem {
  name: string;
  category: string;
  iconName: string;
  tag?: string;
  highlight?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages used for building software systems and data-intensive pipelines.",
    icon: "Code2",
    skills: [
      { name: "Python", category: "programming", iconName: "Terminal", highlight: true, tag: "Primary" },
      { name: "JavaScript", category: "programming", iconName: "Code", tag: "Frontend/Node" },
      { name: "TypeScript", category: "programming", iconName: "FileCode2", highlight: true, tag: "Type-Safe" },
      { name: "SQL", category: "programming", iconName: "Database", tag: "Data Queries" },
    ]
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Architecting intelligent algorithms, neural models, and generative workflows.",
    icon: "Brain",
    skills: [
      { name: "Machine Learning", category: "ai-ml", iconName: "Cpu", highlight: true, tag: "Supervised/Unsupervised" },
      { name: "Deep Learning", category: "ai-ml", iconName: "Network", highlight: true, tag: "Neural Nets" },
      { name: "Generative AI", category: "ai-ml", iconName: "Sparkles", highlight: true, tag: "GenAI" },
      { name: "LLMs", category: "ai-ml", iconName: "Bot", highlight: true, tag: "Transformers" },
      { name: "NLP", category: "ai-ml", iconName: "Languages", tag: "Text Processing" },
      { name: "AI Agents", category: "ai-ml", iconName: "Workflow", highlight: true, tag: "Autonomous" },
      { name: "Prompt Engineering", category: "ai-ml", iconName: "Sliders", tag: "Context Optimization" }
    ]
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    description: "Modern frameworks enabling web application delivery and ML experimentation.",
    icon: "Layers",
    skills: [
      { name: "React", category: "frameworks", iconName: "Component", tag: "Web UI" },
      { name: "FastAPI", category: "frameworks", iconName: "Zap", highlight: true, tag: "Async APIs" },
      { name: "Flask", category: "frameworks", iconName: "Server", tag: "Microservices" },
      { name: "Scikit-learn", category: "frameworks", iconName: "Activity", tag: "ML Pipelines" },
      { name: "TensorFlow / PyTorch", category: "frameworks", iconName: "Flame", highlight: true, tag: "Model Training" }
    ]
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description: "Principles of secure system architecture, defensive hygiene, and network safety.",
    icon: "ShieldAlert",
    skills: [
      { name: "Network Security", category: "cybersecurity", iconName: "Shield", tag: "Protocols & Firewalls" },
      { name: "Security Fundamentals", category: "cybersecurity", iconName: "Lock", tag: "Core Concepts" },
      { name: "Ethical Hacking Concepts", category: "cybersecurity", iconName: "KeyRound", tag: "Vulnerability Awareness" }
    ]
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    description: "Deployment, containerization, and version control infrastructure.",
    icon: "Cloud",
    skills: [
      { name: "Cloud Computing", category: "cloud-devops", iconName: "CloudCog", tag: "Infrastructure" },
      { name: "AWS / Azure / GCP (editable)", category: "cloud-devops", iconName: "ServerCrash", tag: "Cloud Providers" },
      { name: "Docker", category: "cloud-devops", iconName: "Box", highlight: true, tag: "Containers" },
      { name: "Git", category: "cloud-devops", iconName: "GitBranch", tag: "VCS" },
      { name: "GitHub", category: "cloud-devops", iconName: "Github", tag: "Collaboration/CI" }
    ]
  },
  {
    id: "tools",
    title: "Tools & Environment",
    description: "Daily developer tools and operating systems for rapid iteration.",
    icon: "Wrench",
    skills: [
      { name: "VS Code", category: "tools", iconName: "Laptop", tag: "IDE" },
      { name: "Jupyter Notebook", category: "tools", iconName: "BookOpen", tag: "Analysis/Lab" },
      { name: "Postman", category: "tools", iconName: "Send", tag: "API Testing" },
      { name: "Linux", category: "tools", iconName: "TerminalSquare", highlight: true, tag: "OS / Bash" }
    ]
  }
];
