'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Building2, Clock, Droplets, MapPin } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import type { MockBloodRequest } from '@/lib/mock-data';
import { GlassCard } from './GlassCard';
import { MaskedPhone } from './MaskedPhone';
import { PillButton } from './PillButton';
import { SimulatedBadge } from './SimulatedBadge';
import { StatusPill } from './StatusPill';

export interface RequestCardProps {
  request: MockBloodRequest;
  onSelect?: (request: MockBloodRequest) => void;
  href?: string;
  actionLabel?: string;
  className?: string;
}

function formatStaticDate(isoString: string): string {
  const datePart = isoString.split('T')[0];
  return datePart || isoString;
}

function formatRelativeTime(isoString: string, lang: 'en' | 'bn'): string {
  const parsed = Date.parse(isoString);
  if (Number.isNaN(parsed)) return isoString;

  const diffSeconds = Math.round((parsed - Date.now()) / 1000);
  const absSeconds = Math.abs(diffSeconds);
  const rtf = new Intl.RelativeTimeFormat(lang === 'bn' ? 'bn' : 'en', {
    numeric: 'auto',
  });

  if (absSeconds < 60) {
    return rtf.format(diffSeconds, 'second');
  }
  const diffMinutes = Math.round(diffSeconds / 60);
  if (Math.abs(diffMinutes) < 60) {
    return rtf.format(diffMinutes, 'minute');
  }
  const diffHours = Math.round(diffMinutes / 60);
  if (Math.abs(diffHours) < 24) {
    return rtf.format(diffHours, 'hour');
  }
  const diffDays = Math.round(diffHours / 24);
  return rtf.format(diffDays, 'day');
}

export function RequestCard({
  request,
  onSelect,
  href,
  actionLabel,
  className,
}: RequestCardProps) {
  const dict = useT();
  const { lang } = useLanguage();
  const [timeText, setTimeText] = useState<string>(() =>
    formatStaticDate(request.createdAt),
  );

  useEffect(() => {
    setTimeText(formatRelativeTime(request.createdAt, lang));
  }, [request.createdAt, lang]);

  const hospital = lang === 'bn' ? request.hospitalBn : request.hospital;
  const district = lang === 'bn' ? request.districtBn : request.district;
  const patientAlias =
    lang === 'bn' ? request.patientAliasBn : request.patientAlias;
  const notes = lang === 'bn' ? request.notesBn : request.notes;

  return (
    <GlassCard hover className={cn('p-5 sm:p-6 flex flex-col gap-4', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <SimulatedBadge label={dict.common.simulatedBadge} variant="simulated" />
          <span className="rounded-full bg-slate-900/5 px-2.5 py-1 font-mono text-xs font-semibold text-[#0E2A5C] dark:bg-white/10 dark:text-[#EAF2FF]">
            {request.id}
          </span>
        </div>
        <StatusPill status={request.status} size="sm" />
      </div>

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
              {patientAlias}
            </span>
            <StatusPill status={request.urgency} size="sm" />
          </div>

          <h3 className="flex items-start gap-2 text-base sm:text-lg font-bold leading-snug text-[#0E2A5C] dark:text-[#EAF2FF]">
            <Building2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#1D6FD8] dark:text-[#60A5FA]"
              aria-hidden="true"
            />
            <span>{hospital}</span>
          </h3>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4 shrink-0 text-[#15AFA8]" aria-hidden="true" />
              <span>{district}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{timeText}</span>
            </span>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-center rounded-2xl border border-[#1D6FD8]/25 bg-[#E8F1FF] dark:bg-[#1D6FD8]/20 px-3.5 py-2 text-center dark:border-rose-400/35 dark:bg-rose-500/20">
          <span className="inline-flex items-center gap-1 text-xl font-extrabold text-[#0E2A5C] dark:text-rose-200">
            <Droplets className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{request.bloodGroup}</span>
          </span>
          <span className="text-xs font-semibold text-[#0E2A5C]/90 dark:text-rose-200/90">
            {request.units} {dict.common.labels.bags}
          </span>
        </div>
      </div>

      {notes && (
        <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          {notes}
        </p>
      )}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-3 dark:border-white/10">
        <MaskedPhone phone={request.maskedPhone} />

        {href ? (
          <Link
            href={href}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#1D6FD8] px-5 py-2 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-[#175BB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]"
          >
            {actionLabel ?? dict.common.buttons.viewDetails}
          </Link>
        ) : (
          onSelect && (
            <PillButton
              variant="outline"
              size="sm"
              onClick={() => onSelect(request)}
            >
              {actionLabel ?? dict.common.buttons.viewDetails}
            </PillButton>
          )
        )}
      </div>
    </GlassCard>
  );
}

export default RequestCard;
