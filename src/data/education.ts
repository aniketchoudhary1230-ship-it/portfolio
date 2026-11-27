export interface Education {
  id: string;
  degree: string;
  shortDegree: string;
  institution: string;
  specialization: string;
  startYear: string;
  endYear: string;
  status: 'Completed' | 'Currently Pursuing';
  score?: string; // CGPA or percentage (optional)
  location: string;
  highlights: string[];
  coursework: string[];
  isPlaceholder?: boolean;
}

export const educationData: Education[] = [
  {
    id: "mtech-degree",
    degree: "Master of Technology (M.Tech)",
    shortDegree: "M.Tech",
    institution: "[University / Institute Name - Editable Placeholder]",
    specialization: "Computer Science & Engineering / AI & Data Science (Editable)",
    startYear: "2024",
    endYear: "Present",
    status: "Currently Pursuing",
    score: "In Progress",
    location: "India (Editable)",
    highlights: [
      "Advanced research and coursework in Artificial Intelligence, Deep Learning architectures, and scalable systems.",
      "Engaged in experimental exploration of generative models, autonomous agents, and distributed computing.",
      "Participating in technical seminars, laboratory projects, and peer knowledge exchanges."
    ],
    coursework: [
      "Advanced Machine Learning",
      "Deep Learning & Neural Networks",
      "High Performance Computing",
      "Advanced Cloud Architectures",
      "Information & Network Security"
    ],
    isPlaceholder: true
  },
  {
    id: "btech-degree",
    degree: "Bachelor of Technology (B.Tech)",
    shortDegree: "B.Tech",
    institution: "[University / Institute Name - Editable Placeholder]",
    specialization: "Computer Science & Engineering (Editable)",
    startYear: "2020",
    endYear: "2024",
    status: "Completed",
    score: "First Class with Distinction (Editable)",
    location: "India (Editable)",
    highlights: [
      "Completed rigorous four-year engineering curriculum with focus on software engineering, data structures, and algorithmic problem solving.",
      "Successfully built and presented capstone engineering projects demonstrating full-stack and machine learning concepts.",
      "Active participant in technical student clubs, hackathons, and open-source learning communities."
    ],
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Python/C++)",
      "Database Management Systems (DBMS)",
      "Operating Systems & Linux Kernel Concepts",
      "Computer Networks & Cyber Security"
    ],
    isPlaceholder: true
  }
];
