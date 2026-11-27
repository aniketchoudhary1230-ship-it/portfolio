# Architectural Specification & File Tree

This document outlines the architectural division of responsibilities across the application.

```
portfolio/
│
├── public/                                # Static publicly served files
│   ├── images/
│   │   ├── profile/                       # Avatar graphics (placeholder-avatar.svg)
│   │   ├── projects/                      # Architectural showcase vectors
│   │   ├── certificates/                  # Certificate credentials preview
│   │   └── backgrounds/                   # Background overlays
│   ├── resume/
│   │   └── Adarsh_Kumar_Resume.pdf        # Configurable PDF Resume
│   ├── favicon.svg                        # Branding SVG Favicon
│   ├── robots.txt                         # Search Crawler Rules
│   └── sitemap.xml                        # Production Sitemap
│
├── src/
│   ├── assets/                            # Static asset imports
│   │
│   ├── components/                        # Modular React UI Components
│   │   ├── common/                        # Reusable across pages
│   │   │   ├── Navbar.tsx                 # Responsive header with route links & resume action
│   │   │   ├── Footer.tsx                 # Global footer with social links & site navigation
│   │   │   ├── Button.tsx                 # Multi-variant CTA button component
│   │   │   ├── SectionHeading.tsx         # Unified badge, title, subtitle component
│   │   │   ├── SocialLinks.tsx            # Animated social icons (GitHub, LinkedIn, Email, X)
│   │   │   ├── BrandIcons.tsx             # Custom SVG brand icons (GitHub, LinkedIn, Twitter/X)
│   │   │   ├── ScrollProgress.tsx         # Top progress bar tracker
│   │   │   ├── BackToTop.tsx              # Floating smooth scroll button
│   │   │   ├── CustomCursor.tsx           # Subtle desktop pointer ring
│   │   │   └── BackgroundParticles.tsx    # Low-overhead canvas & gradient ambient system
│   │   │
│   │   ├── home/                          # Home-specific components
│   │   │   ├── Hero.tsx                   # Typewriter role animation, CTAs, availability badge
│   │   │   ├── Intro.tsx                  # Bento grid summarizing core disciplines & degrees
│   │   │   └── FeaturedProjects.tsx       # Top 3 curated showcase projects
│   │   │
│   │   ├── about/                         # About-specific components
│   │   │   ├── AboutSection.tsx           # Profile bento, technical pillars, bio narrative
│   │   │   └── JourneyTimeline.tsx        # Academic progression & development milestones
│   │   │
│   │   ├── skills/                        # Skills-specific components
│   │   │   ├── SkillsSection.tsx          # 6-category skills overview with honest guidance
│   │   │   └── SkillCard.tsx              # Modern category card with starter tags & icons
│   │   │
│   │   ├── projects/                      # Project-specific components
│   │   │   ├── ProjectCard.tsx            # Card with image, status badge, tech pills & actions
│   │   │   ├── ProjectGrid.tsx            # Filterable list renderer with empty state handling
│   │   │   └── ProjectFilter.tsx          # Multi-category pill filter buttons
│   │   │
│   │   ├── experience/                    # Experience components
│   │   │   └── ExperienceTimeline.tsx     # Vertical timeline for multiple internships
│   │   │
│   │   ├── education/                     # Education components
│   │   │   └── EducationSection.tsx       # B.Tech completed & M.Tech pursuing cards
│   │   │
│   │   ├── certifications/                # Certifications components
│   │   │   └── CertificationGrid.tsx      # Credential grid with filter & hackathon honors
│   │   │
│   │   └── contact/                       # Contact components
│   │       ├── ContactForm.tsx            # Validated form with API integration & fallback
│   │       └── ContactInfo.tsx            # Direct email, location, response window & social
│   │
│   ├── pages/                             # Route Page Components
│   │   ├── Home.tsx                       # Landing page
│   │   ├── About.tsx                      # Dedicated About Me page
│   │   ├── Skills.tsx                     # Dedicated Technical Arsenal page
│   │   ├── Projects.tsx                   # Dedicated Featured Projects catalogue
│   │   ├── ProjectDetailsPage.tsx         # Deep-dive architecture case study (/projects/:id)
│   │   ├── Experience.tsx                 # Dedicated Experience & Education page
│   │   ├── Certifications.tsx             # Dedicated Credentials & Milestones page
│   │   ├── Resume.tsx                     # Dedicated Resume & Printable CV page
│   │   ├── Contact.tsx                    # Dedicated Let's Build Together contact page
│   │   └── NotFound.tsx                   # Cyberpunk 404 recovery page
│   │
│   ├── data/                              # Strongly Typed Data Files (User Editable)
│   │   ├── personal.ts                    # Name, bio, social links, resume path, roles
│   │   ├── skills.ts                      # 6 Skill categories, icons, and focus tags
│   │   ├── projects.ts                    # 6 Project blueprints & full architectural details
│   │   ├── experience.ts                  # Internship records, responsibilities, learnings
│   │   ├── education.ts                   # B.Tech & M.Tech degree records and coursework
│   │   └── certifications.ts              # Certifications and hackathon achievements
│   │
│   ├── hooks/                             # Custom React Hooks
│   │   ├── useScrollProgress.ts           # RAF-throttled scroll position calculator
│   │   └── useReducedMotion.ts            # Accessibility prefers-reduced-motion hook
│   │
│   ├── layouts/
│   │   └── MainLayout.tsx                 # Shared page shell with landmarks & skip-links
│   │
│   ├── lib/
│   │   └── utils.ts                       # Class merging (cn) & validation helpers
│   │
│   ├── styles/
│   │   ├── variables.css                  # Design tokens & color system CSS variables
│   │   ├── animations.css                 # Custom keyframes & reduced motion rules
│   │   └── globals.css                    # Tailwind imports, scrollbar, glassmorphism
│   │
│   ├── App.tsx                            # React Router tree & Suspense fallbacks
│   └── main.tsx                           # DOM Mount entry point
│
├── server/                                # Node.js / Express API Backend
│   ├── routes/
│   │   └── contact.ts                     # POST /api/contact handler with input validation
│   ├── services/
│   │   └── emailService.ts                # SMTP dispatch & development mock fallback
│   └── index.ts                           # Express application entry (Port 5000)
│
├── .env.example                           # Example environment configurations
├── .gitignore                             # Git ignore rules
├── index.html                             # HTML5 document with OpenGraph & font links
├── package.json                           # Dependencies & scripts
├── postcss.config.js                      # PostCSS pipeline
├── tailwind.config.js                     # Tailwind theme extensions & font definitions
├── tsconfig.json                          # TypeScript compiler settings
├── tsconfig.node.json                     # Bundler TypeScript config
├── vite.config.ts                         # Vite dev server & proxy settings
└── README.md                              # Comprehensive documentation & customization guide
```
