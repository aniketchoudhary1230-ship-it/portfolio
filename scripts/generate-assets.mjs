import fs from 'fs';
import path from 'path';

const dirs = [
  'public/images/profile',
  'public/images/projects',
  'public/images/certificates',
  'public/images/backgrounds',
  'public/icons',
  'public/resume'
];

dirs.forEach(d => {
  const full = path.resolve(d);
  if (!fs.existsSync(full)) {
    fs.mkdirSync(full, { recursive: true });
  }
});

// 1. Profile Avatar SVG (Futuristic cyberpunk/minimal AI engineer avatar)
const avatarSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
  <defs>
    <radialGradient id="bgGrad" cx="50%" cy="50%" r="70%">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="100%" stop-color="#080B12"/>
    </radialGradient>
    <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#A78BFA"/>
      <stop offset="50%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#34D399"/>
    </linearGradient>
    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>
  <rect width="400" height="400" rx="32" fill="url(#bgGrad)"/>
  <circle cx="200" cy="200" r="160" stroke="url(#glowGrad)" stroke-width="2" stroke-dasharray="8 6" opacity="0.6"/>
  <circle cx="200" cy="200" r="130" fill="#121A29" stroke="rgba(255,255,255,0.08)" stroke-width="2"/>
  
  <!-- Silhouette / Developer Icon -->
  <circle cx="200" cy="155" r="48" fill="url(#glowGrad)" opacity="0.9" filter="url(#softGlow)"/>
  <path d="M120 280 C120 230, 160 215, 200 215 C240 215, 280 230, 280 280 Z" fill="url(#glowGrad)" opacity="0.85" filter="url(#softGlow)"/>
  
  <!-- Tech circuits -->
  <circle cx="100" cy="100" r="4" fill="#38BDF8"/>
  <line x1="100" y1="100" x2="140" y2="140" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.5"/>
  <circle cx="300" cy="110" r="4" fill="#A78BFA"/>
  <line x1="300" y1="110" x2="260" y2="150" stroke="#A78BFA" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.5"/>
  <circle cx="200" cy="340" r="5" fill="#34D399"/>
  <text x="200" y="325" fill="#94A3B8" font-family="monospace" font-size="12" text-anchor="middle" letter-spacing="3">ANIKET CHOUDHARY</text>
  <text x="200" y="365" fill="#38BDF8" font-family="monospace" font-size="10" text-anchor="middle" letter-spacing="1.5">&lt;AI ENGINEER /&gt;</text>
</svg>`;
fs.writeFileSync('public/images/profile/placeholder-avatar.svg', avatarSvg);

// 2. Project Card SVG Generator
function generateProjectSvg(title, category, color1, color2, iconType) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
  <defs>
    <linearGradient id="pGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${color1}"/>
      <stop offset="100%" stop-color="${color2}"/>
    </linearGradient>
    <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="800" height="450" fill="#0E1422"/>
  <rect width="800" height="450" fill="url(#grid)"/>
  
  <!-- Glowing subtle orb -->
  <circle cx="400" cy="225" r="180" fill="${color1}" opacity="0.12" filter="blur(40px)"/>
  <circle cx="550" cy="180" r="140" fill="${color2}" opacity="0.12" filter="blur(40px)"/>
  
  <!-- Modern Card Window Frame -->
  <rect x="80" y="55" width="640" height="340" rx="16" fill="#121A29" stroke="rgba(255,255,255,0.08)" stroke-width="1.5"/>
  
  <!-- Window Header -->
  <rect x="80" y="55" width="640" height="44" rx="16" fill="rgba(255,255,255,0.03)"/>
  <circle cx="112" cy="77" r="5" fill="#EF4444" opacity="0.8"/>
  <circle cx="130" cy="77" r="5" fill="#F59E0B" opacity="0.8"/>
  <circle cx="148" cy="77" r="5" fill="#10B981" opacity="0.8"/>
  <text x="400" y="82" fill="#64748B" font-family="monospace" font-size="12" text-anchor="middle">${category} // project-workspace.env</text>
  
  <!-- Center Visual Display -->
  <circle cx="400" cy="200" r="50" fill="none" stroke="url(#pGrad)" stroke-width="2.5"/>
  <polygon points="380,180 420,200 380,220" fill="url(#pGrad)"/>
  
  <text x="400" y="290" fill="#F8FAFC" font-family="sans-serif" font-weight="600" font-size="22" text-anchor="middle" letter-spacing="-0.5">${title}</text>
  <text x="400" y="325" fill="#94A3B8" font-family="monospace" font-size="13" text-anchor="middle">&lt;Interactive Architecture Prototype /&gt;</text>
  
  <!-- Corner accents -->
  <path d="M 90 385 L 90 375 A 1 1 0 0 1 100 375" stroke="${color1}" stroke-width="2" fill="none"/>
  <path d="M 710 385 L 710 375 A 1 1 0 0 0 700 375" stroke="${color2}" stroke-width="2" fill="none"/>
</svg>`;
}

