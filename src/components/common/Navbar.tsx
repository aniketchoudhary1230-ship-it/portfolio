import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, FileText, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { personalData } from '@/data/personal';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Skills', path: '/skills' },
    { label: 'Projects', path: '/projects' },
    { label: 'Experience', path: '/experience' },
    { label: 'Certifications', path: '/certifications' },
    { label: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-[#080B12]/85 backdrop-blur-xl border-b border-white/[0.08] py-3.5 shadow-lg shadow-black/30"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <Link
            to="/"
            className="flex items-center gap-2 group text-primary-text focus:outline-none"
            aria-label="Aniket Choudhary Home"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-accent via-secondary-accent to-highlight p-[1.5px] transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full bg-[#080B12] rounded-[10px] flex items-center justify-center">
                <span className="font-mono text-sm font-bold bg-gradient-to-r from-primary-accent to-secondary-accent bg-clip-text text-transparent">
                  AC
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-base tracking-wider text-primary-text group-hover:text-primary-accent transition-colors">
                ANIKET.C
              </span>
              <span className="text-[10px] font-mono text-secondary-text tracking-widest uppercase flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-highlight inline-block animate-pulse"></span>
                AI & Software
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 relative",
                    active
                      ? "text-primary-accent bg-primary-accent/10 shadow-sm"
                      : "text-secondary-text hover:text-primary-text hover:bg-white/[0.04]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-primary-accent to-secondary-accent rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Button: Resume */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/resume"
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300",
                isActive('/resume')
                  ? "bg-secondary-accent text-background font-bold shadow-md shadow-secondary-accent/25"
                  : "border border-primary-accent/40 bg-primary-accent/10 text-primary-accent hover:bg-primary-accent hover:text-background hover:shadow-md hover:shadow-primary-accent/20"
              )}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center sm:hidden gap-2">
            <Link
              to="/resume"
              className="px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium border border-primary-accent/40 text-primary-accent bg-primary-accent/10"
              aria-label="View Resume"
            >
              CV
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl border border-white/10 bg-secondary-bg text-secondary-text hover:text-primary-text focus:outline-none"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={cn(
          "fixed inset-x-0 top-[65px] bg-[#080B12]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-6 transition-all duration-300 ease-in-out lg:hidden shadow-2xl",
          isOpen ? "opacity-100 pointer-events-auto max-h-[85vh] overflow-y-auto" : "opacity-0 pointer-events-none max-h-0 py-0 overflow-hidden"
        )}
      >
        <div className="flex flex-col gap-2">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors",
                  active
                    ? "bg-primary-accent/15 text-primary-accent border border-primary-accent/30"
                    : "text-secondary-text hover:text-primary-text hover:bg-white/5"
                )}
              >
                <span>{item.label}</span>
                {active && <Sparkles className="w-4 h-4 text-primary-accent" />}
              </Link>
            );
          })}

          <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
            <Link
              to="/resume"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-primary-accent to-secondary-accent text-background font-semibold text-sm tracking-wide shadow-lg"
            >
              <FileText className="w-4 h-4" />
              <span>View & Download Resume</span>
            </Link>

            <div className="flex items-center justify-center gap-2 pt-2 text-xs font-mono text-secondary-text">
              <span className="w-2 h-2 rounded-full bg-highlight animate-pulse" />
              <span>{personalData.availabilityStatus}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
