import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  align = 'center',
  className,
}) => {
  const alignmentClass = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }[align];

  return (
    <div className={cn("flex flex-col mb-12 sm:mb-16", alignmentClass, className)}>
      {badge && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-bg border border-primary-accent/30 text-xs font-mono text-primary-accent mb-4 tracking-wide shadow-sm shadow-primary-accent/10">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-accent animate-pulse"></span>
          <span>{badge}</span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary-text">
        <span className="bg-gradient-to-r from-primary-text via-slate-100 to-secondary-text bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-secondary-text max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={cn("mt-6 h-1 w-16 bg-gradient-to-r from-primary-accent to-secondary-accent rounded-full opacity-80", align === 'center' ? 'mx-auto' : '')}></div>
    </div>
  );
};
