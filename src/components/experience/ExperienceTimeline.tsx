import React from 'react';
import { experiencesData } from '@/data/experience';
import { Briefcase, Calendar, MapPin, CheckCircle, ExternalLink, Sparkles, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export const ExperienceTimeline: React.FC = () => {
  return (
    <div className="w-full">
      {/* Notice regarding editable internship placeholders */}
      <div className="max-w-3xl mx-auto mb-12 p-4 rounded-xl bg-secondary-bg/60 border border-secondary-accent/25 backdrop-blur-md flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-secondary-accent flex-shrink-0 mt-0.5" />
        <div className="text-xs font-mono text-secondary-text leading-relaxed">
          <span className="text-primary-text font-semibold">Editable Internship Placeholders: </span>
          Aniket has completed multiple internships. To preserve 100% honesty and accuracy, clean editable templates are established below ready to be customized in <code className="text-secondary-accent">src/data/experience.ts</code>.
        </div>
      </div>

      {/* Modern Vertical Timeline */}
      <div className="relative border-l border-white/10 ml-4 md:ml-36 space-y-12">
        {experiencesData.map((exp, index) => (
          <div key={exp.id} className="relative pl-8 md:pl-12 group">
            {/* Timeline Marker Pin */}
            <div className="absolute -left-[19px] top-1.5 w-9 h-9 rounded-xl bg-card-bg border border-white/20 flex items-center justify-center text-primary-accent group-hover:border-primary-accent group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary-accent/20 transition-all duration-300">
              <Briefcase className="w-4 h-4" />
            </div>

            {/* Date pill for desktop */}
            <div className="hidden md:block absolute -left-44 top-2 text-right w-32">
              <span className="text-xs font-mono font-medium text-slate-400 block">
                {exp.startDate}
              </span>
              <span className="text-xs font-mono font-semibold text-secondary-accent block">
                {exp.endDate}
              </span>
            </div>

            {/* Experience Card */}
            <div className="rounded-2xl bg-card-bg/85 border border-white/10 p-6 sm:p-8 hover:border-primary-accent/40 transition-all duration-300 relative group/card">
              {/* Top Meta Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-primary-accent/15 text-primary-accent border border-primary-accent/30">
                    {exp.type}
                  </span>
                  {exp.isPlaceholder && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-yellow-500/10 text-yellow-300 border border-yellow-500/20">
                      Editable Starter
                    </span>
                  )}
                </div>

                <div className="md:hidden flex items-center gap-1.5 text-xs font-mono text-secondary-accent">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{exp.startDate} — {exp.endDate}</span>
                </div>
              </div>

              {/* Title & Organization */}
              <h3 className="text-xl sm:text-2xl font-bold text-primary-text mb-1">
                {exp.position}
              </h3>
              <div className="flex flex-wrap items-center gap-3 text-sm font-mono text-secondary-accent mb-6">
                <span>{exp.organization}</span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1 text-secondary-text text-xs">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {exp.location}
                </span>
              </div>

              {/* Responsibilities list */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold mb-3">
                  Key Responsibilities &amp; Contributions:
                </h4>
                <ul className="space-y-2.5 text-sm text-secondary-text">
                  {exp.responsibilities.map((resp, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-highlight flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Learnings */}
              {exp.keyLearnings && exp.keyLearnings.length > 0 && (
                <div className="mb-6 p-4 rounded-xl bg-secondary-bg/50 border border-white/5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-secondary-accent font-semibold mb-2">
                    Key Technical Learnings:
                  </h4>
                  <ul className="space-y-1.5 text-xs text-secondary-text">
                    {exp.keyLearnings.map((learning, lIdx) => (
                      <li key={lIdx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary-accent" />
                        <span>{learning}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies Used & Certificate Action */}
              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-secondary-bg border border-white/5 text-xs font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {exp.certificateUrl && exp.certificateUrl !== '#' && (
                  <a
                    href={exp.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-primary-accent hover:text-white transition-colors"
                  >
                    <span>Verification Document</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
