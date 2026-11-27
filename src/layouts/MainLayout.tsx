import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '@/components/common/Navbar';
import { Footer } from '@/components/common/Footer';
import { ScrollProgress } from '@/components/common/ScrollProgress';
import { BackToTop } from '@/components/common/BackToTop';
import { CustomCursor } from '@/components/common/CustomCursor';
import { BackgroundParticles } from '@/components/common/BackgroundParticles';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { pathname } = useLocation();

  // Scroll to top upon navigating to a new route
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="relative min-h-screen flex flex-col bg-background text-primary-text selection:bg-primary-accent/30 selection:text-white">
      {/* Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-primary-accent text-background font-semibold rounded-lg shadow-lg"
      >
        Skip to main content
      </a>

      {/* Subtle Visual Enhancements */}
      <ScrollProgress />
      <CustomCursor />
      <BackgroundParticles />

      {/* Global Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main id="main-content" className="flex-grow pt-24 z-10">
        {children}
      </main>

      {/* Global Footer & Controls */}
      <Footer />
      <BackToTop />
    </div>
  );
};
