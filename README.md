# 🚀 Aniket Choudhary — Personal Developer & AI Engineer Portfolio

<div align="center">

![Portfolio Banner](https://img.shields.io/badge/Aniket_Choudhary-AI_Engineer_%26_Developer-A78BFA?style=for-the-badge&logo=codeforces&logoColor=white)
![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-34D399?style=for-the-badge)

<p align="center">
  <b>Building Intelligent Systems. Engineering the Future.</b><br>
  A premium, futuristic personal portfolio engineered for <b>Aniket Choudhary</b> — Software Developer, AI Engineer, and Machine Learning Enthusiast.
</p>

[Explore Website](#-features-and-pages) • [Architecture](#-project-architecture) • [Quick Start](#-quick-start) • [Customization Guide](#-how-to-customize-your-portfolio) • [Deployment](#-deployment-guide)

</div>

---

## 🌌 Overview

This website is a production-grade, highly responsive developer portfolio inspired by modern award-winning interfaces, futuristic SaaS platforms, and cutting-edge AI product hubs.

It balances rich visual aesthetics with Core Web Vitals performance:
- **Gen-Z Cyberpunk & SaaS Dark Theme**: Built using a custom palette of deep space tones, glowing neon accents, and subtle glassmorphic surfaces.
- **100% Data-Driven Architecture**: All personal records, skills, projects, internships, and certifications are isolated in typed TypeScript files. You never need to touch complex UI code to update your portfolio.
- **Fast & Lightweight**: Zero bloated 3D libraries or continuous heavy event listeners. Page routes are dynamically code-split with React Suspense, keeping bundle sizes under 70 kB gzip.
- **Full-Stack Integration**: Includes an optional Express & TypeScript contact backend with validation and secure SMTP email dispatch.

---

## 🎨 Design System & Tokens

All colors are controlled via CSS variables in [`src/styles/variables.css`](src/styles/variables.css):

| Token | Value | Visual Purpose |
| :--- | :--- | :--- |
| `--color-bg` | `#080B12` | Deep space background |
| `--color-secondary-bg` | `#101522` | Card frames, headers, elevated surfaces |
| `--color-card-bg` | `#121A29` | Bento tiles and content containers |
| `--color-primary-accent` | `#A78BFA` | Violet glow, active states, key headings |
| `--color-secondary-accent` | `#38BDF8` | Cyan highlights, tech pills, links |
| `--color-highlight` | `#34D399` | Mint emerald availability badge, verified marks |
| `--color-text-primary` | `#F8FAFC` | Primary clear typography |
| `--color-text-secondary` | `#94A3B8` | Subheadings, descriptions, meta notes |
| `--color-border` | `rgba(255, 255, 255, 0.08)` | Subtle translucent frosted borders |

---

## 📑 Features and Pages

### 1. 🏠 Home Page (`/`)
- **Hero Section**: Dynamic typewriter displaying animated roles:
  - *Software Developer*
  - *AI Engineer*
  - *Machine Learning Enthusiast*
  - *Generative AI Explorer*
- **Availability Pill**: Real-time status indicator showing *"Open to Opportunities"*.
- **Interactive Action Buttons**: Direct jumps to **View My Work**, **Download Resume**, and **Let's Connect**.
- **Bento Grid Core Disciplines**: Teaser cards highlighting Generative AI, Academic Progression (B.Tech to M.Tech), and Software Architecture.
- **Curated Projects Showcase**: Instant preview of top featured engineering prototypes.

### 2. 👤 About Me (`/about`)
- **Engineering Philosophy & Bio**: Deep dive into problem-solving approaches, system design, and AI exploration.
- **Interactive Timeline**: Visual roadmap documenting academic progression (B.Tech completed, M.Tech currently pursuing) and internship engagements.
- **Technical Pillars**: Focus cards covering Python backend engineering, Deep Learning, Cloud, and Cybersecurity.

### 3. ⚡ Technical Arsenal (`/skills`)
Organized into 6 clean categories without arbitrary proficiency percentages:
1. **Programming**: Python (Primary), JavaScript, TypeScript, SQL.
2. **AI & Machine Learning**: Machine Learning, Deep Learning, Generative AI, LLMs, NLP, AI Agents, Prompt Engineering.
3. **Frameworks & Libraries**: React, FastAPI, Flask, Scikit-learn, TensorFlow / PyTorch.
4. **Cybersecurity**: Network Security, Security Fundamentals, Ethical Hacking Concepts.
5. **Cloud & DevOps**: Cloud Computing, AWS / Azure / GCP (editable), Docker, Git, GitHub.
6. **Developer Tools**: VS Code, Jupyter Notebook, Postman, Linux.

### 4. 💼 Featured Projects (`/projects`) & Deep-Dive Case Studies (`/projects/:id`)
- **Multi-Category Filter**: Filter instantly across *All Projects*, *AI / ML*, *Generative AI*, *Web Development*, *Cybersecurity*, and *Cloud Computing*.
- **6 Starter Blueprints**:
  1. *Autonomous Multi-Agent Task Orchestrator* (Generative AI)
  2. *Neural Network Anomaly Detection Engine* (AI / ML)
  3. *Context-Aware Enterprise RAG Pipeline* (Generative AI)
  4. *Cloud-Native Secure Microservice Gateway* (Cloud Computing)
  5. *Network Vulnerability & Port Scanner* (Cybersecurity)
  6. *Interactive AI Developer Workspace & Playground* (Web Development)
- **Dedicated Architecture Pages**: Each project includes Problem Statement, Engineered Solution, System Architecture layer diagrams, Key Features, and Lessons Learned.

### 5. 🏢 Experience & Internships (`/experience`)
- Modern vertical timeline with editable placeholders for multiple internships.
- Structured records covering Organization, Role, Dates, Location, Responsibilities, Technologies, and Key Learnings.
- Dedicated Academic Journey section for B.Tech and M.Tech.

### 6. 🏆 Certifications & Achievements (`/certifications`)
- Accredited credentials with category filtering, Credential IDs, and verification document links.
- Milestone cards highlighting technical hackathons, academic excellence, and community contributions.

### 7. 📄 Resume & Printable CV (`/resume`)
- ATS-optimized layout with clean print stylesheet (`window.print()`).
- Configurable PDF downloader linked to [`public/resume/Adarsh_Kumar_Resume.pdf`](public/resume/Adarsh_Kumar_Resume.pdf).

### 8. ✉️ Contact & Collaboration (`/contact`)
- Validated form with real-time feedback (Name, Email, Subject, Message).
- Full-stack connectivity with the Express contact API on `/api/contact`.
- Graceful mailto fallback if backend is offline.

### 9. 💫 Micro-Interactions & Accessibility
- **Custom Desktop Cursor**: Trailing pointer ring that expands over clickable targets.
- **Top Scroll Progress Indicator**: Thin glowing progress bar at the top of the viewport.
- **Ambient Canvas Particles**: Lightweight particle web that pauses for users preferring reduced motion.
- **Floating Back-to-Top**: Smooth scrolling return control.
- **Futuristic 404 Page**: Interactive error recovery interface.

---

## 📁 Project Architecture

```
portfolio/
├── public/
│   ├── images/
│   │   ├── profile/            # Avatar SVG / photo
│   │   ├── projects/           # Architectural vector graphics
│   │   └── certificates/       # Certificate badges & previews
│   ├── resume/
│   │   └── Adarsh_Kumar_Resume.pdf # Place your PDF resume here
│   ├── favicon.svg             # Geometric brand mark
│   ├── robots.txt              # Search crawler instructions
│   └── sitemap.xml             # Production SEO sitemap
├── src/
│   ├── components/
│   │   ├── common/             # Navbar, Footer, Button, CustomCursor, ScrollProgress
│   │   ├── home/               # Hero, Intro (Bento Grid), FeaturedProjects
│   │   ├── about/              # AboutSection, JourneyTimeline
│   │   ├── skills/             # SkillsSection, SkillCard
│   │   ├── projects/           # ProjectCard, ProjectFilter, ProjectGrid
│   │   ├── experience/         # ExperienceTimeline
│   │   ├── education/          # EducationSection
│   │   ├── certifications/     # CertificationGrid
│   │   └── contact/            # ContactForm, ContactInfo
│   ├── data/                   # 💡 ALL CONTENT IS MANAGED HERE
│   │   ├── personal.ts         # Bio, social links, animated roles
│   │   ├── skills.ts           # 6 skill categories & tags
│   │   ├── projects.ts         # 6 project architectures & case studies
│   │   ├── experience.ts       # Internship & work entries
│   │   ├── education.ts        # B.Tech & M.Tech records
│   │   └── certifications.ts   # Credentials & hackathon achievements
│   ├── hooks/                  # useScrollProgress, useReducedMotion
│   ├── layouts/                # MainLayout shell
│   ├── lib/                    # Class merge & email validator utilities
│   ├── pages/                  # React Router page views
│   ├── styles/                 # variables.css, animations.css, globals.css
│   ├── App.tsx                 # Route configuration with React.lazy
│   └── main.tsx                # Entry point
├── server/                     # Node.js / Express API Backend
│   ├── routes/contact.ts       # POST /api/contact handler with validation
│   ├── services/emailService.ts # SMTP handler (safe dev logging mode)
│   └── index.ts                # Express application (port 5000)
├── .env.example                # Environment variable templates
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or pnpm

### 1. Clone the Repository
```bash
git clone https://github.com/aniketchoudhary1230-ship-it/portfolio.git
cd portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open **`http://localhost:3000`** in your browser.

### 4. Start the Contact API Backend (Optional)
```bash
npm run server:dev
```
The Express backend starts at **`http://localhost:5000`**. Vite proxies `/api` calls automatically.

---

## ✏️ How to Customize Your Portfolio

You do **not** need to edit React components to personalize your portfolio. All content is organized inside [`src/data/`](src/data/):

| File | What You Can Edit |
| :--- | :--- |
| [`src/data/personal.ts`](src/data/personal.ts) | Your name, tagline, email, location, GitHub / LinkedIn URLs, animated typewriter roles, and bio. |
| [`src/data/projects.ts`](src/data/projects.ts) | Project titles, descriptions, categories, GitHub repos, live demos, and architectural breakdowns. |
| [`src/data/experience.ts`](src/data/experience.ts) | Multiple internship placeholders: Company name, job title, dates, responsibilities, and learnings. |
| [`src/data/skills.ts`](src/data/skills.ts) | Technical skills across 6 categories, custom tags, and highlight flags. |
| [`src/data/education.ts`](src/data/education.ts) | University names, graduation years, CGPA/marks, and coursework for B.Tech & M.Tech. |
| [`src/data/certifications.ts`](src/data/certifications.ts) | Certificates, issuing organizations, verification links, and hackathon milestones. |
| [`public/resume/Adarsh_Kumar_Resume.pdf`](public/resume/Adarsh_Kumar_Resume.pdf) | Drop your actual PDF resume here. The download button will immediately link to it. |

---

## 📧 Configuring Contact Form Email Delivery

In development mode, contact form submissions are safely logged to your server console without requiring an external email service.

To enable live email delivery to your inbox:
1. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
2. Enter your SMTP credentials:
   ```env
   PORT=5000
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_specific_password
   CONTACT_RECEIVER_EMAIL=your_email@gmail.com
   ```

---

## 🚢 Deployment Guide

### Build for Production
```bash
npm run build
```
This produces an optimized, minified production build in the `dist/` directory.

### Deploying to Vercel
1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import this repository.
4. Framework preset: **Vite**.
5. Click **Deploy**.

### Deploying to Netlify
1. Sign in to [Netlify](https://www.netlify.com/).
2. Drag and drop the `dist/` directory or connect your GitHub repository.
3. Build command: `npm run build`, Publish directory: `dist`.

---

## 📜 Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server on port 3000 |
| `npm run build` | Compiles TypeScript and creates optimized production bundle in `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run server:dev` | Runs the Express contact backend in development mode on port 5000 |

---

## 📄 License

This project is licensed under the [MIT License](LICENSE). Built for **Adarsh Kumar**.
