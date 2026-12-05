'use client';

import { useEffect, useId } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import {
  getDashboardRoute,
  ROLES,
  type RoleDefinition,
  type UserRole,
} from '@/lib/roles';
import { setSession } from '@/lib/session';
import { RoleCard } from './RoleCard';
import { SimulatedBadge } from './SimulatedBadge';

export interface RoleSwitcherModalProps {
  open: boolean;
  currentRole?: UserRole;
  onClose: () => void;
  onSelectRole?: (role: UserRole) => void;
  navigateOnSelect?: boolean;
  className?: string;
}

export function RoleSwitcherModal({
  open,
  currentRole,
  onClose,
  onSelectRole,
  navigateOnSelect = true,
  className,
}: RoleSwitcherModalProps) {
  const dict = useT();
  const { lang } = useLanguage();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const handleChoose = (roleDef: RoleDefinition) => {
    const defaultName =
      lang === 'bn' ? roleDef.demoDefaultName.bn : roleDef.demoDefaultName.en;

    setSession({
      role: roleDef.id,
      displayName: defaultName,
    });

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('hellocare-session-updated'));
    }

    onSelectRole?.(roleDef.id);
    onClose();

    if (navigateOnSelect) {
      router.push(getDashboardRoute(roleDef.id));
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descId}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A1426]/50 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
            className={cn(
              'glass relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[24px]',
              'bg-white/92 dark:bg-[#0E1D36]/95 backdrop-blur-2xl',
              'border border-white/75 dark:border-white/15 shadow-2xl',
              className,
            )}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/70 px-6 py-5 dark:border-white/10">
              <div className="space-y-1.5">
                <SimulatedBadge label={dict.common.simulatedBadge} variant="demo" />
                <h2
                  id={titleId}
                  className="text-xl sm:text-2xl font-bold text-[#0E2A5C] dark:text-[#EAF2FF]"
                >
                  {dict.dashboard.common.switchRole}
                </h2>
                <p
                  id={descId}
                  className="text-sm sm:text-base text-slate-600 dark:text-slate-300"
                >
                  {dict.forWhom.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={dict.common.buttons.close}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-900/5 hover:text-[#0E2A5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ROLES.map((roleDef) => (
                  <RoleCard
                    key={roleDef.id}
                    role={roleDef}
                    selected={currentRole === roleDef.id}
                    onClick={() => handleChoose(roleDef)}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default RoleSwitcherModal;