fs.writeFileSync('public/images/projects/project-agent-orchestrator.svg', generateProjectSvg('Autonomous AI Agent Orchestrator', 'Generative AI', '#A78BFA', '#38BDF8', 'agent'));
fs.writeFileSync('public/images/projects/project-anomaly-detection.svg', generateProjectSvg('Neural Network Anomaly Detection', 'AI / ML', '#38BDF8', '#34D399', 'ml'));
fs.writeFileSync('public/images/projects/project-rag-pipeline.svg', generateProjectSvg('Context-Aware Enterprise RAG', 'Generative AI', '#818CF8', '#C084FC', 'rag'));
fs.writeFileSync('public/images/projects/project-cloud-gateway.svg', generateProjectSvg('Cloud-Native Microservice Gateway', 'Cloud & DevOps', '#38BDF8', '#6366F1', 'cloud'));
fs.writeFileSync('public/images/projects/project-network-scanner.svg', generateProjectSvg('Network Surface Vulnerability Audit', 'Cybersecurity', '#F43F5E', '#FB7185', 'sec'));
fs.writeFileSync('public/images/projects/project-ai-workspace.svg', generateProjectSvg('AI Developer Workspace & Playground', 'Web Development', '#34D399', '#38BDF8', 'web'));

// 3. Certificate Placeholder SVG
const certSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420" width="100%" height="100%">
  <defs>
    <linearGradient id="cGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#A78BFA"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="600" height="420" rx="20" fill="#101522" stroke="rgba(255,255,255,0.08)" stroke-width="2"/>
  <rect x="24" y="24" width="552" height="372" rx="14" fill="none" stroke="rgba(167, 139, 250, 0.25)" stroke-width="1.5" stroke-dasharray="6 4"/>
  <circle cx="300" cy="120" r="36" fill="url(#cGrad)" opacity="0.15"/>
  <circle cx="300" cy="120" r="28" fill="none" stroke="url(#cGrad)" stroke-width="2"/>
  <path d="M292 120 L298 126 L308 114" stroke="#34D399" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <text x="300" y="195" fill="#F8FAFC" font-family="sans-serif" font-weight="700" font-size="20" text-anchor="middle">CERTIFICATE OF COMPLETION</text>
  <text x="300" y="225" fill="#94A3B8" font-family="monospace" font-size="12" text-anchor="middle">TECHNICAL CREDENTIAL // ADARSH KUMAR</text>
  <line x1="200" y1="250" x2="400" y2="250" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
  <text x="300" y="285" fill="#38BDF8" font-family="sans-serif" font-size="14" text-anchor="middle">Verified Specialization & Practical Assessment</text>
  <text x="300" y="320" fill="#64748B" font-family="monospace" font-size="11" text-anchor="middle">Click to verify credential URL or view document</text>
</svg>`;
fs.writeFileSync('public/images/certificates/cert-placeholder.svg', certSvg);

// 4. Create sample placeholder resume document note
const resumeNotice = `ADARSH KUMAR — RESUME PLACEHOLDER
=================================
Replace this file with your actual PDF resume:
Path: public/resume/Adarsh_Kumar_Resume.pdf

Education:
- B.Tech: Completed
- M.Tech: Currently Pursuing

Technical Skills:
- Python, TypeScript, JavaScript, SQL
- Machine Learning, Deep Learning, Generative AI, LLMs, AI Agents
- React, FastAPI, Flask, PyTorch, Docker, Git, Linux
`;
fs.writeFileSync('public/resume/Adarsh_Kumar_Resume.pdf', resumeNotice);

console.log('All public image assets generated successfully.');
