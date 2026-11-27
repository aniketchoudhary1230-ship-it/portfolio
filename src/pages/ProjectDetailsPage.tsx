import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { projectsData } from '@/data/projects';
import {
  ArrowLeft,
  ExternalLink,
  Layers,
  Cpu,
  Target,
  CheckCircle,
  Lightbulb,
  Workflow,
  Sparkles,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { GithubIcon } from '@/components/common/BrandIcons';
import { Button } from '@/components/common/Button';

export const ProjectDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <div className="w-full py-12 sm:py-16 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation back breadcrumb */}
        <div className="mb-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-secondary-text hover:text-primary-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        {/* Project Header Header */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-secondary-bg border border-primary-accent/30 text-primary-accent">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-secondary-accent/15 text-secondary-accent border border-secondary-accent/30">
              {project.status}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-primary-text mb-4">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl text-secondary-text max-w-3xl leading-relaxed">
            {project.tagline}
          </p>

          {/* Action CTAs: GitHub & Live Demo */}
          <div className="flex flex-wrap items-center gap-4 mt-8 pt-6 border-t border-white/10">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-accent text-background font-semibold text-sm hover:bg-opacity-90 shadow-lg shadow-primary-accent/20 transition-all"
              >
                <GithubIcon size={18} />
                <span>Inspect GitHub Repository</span>
              </a>
            )}
            {project.liveDemoUrl && (
              <Button
                href={project.liveDemoUrl}
                external
                variant="secondary"
                size="md"
                icon={ExternalLink}
              >
                Live Interactive Demo
              </Button>
            )}
          </div>
        </div>

        {/* Project Visual Screenshot Frame */}
        <div className="rounded-2xl overflow-hidden bg-secondary-bg border border-white/10 shadow-2xl mb-12 relative aspect-video">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column: Problem, Solution, Architecture (2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <div className="rounded-2xl bg-card-bg/80 border border-white/10 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-primary-text mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary-accent" />
                <span>Project Overview</span>
              </h2>
              <p className="text-secondary-text text-sm sm:text-base leading-relaxed">
                {project.details.overview}
              </p>
            </div>

            {/* Problem Statement */}
            <div className="rounded-2xl bg-card-bg/80 border border-white/10 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-primary-text mb-3 flex items-center gap-2">
                <Target className="w-5 h-5 text-red-400" />
                <span>Problem Statement</span>
              </h2>
              <p className="text-secondary-text text-sm sm:text-base leading-relaxed">
                {project.details.problemStatement}
              </p>
            </div>

            {/* Solution */}
            <div className="rounded-2xl bg-card-bg/80 border border-white/10 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-primary-text mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-highlight" />
                <span>Engineered Solution</span>
              </h2>
              <p className="text-secondary-text text-sm sm:text-base leading-relaxed">
                {project.details.solution}
              </p>
            </div>

            {/* Architecture Details */}
            <div className="rounded-2xl bg-card-bg/80 border border-white/10 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-primary-text mb-4 flex items-center gap-2">
                <Workflow className="w-5 h-5 text-secondary-accent" />
                <span>System Architecture</span>
              </h2>
              <div className="space-y-3">
                {project.details.architecture.map((layer, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-secondary-bg/60 border border-white/5 text-xs font-mono text-slate-300 flex items-start gap-3"
                  >
                    <span className="w-5 h-5 rounded-full bg-secondary-accent/20 text-secondary-accent flex items-center justify-center flex-shrink-0 text-[11px] font-bold">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{layer}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div className="rounded-2xl bg-card-bg/80 border border-white/10 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-primary-text mb-4 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-primary-accent" />
                <span>Key Technical Features</span>
              </h2>
              <ul className="space-y-2.5 text-sm text-secondary-text">
                {project.details.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-highlight flex-shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenges & Learnings */}
            <div className="rounded-2xl bg-card-bg/80 border border-white/10 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-primary-text mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                <span>Engineering Challenges &amp; Learnings</span>
              </h2>
              <ul className="space-y-2.5 text-sm text-secondary-text">
                {project.details.challengesLearnings.map((chal, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <ChevronRight className="w-4 h-4 text-primary-accent flex-shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{chal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar Specs (1 col) */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-card-bg/85 border border-white/10 p-6 sticky top-28">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 font-semibold">
                Tech Stack Specifications
              </h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-secondary-bg border border-white/10 text-xs font-mono text-primary-accent"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3 text-xs font-mono text-secondary-text">
                <div className="flex justify-between items-center">
                  <span>Category:</span>
                  <span className="text-primary-text">{project.category}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Status:</span>
                  <span className="text-highlight">{project.status}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Configuration:</span>
                  <span className="text-slate-400">src/data/projects.ts</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <Link
                  to="/projects"
                  className="w-full py-2.5 px-4 rounded-xl bg-secondary-bg hover:bg-card-bg border border-white/10 text-xs font-mono text-primary-text flex items-center justify-center gap-2 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Explore Other Projects</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
