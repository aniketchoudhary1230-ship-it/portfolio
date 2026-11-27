export interface Experience {
  id: string;
  organization: string;
  position: string;
  type: 'Internship' | 'Full-Time' | 'Part-Time' | 'Contract' | 'Research Fellowship';
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  location: string;
  responsibilities: string[];
  technologies: string[];
  keyLearnings: string[];
  certificateUrl?: string;
  isPlaceholder?: boolean;
}

export const experiencesData: Experience[] = [
  {
    id: "internship-1",
    organization: "[Organization / Company Name 1 - Editable Placeholder]",
    position: "Software Developer Intern",
    type: "Internship",
    startDate: "June 2024",
    endDate: "August 2024",
    isCurrent: false,
    location: "Hybrid / Remote (Editable)",
    responsibilities: [
      "Collaborated with the engineering team to design and implement backend service components using Python and modern web frameworks.",
      "Participated in agile sprints, code reviews, and contributed to modular feature branches and unit test suites.",
      "Assisted in optimizing database queries and API response times for internal tooling workflows.",
      "Researched and integrated third-party APIs with secure error handling and logging."
    ],
    technologies: ["Python", "FastAPI / Flask", "Git", "REST APIs", "SQL", "Docker"],
    keyLearnings: [
      "Gained hands-on experience with production-level software development life cycle (SDLC).",
      "Learned best practices for API contract design and defensive exception handling."
    ],
    certificateUrl: "#", // Replace with actual credential or certificate URL
    isPlaceholder: true
  },
  {
    id: "internship-2",
    organization: "[Organization / AI Lab Name 2 - Editable Placeholder]",
    position: "AI / Machine Learning Intern",
    type: "Internship",
    startDate: "January 2024",
    endDate: "May 2024",
    isCurrent: false,
    location: "On-site / Remote (Editable)",
    responsibilities: [
      "Assisted in preprocessing, cleaning, and tokenizing large unstructured datasets for machine learning experimentation.",
      "Implemented and evaluated baseline deep learning models using PyTorch / Scikit-learn pipelines.",
      "Conducted exploratory data analysis (EDA) and created visual performance evaluation dashboards.",
      "Contributed to prompt testing, evaluation metrics, and documentation for generative AI prototypes."
    ],
    technologies: ["Python", "PyTorch", "Scikit-Learn", "Pandas", "Jupyter", "LLMs"],
    keyLearnings: [
      "Deepened practical understanding of feature engineering and loss function tuning.",
      "Gained insight into evaluating generative model outputs and mitigating bias."
    ],
    certificateUrl: "#",
    isPlaceholder: true
  },
  {
    id: "internship-3",
    organization: "[Technology Intern / Research Project - Editable Placeholder]",
    position: "Technical Project Intern",
    type: "Internship",
    startDate: "August 2023",
    endDate: "November 2023",
    isCurrent: false,
    location: "Remote (Editable)",
    responsibilities: [
      "Developed interactive user interfaces and integrated frontend components with RESTful backend endpoints.",
      "Explored security fundamentals and conducted vulnerability audits across internal test services.",
      "Documented technical specifications, architecture diagrams, and onboarding guides for student developer teams."
    ],
    technologies: ["Python", "JavaScript / React", "Linux", "Git", "Network Security Basics"],
    keyLearnings: [
      "Learned effective collaboration across cross-functional engineering teams.",
      "Strengthened problem-solving speed when diagnosing edge-case bugs in complex environments."
    ],
    certificateUrl: "#",
    isPlaceholder: true
  }
];
