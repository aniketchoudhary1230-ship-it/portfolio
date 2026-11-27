import React from 'react';
import { educationData, Education } from '@/data/education';
import { SectionHeading } from '@/components/common/SectionHeading';
import { GraduationCap, BookOpen, Award, CheckCircle2, Calendar, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

export const EducationSection: React.FC = () => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {educationData.map((edu: Education) => (
          <div
            key={edu.id}
            className={cn(
              "rounded-2xl bg-card-bg/85 border border-white/10 p-6 sm:p-8 flex flex-col justify-between hover:border-primary-accent/40 transition-all duration-300 relative group overflow-hidden"
            )}
          >
            {/* Ambient subtle glow */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary-accent/5 rounded-full blur-3xl -z-0" />

            <div className="relative z-10">
              {/* Header Badge & Timeline */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-mono font-medium border",
                    edu.status === 'Completed'
                      ? "bg-highlight/15 text-highlight border-highlight/30"
                      : "bg-secondary-accent/15 text-secondary-accent border-secondary-accent/30"
                  )}
                >
                  {edu.status}
                </span>

                <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {edu.startYear} — {edu.endYear}
                </span>
              </div>

              {/* Degree & Specialization */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-secondary-bg border border-white/10 flex items-center justify-center text-primary-accent flex-shrink-0 group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-primary-text">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-mono text-secondary-accent mt-0.5">
                    {edu.specialization}
                  </p>
                </div>
              </div>

              {/* Institution & Score */}
              <div className="p-3.5 rounded-xl bg-secondary-bg/60 border border-white/5 space-y-2 mb-6 text-xs font-mono">
                <div className="flex justify-between items-center text-secondary-text">
                  <span className="text-slate-400">Institution:</span>
                  <span className="text-primary-text font-medium">{edu.institution}</span>
                </div>
                {edu.score && (
                  <div className="flex justify-between items-center text-secondary-text">
                    <span className="text-slate-400">Evaluation:</span>
                    <span className="text-highlight font-medium">{edu.score}</span>
                  </div>
                )}
                <div className="flex justify-between items-center text-secondary-text">
                  <span className="text-slate-400">Location:</span>
                  <span>{edu.location}</span>
                </div>
              </div>

              {/* Academic Highlights */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold mb-3 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-primary-accent" />
                  <span>Academic Focus &amp; Milestones:</span>
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-secondary-text">
                  {edu.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-highlight flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Coursework Tags */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold mb-2.5 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-secondary-accent" />
                  <span>Core Coursework:</span>
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {edu.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 rounded-md bg-secondary-bg/80 border border-white/5 text-[11px] font-mono text-slate-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>EDITABLE STARTER ENTRY</span>
              <span className="text-primary-accent/70">src/data/education.ts</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
