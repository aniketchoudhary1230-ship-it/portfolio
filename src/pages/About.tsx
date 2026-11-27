import React from 'react';
import { AboutSection } from '@/components/about/AboutSection';
import { JourneyTimeline } from '@/components/about/JourneyTimeline';

export const About: React.FC = () => {
  return (
    <div className="w-full pb-20">
      <AboutSection />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <JourneyTimeline />
      </div>
    </div>
  );
};
