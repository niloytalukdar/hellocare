'use client';

import { PhoneCall, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useT } from '@/lib/i18n/useT';

export type DisclaimerVariant = 'compact' | 'full' | 'banner';

export interface DisclaimerNoteProps {
  variant?: DisclaimerVariant;
  showEmergency?: boolean;
  className?: string;
}

export function DisclaimerNote({
  variant = 'compact',
  showEmergency = true,
  className,
}: DisclaimerNoteProps) {
  const dict = useT();

  const bodyText = variant === 'full' ? dict.disclaimer.full : dict.disclaimer.short;

  return (
    <aside
      role="note"
      aria-label={dict.disclaimer.title}
      className={cn(
        'glass rounded-[20px] border border-amber-500/35 bg-amber-50/85 p-4 text-[#0E2A5C]',
        'dark:border-amber-400/30 dark:bg-amber-950/35 dark:text-amber-50',
        variant === 'banner' && 'rounded-[24px] p-5',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <ShieldAlert
          className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300"
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1 space-y-2">
          <p className="text-sm sm:text-base font-bold leading-snug text-[#0E2A5C] dark:text-amber-100">
            {dict.disclaimer.title}
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[#1E3A6E] dark:text-amber-100/90">
            {bodyText}
          </p>
          {showEmergency && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-sm font-semibold text-rose-800 dark:text-rose-200">
              <span className="inline-flex items-center gap-1.5">
                <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{dict.disclaimer.emergencyLine}</span>
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#0E2A5C]/80 dark:text-amber-200/85">
                ({dict.disclaimer.emergencyVerify})
              </span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default DisclaimerNote;
