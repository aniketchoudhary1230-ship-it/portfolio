import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart, Code2 } from 'lucide-react';
import { personalData } from '@/data/personal';
import { SocialLinks } from '@/components/common/SocialLinks';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-secondary-bg/60 border-t border-white/[0.08] pt-16 pb-12 mt-24 overflow-hidden">
      {/* Decorative gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-primary-accent/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2 text-primary-text group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-accent to-secondary-accent p-[1px]">
                <div className="w-full h-full bg-[#080B12] rounded-[7px] flex items-center justify-center font-mono text-xs font-bold text-primary-accent">
                  AK
                </div>
              </div>
              <span className="font-heading font-bold text-lg tracking-wider text-primary-text">
                {personalData.name}
              </span>
            </Link>
            <p className="text-secondary-text text-sm max-w-md leading-relaxed">
              Software Developer & AI Engineer dedicated to building intelligent applications, scalable backends, and cutting-edge machine learning prototypes.
            </p>
            <div className="pt-2">
              <SocialLinks size="sm" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-primary-text/90 mb-4 font-semibold">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-secondary-text">
              <li>
                <Link to="/about" className="hover:text-primary-accent transition-colors">
                  About Me
                </Link>
              </li>
              <li>
                <Link to="/skills" className="hover:text-primary-accent transition-colors">
                  Technical Arsenal
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-primary-accent transition-colors">
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link to="/experience" className="hover:text-primary-accent transition-colors">
                  Experience & Internships
                </Link>
              </li>
              <li>
                <Link to="/certifications" className="hover:text-primary-accent transition-colors">
                  Certifications & Milestones
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect & Opportunities */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-primary-text/90 mb-4 font-semibold">
              Get in Touch
            </h3>
            <ul className="space-y-2.5 text-sm text-secondary-text">
              <li>
                <Link to="/contact" className="hover:text-secondary-accent transition-colors flex items-center gap-1">
                  <span>Send a Message</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link to="/resume" className="hover:text-secondary-accent transition-colors flex items-center gap-1">
                  <span>View Full Resume</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li className="pt-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-highlight/10 border border-highlight/30 text-highlight text-xs font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-highlight animate-ping" />
                  {personalData.availabilityStatus}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-secondary-text">
          <p>© {currentYear} Adarsh Kumar. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Crafted with</span>
            <Code2 className="w-3.5 h-3.5 text-primary-accent" />
            <span>&amp; TypeScript, React &amp; Tailwind</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
