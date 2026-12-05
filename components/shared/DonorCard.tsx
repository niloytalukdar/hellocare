'use client';

import { Droplets, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import type { MatchCandidate } from '@/lib/matching-mock';
import type { MockDonorProfile } from '@/lib/mock-data';
import { DistanceBand } from './DistanceBand';
import { GlassCard } from './GlassCard';
import { MaskedPhone } from './MaskedPhone';
import { PillButton } from './PillButton';
import { ReasonTag } from './ReasonTag';
import { SimulatedBadge } from './SimulatedBadge';
import { StatusPill } from './StatusPill';

export interface DonorCardProps {
  donor: MatchCandidate | MockDonorProfile;
  onAction?: (donor: MatchCandidate | MockDonorProfile) => void;
  actionLabel?: string;
  actionDisabled?: boolean;
  className?: string;
}

function isMatchCandidate(
  donor: MatchCandidate | MockDonorProfile,
): donor is MatchCandidate {
  return 'declaredBloodGroup' in donor;
}

export function DonorCard({
  donor,
  onAction,
  actionLabel,
  actionDisabled = false,
  className,
}: DonorCardProps) {
  const dict = useT();
  const { lang } = useLanguage();

  const bloodGroup = isMatchCandidate(donor)
    ? donor.declaredBloodGroup
    : donor.bloodGroup;

  const district = lang === 'bn' ? donor.districtBn : donor.district;
  const distanceBand = lang === 'bn' ? donor.distanceBandBn : donor.distanceBand;

  const availabilityPillStatus = isMatchCandidate(donor)
    ? donor.availabilityWindow === 'On standby'
      ? 'standby'
      : 'available'
    : donor.availabilityState;

  const availabilityPillLabel = isMatchCandidate(donor)
    ? lang === 'bn'
      ? donor.availabilityWindowBn
      : donor.availabilityWindow
    : undefined;

  const reasonTags = isMatchCandidate(donor)
    ? lang === 'bn'
      ? donor.reasonTagsBn
      : donor.reasonTags
    : [district, distanceBand];

  return (
    <GlassCard hover className={cn('p-5 sm:p-6 flex flex-col gap-4', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SimulatedBadge label={dict.common.simulatedBadge} variant="simulated" />
        <StatusPill
          status={availabilityPillStatus}
          label={availabilityPillLabel}
          size="sm"
        />
      </div>

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
              {donor.codeName}
            </h3>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
              • {district}
            </span>
          </div>
          <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E5955] dark:text-[#7CE8E2]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{dict.common.availabilitySelfDeclared}</span>
          </p>
        </div>

        <span
          aria-label={`${dict.common.labels.bloodGroup}: ${bloodGroup}`}
          className="inline-flex h-12 min-w-[3.25rem] shrink-0 items-center justify-center gap-1 rounded-2xl border border-[#1D6FD8]/25 bg-[#E8F1FF] dark:bg-[#1D6FD8]/20 px-3 text-lg font-extrabold text-[#0E2A5C] dark:border-rose-400/35 dark:bg-rose-500/20 dark:text-rose-200"
        >
          <Droplets className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{bloodGroup}</span>
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <DistanceBand band={distanceBand} />
        <MaskedPhone phone={donor.maskedPhone} className="ml-auto" />
      </div>

      <div className="space-y-2 border-t border-slate-200/70 pt-3 dark:border-white/10">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
          {dict.common.labels.reasonTags}
        </p>
        <div className="flex flex-wrap gap-2">
          {reasonTags.map((tag, index) => (
            <ReasonTag key={`${donor.id}-tag-${index}`} reason={tag} />
          ))}
        </div>
      </div>

      {onAction && (
        <div className="pt-1">
          <PillButton
            variant="primary"
            size="md"
            fullWidth
            disabled={actionDisabled}
            onClick={() => onAction(donor)}
          >
            {actionLabel ?? dict.matching.notifyRelayCta}
          </PillButton>
        </div>
      )}
    </GlassCard>
  );
}

export default DonorCard;
