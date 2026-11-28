import React, { useState, useEffect } from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { personalData } from '@/data/personal';
import { skillCategories } from '@/data/skills';
import { educationData } from '@/data/education';
import { experiencesData } from '@/data/experience';
import { projectsData } from '@/data/projects';
import { certificationsData } from '@/data/certifications';
import { Download, FileText, CheckCircle2, AlertCircle, ExternalLink, Printer, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/common/Button';

export const Resume: React.FC = () => {
  const [pdfExists, setPdfExists] = useState<boolean | null>(null);

  useEffect(() => {
    // Check if the resume PDF exists at the configured path
    fetch(personalData.resumePdfPath, { method: 'HEAD' })
      .then((res) => setPdfExists(res.ok))
      .catch(() => setPdfExists(false));
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full py-12 sm:py-16 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="CURRICULUM VITAE"
          title="Professional Resume"
          subtitle="Comprehensive overview of technical capabilities, education credentials, and engineering projects."
        />

        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-card-bg/85 border border-white/10 mb-8 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-accent/15 text-primary-accent flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-primary-text">{personalData.name} — Full CV</p>
              <p className="text-xs font-mono text-secondary-text">PDF format • ATS-Optimized Structure</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={handlePrint}
              variant="secondary"
              size="sm"
              icon={Printer}
            >
              Print / Save
            </Button>

            {pdfExists === false ? (
              <a
                href={personalData.resumePdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-primary-accent/20 border border-primary-accent text-primary-accent hover:bg-primary-accent hover:text-background transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Document</span>
              </a>
            ) : (
              <Button
                href={personalData.resumePdfPath}
                download="Aniket_Choudhary_Resume.pdf"
                variant="primary"
                size="sm"
                icon={Download}
              >
                Download PDF
              </Button>
            )}
          </div>
        </div>

        {/* PDF Status Notification */}
        <div className="p-4 rounded-xl bg-secondary-bg/60 border border-secondary-accent/20 mb-8 text-xs font-mono text-secondary-text flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-secondary-accent flex-shrink-0 mt-0.5" />
          <div>
            <span className="text-primary-text font-semibold">Configurable Resume Document: </span>
            The resume button points to <code className="text-secondary-accent">{personalData.resumePdfPath}</code>. Drop your actual PDF file in <code className="text-primary-accent">public/resume/</code> to make it available for instant downloading.
          </div>
        </div>

        {/* Interactive Resume Sheet (Recruiter & ATS Ready) */}
        <div className="rounded-3xl bg-card-bg/95 border border-white/10 p-8 sm:p-12 shadow-2xl space-y-10">
          {/* Header Block */}
          <div className="border-b border-white/10 pb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-primary-text">
                {personalData.name}
              </h1>
              <p className="text-base sm:text-lg font-mono text-secondary-accent mt-1">
                Software Developer | AI Engineer | Machine Learning Enthusiast
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-3 text-xs font-mono text-secondary-text">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-primary-accent" />
                  {personalData.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-secondary-accent" />
                  {personalData.location}
                </span>
                <span className="text-highlight">
                  {personalData.availabilityStatus}
                </span>
              </div>
            </div>

            <div className="text-right text-xs font-mono text-slate-400">
              <p>GitHub: {personalData.socialLinks.github}</p>
              <p>LinkedIn: {personalData.socialLinks.linkedin}</p>
            </div>
          </div>

          {/* 1. Professional Summary */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-primary-accent font-bold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-accent" />
              <span>Professional Summary</span>
            </h2>
            <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
              {personalData.bioIntro} Currently pursuing M.Tech following completion of B.Tech in Computer Science. Focused on Python development, Deep Learning, Generative AI (LLMs, RAG, autonomous agents), modern API development, and secure cloud system deployments. Dedicated to building performant, maintainable software and solving complex technical challenges.
            </p>
          </div>

          {/* 2. Technical Skills Matrix */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-primary-accent font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-accent" />
              <span>Technical Skills</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="p-3.5 rounded-xl bg-secondary-bg/60 border border-white/5">
                  <span className="text-secondary-accent font-semibold block mb-1.5">
                    {cat.title}:
                  </span>
                  <p className="text-slate-300 leading-relaxed">
                    {cat.skills.map((s) => s.name).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Formal Education */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-primary-accent font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-accent" />
              <span>Education</span>
            </h2>
            <div className="space-y-4">
              {educationData.map((edu) => (
                <div key={edu.id} className="p-4 rounded-xl bg-secondary-bg/50 border border-white/5">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                    <h3 className="text-base font-bold text-primary-text">
                      {edu.degree} — {edu.specialization}
                    </h3>
                    <span className="text-xs font-mono text-secondary-accent font-semibold">
                      {edu.startYear} — {edu.endYear} ({edu.status})
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-400 mb-2">
                    {edu.institution} • {edu.location} {edu.score ? `• ${edu.score}` : ''}
                  </p>
                  <ul className="space-y-1 text-xs text-secondary-text">
                    {edu.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-primary-accent">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Experience & Internships */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-primary-accent font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-accent" />
              <span>Professional Experience &amp; Internships</span>
            </h2>
            <div className="space-y-4">
              {experiencesData.map((exp) => (
                <div key={exp.id} className="p-4 rounded-xl bg-secondary-bg/50 border border-white/5">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                    <h3 className="text-base font-bold text-primary-text">
                      {exp.position} — <span className="text-slate-300 font-normal">{exp.organization}</span>
                    </h3>
                    <span className="text-xs font-mono text-slate-400">
                      {exp.startDate} — {exp.endDate}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-secondary-accent mb-2">
                    {exp.type} • {exp.location}
                  </p>
                  <ul className="space-y-1 text-xs text-secondary-text mb-3">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-highlight">•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1">
                    {exp.technologies.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Key Technical Projects */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-primary-accent font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-accent" />
              <span>Selected Projects &amp; Architectures</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projectsData.slice(0, 4).map((p) => (
                <div key={p.id} className="p-4 rounded-xl bg-secondary-bg/50 border border-white/5">
                  <h3 className="text-sm font-bold text-primary-text mb-1">{p.title}</h3>
                  <p className="text-xs text-secondary-text mb-2 line-clamp-2">{p.description}</p>
                  <div className="flex flex-wrap gap-1 text-[10px] font-mono text-secondary-accent">
                    {p.technologies.slice(0, 4).join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 6. Certifications */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-primary-accent font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-accent" />
              <span>Certifications &amp; Credentials</span>
            </h2>
            <div className="space-y-2 text-xs font-mono">
              {certificationsData.map((c) => (
                <div key={c.id} className="flex flex-wrap justify-between items-center p-2.5 rounded-lg bg-secondary-bg/40 border border-white/5">
                  <span className="text-slate-200 font-medium">{c.title} ({c.issuer})</span>
                  <span className="text-slate-400">{c.issueDate}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
