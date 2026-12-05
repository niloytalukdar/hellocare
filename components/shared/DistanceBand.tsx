'use client';

import { MapPin } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';

export interface DistanceBandProps {
  band: string;
  className?: string;
}

const BAND_BN_MAP: Record<string, string> = {
  'Within 3km': '৩ কিমির মধ্যে',
  '1-3 km': '১–৩ কিমি',
  '3-5km': '৩–৫ কিমি',
  '3-5 km': '৩–৫ কিমি',
  '5-10km': '৫–১০ কিমি',
  '5-10 km': '৫–১০ কিমি',
  '10-20km': '১০–২০ কিমি',
  '10-20 km': '১০–২০ কিমি',
};

export function DistanceBand({ band, className }: DistanceBandProps) {
  const dict = useT();
  const { lang } = useLanguage();

  const displayBand = lang === 'bn' ? (BAND_BN_MAP[band] ?? band) : band;

  return (
    <span
      aria-label={`${dict.common.labels.distance}: ${displayBand}`}
      className={cn(
        'glass-pill inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs sm:text-sm font-medium',
        'bg-[#15AFA8]/12 text-[#0E5955] border-[#15AFA8]/30',
        'dark:bg-[#15AFA8]/20 dark:text-[#7CE8E2] dark:border-[#15AFA8]/35',
        className,
      )}
    >
      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{displayBand}</span>
    </span>
  );
}

export default DistanceBand;
