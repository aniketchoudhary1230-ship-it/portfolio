import React from 'react';
import { ProjectGrid } from '@/components/projects/ProjectGrid';
import { SectionHeading } from '@/components/common/SectionHeading';
import { AlertCircle } from 'lucide-react';

export const Projects: React.FC = () => {
  return (
    <div className="w-full py-12 sm:py-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="PROJECT CATALOGUE"
          title="Things I've Built"
          subtitle="Explore machine learning frameworks, generative AI prototypes, secure cloud services, and interactive developer tooling."
        />

        {/* Honorable notice: editable starter projects without fake claims */}
        <div className="max-w-3xl mx-auto mb-10 p-4 rounded-xl bg-secondary-bg/60 border border-primary-accent/25 backdrop-blur-md flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-primary-accent flex-shrink-0 mt-0.5" />
          <div className="text-xs font-mono text-secondary-text leading-relaxed">
            <span className="text-primary-text font-semibold">Starter Architecture Prototypes: </span>
            The sample projects below showcase architectural paradigms, problem-solution breakdowns, and tech stacks. Replace or augment them with your real GitHub repositories in <code className="text-secondary-accent">src/data/projects.ts</code>.
          </div>
        </div>

        <ProjectGrid showFilters={true} />
      </div>
    </div>
  );
};
