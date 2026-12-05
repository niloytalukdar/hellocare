'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, CircleDot, Clock, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

export type TimelineStepStatus = 'completed' | 'current' | 'pending';

export interface TimelineStepProps {
  title: string;
  description?: string;
  status: TimelineStepStatus;
  icon?: LucideIcon | React.ReactNode;
  time?: string;
  actor?: string;
  isLast?: boolean;
  className?: string;
}

function isLucideComponent(icon: LucideIcon | React.ReactNode): icon is LucideIcon {
  return (
    typeof icon === 'function' ||
    (typeof icon === 'object' && icon !== null && '$$typeof' in icon && !React.isValidElement(icon))
  );
}

export function TimelineStep({
  title,
  description,
  status,
  icon,
  time,
  actor,
  isLast = false,
  className,
}: TimelineStepProps) {
  const prefersReducedMotion = useReducedMotion();

  const renderIcon = () => {
    if (React.isValidElement(icon)) {
      return icon;
    }
    if (icon && isLucideComponent(icon)) {
      const CustomIcon = icon;
      return <CustomIcon className="h-5 w-5" aria-hidden="true" />;
    }
    if (status === 'completed') {
      return <Check className="h-5 w-5" aria-hidden="true" />;
    }
    if (status === 'current') {
      return <Clock className="h-5 w-5" aria-hidden="true" />;
    }
    return <CircleDot className="h-5 w-5" aria-hidden="true" />;
  };

  return (
    <div className={cn('relative flex gap-4', !isLast && 'pb-7', className)}>
      {!isLast && (
        <span
          aria-hidden="true"
          className={cn(
            'absolute left-5 top-11 bottom-1 w-0.5 -translate-x-1/2 rounded-full',
            status === 'completed'
              ? 'bg-[#15AFA8]/60 dark:bg-[#15AFA8]/50'
              : 'bg-slate-300/80 dark:bg-white/15',
          )}
        />
      )}

      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center">
        {status === 'current' && !prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.25, 1], opacity: [0.55, 0.15, 0.55] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full bg-[#1D6FD8]/30"
          />
        )}
        <span
          className={cn(
            'relative flex h-10 w-10 items-center justify-center rounded-full border shadow-sm',
            status === 'completed' &&
              'bg-[#15AFA8] text-white border-[#15AFA8] dark:bg-[#15AFA8]/90',
            status === 'current' &&
              'bg-[#1D6FD8] text-white border-[#1D6FD8] ring-4 ring-[#1D6FD8]/20',
            status === 'pending' &&
              'glass bg-white/75 text-slate-600 border-slate-300/80 dark:bg-white/10 dark:text-slate-300 dark:border-white/20',
          )}
        >
          {renderIcon()}
        </span>
      </div>

      <div className="min-w-0 flex-1 pt-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h4
            className={cn(
              'text-base font-semibold leading-snug',
              status === 'pending'
                ? 'text-slate-600 dark:text-slate-300'
                : 'text-[#0E2A5C] dark:text-[#EAF2FF]',
            )}
          >
            {title}
          </h4>
          {time && (
            <time className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
              {time}
            </time>
          )}
        </div>

        {actor && (
          <p className="mt-0.5 text-sm font-medium text-[#1D6FD8] dark:text-[#7DD3FC]">
            {actor}
          </p>
        )}

        {description && (
          <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

export default TimelineStep;
