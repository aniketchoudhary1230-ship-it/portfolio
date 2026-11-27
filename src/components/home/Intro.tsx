import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Code2, GraduationCap, ShieldCheck, ArrowRight, Sparkles, Layers } from 'lucide-react';
import { personalData } from '@/data/personal';

export const Intro: React.FC = () => {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-bg border border-primary-accent/30 text-xs font-mono text-primary-accent mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CORE ARCHITECTURE &amp; FOCUS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-text">
            Intersecting Engineering &amp; Artificial Intelligence
          </h2>
          <p className="mt-3 text-secondary-text max-w-xl text-sm sm:text-base">
            Bridging fundamental computing theory with autonomous agent systems, modern software architectures, and scalable cloud designs.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Card 1: AI & Generative Engineering (Large 2-column) */}
          <div className="md:col-span-2 rounded-2xl bg-card-bg/80 border border-white/10 p-6 sm:p-8 flex flex-col justify-between hover:border-primary-accent/40 transition-all duration-300 relative group overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary-accent/10 rounded-full blur-3xl -z-0 group-hover:bg-primary-accent/20 transition-all" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-primary-accent/15 border border-primary-accent/30 flex items-center justify-center text-primary-accent mb-6">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-primary-text mb-3">
                AI &amp; Generative Engineering
              </h3>
              <p className="text-secondary-text text-sm sm:text-base leading-relaxed mb-4">
                Exploring deep neural networks, transformer architectures, contextual Retrieval-Augmented Generation (RAG), and multi-agent coordination frameworks built in Python.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['LLMs', 'AI Agents', 'PyTorch', 'FastAPI', 'RAG', 'Prompt Engineering'].map((item) => (
                  <span key={item} className="px-2.5 py-1 rounded-lg bg-secondary-bg text-xs font-mono text-primary-accent border border-white/5">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-secondary-text">
              <span>EXPLORE AI SKILLS</span>
              <Link to="/skills" className="text-primary-accent flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>View Tech Arsenal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 2: Academic Progress (B.Tech -> M.Tech) */}
          <div className="rounded-2xl bg-card-bg/80 border border-white/10 p-6 flex flex-col justify-between hover:border-secondary-accent/40 transition-all duration-300 relative group overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-accent/10 rounded-full blur-2xl -z-0" />
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-xl bg-secondary-accent/15 border border-secondary-accent/30 flex items-center justify-center text-secondary-accent mb-5">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-primary-text mb-2">
                Academic Journey
              </h3>
              <div className="space-y-3 my-4">
                <div className="p-2.5 rounded-xl bg-secondary-bg/80 border border-white/5">
                  <div className="flex items-center justify-between text-xs font-mono mb-1">
                    <span className="text-highlight font-semibold">B.Tech</span>
                    <span className="text-slate-400">Completed</span>
                  </div>
                  <p className="text-xs text-secondary-text">Solid computer science fundamentals &amp; core engineering.</p>
                </div>
                <div className="p-2.5 rounded-xl bg-secondary-bg/80 border border-secondary-accent/20">
                  <div className="flex items-center justify-between text-xs font-mono mb-1">
                    <span className="text-secondary-accent font-semibold">M.Tech</span>
                    <span className="text-primary-accent animate-pulse">Pursuing</span>
                  </div>
                  <p className="text-xs text-secondary-text">Specializing in AI algorithms &amp; advanced intelligent computing.</p>
                </div>
              </div>
            </div>
            <Link to="/about" className="text-xs font-mono text-secondary-accent flex items-center gap-1 group-hover:translate-x-1 transition-transform pt-2">
              <span>Full academic record</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 3: Software & Systems Architecture */}
          <div className="rounded-2xl bg-card-bg/80 border border-white/10 p-6 flex flex-col justify-between hover:border-highlight/40 transition-all duration-300 relative group overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-highlight/10 rounded-full blur-2xl -z-0" />
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-xl bg-highlight/15 border border-highlight/30 flex items-center justify-center text-highlight mb-5">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-primary-text mb-2">
                Software Development
              </h3>
              <p className="text-secondary-text text-xs sm:text-sm leading-relaxed mb-4">
                Writing robust, type-safe, maintainable software with clean separation of concerns, defensive error boundaries, and modern design patterns.
              </p>
              <div className="space-y-1.5 text-xs font-mono text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-highlight" />
                  <span>Python / Async APIs</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary-accent" />
                  <span>TypeScript &amp; React</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-accent" />
                  <span>Modular Microservices</span>
                </div>
              </div>
            </div>
            <Link to="/projects" className="text-xs font-mono text-highlight flex items-center gap-1 group-hover:translate-x-1 transition-transform pt-4">
              <span>View project portfolio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 4: Cybersecurity & Cloud Infrastructure (Span across) */}
          <div className="md:col-span-3 lg:col-span-4 rounded-2xl bg-card-bg/80 border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-primary-accent/40 transition-all duration-300 relative overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-highlight/15 border border-highlight/30 flex items-center justify-center text-highlight flex-shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-primary-text mb-1">
                  Cybersecurity Awareness &amp; Cloud Deployment
                </h3>
                <p className="text-secondary-text text-sm max-w-3xl leading-relaxed">
                  Integrating security hygiene from day one: network protocol security, vulnerability mitigation principles, containerization with Docker, and cloud architecture exploration.
                </p>
              </div>
            </div>
            <div className="flex-shrink-0">
              <Link
                to="/skills"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-secondary-bg hover:bg-card-bg border border-white/10 text-xs font-mono text-primary-text hover:border-primary-accent/40 transition-all duration-200"
              >
                <span>View Security &amp; Cloud Skills</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
