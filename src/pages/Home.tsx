import React from 'react';
import { Hero } from '@/components/home/Hero';
import { Intro } from '@/components/home/Intro';
import { FeaturedProjects } from '@/components/home/FeaturedProjects';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Send, FileText } from 'lucide-react';
import { personalData } from '@/data/personal';
import { Button } from '@/components/common/Button';

export const Home: React.FC = () => {
  return (
    <div className="w-full">
      {/* 1. Main Hero Landing */}
      <Hero />

      {/* 2. Interactive Architecture & Bento Teaser */}
      <Intro />

      {/* 3. Featured Projects Showcase */}
      <FeaturedProjects />

      {/* 4. Let's Build Something Great CTA Banner */}
      <section className="py-20 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-card-bg via-secondary-bg to-card-bg border border-white/10 p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
            {/* Ambient gradients */}
            <div className="absolute top-0 right-1/4 w-64 h-64 bg-primary-accent/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-secondary-accent/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-bg border border-highlight/30 text-xs font-mono text-highlight mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                <span>OPEN FOR NEW CHALLENGES</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-primary-text mb-4">
                Let's Build Something Great Together.
              </h2>
              <p className="text-secondary-text text-base leading-relaxed mb-8">
                Whether you are building next-generation AI workflows, scalable backend architectures, or looking for an ambitious, dedicated developer to join your team — let's connect!
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  href="/contact"
                  variant="glow"
                  size="lg"
                  icon={Send}
                >
                  Start a Conversation
                </Button>
                <Button
                  href="/resume"
                  variant="secondary"
                  size="lg"
                  icon={FileText}
                >
                  Inspect Resume
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
