export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  label: string;
}

export interface PersonalInfo {
  name: string;
  tagline: string;
  subheading: string;
  bioIntro: string;
  detailedBio: string[];
  email: string;
  location: string;
  availabilityStatus: string;
  isOpenToWork: boolean;
  profileImage: string;
  resumePdfPath: string;
  animatedRoles: string[];
  socialLinks: {
    github: string;
    linkedin: string;
    email: string;
    twitter?: string;
  };
  technicalFocus: string[];
}

export const personalData: PersonalInfo = {
  name: "Adarsh Kumar",
  tagline: "Hey, I'm Adarsh Kumar.",
  subheading: "Building Intelligent Systems. Engineering the Future.",
  bioIntro: "I'm a Software Developer and AI Engineer passionate about building intelligent applications, exploring emerging technologies, and solving real-world problems through code.",
  detailedBio: [
    "I am a passionate software developer and AI engineer dedicated to designing scalable software systems and intelligent AI solutions. Having completed my B.Tech and currently pursuing my M.Tech, I continuously explore the intersection of artificial intelligence, machine learning, and robust software engineering.",
    "My technical focus spans across Python development, Deep Learning, Generative AI & LLMs, autonomous AI agents, and prompt engineering, alongside a solid grounding in cybersecurity fundamentals and cloud architectures.",
    "I believe in building software that is not only mathematically sound and performant, but also engineered to solve tangible real-world challenges through clean, maintainable code."
  ],
  email: "contact.adarshkumar.dev@gmail.com", // Editable placeholder
  location: "India",
  availabilityStatus: "Open to Opportunities",
  isOpenToWork: true,
  profileImage: "/images/profile/placeholder-avatar.svg",
  resumePdfPath: "/resume/Adarsh_Kumar_Resume.pdf",
  animatedRoles: [
    "Software Developer",
    "AI Engineer",
    "Machine Learning Enthusiast",
    "Generative AI Explorer"
  ],
  socialLinks: {
    github: "https://github.com", // Replace with your GitHub handle
    linkedin: "https://linkedin.com/in", // Replace with your LinkedIn handle
    email: "mailto:contact.adarshkumar.dev@gmail.com",
    twitter: "https://x.com"
  },
  technicalFocus: [
    "Python Development",
    "Machine Learning & Deep Learning",
    "Generative AI & LLMs",
    "AI Agents & Automation",
    "Prompt Engineering",
    "Cybersecurity Fundamentals",
    "Cloud Computing & DevOps",
    "Full-Stack Software Architecture"
  ]
};
