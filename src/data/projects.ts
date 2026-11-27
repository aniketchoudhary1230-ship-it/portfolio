export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'AI / ML' | 'Generative AI' | 'Web Development' | 'Cybersecurity' | 'Cloud Computing';
  image: string;
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  featured: boolean;
  status: 'In Progress' | 'Prototype' | 'Completed' | 'Research Concept';
  details: {
    overview: string;
    problemStatement: string;
    solution: string;
    architecture: string[];
    keyFeatures: string[];
    challengesLearnings: string[];
  };
}

export const projectCategories = [
  'All Projects',
  'AI / ML',
  'Generative AI',
  'Web Development',
  'Cybersecurity',
  'Cloud Computing'
] as const;

export const projectsData: Project[] = [
  {
    id: "autonomous-ai-agent-framework",
    title: "Autonomous Multi-Agent Task Orchestrator",
    tagline: "Collaborative multi-agent system executing complex workflows via LLM reasoning.",
    description: "An experimental modular framework for deploying cooperative AI agents capable of web-research, tool calling, and structured synthesis.",
    category: "Generative AI",
    image: "/images/projects/project-agent-orchestrator.svg",
    technologies: ["Python", "LangChain", "FastAPI", "OpenAI / Claude API", "Docker"],
    githubUrl: "https://github.com/placeholder/ai-agent-orchestrator",
    liveDemoUrl: "https://demo.example.com/ai-agent-orchestrator",
    featured: true,
    status: "Prototype",
    details: {
      overview: "A lightweight research-oriented framework demonstrating how specialized autonomous agents collaborate to break down multifaceted analytical requests into actionable subtasks.",
      problemStatement: "Monolithic LLM prompts often hallucinate or fail when encountering long-horizon tasks requiring retrieval, tool verification, and iterative synthesis.",
      solution: "Engineered a decoupled coordinator-worker multi-agent pattern with structured JSON communications, bounded tool sandboxes, and automated verification loops.",
      architecture: [
        "Planner Agent: Deconstructs user query into dependency graph of tasks",
        "Executor Agents: Specialized workers for data extraction, summarization, and formatting",
        "Critic Agent: Performs hallucination checks and schema validation prior to final response delivery"
      ],
      keyFeatures: [
        "Dynamic tool calling with strict schema validation",
        "Memory management with rolling buffer and semantic retrieval",
        "Async event stream for live execution visualization",
        "Comprehensive execution telemetry and token usage monitoring"
      ],
      challengesLearnings: [
        "Handling non-deterministic agent outputs through rigid pydantic schema validation",
        "Mitigating looping behavior during edge failure states using exponential backoff timeouts"
      ]
    }
  },
  {
    id: "deep-learning-anomaly-detection",
    title: "Neural Network Anomaly Detection Engine",
    tagline: "Deep autoencoder architecture identifying anomalous telemetry patterns in real-time.",
    description: "A machine learning pipeline utilizing reconstruction loss in autoencoders to flag unusual metrics across high-throughput data streams.",
    category: "AI / ML",
    image: "/images/projects/project-anomaly-detection.svg",
    technologies: ["Python", "PyTorch", "NumPy", "Pandas", "Scikit-Learn", "Matplotlib"],
    githubUrl: "https://github.com/placeholder/neural-anomaly-detection",
    liveDemoUrl: "https://demo.example.com/anomaly-detection",
    featured: true,
    status: "Research Concept",
    details: {
      overview: "An exploratory deep learning model trained on normal operating parameters to compute reconstruction error thresholds for unsupervised anomaly alerts.",
      problemStatement: "Traditional rule-based threshold systems fail to capture multivariate subtle drifts in modern complex distributed infrastructures.",
      solution: "Designed a deep convolutional and LSTM autoencoder that learns the latent spatial and temporal representations of standard system telemetry.",
      architecture: [
        "Data Ingestion: Streaming normalizer applying rolling z-score standardization",
        "Encoder-Decoder Network: Compresses feature space and reconstructs signals",
        "Decision Boundary: Dynamic Mahalanobis distance calculator to establish anomaly flags"
      ],
      keyFeatures: [
        "Unsupervised training pipeline requiring no pre-labeled anomaly datasets",
        "Support for time-series drift detection and correlation breakdown",
        "Interactive exploratory evaluation notebooks with visual reconstruction charts"
      ],
      challengesLearnings: [
        "Preventing autoencoders from learning identity shortcuts on noisy telemetry data",
        "Tuning latent dimension bottlenecks for optimal balance between sensitivity and false positives"
      ]
    }
  },
  {
    id: "intelligent-knowledge-base-rag",
    title: "Context-Aware Enterprise RAG Pipeline",
    tagline: "Retrieval-Augmented Generation engine with hybrid vector-BM25 search.",
    description: "A production-grade document intelligence system providing grounded factual question answering over private technical documentation.",
    category: "Generative AI",
    image: "/images/projects/project-rag-pipeline.svg",
    technologies: ["Python", "FastAPI", "ChromaDB / Qdrant", "Sentence Transformers", "Streamlit"],
    githubUrl: "https://github.com/placeholder/context-rag-pipeline",
    liveDemoUrl: "https://demo.example.com/rag-pipeline",
    featured: true,
    status: "Prototype",
    details: {
      overview: "A modular RAG architecture integrating hybrid dense-sparse retrieval, document chunking optimization, and re-ranking for enterprise technical corpora.",
      problemStatement: "Generic LLMs lack access to internal proprietary documentation and frequently hallucinate answers to domain-specific engineering questions.",
      solution: "Constructed an automated document parsing and indexing pipeline paired with reciprocal rank fusion (RRF) and contextual query rewriting.",
      architecture: [
        "Parser: Handles markdown, PDF, and source code files with semantic chunk boundaries",
        "Hybrid Search: Combines BM25 keyword matching with dense embedding similarity",
        "Re-ranker: Cross-encoder re-ranking top 20 candidate passages down to top 5 concise contexts"
      ],
      keyFeatures: [
        "Reciprocal Rank Fusion (RRF) for balanced keyword and semantic matching",
        "Contextual compression to eliminate irrelevant noise from LLM prompt window",
        "Exact source attribution with paragraph and page citation metadata"
      ],
      challengesLearnings: [
        "Chunk overlap strategies to preserve context across code blocks and tables",
        "Latency optimization using asynchronous embedding batching"
      ]
    }
  },
  {
    id: "secure-api-gateway-microservice",
    title: "Cloud-Native Secure Microservice Gateway",
    tagline: "High-performance API gateway with token rate-limiting and security guardrails.",
    description: "An asynchronous reverse proxy providing JWT authentication, rate limiting, request sanitization, and Prometheus metrics for microservices.",
    category: "Cloud Computing",
    image: "/images/projects/project-cloud-gateway.svg",
    technologies: ["Python", "FastAPI", "Redis", "Docker", "Prometheus", "Linux"],
    githubUrl: "https://github.com/placeholder/secure-microservice-gateway",
    liveDemoUrl: "https://demo.example.com/secure-gateway",
    featured: false,
    status: "Prototype",
    details: {
      overview: "A lightweight cloud-native gateway serving as the front perimeter for containerized backend services, enforcing security policies and telemetry.",
      problemStatement: "Directly exposing microservices creates fragmented security implementations, inconsistent auth headers, and vulnerability to DDoS or brute-force attacks.",
      solution: "Implemented an edge gateway with token-bucket rate limiting via Redis, structured logging, and automated input validation.",
      architecture: [
        "Edge Ingress: Async ASGI server terminating TLS and decoding requests",
        "Security Middlewares: CORS, IP rate-limiting, and cryptographic JWT validation",
        "Upstream Routing: Connection pooling reverse proxy to internal service clusters"
      ],
      keyFeatures: [
        "Distributed token-bucket rate limiting backed by Redis clusters",
        "Zero-trust token verification with public key caching and rotation",
        "Prometheus metric exporters for request latency, status codes, and error ratios"
      ],
      challengesLearnings: [
        "Fine-tuning Redis connection pools under concurrent load conditions",
        "Structuring non-blocking middleware chains in high-concurrency Python ASGI runtimes"
      ]
    }
  },
  {
    id: "vulnerability-scanner-concept",
    title: "Network Vulnerability & Port Scanner",
    tagline: "Automated network surface audit utility for educational security assessments.",
    description: "A defensive auditing tool performing non-destructive port probing, banner grabbing, and basic SSL/TLS configuration checks.",
    category: "Cybersecurity",
    image: "/images/projects/project-network-scanner.svg",
    technologies: ["Python", "Socket", "Scapy", "Cryptography", "Bash", "Linux"],
    githubUrl: "https://github.com/placeholder/vulnerability-surface-audit",
    liveDemoUrl: undefined,
    featured: false,
    status: "Research Concept",
    details: {
      overview: "An educational cybersecurity scanner built to demonstrate how network reconnaissance works, identifying outdated protocols and open misconfigured ports.",
      problemStatement: "Unmonitored servers frequently leave unused ports and unpatched service banners exposed, creating immediate targets for automated vulnerability bots.",
      solution: "Built a Python-based asynchronous scanner that performs controlled TCP syn probes and checks reported service banners against known security guidelines.",
      architecture: [
        "Probe Module: Asynchronous socket dispatcher executing polite rate-limited scans",
        "Banner Extractor: Safely collects service response headers without exploit payload delivery",
        "Audit Report Generator: Compiles detected exposures into structured markdown and JSON checklists"
      ],
      keyFeatures: [
        "Customizable scan concurrency and delay intervals to prevent network congestion",
        "SSL/TLS cipher suite and certificate expiration analysis",
        "Defensive recommendation checklist highlighting hardening actions"
      ],
      challengesLearnings: [
        "Understanding low-level TCP/IP handshake nuances across varying OS packet filters",
        "Implementing defensive rate limiting to ensure non-disruptive local testing"
      ]
    }
  },
  {
    id: "fullstack-ai-developer-workspace",
    title: "Interactive AI Developer Workspace & Playground",
    tagline: "Full-stack web application for prompting, comparing model outputs, and prototyping.",
    description: "A responsive developer interface enabling engineers to test prompts, manage context windows, and benchmark LLM latency across providers.",
    category: "Web Development",
    image: "/images/projects/project-ai-workspace.svg",
    technologies: ["React", "TypeScript", "Tailwind CSS", "FastAPI", "SQLite", "Vite"],
    githubUrl: "https://github.com/placeholder/ai-developer-workspace",
    liveDemoUrl: "https://demo.example.com/ai-workspace",
    featured: true,
    status: "In Progress",
    details: {
      overview: "A developer tool designed to streamline prompt engineering workflows, allowing side-by-side comparison of temperature, system instructions, and completion latency.",
      problemStatement: "Switching between disparate provider dashboards creates friction when optimizing prompt formatting, pricing trade-offs, and token consumption.",
      solution: "Created an all-in-one local-first web interface connecting to standardized backend proxy endpoints for multi-model evaluations.",
      architecture: [
        "Frontend: React + TypeScript single-page app with reactive state management",
        "Backend Proxy: FastAPI gateway standardizing heterogeneous model vendor responses",
        "Local Database: Encrypted local storage for prompt templates and execution history"
      ],
      keyFeatures: [
        "Side-by-side split screen view for comparative model evaluation",
        "Real-time token counting and estimated cost calculations",
        "Exportable prompt configs in JSON, Python, and cURL formats"
      ],
      challengesLearnings: [
        "Rendering streaming markdown responses smoothly without UI jank",
        "Designing modular abstractions for rapid addition of new LLM provider APIs"
      ]
    }
  }
];
