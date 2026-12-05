'use client';

import {
  CheckCircle2,
  Droplets,
  HandHeart,
  HeartPulse,
  Hospital,
  ShieldCheck,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { useT } from '@/lib/i18n/useT';
import {
  getRoleDefinition,
  type RoleDefinition,
  type RoleIconName,
  type UserRole,
} from '@/lib/roles';

export interface RoleCardProps {
  role: UserRole | RoleDefinition;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

const ROLE_ICONS: Record<RoleIconName, LucideIcon> = {
  HeartPulse,
  Droplets,
  Stethoscope,
  Hospital,
  HandHeart,
  ShieldCheck,
};

export function RoleCard({
  role,
  selected = false,
  onClick,
  className,
}: RoleCardProps) {
  const dict = useT();
  const roleDef = typeof role === 'string' ? getRoleDefinition(role) : role;
  const Icon = ROLE_ICONS[roleDef.icon] ?? HeartPulse;
  const roleCopy = dict.roles[roleDef.id];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        'glass glass-hover group relative flex min-h-[44px] w-full flex-col items-start gap-3 rounded-[24px] p-5 text-left transition-all duration-150 cursor-pointer',
        'bg-white/75 dark:bg-[#0E1D36]/75 backdrop-blur-xl',
        'border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]',
        selected
          ? 'border-[#1D6FD8] bg-[#1D6FD8]/10 ring-2 ring-[#1D6FD8]/30 dark:border-[#60A5FA] dark:bg-[#1D6FD8]/20'
          : 'border-white/70 dark:border-white/12 hover:border-[#1D6FD8]/45',
        className,
      )}
    >
      <div className="flex w-full items-center justify-between gap-3">
        <span
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
          style={{ backgroundColor: roleDef.accentColor }}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </span>

        {selected && (
          <CheckCircle2
            className="h-6 w-6 shrink-0 text-[#1D6FD8] dark:text-[#60A5FA]"
            aria-hidden="true"
          />
        )}
      </div>

      <div className="space-y-1">
        <h3 className="text-base sm:text-lg font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
          {roleCopy.label}
        </h3>
        <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          {roleCopy.description}
        </p>
      </div>
    </button>
  );
}

export default RoleCard;
