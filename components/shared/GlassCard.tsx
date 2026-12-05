'use client';

import React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/cn';

export type GlassCardProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'
> & {
  children?: React.ReactNode;
  className?: string;
  hover?: boolean;
  sheen?: boolean;
};

export function GlassCard({
  children,
  className,
  hover = false,
  sheen = false,
  ...rest
}: GlassCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const cardClasses = cn(
    'glass relative overflow-hidden rounded-[24px]',
    'bg-white/45 dark:bg-[#0D1A33]/50 backdrop-blur-2xl',
    'border border-white/85 dark:border-white/15',
    'shadow-[0_12px_36px_rgba(29,111,216,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]',
    hover &&
      'glass-hover transition-all duration-200 hover:shadow-[0_16px_40px_rgba(29,111,216,0.14)] dark:hover:shadow-[0_16px_40px_rgba(0,0,0,0.55)]',
    sheen && 'glass-sheen',
    className,
  );

  if (hover && !prefersReducedMotion) {
    return (
      <motion.div
        whileHover={{ y: -3 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className={cardClasses}
        {...(rest as HTMLMotionProps<'div'>)}
      >
        {sheen && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-1/2 -top-1/2 h-full w-[200%] rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent dark:via-white/8"
          />
        )}
        {children}
      </motion.div>
    );
  }

  return (
    <div className={cardClasses} {...rest}>
      {sheen && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-1/2 -top-1/2 h-full w-[200%] rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent dark:via-white/8"
        />
      )}
      {children}
    </div>
  );
}

export default GlassCard;
