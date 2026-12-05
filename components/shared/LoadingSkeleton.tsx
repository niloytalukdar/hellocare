'use client';

import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { useT } from '@/lib/i18n/useT';

export type LoadingSkeletonVariant = 'card' | 'list' | 'text' | 'avatar' | 'stat';

export interface LoadingSkeletonProps {
  variant?: LoadingSkeletonVariant;
  count?: number;
  className?: string;
}

export function LoadingSkeleton({
  variant = 'card',
  count = 1,
  className,
}: LoadingSkeletonProps) {
  const dict = useT();
  const prefersReducedMotion = useReducedMotion();
  const pulseClass = prefersReducedMotion ? '' : 'animate-pulse';
  const items = Array.from({ length: Math.max(1, count) });

  return (
    <div
      role="status"
      aria-label={dict.common.labels.loading}
      className={cn('space-y-4', className)}
    >
      <span className="sr-only">{dict.common.labels.loading}</span>

      {items.map((_, index) => {
        if (variant === 'avatar') {
          return (
            <div
              key={index}
              className={cn(
                'glass flex items-center gap-3 rounded-[20px] border border-white/60 bg-white/60 p-3 dark:border-white/10 dark:bg-white/5',
                pulseClass,
              )}
            >
              <div className="h-12 w-12 shrink-0 rounded-full bg-slate-300/60 dark:bg-white/15" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-2/5 rounded-full bg-slate-300/60 dark:bg-white/15" />
                <div className="h-3 w-3/5 rounded-full bg-slate-300/45 dark:bg-white/10" />
              </div>
            </div>
          );
        }

        if (variant === 'text') {
          return (
            <div key={index} className={cn('space-y-2.5', pulseClass)}>
              <div className="h-4 w-11/12 rounded-full bg-slate-300/60 dark:bg-white/15" />
              <div className="h-4 w-4/5 rounded-full bg-slate-300/50 dark:bg-white/12" />
              <div className="h-4 w-2/3 rounded-full bg-slate-300/40 dark:bg-white/10" />
            </div>
          );
        }

        if (variant === 'stat') {
          return (
            <div
              key={index}
              className={cn(
                'glass rounded-[24px] border border-white/60 bg-white/60 p-5 dark:border-white/10 dark:bg-white/5',
                pulseClass,
              )}
            >
              <div className="h-3 w-24 rounded-full bg-slate-300/55 dark:bg-white/12" />
              <div className="mt-3 h-8 w-20 rounded-xl bg-slate-300/70 dark:bg-white/18" />
              <div className="mt-3 h-3 w-36 rounded-full bg-slate-300/45 dark:bg-white/10" />
            </div>
          );
        }

        if (variant === 'list') {
          return (
            <div
              key={index}
              className={cn(
                'glass flex items-center justify-between gap-4 rounded-[20px] border border-white/60 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5',
                pulseClass,
              )}
            >
              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/2 rounded-full bg-slate-300/65 dark:bg-white/15" />
                <div className="h-3 w-3/4 rounded-full bg-slate-300/45 dark:bg-white/10" />
              </div>
              <div className="h-8 w-24 shrink-0 rounded-full bg-slate-300/60 dark:bg-white/15" />
            </div>
          );
        }

        return (
          <div
            key={index}
            className={cn(
              'glass rounded-[24px] border border-white/60 bg-white/60 p-6 dark:border-white/10 dark:bg-white/5',
              pulseClass,
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="h-6 w-28 rounded-full bg-slate-300/60 dark:bg-white/15" />
              <div className="h-6 w-24 rounded-full bg-slate-300/50 dark:bg-white/12" />
            </div>
            <div className="mt-4 h-6 w-3/4 rounded-xl bg-slate-300/65 dark:bg-white/15" />
            <div className="mt-2 h-4 w-1/2 rounded-full bg-slate-300/45 dark:bg-white/10" />
            <div className="mt-5 flex gap-2">
              <div className="h-7 w-24 rounded-full bg-slate-300/50 dark:bg-white/12" />
              <div className="h-7 w-24 rounded-full bg-slate-300/50 dark:bg-white/12" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default LoadingSkeleton;
