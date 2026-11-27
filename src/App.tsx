import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { Loader2 } from 'lucide-react';

// Lazy loading pages for optimized performance & code splitting
const Home = lazy(() => import('@/pages/Home').then(m => ({ default: m.Home })));
const About = lazy(() => import('@/pages/About').then(m => ({ default: m.About })));
const Skills = lazy(() => import('@/pages/Skills').then(m => ({ default: m.Skills })));
const Projects = lazy(() => import('@/pages/Projects').then(m => ({ default: m.Projects })));
const ProjectDetailsPage = lazy(() => import('@/pages/ProjectDetailsPage').then(m => ({ default: m.ProjectDetailsPage })));
const Experience = lazy(() => import('@/pages/Experience').then(m => ({ default: m.Experience })));
const Certifications = lazy(() => import('@/pages/Certifications').then(m => ({ default: m.Certifications })));
const Resume = lazy(() => import('@/pages/Resume').then(m => ({ default: m.Resume })));
const Contact = lazy(() => import('@/pages/Contact').then(m => ({ default: m.Contact })));
const NotFound = lazy(() => import('@/pages/NotFound').then(m => ({ default: m.NotFound })));

// Accessible loading fallback
const PageLoader: React.FC = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
    <div className="w-12 h-12 rounded-2xl bg-secondary-bg border border-primary-accent/40 flex items-center justify-center shadow-lg shadow-primary-accent/15">
      <Loader2 className="w-6 h-6 text-primary-accent animate-spin" />
    </div>
    <span className="text-xs font-mono text-secondary-text tracking-widest uppercase">
      Loading Systems...
    </span>
  </div>
);

export function App() {
  return (
    <Router>
      <MainLayout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetailsPage />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </Router>
  );
}

export default App;
