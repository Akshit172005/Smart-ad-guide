
import React from 'react';
import { cn } from '@/lib/utils';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 'md', className }) => {
  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  return (
    <div className={cn('font-bold flex items-center', sizeClasses[size], className)}>
      <span className="gradient-text">Smart</span>
      <span className="text-brand-purple">Ad</span>
      <span>Guide</span>
    </div>
  );
};

export default Logo;
