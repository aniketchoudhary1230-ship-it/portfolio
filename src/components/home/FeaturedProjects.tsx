import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { projectsData } from '@/data/projects';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { Button } from '@/components/common/Button';
import { SectionHeading } from '@/components/common/SectionHeading';

export const FeaturedProjects: React.FC = () => {
  const featured = projectsData.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="FEATURED WORK"
          title="Engineered Systems & Prototypes"
          subtitle="A selection of machine learning architectures, autonomous agent workflows, and full-stack software applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} featured />
          ))}
        </div>

        <div className="flex justify-center">
          <Button
            href="/projects"
            variant="secondary"
            size="lg"
            icon={ArrowRight}
          >
            Explore All 6 Projects &amp; Architectures
          </Button>
        </div>
      </div>
    </section>
  );
};
