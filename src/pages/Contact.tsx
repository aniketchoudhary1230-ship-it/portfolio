import React from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactInfo } from '@/components/contact/ContactInfo';

export const Contact: React.FC = () => {
  return (
    <div className="w-full py-12 sm:py-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="GET IN TOUCH"
          title="Let's Build Something Great Together."
          subtitle="Available for software engineering, AI developer, and machine learning opportunities. Send a message or connect through professional channels."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact details & social channels (5 cols) */}
          <div className="lg:col-span-5">
            <ContactInfo />
          </div>

          {/* Right Column: Interactive Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};
