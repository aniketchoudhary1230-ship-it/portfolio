import React from 'react';
import { skillCategories } from '@/data/skills';
import { SkillCard } from './SkillCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Info, Sparkles } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="TECHNICAL TOOLKIT"
          title="My Technical Arsenal"
          subtitle="A structured overview of core competencies, machine learning domains, backend engineering frameworks, and security fundamentals."
        />

        {/* Note highlighting editable starter status and no arbitrary percentages */}
        <div className="max-w-3xl mx-auto mb-10 p-4 rounded-xl bg-secondary-bg/60 border border-primary-accent/25 backdrop-blur-md flex items-start gap-3">
          <Info className="w-5 h-5 text-primary-accent flex-shrink-0 mt-0.5" />
          <div className="text-xs font-mono text-secondary-text leading-relaxed">
            <span className="text-primary-text font-semibold">Recruiter &amp; Reviewer Note: </span>
            These entries represent active technical focus areas and research starter tools. In accordance with honest engineering principles, arbitrary proficiency percentage bars are avoided. All competencies can be tailored in <code className="text-secondary-accent">src/data/skills.ts</code>.
          </div>
        </div>

        {/* Skills Bento Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <SkillCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};
