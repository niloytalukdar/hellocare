'use client';

import { FlaskConical, Info, Sparkles, Tag } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';

export type SimulatedBadgeVariant = 'demo' | 'simulated' | 'fictional' | 'sample';

export interface SimulatedBadgeProps {
  label?: string;
  variant?: SimulatedBadgeVariant;
  className?: string;
}

const VARIANT_CONFIG: Record<
  SimulatedBadgeVariant,
  {
    icon: typeof FlaskConical;
    styles: string;
    enDefault: string;
    bnDefault: string;
    i18nKey: string;
  }
> = {
  demo: {
    icon: FlaskConical,
    styles:
      'bg-amber-500/15 text-amber-900 border-amber-600/30 dark:bg-amber-400/15 dark:text-amber-200 dark:border-amber-400/30',
    enDefault: 'Demo data',
    bnDefault: 'ডেমো তথ্য',
    i18nKey: 'common.simulatedBadge',
  },
  simulated: {
    icon: Sparkles,
    styles:
      'bg-[#1D6FD8]/12 text-[#0E2A5C] border-[#1D6FD8]/30 dark:bg-[#1D6FD8]/25 dark:text-[#EAF2FF] dark:border-[#60A5FA]/35',
    enDefault: 'Simulated Demo',
    bnDefault: 'সিমুলেটেড ডেমো',
    i18nKey: 'common.simulatedBadge',
  },
  fictional: {
    icon: Info,
    styles:
      'bg-slate-500/12 text-slate-800 border-slate-500/30 dark:bg-slate-400/15 dark:text-slate-200 dark:border-slate-400/30',
    enDefault: 'Fictional demo',
    bnDefault: 'কাল্পনিক ডেমো',
    i18nKey: 'common.labels.demoOnly',
  },
  sample: {
    icon: Tag,
    styles:
      'bg-[#15AFA8]/15 text-[#0E5955] border-[#15AFA8]/35 dark:bg-[#15AFA8]/20 dark:text-[#7CE8E2] dark:border-[#15AFA8]/35',
    enDefault: 'Sample — to be replaced after user interviews',
    bnDefault: 'নমুনা — ব্যবহারকারীর সাক্ষাৎকারের পর প্রতিস্থাপন করা হবে',
    i18nKey: 'common.sampleTestimonialLabel',
  },
};

export function SimulatedBadge({
  label,
  variant = 'demo',
  className,
}: SimulatedBadgeProps) {
  const dict = useT();
  const { lang, t } = useLanguage();
  const config = VARIANT_CONFIG[variant];
  const Icon = config.icon;

  const resolvedLabel =
    label ??
    (variant === 'demo'
      ? dict.common.simulatedBadge
      : t(config.i18nKey, lang === 'bn' ? config.bnDefault : config.enDefault));

  return (
    <span
      className={cn(
        'simulated-badge inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold leading-tight backdrop-blur-sm',
        config.styles,
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{resolvedLabel}</span>
    </span>
  );
}

export default SimulatedBadge;
