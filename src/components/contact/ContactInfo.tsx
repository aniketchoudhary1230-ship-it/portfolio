import React from 'react';
import { Mail, MapPin, Sparkles, Clock, CheckCircle2 } from 'lucide-react';
import { personalData } from '@/data/personal';
import { SocialLinks } from '@/components/common/SocialLinks';

export const ContactInfo: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Contact card */}
      <div className="rounded-2xl bg-card-bg/85 border border-white/10 p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-36 h-36 bg-secondary-accent/10 rounded-full blur-3xl -z-0" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-bg border border-highlight/30 text-xs font-mono text-highlight mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-highlight animate-ping" />
            <span>{personalData.availabilityStatus}</span>
          </div>

          <h3 className="text-2xl font-bold text-primary-text mb-3">
            Let's discuss engineering opportunities.
          </h3>
          <p className="text-sm text-secondary-text leading-relaxed mb-6">
            I am actively seeking software engineering, AI developer, and machine learning roles. Whether you have a project inquiry, recruitment question, or want to connect, feel free to reach out.
          </p>

          <div className="space-y-4 text-sm font-mono mb-8">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary-bg/60 border border-white/5">
              <div className="w-9 h-9 rounded-lg bg-primary-accent/15 text-primary-accent flex items-center justify-center flex-shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] text-slate-400 block">Direct Email</span>
                <a
                  href={`mailto:${personalData.email}`}
                  className="text-primary-text hover:text-primary-accent transition-colors truncate block"
                >
                  {personalData.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary-bg/60 border border-white/5">
              <div className="w-9 h-9 rounded-lg bg-secondary-accent/15 text-secondary-accent flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">Current Location</span>
                <span className="text-primary-text">{personalData.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary-bg/60 border border-white/5">
              <div className="w-9 h-9 rounded-lg bg-highlight/15 text-highlight flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">Response Window</span>
                <span className="text-primary-text">Typically within 24 hours</span>
              </div>
            </div>
          </div>

          {/* Social Profiles */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 font-semibold">
              Professional Profiles
            </h4>
            <SocialLinks size="md" />
          </div>
        </div>
      </div>
    </div>
  );
};
