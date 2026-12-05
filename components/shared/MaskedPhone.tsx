'use client';

import { Lock, Phone } from 'lucide-react';
import { cn } from '@/lib/cn';
import { maskPhone } from '@/lib/mask';
import { useT } from '@/lib/i18n/useT';

export interface MaskedPhoneProps {
  phone: string;
  showIcon?: boolean;
  label?: string;
  className?: string;
}

const ALREADY_MASKED_REGEX = /^[0-9০-৯]{3}[•*]{4,}[0-9০-৯]{2}$/;

function formatSafeMaskedPhone(rawPhone: string): string {
  const trimmed = rawPhone.trim();
  if (ALREADY_MASKED_REGEX.test(trimmed)) {
    return trimmed.replace(/\*/g, '•');
  }
  return maskPhone(trimmed);
}

export function MaskedPhone({
  phone,
  showIcon = true,
  label,
  className,
}: MaskedPhoneProps) {
  const dict = useT();
  const safeMasked = formatSafeMaskedPhone(phone);
  const ariaLabel = label ?? `${dict.common.labels.phone}: ${safeMasked}`;

  return (
    <span
      aria-label={ariaLabel}
      className={cn(
        'inline-flex items-center gap-1.5 text-sm sm:text-base font-medium tabular-nums text-[#0E2A5C] dark:text-[#EAF2FF]',
        className,
      )}
    >
      {showIcon && (
        <span className="inline-flex items-center gap-0.5 text-[#1D6FD8] dark:text-[#60A5FA]" aria-hidden="true">
          <Phone className="h-4 w-4 shrink-0" />
          <Lock className="h-3 w-3 shrink-0 opacity-80" />
        </span>
      )}
      <span>{safeMasked}</span>
    </span>
  );
}

export default MaskedPhone;
