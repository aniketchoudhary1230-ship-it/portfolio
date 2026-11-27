import React from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export const ScrollProgress: React.FC = () => {
  const progress = useScrollProgress();

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[3px] bg-transparent z-50 pointer-events-none"
      role="progressbar"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Page scroll progress"
    >
      <div
        className="h-full bg-gradient-to-r from-primary-accent via-secondary-accent to-highlight transition-all duration-100 ease-out shadow-[0_0_10px_rgba(167,139,250,0.7)]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
