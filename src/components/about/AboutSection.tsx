import React from 'react';
import { personalData } from '@/data/personal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Terminal, Sparkles, GraduationCap, Code2, Shield, Cloud, CheckCircle2 } from 'lucide-react';
import { SocialLinks } from '@/components/common/SocialLinks';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="BIOGRAPHY &amp; IDENTITY"
          title="A Little About Me"
          subtitle="Software developer and AI engineer focused on scalable architectures, intelligent automation, and continuous technical growth."
        />

        {/* Profile Card & Bio Introduction Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Left Column: Avatar & Quick Info Card (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl bg-card-bg/80 border border-white/10 p-6 sm:p-8 flex flex-col items-center text-center relative overflow-hidden shadow-xl">
            {/* Subtle glow backdrop */}
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-primary-accent/15 via-transparent to-transparent pointer-events-none" />

            {/* Profile Avatar Frame */}
            <div className="relative mb-6 group">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl p-1 bg-gradient-to-br from-primary-accent via-secondary-accent to-highlight shadow-xl">
                <div className="w-full h-full rounded-[14px] overflow-hidden bg-[#080B12]">
                  <img
                    src={personalData.profileImage}
                    alt={`${personalData.name} profile`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="absolute -bottom-3 inset-x-0 flex justify-center">
                <span className="px-3 py-1 rounded-full bg-secondary-bg border border-highlight/40 text-highlight text-xs font-mono flex items-center gap-1.5 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-highlight animate-ping" />
                  {personalData.availabilityStatus}
                </span>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-primary-text mb-1">
              {personalData.name}
            </h3>
            <p className="text-secondary-accent font-mono text-sm mb-4">
              Software Developer &amp; AI Engineer
            </p>

            <div className="w-full pt-4 border-t border-white/10 space-y-3 text-left text-xs font-mono text-secondary-text mb-6">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Education:</span>
                <span className="text-primary-text font-semibold">B.Tech (Done) | M.Tech (Pursuing)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Location:</span>
                <span className="text-primary-text">{personalData.location}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Primary Language:</span>
                <span className="text-primary-accent font-semibold">Python / TypeScript</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Career Goal:</span>
                <span className="text-highlight">AI / Software Engineering Roles</span>
              </div>
            </div>

            <SocialLinks size="md" className="justify-center" />
          </div>

          {/* Right Column: Narrative & Pillars (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl bg-card-bg/80 border border-white/10 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-primary-accent text-xs font-mono mb-4 uppercase tracking-wider">
                <Terminal className="w-4 h-4" />
                <span>My Approach &amp; Engineering Philosophy</span>
              </div>
              
              <div className="space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
                {personalData.detailedBio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Technical Pillars Grid */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold mb-4">
                  Key Technical Pillars
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {personalData.technicalFocus.map((focus) => (
                    <div
                      key={focus}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-secondary-bg/60 border border-white/5 text-xs font-mono text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-highlight flex-shrink-0" />
                      <span>{focus}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Editable Note Badge */}
            <div className="p-4 rounded-xl bg-secondary-bg/40 border border-primary-accent/20 text-xs font-mono text-secondary-text flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-accent" />
                <span>Need to adjust biography or credentials? Edit <code>src/data/personal.ts</code>.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
