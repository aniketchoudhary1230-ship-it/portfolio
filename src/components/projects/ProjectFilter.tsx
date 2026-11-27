import React from 'react';
import { projectCategories } from '@/data/projects';
import { cn } from '@/lib/utils';

interface ProjectFilterProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  counts: Record<string, number>;
}

export const ProjectFilter: React.FC<ProjectFilterProps> = ({
  activeCategory,
  onSelectCategory,
  counts,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
      {projectCategories.map((category) => {
        const isActive = activeCategory === category;
        const count = counts[category] ?? 0;

        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 flex items-center gap-2 border focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent",
              isActive
                ? "bg-primary-accent text-background font-semibold border-primary-accent shadow-md shadow-primary-accent/20"
                : "bg-secondary-bg/80 text-secondary-text border-white/10 hover:text-primary-text hover:border-white/20 hover:bg-card-bg"
            )}
          >
            <span>{category}</span>
            <span
              className={cn(
                "px-1.5 py-0.5 rounded text-[10px] font-mono",
                isActive
                  ? "bg-background/20 text-background font-bold"
                  : "bg-white/5 text-secondary-text"
              )}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
