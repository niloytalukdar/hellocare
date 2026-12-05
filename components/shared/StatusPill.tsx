'use client';

import {
  Activity,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  CircleDot,
  Clock,
  PauseCircle,
  Radio,
  ShieldCheck,
  Users,
  XCircle,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';

export type StatusValue =
  | 'submitted'
  | 'open'
  | 'in-progress'
  | 'coordinating'
  | 'matching'
  | 'matched'
  | 'outreach'
  | 'inRelay'
  | 'in-relay'
  | 'fulfilled'
  | 'cancelled'
  | 'canceled'
  | 'closed'
  | 'expired'
  | 'escalated'
  | 'pending'
  | 'verified'
  | 'available'
  | 'standby'
  | 'unavailable'
  | 'active'
  | 'paused'
  | 'planned'
  | 'resolved'
  | 'critical'
  | 'urgent'
  | 'standard'
  | 'low'
  | 'moderate'
  | 'adequate'
  | (string & {});

export type StatusPillSize = 'sm' | 'md' | 'lg';

export interface StatusPillProps {
  status: StatusValue;
  size?: StatusPillSize;
  label?: string;
  className?: string;
}

interface StatusStyle {
  icon: LucideIcon;
  classes: string;
}

const SIZE_CLASSES: Record<StatusPillSize, { pill: string; icon: string }> = {
  sm: { pill: 'px-2.5 py-1 text-xs gap-1.5', icon: 'h-3.5 w-3.5' },
  md: { pill: 'px-3 py-1.5 text-sm gap-1.5', icon: 'h-4 w-4' },
  lg: { pill: 'px-4 py-2 text-base gap-2', icon: 'h-5 w-5' },
};

const STYLES: Record<string, StatusStyle> = {
  submitted: {
    icon: CircleDot,
    classes:
      'bg-[#1D6FD8]/12 text-[#0E2A5C] border-[#1D6FD8]/30 dark:bg-[#1D6FD8]/25 dark:text-[#BAE6FD] dark:border-[#60A5FA]/35',
  },
  open: {
    icon: CircleDot,
    classes:
      'bg-[#1D6FD8]/12 text-[#0E2A5C] border-[#1D6FD8]/30 dark:bg-[#1D6FD8]/25 dark:text-[#BAE6FD] dark:border-[#60A5FA]/35',
  },
  'in-progress': {
    icon: Activity,
    classes:
      'bg-[#15AFA8]/15 text-[#0E5955] border-[#15AFA8]/35 dark:bg-[#15AFA8]/20 dark:text-[#7CE8E2] dark:border-[#15AFA8]/40',
  },
  coordinating: {
    icon: Activity,
    classes:
      'bg-[#15AFA8]/15 text-[#0E5955] border-[#15AFA8]/35 dark:bg-[#15AFA8]/20 dark:text-[#7CE8E2] dark:border-[#15AFA8]/40',
  },
  matching: {
    icon: Users,
    classes:
      'bg-indigo-500/12 text-indigo-900 border-indigo-500/30 dark:bg-indigo-400/20 dark:text-indigo-200 dark:border-indigo-400/35',
  },
  matched: {
    icon: Users,
    classes:
      'bg-indigo-500/12 text-indigo-900 border-indigo-500/30 dark:bg-indigo-400/20 dark:text-indigo-200 dark:border-indigo-400/35',
  },
  outreach: {
    icon: Radio,
    classes:
      'bg-cyan-500/12 text-cyan-900 border-cyan-600/30 dark:bg-cyan-400/20 dark:text-cyan-200 dark:border-cyan-400/35',
  },
  inRelay: {
    icon: Radio,
    classes:
      'bg-cyan-500/12 text-cyan-900 border-cyan-600/30 dark:bg-cyan-400/20 dark:text-cyan-200 dark:border-cyan-400/35',
  },
  'in-relay': {
    icon: Radio,
    classes:
      'bg-cyan-500/12 text-cyan-900 border-cyan-600/30 dark:bg-cyan-400/20 dark:text-cyan-200 dark:border-cyan-400/35',
  },
  fulfilled: {
    icon: CheckCircle2,
    classes:
      'bg-emerald-500/15 text-emerald-900 border-emerald-600/30 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-400/35',
  },
  resolved: {
    icon: CheckCircle2,
    classes:
      'bg-emerald-500/15 text-emerald-900 border-emerald-600/30 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-400/35',
  },
  verified: {
    icon: ShieldCheck,
    classes:
      'bg-emerald-500/15 text-emerald-900 border-emerald-600/30 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-400/35',
  },
  available: {
    icon: CheckCircle2,
    classes:
      'bg-emerald-500/15 text-emerald-900 border-emerald-600/30 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-400/35',
  },
  adequate: {
    icon: CheckCircle2,
    classes:
      'bg-emerald-500/15 text-emerald-900 border-emerald-600/30 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-400/35',
  },
  active: {
    icon: CheckCircle2,
    classes:
      'bg-[#15AFA8]/15 text-[#0E5955] border-[#15AFA8]/35 dark:bg-[#15AFA8]/20 dark:text-[#7CE8E2] dark:border-[#15AFA8]/40',
  },
  cancelled: {
    icon: XCircle,
    classes:
      'bg-slate-500/12 text-slate-800 border-slate-500/30 dark:bg-slate-400/15 dark:text-slate-200 dark:border-slate-400/30',
  },
  canceled: {
    icon: XCircle,
    classes:
      'bg-slate-500/12 text-slate-800 border-slate-500/30 dark:bg-slate-400/15 dark:text-slate-200 dark:border-slate-400/30',
  },
  closed: {
    icon: XCircle,
    classes:
      'bg-slate-500/12 text-slate-800 border-slate-500/30 dark:bg-slate-400/15 dark:text-slate-200 dark:border-slate-400/30',
  },
  unavailable: {
    icon: PauseCircle,
    classes:
      'bg-slate-500/12 text-slate-800 border-slate-500/30 dark:bg-slate-400/15 dark:text-slate-200 dark:border-slate-400/30',
  },
  paused: {
    icon: PauseCircle,
    classes:
      'bg-amber-500/15 text-amber-900 border-amber-600/30 dark:bg-amber-400/15 dark:text-amber-200 dark:border-amber-400/30',
  },
  standby: {
    icon: Clock,
    classes:
      'bg-amber-500/15 text-amber-900 border-amber-600/30 dark:bg-amber-400/15 dark:text-amber-200 dark:border-amber-400/30',
  },
  pending: {
    icon: Clock,
    classes:
      'bg-amber-500/15 text-amber-900 border-amber-600/30 dark:bg-amber-400/15 dark:text-amber-200 dark:border-amber-400/30',
  },
  planned: {
    icon: Clock,
    classes:
      'bg-[#1D6FD8]/12 text-[#0E2A5C] border-[#1D6FD8]/30 dark:bg-[#1D6FD8]/25 dark:text-[#BAE6FD] dark:border-[#60A5FA]/35',
  },
  expired: {
    icon: AlertCircle,
    classes:
      'bg-[#E8F1FF] dark:bg-[#1D6FD8]/20 text-[#0E2A5C] border-[#1D6FD8]/25 dark:bg-rose-500/20 dark:text-rose-200 dark:border-rose-400/35',
  },
  escalated: {
    icon: AlertTriangle,
    classes:
      'bg-orange-500/15 text-orange-950 border-orange-600/35 dark:bg-orange-500/20 dark:text-orange-200 dark:border-orange-400/35',
  },
  critical: {
    icon: AlertTriangle,
    classes:
      'bg-[#1D6FD8]/15 text-[#0E2A5C] border-rose-600/35 dark:bg-rose-500/25 dark:text-rose-200 dark:border-rose-400/40',
  },
  urgent: {
    icon: AlertCircle,
    classes:
      'bg-amber-500/15 text-amber-950 border-amber-600/35 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/35',
  },
  standard: {
    icon: Clock,
    classes:
      'bg-[#1D6FD8]/12 text-[#0E2A5C] border-[#1D6FD8]/30 dark:bg-[#1D6FD8]/25 dark:text-[#BAE6FD] dark:border-[#60A5FA]/35',
  },
  low: {
    icon: AlertTriangle,
    classes:
      'bg-[#E8F1FF] dark:bg-[#1D6FD8]/20 text-[#0E2A5C] border-[#1D6FD8]/25 dark:bg-rose-500/20 dark:text-rose-200 dark:border-rose-400/35',
  },
  moderate: {
    icon: Activity,
    classes:
      'bg-amber-500/15 text-amber-900 border-amber-600/30 dark:bg-amber-400/15 dark:text-amber-200 dark:border-amber-400/30',
  },
};

export function StatusPill({
  status,
  size = 'md',
  label,
  className,
}: StatusPillProps) {
  const dict = useT();
  const { lang, t } = useLanguage();

  const normalizeKey = (raw: string): string => {
    if (raw === 'in-relay') return 'inRelay';
    if (raw === 'canceled') return 'cancelled';
    return raw;
  };

  const normalized = normalizeKey(status);
  const style = STYLES[status] ?? STYLES[normalized] ?? STYLES.pending;
  const Icon = style.icon;

  const getLocalizedLabel = (): string => {
    if (label) return label;

    const statusMap: Record<string, string> = {
      open: dict.common.status.open,
      coordinating: dict.common.status.coordinating,
      matched: dict.common.status.matched,
      inRelay: dict.common.status.inRelay,
      fulfilled: dict.common.status.fulfilled,
      closed: dict.common.status.closed,
      pending: dict.common.status.pending,
      verified: dict.common.status.verified,
      available: dict.common.status.available,
      standby: dict.common.status.standby,
      unavailable: dict.common.status.unavailable,
      active: dict.common.status.active,
      paused: dict.common.status.paused,
      escalated: dict.common.status.escalated,
      critical: dict.common.urgencyLevels.critical,
      urgent: dict.common.urgencyLevels.urgent,
      standard: dict.common.urgencyLevels.standard,
      submitted: t('common.status.submitted', lang === 'bn' ? 'জমা হয়েছে' : 'Submitted'),
      'in-progress': dict.common.status.coordinating,
      matching: dict.common.status.matched,
      outreach: t('common.status.outreach', lang === 'bn' ? 'যোগাযোগ চলছে' : 'Outreach'),
      cancelled: t('common.status.cancelled', lang === 'bn' ? 'বাতিল' : 'Cancelled'),
      expired: t('common.status.expired', lang === 'bn' ? 'মেয়াদ শেষ' : 'Expired'),
      resolved: t('common.status.resolved', lang === 'bn' ? 'সমাধান হয়েছে' : 'Resolved'),
      planned: t('common.status.planned', lang === 'bn' ? 'পরিকল্পিত' : 'Planned'),
      low: t('common.status.low', lang === 'bn' ? 'স্বল্প মজুত' : 'Low'),
      moderate: t('common.status.moderate', lang === 'bn' ? 'মাঝারি' : 'Moderate'),
      adequate: t('common.status.adequate', lang === 'bn' ? 'পর্যাপ্ত' : 'Adequate'),
    };

    return statusMap[normalized] ?? statusMap[status] ?? t(`common.status.${status}`, status);
  };

  const sizeCfg = SIZE_CLASSES[size];

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border font-semibold leading-none backdrop-blur-sm whitespace-nowrap',
        sizeCfg.pill,
        style.classes,
        className,
      )}
    >
      <Icon className={cn('shrink-0', sizeCfg.icon)} aria-hidden="true" />
      <span>{getLocalizedLabel()}</span>
    </span>
  );
}

export default StatusPill;
