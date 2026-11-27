import React, { useState, useMemo } from 'react';
import {
  certificationsData,
  achievementsData,
  certificationCategories,
  Certification,
  Achievement
} from '@/data/certifications';
import { Award, ExternalLink, Calendar, CheckCircle2, ShieldCheck, Trophy, Sparkles, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

export const CertificationGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All Certifications');

  const filteredCerts = useMemo(() => {
    if (activeCategory === 'All Certifications') {
      return certificationsData;
    }
    return certificationsData.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="w-full space-y-20">
      {/* SECTION 1: CERTIFICATIONS */}
      <div>
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {certificationCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 border",
                activeCategory === cat
                  ? "bg-primary-accent text-background font-semibold border-primary-accent shadow-md shadow-primary-accent/20"
                  : "bg-secondary-bg/80 text-secondary-text border-white/10 hover:text-primary-text hover:bg-card-bg"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredCerts.map((cert: Certification) => (
            <div
              key={cert.id}
              className="rounded-2xl bg-card-bg/85 border border-white/10 p-6 flex flex-col justify-between hover:border-primary-accent/40 transition-all duration-300 group hover:shadow-xl hover:shadow-primary-accent/5"
            >
              <div>
                {/* Visual Header / Banner */}
                {cert.image && (
                  <div className="aspect-[16/8] w-full rounded-xl overflow-hidden bg-secondary-bg border border-white/5 mb-5 relative">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-[#080B12]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono text-secondary-accent">
                      {cert.category}
                    </div>
                  </div>
                )}

                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-lg sm:text-xl font-bold text-primary-text group-hover:text-primary-accent transition-colors">
                    {cert.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-secondary-accent mb-4">
                  <span>{cert.issuer}</span>
                  <span className="text-slate-600">•</span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <Calendar className="w-3 h-3" />
                    {cert.issueDate}
                  </span>
                </div>

                {cert.credentialId && (
                  <div className="p-2.5 rounded-lg bg-secondary-bg/60 border border-white/5 mb-4 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                    <span>Credential ID:</span>
                    <span className="text-slate-200">{cert.credentialId}</span>
                  </div>
                )}

                {/* Covered Skills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cert.skillsCovered.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-md bg-secondary-bg text-[10px] font-mono text-slate-300 border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-500">
                  EDITABLE STARTER
                </span>
                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-primary-accent hover:text-white transition-colors"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: ACHIEVEMENTS & MILESTONES */}
      <div className="pt-8 border-t border-white/10">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-highlight/15 border border-highlight/30 flex items-center justify-center text-highlight">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-primary-text">
              Honors, Competitions &amp; Milestones
            </h3>
            <p className="text-xs font-mono text-secondary-text">
              Hackathons, academic acknowledgments, and community contributions.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievementsData.map((item: Achievement) => (
            <div
              key={item.id}
              className="rounded-2xl bg-card-bg/80 border border-white/10 p-6 flex flex-col justify-between hover:border-highlight/40 transition-all duration-300 relative group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-highlight/10 text-highlight border border-highlight/30">
                    {item.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {item.date}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-primary-text mb-1">
                  {item.title}
                </h4>
                <p className="text-xs font-mono text-secondary-accent mb-3">
                  {item.organization}
                </p>
                <p className="text-sm text-secondary-text leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                {item.badgeText && (
                  <span className="text-xs font-mono text-highlight font-medium">
                    {item.badgeText}
                  </span>
                )}
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1"
                  >
                    <span>View Detail</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
