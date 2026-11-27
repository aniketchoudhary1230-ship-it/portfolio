import React from 'react';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '@/components/common/BrandIcons';
import { personalData } from '@/data/personal';
import { cn } from '@/lib/utils';

interface SocialLinksProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const SocialLinks: React.FC<SocialLinksProps> = ({ className, size = 'md' }) => {
  const sizeClasses = {
    sm: "w-8 h-8 p-1.5",
    md: "w-10 h-10 p-2",
    lg: "w-12 h-12 p-2.5",
  }[size];

  const iconSizes = {
    sm: 16,
    md: 18,
    lg: 22,
  }[size];

  const links = [
    {
      name: 'GitHub',
      href: personalData.socialLinks.github,
      icon: GithubIcon,
      hoverClass: 'hover:text-primary-text hover:border-white/40 hover:bg-white/5',
    },
    {
      name: 'LinkedIn',
      href: personalData.socialLinks.linkedin,
      icon: LinkedinIcon,
      hoverClass: 'hover:text-secondary-accent hover:border-secondary-accent/40 hover:bg-secondary-accent/10',
    },
    {
      name: 'Email',
      href: personalData.socialLinks.email,
      icon: (props: any) => <Mail {...props} size={iconSizes} />,
      hoverClass: 'hover:text-highlight hover:border-highlight/40 hover:bg-highlight/10',
    },
    ...(personalData.socialLinks.twitter ? [{
      name: 'Twitter / X',
      href: personalData.socialLinks.twitter,
      icon: TwitterIcon,
      hoverClass: 'hover:text-primary-accent hover:border-primary-accent/40 hover:bg-primary-accent/10',
    }] : [])
  ];

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {links.map((link) => {
        const IconComponent = link.icon;
        return (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.name}
            className={cn(
              "flex items-center justify-center rounded-xl border border-white/10 bg-secondary-bg/60 backdrop-blur-md text-secondary-text transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg",
              sizeClasses,
              link.hoverClass
            )}
          >
            <IconComponent size={iconSizes} className="w-auto h-auto" />
          </a>
        );
      })}
    </div>
  );
};
