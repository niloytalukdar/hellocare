'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeftRight,
  Bell,
  ChevronDown,
  HelpCircle,
  LogOut,
  Settings,
  User,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { MOCK_NOTIFICATIONS, type MockNotification } from '@/lib/mock-data';
import { getRoleDefinition, isValidRole, type UserRole } from '@/lib/roles';
import { clearSession, getSession, type Session } from '@/lib/session';
import { LanguageToggle } from '@/components/shared/LanguageToggle';
import { NotificationItem } from '@/components/shared/NotificationItem';
import { RoleSwitcherModal } from '@/components/shared/RoleSwitcherModal';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { inferRoleFromPathname } from './GlassSidebar';

export interface DashboardTopBarProps {
  title?: string;
  className?: string;
}

export function DashboardTopBar({ title, className }: DashboardTopBarProps) {
  const dict = useT();
  const { lang } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const [session, setSessionState] = useState<Session | null>(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [notifications, setNotifications] = useState<MockNotification[]>(() => [
    ...MOCK_NOTIFICATIONS,
  ]);

  const containerRef = useRef<HTMLDivElement>(null);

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
    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setNotifOpen(false);
        setUserMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setNotifOpen(false);
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const sessionRole =
    session && isValidRole(session.role) ? session.role : null;
  const activeRole: UserRole =
    inferRoleFromPathname(pathname) ?? sessionRole ?? 'patient';
  const roleDef = getRoleDefinition(activeRole);
  const roleCopy = dict.roles[activeRole];
  const displayName =
    session?.displayName ??
    (lang === 'bn' ? roleDef.demoDefaultName.bn : roleDef.demoDefaultName.en);

  const unreadCount = notifications.filter((item) => !item.read).length;

  const inferTitle = (): string => {
    if (title) return title;
    if (pathname.startsWith('/dashboard/requests/new')) {
      return dict.requests.newRequestTitle;
    }
    if (pathname.startsWith('/dashboard/requests')) {
      return dict.requests.title;
    }
    if (pathname.startsWith('/dashboard/matching')) {
      return dict.matching.title;
    }
    if (pathname.startsWith('/dashboard/relay')) {
      return dict.relay.title;
    }
    if (pathname.startsWith('/dashboard/fallback')) {
      return dict.fallback.title;
    }
    if (pathname.startsWith('/dashboard/blood-banks')) {
      return dict.bloodBanks.title;
    }
    if (pathname.startsWith('/dashboard/notifications')) {
      return dict.notifications.title;
    }
    if (pathname.startsWith('/dashboard/settings')) {
      return dict.settings.title;
    }
    if (pathname.startsWith('/dashboard/help')) {
      return dict.help.title;
    }
    return roleCopy.dashboardTitle;
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const handleLogout = () => {
    clearSession();
    setSessionState(null);
    setUserMenuOpen(false);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('hellocare-session-updated'));
    }
    router.push('/login');
  };

  return (
    <>
      <header
        ref={containerRef}
        className={cn(
          'glass sticky top-3 z-30 flex min-h-[60px] flex-wrap items-center justify-between gap-3 rounded-[24px] px-4 py-2.5 sm:px-5',
          'bg-white/78 dark:bg-[#0E1D36]/82 backdrop-blur-xl',
          'border border-white/75 dark:border-white/12',
          'shadow-[0_8px_28px_rgba(14,42,92,0.07)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.4)]',
          className,
        )}
      >
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-base sm:text-xl font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
            {inferTitle()}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="hidden sm:block">
            <LanguageToggle />
          </div>

          <ThemeToggle />

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setUserMenuOpen(false);
              }}
              aria-label={dict.navbar.notifications}
              aria-expanded={notifOpen}
              className={cn(
                'glass-pill relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/75 text-[#0E2A5C] transition-colors hover:bg-[#1D6FD8]/10',
                'dark:border-white/15 dark:bg-white/10 dark:text-[#EAF2FF] dark:hover:bg-white/15',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] cursor-pointer',
              )}
            >
              <Bell className="h-5 w-5" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#1D6FD8] px-1 text-[11px] font-bold text-white shadow-sm">
                  {unreadCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 8, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 6, scale: 0.98 }
                  }
                  transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                  className={cn(
                    'glass absolute right-0 mt-2 w-[min(92vw,380px)] rounded-[24px] p-4 shadow-2xl',
                    'bg-white/95 dark:bg-[#0E1D36]/95 backdrop-blur-2xl',
                    'border border-white/75 dark:border-white/15',
                  )}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                        {dict.notifications.title}
                      </span>
                      <SimulatedBadge label={dict.common.simulatedBadge} variant="demo" />
                    </div>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={handleMarkAllRead}
                        className="min-h-[36px] rounded-full px-2.5 text-xs font-semibold text-[#1D6FD8] hover:bg-[#1D6FD8]/10 dark:text-[#7DD3FC] cursor-pointer"
                      >
                        {dict.notifications.markAllRead}
                      </button>
                    )}
                  </div>

                  <div className="max-h-72 space-y-2.5 overflow-y-auto pr-0.5">
                    {notifications.slice(0, 3).map((item) => (
                      <NotificationItem
                        key={item.id}
                        notification={item}
                        onClick={() => {
                          setNotifications((prev) =>
                            prev.map((n) =>
                              n.id === item.id ? { ...n, read: true } : n,
                            ),
                          );
                        }}
                      />
                    ))}
                  </div>

                  <div className="mt-3 border-t border-slate-200/70 pt-3 dark:border-white/10">
                    <Link
                      href="/dashboard/notifications"
                      onClick={() => setNotifOpen(false)}
                      className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#1D6FD8]/10 text-sm font-semibold text-[#1D6FD8] hover:bg-[#1D6FD8]/18 dark:bg-[#1D6FD8]/25 dark:text-[#BAE6FD]"
                    >
                      {dict.common.buttons.viewAll}
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setUserMenuOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              aria-expanded={userMenuOpen}
              aria-label={dict.navbar.roleLabel}
              className={cn(
                'glass-pill inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/70 bg-white/75 px-3 py-1.5 text-sm font-semibold text-[#0E2A5C]',
                'dark:border-white/15 dark:bg-white/10 dark:text-[#EAF2FF]',
                'hover:bg-[#1D6FD8]/10 dark:hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] cursor-pointer',
              )}
            >
              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: roleDef.accentColor }}
              >
                <User className="h-4 w-4" />
              </span>
              <span className="hidden md:inline max-w-[140px] truncate">
                {displayName}
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
            </button>

            <AnimatePresence>
              {userMenuOpen && (
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 8, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 6, scale: 0.98 }
                  }
                  transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                  className={cn(
                    'glass absolute right-0 mt-2 w-64 rounded-[24px] p-3 shadow-2xl',
                    'bg-white/95 dark:bg-[#0E1D36]/95 backdrop-blur-2xl',
                    'border border-white/75 dark:border-white/15',
                  )}
                >
                  <div className="border-b border-slate-200/70 px-2.5 pb-3 dark:border-white/10">
                    <p className="truncate text-sm font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                      {displayName}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                      {roleCopy.label}
                    </p>
                    <div className="mt-2 sm:hidden">
                      <LanguageToggle />
                    </div>
                  </div>

                  <div className="mt-2 space-y-1">
                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        setSwitcherOpen(true);
                      }}
                      className="flex min-h-[44px] w-full items-center gap-2.5 rounded-2xl px-3 py-2 text-sm font-semibold text-[#1D6FD8] hover:bg-[#1D6FD8]/10 dark:text-[#7DD3FC] dark:hover:bg-white/10 cursor-pointer"
                    >
                      <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                      <span>{dict.dashboard.common.switchRole}</span>
                    </button>

                    <Link
                      href="/dashboard/settings"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex min-h-[44px] items-center gap-2.5 rounded-2xl px-3 py-2 text-sm font-semibold text-[#0E2A5C] hover:bg-slate-900/5 dark:text-[#EAF2FF] dark:hover:bg-white/10"
                    >
                      <Settings className="h-4 w-4" aria-hidden="true" />
                      <span>{dict.navbar.settings}</span>
                    </Link>

                    <Link
                      href="/dashboard/help"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex min-h-[44px] items-center gap-2.5 rounded-2xl px-3 py-2 text-sm font-semibold text-[#0E2A5C] hover:bg-slate-900/5 dark:text-[#EAF2FF] dark:hover:bg-white/10"
                    >
                      <HelpCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{dict.navbar.help}</span>
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex min-h-[44px] w-full items-center gap-2.5 rounded-2xl px-3 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/15 cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      <span>{dict.navbar.logout}</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      <RoleSwitcherModal
        open={switcherOpen}
        currentRole={activeRole}
        onClose={() => setSwitcherOpen(false)}
      />
    </>
  );
}

export default DashboardTopBar;
