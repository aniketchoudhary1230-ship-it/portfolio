import React from 'react';
import {
  Code2,
  Terminal,
  Code,
  FileCode2,
  Database,
  Brain,
  Cpu,
  Network,
  Sparkles,
  Bot,
  Languages,
  Workflow,
  Sliders,
  Layers,
  Component,
  Zap,
  Server,
  Activity,
  Flame,
  ShieldAlert,
  Shield,
  Lock,
  KeyRound,
  Cloud,
  CloudCog,
  ServerCrash,
  Box,
  GitBranch,
  Wrench,
  Laptop,
  BookOpen,
  Send,
  TerminalSquare,
  LucideIcon
} from 'lucide-react';
import { GithubIcon } from '@/components/common/BrandIcons';
import { SkillCategory, SkillItem } from '@/data/skills';
import { cn } from '@/lib/utils';

// Icon lookup map
const iconMap: Record<string, React.ComponentType<any>> = {
  Code2,
  Terminal,
  Code,
  FileCode2,
  Database,
  Brain,
  Cpu,
  Network,
  Sparkles,
  Bot,
  Languages,
  Workflow,
  Sliders,
  Layers,
  Component,
  Zap,
  Server,
  Activity,
  Flame,
  ShieldAlert,
  Shield,
  Lock,
  KeyRound,
  Cloud,
  CloudCog,
  ServerCrash,
  Box,
  GitBranch,
  Github: GithubIcon,
  Wrench,
  Laptop,
  BookOpen,
  Send,
  TerminalSquare,
};

interface SkillCardProps {
  category: SkillCategory;
}

export const SkillCard: React.FC<SkillCardProps> = ({ category }) => {
  const CategoryIcon = iconMap[category.icon] || Layers;

  return (
    <div className="rounded-2xl bg-card-bg/80 border border-white/10 p-6 flex flex-col justify-between hover:border-primary-accent/40 transition-all duration-300 group hover:shadow-xl hover:shadow-primary-accent/5">
      <div>
        {/* Category Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-secondary-bg border border-white/10 flex items-center justify-center text-primary-accent group-hover:text-highlight transition-colors">
            <CategoryIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-primary-text">
              {category.title}
            </h3>
            <span className="text-[11px] font-mono text-secondary-text">
              {category.skills.length} Starter Modules
            </span>
          </div>
        </div>

        <p className="text-xs text-secondary-text leading-relaxed mb-6">
          {category.description}
        </p>

        {/* Skills List Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {category.skills.map((skill: SkillItem) => {
            const SkillIcon = iconMap[skill.iconName] || Terminal;
            return (
              <div
                key={skill.name}
                className={cn(
                  "flex items-center justify-between p-2.5 rounded-xl border transition-all duration-200",
                  skill.highlight
                    ? "bg-secondary-bg/90 border-primary-accent/30 text-primary-text hover:border-primary-accent"
                    : "bg-secondary-bg/50 border-white/5 text-slate-300 hover:border-white/20"
                )}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <SkillIcon className={cn(
                    "w-4 h-4 flex-shrink-0",
                    skill.highlight ? "text-primary-accent" : "text-slate-400"
                  )} size={16} />
                  <span className="text-xs font-medium font-sans truncate">
                    {skill.name}
                  </span>
                </div>
                {skill.tag && (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-secondary-text flex-shrink-0 ml-1">
                    {skill.tag}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
        <span>EDITABLE STARTER ENTRY</span>
        <span className="text-secondary-accent/70">src/data/skills.ts</span>
      </div>
    </div>
  );
};
