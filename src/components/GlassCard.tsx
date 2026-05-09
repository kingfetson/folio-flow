import React from 'react';
import { cn } from '../lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className }) => {
  return (
    <div className={cn(
      "relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl",
      className
    )}>
      {children}
    </div>
  );
};

export default GlassCard;