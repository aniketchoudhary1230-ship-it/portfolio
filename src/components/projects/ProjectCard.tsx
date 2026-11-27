import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight, Layers, Tag } from 'lucide-react';
import { GithubIcon } from '@/components/common/BrandIcons';
import { Project } from '@/data/projects';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, featured = false }) => {
  return (
    <div
      className={cn(
        "group rounded-2xl bg-card-bg/90 border border-white/10 overflow-hidden flex flex-col transition-all duration-300 hover:border-primary-accent/40 hover:shadow-xl hover:shadow-primary-accent/5 hover:-translate-y-1 relative"
      )}
    >
      {/* Project Visual Banner */}
      <div className="relative aspect-video w-full overflow-hidden bg-secondary-bg/60 border-b border-white/5">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card-bg via-transparent to-transparent opacity-80" />
        
        {/* Category & Status Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-[#080B12]/80 backdrop-blur-md border border-white/10 text-secondary-accent">
            {project.category}
          </span>
          <span className={cn(
            "px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold tracking-wider uppercase backdrop-blur-md border",
            project.status === 'Completed' ? "bg-highlight/20 text-highlight border-highlight/40" :
            project.status === 'Prototype' ? "bg-primary-accent/20 text-primary-accent border-primary-accent/40" :
            project.status === 'In Progress' ? "bg-secondary-accent/20 text-secondary-accent border-secondary-accent/40" :
            "bg-slate-800/80 text-slate-300 border-white/10"
          )}>
            {project.status}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-primary-text group-hover:text-primary-accent transition-colors mb-2 line-clamp-1">
            {project.title}
          </h3>
          <p className="text-secondary-text text-sm line-clamp-2 leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-md bg-secondary-bg border border-white/5 text-[11px] font-mono text-slate-300"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-0.5 rounded-md bg-secondary-bg text-[10px] font-mono text-secondary-text">
                +{project.technologies.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub repo for ${project.title}`}
                className="p-2 rounded-lg bg-secondary-bg/80 border border-white/10 text-secondary-text hover:text-primary-text hover:border-white/20 transition-colors"
              >
                <GithubIcon size={16} />
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo for ${project.title}`}
                className="p-2 rounded-lg bg-secondary-bg/80 border border-white/10 text-secondary-text hover:text-secondary-accent hover:border-secondary-accent/40 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Dedicated Project Details Link */}
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-primary-accent hover:text-white transition-colors group/link"
          >
            <span>Read More</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};
