'use client';

import Link from 'next/link';
import { Inbox, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useT } from '@/lib/i18n/useT';
import { GlassCard } from './GlassCard';
import { PillButton } from './PillButton';

export interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon: Icon = Inbox,
  actionLabel,
  onAction,
  actionHref,
  className,
}: EmptyStateProps) {
  const dict = useT();

  const resolvedTitle = title ?? dict.common.labels.empty;
  const resolvedDescription = description ?? dict.dashboard.common.noData;

  return (
    <GlassCard
      className={cn(
        'flex flex-col items-center justify-center px-6 py-10 text-center',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="relative mb-5 flex h-24 w-24 items-center justify-center"
      >
        <span className="absolute inset-0 rounded-full bg-[#1D6FD8]/12 blur-md dark:bg-[#1D6FD8]/25" />
        <span className="absolute -right-2 -top-1 h-8 w-8 rounded-full bg-[#15AFA8]/20 blur-sm" />
        <span className="glass relative flex h-20 w-20 items-center justify-center rounded-full border border-white/70 bg-white/80 text-[#1D6FD8] shadow-sm dark:border-white/15 dark:bg-white/10 dark:text-[#7DD3FC]">
          <Icon className="h-9 w-9" />
        </span>
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
        {resolvedTitle}
      </h3>

      {resolvedDescription && (
        <p className="mt-2 max-w-md text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {resolvedDescription}
        </p>
      )}

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#1D6FD8] px-6 py-2.5 text-base font-semibold text-white shadow-[0_6px_20px_rgba(29,111,216,0.3)] transition-colors hover:bg-[#175BB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]"
        >
          {actionLabel}
        </Link>
      )}

      {actionLabel && !actionHref && onAction && (
        <div className="mt-6">
          <PillButton variant="primary" size="md" onClick={onAction}>
            {actionLabel}
          </PillButton>
        </div>
      )}
    </GlassCard>
  );
}

export default EmptyState;
