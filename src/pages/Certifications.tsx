import React from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { CertificationGrid } from '@/components/certifications/CertificationGrid';

export const Certifications: React.FC = () => {
  return (
    <div className="w-full py-12 sm:py-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="VERIFIED QUALIFICATIONS"
          title="Credentials &amp; Milestones"
          subtitle="Accredited certificates, technical workshops, competition honors, and continuous learning achievements."
        />
        <CertificationGrid />
      </div>
    </div>
  );
};
