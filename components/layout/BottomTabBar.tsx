'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeftRight,
  HelpCircle,
  MoreHorizontal,
  Settings,
  X,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { isValidRole, type UserRole } from '@/lib/roles';
import { getSession, type Session } from '@/lib/session';
import { RoleSwitcherModal } from '@/components/shared/RoleSwitcherModal';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import {
  getDashboardNavItems,
  inferRoleFromPathname,
  type DashboardNavItem,
} from './GlassSidebar';

export interface BottomTabBarProps {
  role?: UserRole;
  className?: string;
}

export function BottomTabBar({ role: propRole, className }: BottomTabBarProps) {
  const dict = useT();
  const { lang, t } = useLanguage();
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const [moreOpen, setMoreOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [session, setSessionState] = useState<Session | null>(null);

  useEffect(() => {
    const syncSession = () => {
      setSessionState(getSession());
    };
    syncSession();
    window.addEventListener('storage', syncSession);
    window.addEventListener('hellocare-session-updated', syncSession);
    return () => {
      window.removeEventListener('storage', syncSession);
      window.removeEventListener('hellocare-session-updated', syncSession);
    };
  }, []);

  useEffect(() => {
    if (!moreOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moreOpen]);

  const sessionRole =
    session && isValidRole(session.role) ? session.role : null;
  const activeRole: UserRole =
    propRole ?? inferRoleFromPathname(pathname) ?? sessionRole ?? 'patient';

  const allItems: DashboardNavItem[] = getDashboardNavItems(activeRole, dict);
  const primaryTabs = allItems.slice(0, 4);
  const overflowItems = allItems.slice(4);

  const moreLabel = t('navbar.more', lang === 'bn' ? 'আরও' : 'More');

  return (
    <>
      <nav
        aria-label={dict.navbar.dashboard}
        className={cn(
          'fixed inset-x-0 bottom-0 z-40 px-3 pb-3 md:hidden',
          className,
        )}
      >
        <div
          className={cn(
            'glass glass-pill mx-auto grid max-w-md grid-cols-5 items-center rounded-full px-1.5 py-1.5',
            'bg-white/88 dark:bg-[#0E1D36]/90 backdrop-blur-xl',
            'border border-white/75 dark:border-white/15',
            'shadow-[0_-4px_24px_rgba(14,42,92,0.12)] dark:shadow-[0_-6px_28px_rgba(0,0,0,0.5)]',
          )}
        >
          {primaryTabs.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== allItems[0].href &&
                pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1 text-center transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]',
                  isActive
                    ? 'bg-[#1D6FD8]/12 text-[#1D6FD8] dark:bg-[#1D6FD8]/25 dark:text-[#7DD3FC]'
                    : 'text-slate-600 hover:text-[#0E2A5C] dark:text-slate-300 dark:hover:text-white',
                )}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="max-w-full truncate text-[11px] font-semibold leading-tight">
                  {item.label}
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            aria-expanded={moreOpen}
            aria-label={moreLabel}
            className={cn(
              'flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1 text-center transition-colors cursor-pointer',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]',
              moreOpen
                ? 'bg-[#1D6FD8]/12 text-[#1D6FD8] dark:bg-[#1D6FD8]/25 dark:text-[#7DD3FC]'
                : 'text-slate-600 hover:text-[#0E2A5C] dark:text-slate-300 dark:hover:text-white',
            )}
          >
            <MoreHorizontal className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="max-w-full truncate text-[11px] font-semibold leading-tight">
              {moreLabel}
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {moreOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={moreLabel}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
              onClick={() => setMoreOpen(false)}
              className="fixed inset-0 bg-[#0A1426]/45 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.22,
                ease: 'easeOut',
              }}
              className={cn(
                'glass relative z-10 w-full max-w-lg rounded-t-[28px] p-5 pb-7',
                'bg-white/95 dark:bg-[#0E1D36]/95 backdrop-blur-2xl',
                'border-t border-white/75 dark:border-white/15 shadow-2xl',
              )}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                    {moreLabel}
                  </span>
                  <SimulatedBadge label={dict.navbar.demoModeBadge} variant="demo" />
                </div>

                <button
                  type="button"
                  onClick={() => setMoreOpen(false)}
                  aria-label={dict.common.buttons.close}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-600 hover:bg-slate-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:text-slate-300 dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-1.5">
                {overflowItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'flex min-h-[44px] items-center gap-3 rounded-2xl px-4 py-2.5 text-base font-semibold transition-colors',
                        isActive
                          ? 'bg-[#1D6FD8]/12 text-[#1D6FD8] dark:bg-[#1D6FD8]/25 dark:text-[#7DD3FC]'
                          : 'text-[#0E2A5C] hover:bg-slate-900/5 dark:text-[#EAF2FF] dark:hover:bg-white/10',
                      )}
                    >
                      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}

                <Link
                  href="/dashboard/settings"
                  onClick={() => setMoreOpen(false)}
                  className="flex min-h-[44px] items-center gap-3 rounded-2xl px-4 py-2.5 text-base font-semibold text-[#0E2A5C] hover:bg-slate-900/5 dark:text-[#EAF2FF] dark:hover:bg-white/10"
                >
                  <Settings className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{dict.navbar.settings}</span>
                </Link>

                <Link
                  href="/dashboard/help"
                  onClick={() => setMoreOpen(false)}
                  className="flex min-h-[44px] items-center gap-3 rounded-2xl px-4 py-2.5 text-base font-semibold text-[#0E2A5C] hover:bg-slate-900/5 dark:text-[#EAF2FF] dark:hover:bg-white/10"
                >
                  <HelpCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{dict.navbar.help}</span>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setMoreOpen(false);
                    setSwitcherOpen(true);
                  }}
                  className="flex min-h-[44px] w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-base font-semibold text-[#1D6FD8] hover:bg-[#1D6FD8]/10 dark:text-[#7DD3FC] dark:hover:bg-white/10 cursor-pointer"
                >
                  <ArrowLeftRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{dict.dashboard.common.switchRole}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <RoleSwitcherModal
        open={switcherOpen}
        currentRole={activeRole}
        onClose={() => setSwitcherOpen(false)}
      />
    </>
  );
}

export default BottomTabBar;
