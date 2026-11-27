import React, { useState, useMemo } from 'react';
import { projectsData, Project } from '@/data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectFilter } from './ProjectFilter';
import { FolderGit2 } from 'lucide-react';

interface ProjectGridProps {
  initialCategory?: string;
  limit?: number;
  showFilters?: boolean;
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({
  initialCategory = 'All Projects',
  limit,
  showFilters = true,
}) => {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  // Compute item counts per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      'All Projects': projectsData.length,
    };

    projectsData.forEach((project) => {
      counts[project.category] = (counts[project.category] || 0) + 1;
    });

    return counts;
  }, []);

  // Filter projects according to category
  const filteredProjects = useMemo(() => {
    let list = projectsData;
    if (selectedCategory !== 'All Projects') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (limit) {
      list = list.slice(0, limit);
    }
    return list;
  }, [selectedCategory, limit]);

  return (
    <div className="w-full">
      {showFilters && (
        <ProjectFilter
          activeCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          counts={categoryCounts}
        />
      )}

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 rounded-2xl bg-card-bg/40 border border-white/5">
          <FolderGit2 className="w-12 h-12 text-secondary-text mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-bold text-primary-text mb-2">
            No projects in this category yet
          </h3>
          <p className="text-sm text-secondary-text max-w-sm mx-auto mb-6">
            New research models and software prototypes are currently under active development.
          </p>
          <button
            onClick={() => setSelectedCategory('All Projects')}
            className="px-4 py-2 rounded-xl text-xs font-mono text-primary-accent border border-primary-accent/30 hover:bg-primary-accent/10"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
