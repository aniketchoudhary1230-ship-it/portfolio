import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glow';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  href?: string;
  external?: boolean;
  download?: boolean | string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  href,
  external,
  download,
  className,
  ...props
}) => {
  const baseStyles = "relative inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent disabled:opacity-50 disabled:pointer-events-none group";

  const sizeStyles = {
    sm: "px-3.5 py-1.5 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-6 py-3.5 text-base gap-2.5",
  };

  const variantStyles = {
    primary: "bg-primary-accent text-background font-semibold hover:bg-opacity-90 shadow-lg shadow-primary-accent/20 hover:shadow-primary-accent/35 hover:-translate-y-0.5",
    secondary: "bg-secondary-bg hover:bg-card-bg text-primary-text border border-white/10 hover:border-primary-accent/40 hover:-translate-y-0.5",
    outline: "border border-primary-accent/40 text-primary-accent hover:bg-primary-accent/10 hover:border-primary-accent hover:-translate-y-0.5",
    ghost: "text-secondary-text hover:text-primary-text hover:bg-white/5",
    glow: "bg-gradient-to-r from-primary-accent via-secondary-accent to-highlight text-background font-semibold hover:opacity-95 shadow-lg shadow-secondary-accent/25 hover:shadow-secondary-accent/40 hover:-translate-y-0.5",
  };

  const combinedClasses = cn(
    baseStyles,
    sizeStyles[size],
    variantStyles[variant],
    className
  );

  const iconElement = Icon ? (
    <Icon className={cn(
      "w-4 h-4 transition-transform duration-300",
      iconPosition === 'right' ? "group-hover:translate-x-0.5" : "group-hover:-translate-x-0.5"
    )} />
  ) : null;

  if (href) {
    return (
      <a
        href={href}
        className={combinedClasses}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        download={download}
      >
        {iconPosition === 'left' && iconElement}
        <span>{children}</span>
        {iconPosition === 'right' && iconElement}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {iconPosition === 'left' && iconElement}
      <span>{children}</span>
      {iconPosition === 'right' && iconElement}
    </button>
  );
};
