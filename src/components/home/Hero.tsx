import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Send, Sparkles, Terminal, ChevronRight } from 'lucide-react';
import { personalData } from '@/data/personal';
import { SocialLinks } from '@/components/common/SocialLinks';
import { Button } from '@/components/common/Button';

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for animated professional roles
  useEffect(() => {
    const currentRole = personalData.animatedRoles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;
    const pauseTime = 2200;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          // Pause at end before deleting
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentRole.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % personalData.animatedRoles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-8 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Availability pill badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-bg/80 border border-highlight/30 text-xs sm:text-sm font-mono text-highlight mb-8 shadow-lg shadow-highlight/10 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-highlight opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-highlight" />
            </span>
            <span className="tracking-wide">{personalData.availabilityStatus}</span>
            <span className="text-secondary-text">|</span>
            <span className="text-secondary-text text-xs">AI &amp; Software Roles</span>
          </div>

          {/* Main Hero Headings */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-primary-text leading-[1.1] mb-6">
            <span className="block text-secondary-text text-xl sm:text-2xl md:text-3xl font-medium font-sans mb-3 text-slate-400">
              {personalData.tagline}
            </span>
            <span className="bg-gradient-to-r from-primary-text via-slate-100 to-slate-400 bg-clip-text text-transparent">
              Building Intelligent Systems.
            </span>
            <span className="block mt-1 bg-gradient-to-r from-primary-accent via-secondary-accent to-highlight bg-clip-text text-transparent">
              Engineering the Future.
            </span>
          </h1>

          {/* Animated Professional Role Subtitle */}
          <div className="h-10 sm:h-12 flex items-center justify-center font-mono text-lg sm:text-2xl text-secondary-accent mb-6 font-semibold">
            <span className="text-primary-accent mr-2">&gt;</span>
            <span>{displayText}</span>
            <span className="w-2.5 h-6 ml-1 bg-primary-accent animate-pulse inline-block align-middle" />
          </div>

          {/* Professional Introduction Paragraph */}
          <p className="text-base sm:text-lg md:text-xl text-secondary-text max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            {personalData.bioIntro}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10 w-full sm:w-auto">
            <Button
              href="/projects"
              variant="glow"
              size="lg"
              icon={ArrowRight}
              className="w-full sm:w-auto"
            >
              View My Work
            </Button>
            <Button
              href="/resume"
              variant="secondary"
              size="lg"
              icon={Download}
              className="w-full sm:w-auto"
            >
              Download Resume
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="lg"
              icon={Send}
              className="w-full sm:w-auto"
            >
              Let's Connect
            </Button>
          </div>

          {/* Social Links Bar */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-white/[0.08] w-full max-w-md justify-center">
            <span className="text-xs font-mono text-secondary-text uppercase tracking-widest">
              Connect With Me
            </span>
            <SocialLinks size="md" />
          </div>

          {/* Quick Terminal-Style Spec Line */}
          <div className="mt-12 w-full max-w-2xl px-4 py-2.5 rounded-xl bg-card-bg/60 border border-white/10 backdrop-blur-md flex items-center justify-between text-xs font-mono text-secondary-text overflow-x-auto">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-primary-accent" />
              <span className="text-slate-400">status:</span>
              <span className="text-highlight">B.Tech Completed</span>
              <span className="text-slate-600">•</span>
              <span className="text-secondary-accent">M.Tech Pursuing</span>
            </div>
            <Link
              to="/about"
              className="flex items-center gap-1 text-primary-accent hover:text-white transition-colors"
            >
              <span>Explore Journey</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
