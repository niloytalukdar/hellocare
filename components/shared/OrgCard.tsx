'use client';

import { Building2, Clock, Hospital, MapPin, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import type { MockAdminOrg, MockBloodBank } from '@/lib/mock-data';
import { GlassCard } from './GlassCard';
import { MaskedPhone } from './MaskedPhone';
import { SimulatedBadge } from './SimulatedBadge';
import { StatusPill } from './StatusPill';

export interface OrgCardProps {
  bloodBank?: MockBloodBank;
  org?: MockAdminOrg;
  name?: string;
  nameBn?: string;
  facilityType?: string;
  facilityTypeBn?: string;
  district?: string;
  districtBn?: string;
  hours?: string;
  hoursBn?: string;
  availableGroups?: readonly string[];
  maskedPhone?: string;
  verificationNote?: string;
  verificationNoteBn?: string;
  status?: string;
  className?: string;
}

export function OrgCard({
  bloodBank,
  org,
  name,
  nameBn,
  facilityType,
  facilityTypeBn,
  district,
  districtBn,
  hours,
  hoursBn,
  availableGroups,
  maskedPhone,
  verificationNote,
  verificationNoteBn,
  status,
  className,
}: OrgCardProps) {
  const dict = useT();
  const { lang } = useLanguage();

  const resolvedName = bloodBank
    ? lang === 'bn'
      ? bloodBank.nameBn
      : bloodBank.name
    : org
      ? org.name
      : lang === 'bn' && nameBn
        ? nameBn
        : (name ?? '');

  const resolvedType = bloodBank
    ? lang === 'bn'
      ? bloodBank.facilityTypeBn
      : bloodBank.facilityType
    : org
      ? org.type
      : lang === 'bn' && facilityTypeBn
        ? facilityTypeBn
        : facilityType;

  const resolvedDistrict = bloodBank
    ? lang === 'bn'
      ? bloodBank.districtBn
      : bloodBank.district
    : org
      ? org.district
      : lang === 'bn' && districtBn
        ? districtBn
        : district;

  const resolvedHours = bloodBank
    ? lang === 'bn'
      ? bloodBank.hoursBn
      : bloodBank.hours
    : lang === 'bn' && hoursBn
      ? hoursBn
      : hours;

  const resolvedGroups = bloodBank?.availableGroups ?? availableGroups;
  const resolvedPhone = bloodBank?.maskedPhone ?? maskedPhone;
  const resolvedStatus = org?.status ?? status;
  const resolvedNote = bloodBank
    ? lang === 'bn'
      ? bloodBank.verificationNoteBn
      : bloodBank.verificationNote
    : lang === 'bn' && verificationNoteBn
      ? verificationNoteBn
      : verificationNote;

  const isHospital =
    resolvedType?.toLowerCase().includes('hospital') ||
    resolvedType?.includes('হাসপাতাল');
  const Icon = isHospital ? Hospital : Building2;

  return (
    <GlassCard hover className={cn('p-5 sm:p-6 flex flex-col gap-4', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SimulatedBadge label={dict.common.simulatedBadge} variant="simulated" />
        {resolvedStatus && <StatusPill status={resolvedStatus} size="sm" />}
      </div>

      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1D6FD8]/12 text-[#1D6FD8] dark:bg-[#1D6FD8]/25 dark:text-[#60A5FA]"
        >
          <Icon className="h-5 w-5" />
        </span>

        <div className="min-w-0 flex-1 space-y-1">
          <h3 className="text-base sm:text-lg font-bold leading-snug text-[#0E2A5C] dark:text-[#EAF2FF]">
            {resolvedName}
          </h3>
          {resolvedType && (
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              {resolvedType}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-700 dark:text-slate-300">
        {resolvedDistrict && (
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 shrink-0 text-[#15AFA8]" aria-hidden="true" />
            <span>{resolvedDistrict}</span>
          </span>
        )}
        {resolvedHours && (
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 shrink-0 text-[#1D6FD8] dark:text-[#60A5FA]" aria-hidden="true" />
            <span>{resolvedHours}</span>
          </span>
        )}
      </div>

      {resolvedGroups && resolvedGroups.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
            {dict.bloodBanks.columns.availableGroups}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {resolvedGroups.map((group) => (
              <span
                key={group}
                className="rounded-full border border-rose-500/25 bg-[#E8F1FF] dark:bg-[#1D6FD8]/20 px-2.5 py-0.5 text-xs font-bold text-[#0E2A5C] dark:border-rose-400/30 dark:bg-rose-500/20 dark:text-rose-200"
              >
                {group}
              </span>
            ))}
          </div>
        </div>
      )}

      {(resolvedPhone || resolvedNote) && (
        <div className="mt-auto space-y-2 border-t border-slate-200/70 pt-3 dark:border-white/10">
          {resolvedPhone && <MaskedPhone phone={resolvedPhone} />}
          {resolvedNote && (
            <p className="flex items-start gap-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#15AFA8]"
                aria-hidden="true"
              />
              <span>{resolvedNote}</span>
            </p>
          )}
        </div>
      )}
    </GlassCard>
  );
}

export default OrgCard;
