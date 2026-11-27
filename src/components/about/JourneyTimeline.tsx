import React from 'react';
import { GraduationCap, Briefcase, Sparkles, Calendar, MapPin } from 'lucide-react';
import { educationData } from '@/data/education';

export const JourneyTimeline: React.FC = () => {
  const milestones = [
    {
      year: '2024 — Present',
      title: 'Master of Technology (M.Tech) in Computer Science / AI',
      subtitle: '[University / Institute Name - Editable Placeholder]',
      badge: 'Currently Pursuing',
      badgeColor: 'border-secondary-accent/40 bg-secondary-accent/15 text-secondary-accent',
      icon: GraduationCap,
      description: 'Engaged in advanced graduate research on artificial intelligence, deep learning architectures, generative LLMs, and distributed computing systems.',
      tags: ['AI Research', 'Deep Learning', 'Autonomous Agents', 'M.Tech'],
    },
    {
      year: '2023 — 2024',
      title: 'Technical Internships & Engineering Prototypes',
      subtitle: 'Multiple Internship Engagements',
      badge: 'Completed Internships',
      badgeColor: 'border-primary-accent/40 bg-primary-accent/15 text-primary-accent',
      icon: Briefcase,
      description: 'Worked on multiple engineering internships focused on Python backend services, data processing pipelines, ML model evaluation, and modern web applications.',
      tags: ['Python', 'FastAPI', 'PyTorch', 'Microservices', 'SDLC'],
    },
    {
      year: '2020 — 2024',
      title: 'Bachelor of Technology (B.Tech) in Computer Science',
      subtitle: '[University / Institute Name - Editable Placeholder]',
      badge: 'Completed',
      badgeColor: 'border-highlight/40 bg-highlight/15 text-highlight',
      icon: GraduationCap,
      description: 'Built strong core foundations in computer science, including data structures, algorithmic efficiency, system design, database management, and computer networks.',
      tags: ['Algorithms', 'DBMS', 'Operating Systems', 'B.Tech Graduate'],
    },
  ];

  return (
    <div className="py-12">
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-bg border border-secondary-accent/30 text-xs font-mono text-secondary-accent mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>ACADEMIC &amp; CAREER MILESTONES</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold text-primary-text">
          Development Roadmap &amp; Timeline
        </h3>
        <p className="mt-2 text-secondary-text text-sm max-w-lg">
          Chronological snapshot of educational foundation and technical growth.
        </p>
      </div>

      <div className="relative border-l border-white/10 ml-4 md:ml-32 space-y-12">
        {milestones.map((milestone, idx) => {
          const Icon = milestone.icon;
          return (
            <div key={idx} className="relative pl-8 md:pl-12 group">
              {/* Timeline marker icon node */}
              <div className="absolute -left-[19px] top-1 w-9 h-9 rounded-xl bg-card-bg border border-white/20 flex items-center justify-center text-primary-accent group-hover:border-primary-accent group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary-accent/20 transition-all duration-300">
                <Icon className="w-4 h-4" />
              </div>

              {/* Year label for desktop */}
              <div className="hidden md:block absolute -left-36 top-2 text-xs font-mono font-semibold text-slate-400 text-right w-24">
                {milestone.year}
              </div>

              {/* Milestone Card */}
              <div className="rounded-2xl bg-card-bg/70 border border-white/10 p-6 sm:p-7 hover:border-white/20 transition-all duration-300">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="md:hidden text-xs font-mono text-secondary-accent font-semibold flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {milestone.year}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${milestone.badgeColor}`}>
                    {milestone.badge}
                  </span>
                </div>

                <h4 className="text-lg sm:text-xl font-bold text-primary-text mb-1">
                  {milestone.title}
                </h4>
                <p className="text-sm font-mono text-secondary-accent mb-3">
                  {milestone.subtitle}
                </p>
                <p className="text-secondary-text text-sm leading-relaxed mb-4">
                  {milestone.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                  {milestone.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md bg-secondary-bg text-xs font-mono text-slate-300 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
