'use client';

import { Check, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface ReasonTagProps {
  reason: string;
  icon?: LucideIcon;
  className?: string;
}

export function ReasonTag({
  reason,
  icon: Icon = Check,
  className,
}: ReasonTagProps) {
  return (
    <span
      className={cn(
        'glass-pill inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs sm:text-sm font-medium',
        'bg-[#1D6FD8]/10 text-[#0E2A5C] border-[#1D6FD8]/25',
        'dark:bg-[#1D6FD8]/20 dark:text-[#DBEAFE] dark:border-[#60A5FA]/30',
        className,
      )}
    >
      <Icon
        className="h-3.5 w-3.5 shrink-0 text-[#1D6FD8] dark:text-[#60A5FA]"
        aria-hidden="true"
      />
      <span>{reason}</span>
    </span>
  );
}

export default ReasonTag;
