import React from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ExperienceTimeline } from '@/components/experience/ExperienceTimeline';
import { EducationSection } from '@/components/education/EducationSection';
import { GraduationCap, Briefcase } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <div className="w-full py-12 sm:py-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* PAGE 5: Professional Journey (Internships & Work) */}
        <section id="experience-section">
          <SectionHeading
            badge="CAREER PATHWAY"
            title="My Professional Journey"
            subtitle="Internships, technical development roles, hands-on engineering contributions, and key architectural learnings."
          />
          <div className="max-w-5xl mx-auto">
            <ExperienceTimeline />
          </div>
        </section>

        {/* PAGE 6: Academic Journey (Education: B.Tech completed, M.Tech pursuing) */}
        <section id="education-section" className="pt-12 border-t border-white/10">
          <SectionHeading
            badge="FORMAL EDUCATION"
            title="Academic Journey"
            subtitle="Degree qualifications, foundational computer science disciplines, and advanced research specializations."
          />
          <div className="max-w-5xl mx-auto">
            <EducationSection />
          </div>
        </section>
      </div>
    </div>
  );
};
