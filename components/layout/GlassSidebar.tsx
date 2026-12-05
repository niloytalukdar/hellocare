'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowLeftRight,
  Bell,
  FileText,
  HelpCircle,
  Hospital,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Radio,
  Settings,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import type { Dictionary } from '@/lib/i18n/en';
import { useT } from '@/lib/i18n/useT';
import {
  getDashboardRoute,
  getRoleDefinition,
  isValidRole,
  type UserRole,
} from '@/lib/roles';
import { clearSession, getSession, type Session } from '@/lib/session';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { RoleSwitcherModal } from '@/components/shared/RoleSwitcherModal';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';

export interface DashboardNavItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
}

export function getDashboardNavItems(
  role: UserRole,
  dict: Dictionary,
): DashboardNavItem[] {
  const overview: DashboardNavItem = {
    id: 'overview',
    label: dict.navbar.dashboard,
    href: getDashboardRoute(role),
    icon: LayoutDashboard,
  };
  const requests: DashboardNavItem = {
    id: 'requests',
    label: dict.navbar.requests,
    href: '/dashboard/requests',
    icon: FileText,
  };
  const matching: DashboardNavItem = {
    id: 'matching',
    label: dict.navbar.matching,
    href: '/dashboard/matching',
    icon: Users,
  };
  const relay: DashboardNavItem = {
    id: 'relay',
    label: dict.navbar.relay,
    href: '/dashboard/relay',
    icon: Radio,
  };
  const bloodBanks: DashboardNavItem = {
    id: 'blood-banks',
    label: dict.navbar.bloodBanks,
    href: '/dashboard/blood-banks',
    icon: Hospital,
  };
  const fallback: DashboardNavItem = {
    id: 'fallback',
    label: dict.navbar.fallback,
    href: '/dashboard/fallback',
    icon: LifeBuoy,
  };
  const notifications: DashboardNavItem = {
    id: 'notifications',
    label: dict.navbar.notifications,
    href: '/dashboard/notifications',
    icon: Bell,
  };

  switch (role) {
    case 'donor':
      return [overview, requests, notifications, relay, bloodBanks, fallback];
    case 'chw':
      return [overview, relay, requests, matching, fallback, bloodBanks, notifications];
    case 'hospital':
      return [overview, requests, bloodBanks, relay, fallback, notifications];
    case 'ngo':
      return [overview, bloodBanks, requests, matching, fallback, notifications];
    case 'admin':
      return [overview, requests, matching, bloodBanks, fallback, notifications];
    case 'patient':
    default:
      return [overview, requests, matching, relay, fallback, bloodBanks, notifications];
  }
}

export function inferRoleFromPathname(pathname: string): UserRole | null {
  const segments = pathname.split('/').filter(Boolean);
  if (segments[0] === 'dashboard' && segments[1] && isValidRole(segments[1])) {
    return segments[1];
  }
  return null;
}

export interface GlassSidebarProps {
  role?: UserRole;
  className?: string;
}

export function GlassSidebar({ role: propRole, className }: GlassSidebarProps) {
  const dict = useT();
  const { lang, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();

  const [collapsed, setCollapsed] = useState(false);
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
    const media = window.matchMedia('(min-width: 768px) and (max-width: 1024px)');
    const apply = () => setCollapsed(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  const sessionRole =
    session && isValidRole(session.role) ? session.role : null;
  const activeRole: UserRole =
    propRole ?? inferRoleFromPathname(pathname) ?? sessionRole ?? 'patient';

  const roleDef = getRoleDefinition(activeRole);
  const roleCopy = dict.roles[activeRole];
  const displayName =
    session?.displayName ??
    (lang === 'bn' ? roleDef.demoDefaultName.bn : roleDef.demoDefaultName.en);

  const navItems = getDashboardNavItems(activeRole, dict);

  const handleLogout = () => {
    clearSession();
    setSessionState(null);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('hellocare-session-updated'));
    }
    router.push('/login');
  };

  return (
    <>
      <aside
        aria-label={dict.navbar.dashboard}
        className={cn(
          'glass sticky top-4 hidden md:flex h-[calc(100vh-2rem)] shrink-0 flex-col justify-between rounded-[24px] p-3.5 transition-all duration-200',
          'bg-white/75 dark:bg-[#0E1D36]/80 backdrop-blur-xl',
          'border border-white/75 dark:border-white/12',
          'shadow-[0_10px_32px_rgba(14,42,92,0.08)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)]',
          collapsed ? 'w-[84px]' : 'w-[272px]',
          className,
        )}
      >
        <div className="flex min-h-0 flex-col gap-4">
          <div
            className={cn(
              'flex items-center gap-2',
              collapsed ? 'justify-center' : 'justify-between',
            )}
          >
            {!collapsed && (
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center rounded-xl px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]"
              >
                <BrandLogo size="sm" />
              </Link>
            )}

            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label={t(
                'navbar.toggleSidebar',
                lang === 'bn' ? 'সাইডবার পরিবর্তন করুন' : 'Toggle sidebar',
              )}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#0E2A5C] transition-colors hover:bg-[#1D6FD8]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:text-[#EAF2FF] dark:hover:bg-white/10 cursor-pointer"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-5 w-5" />
              ) : (
                <PanelLeftClose className="h-5 w-5" />
              )}
            </button>
          </div>

          {!collapsed && (
            <div className="glass rounded-[20px] border border-white/70 bg-white/70 p-3.5 dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center justify-between gap-2">
                <SimulatedBadge label={dict.navbar.demoModeBadge} variant="demo" />
              </div>
              <p className="mt-2.5 truncate text-sm sm:text-base font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                {displayName}
              </p>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold text-white"
                  style={{ backgroundColor: roleDef.accentColor }}
                >
                  {roleCopy.shortLabel}
                </span>

                <button
                  type="button"
                  onClick={() => setSwitcherOpen(true)}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-full px-2.5 text-xs font-semibold text-[#1D6FD8] transition-colors hover:bg-[#1D6FD8]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:text-[#7DD3FC] dark:hover:bg-white/10 cursor-pointer"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{dict.dashboard.common.switchRole}</span>
                </button>
              </div>
            </div>
          )}

          {collapsed && (
            <button
              type="button"
              onClick={() => setSwitcherOpen(true)}
              aria-label={dict.dashboard.common.switchRole}
              title={dict.dashboard.common.switchRole}
              className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] cursor-pointer"
              style={{ backgroundColor: roleDef.accentColor }}
            >
              <ArrowLeftRight className="h-5 w-5" />
            </button>
          )}

          <nav className="flex-1 space-y-1 overflow-y-auto pr-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href !== getDashboardRoute(activeRole) &&
                  pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    'flex min-h-[44px] items-center gap-3 rounded-2xl px-3 py-2 text-sm sm:text-base font-semibold transition-colors',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]',
                    collapsed && 'justify-center px-0',
                    isActive
                      ? 'bg-[#1D6FD8] text-white shadow-[0_6px_16px_rgba(29,111,216,0.28)]'
                      : 'text-[#0E2A5C] hover:bg-[#1D6FD8]/10 dark:text-[#EAF2FF] dark:hover:bg-white/10',
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-1 border-t border-slate-200/70 pt-3 dark:border-white/10">
          <Link
            href="/dashboard/settings"
            aria-current={pathname === '/dashboard/settings' ? 'page' : undefined}
            title={collapsed ? dict.navbar.settings : undefined}
            className={cn(
              'flex min-h-[44px] items-center gap-3 rounded-2xl px-3 py-2 text-sm sm:text-base font-semibold transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]',
              collapsed && 'justify-center px-0',
              pathname === '/dashboard/settings'
                ? 'bg-[#1D6FD8] text-white'
                : 'text-[#0E2A5C] hover:bg-[#1D6FD8]/10 dark:text-[#EAF2FF] dark:hover:bg-white/10',
            )}
          >
            <Settings className="h-5 w-5 shrink-0" aria-hidden="true" />
            {!collapsed && <span>{dict.navbar.settings}</span>}
          </Link>

          <Link
            href="/dashboard/help"
            aria-current={pathname === '/dashboard/help' ? 'page' : undefined}
            title={collapsed ? dict.navbar.help : undefined}
            className={cn(
              'flex min-h-[44px] items-center gap-3 rounded-2xl px-3 py-2 text-sm sm:text-base font-semibold transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]',
              collapsed && 'justify-center px-0',
              pathname === '/dashboard/help'
                ? 'bg-[#1D6FD8] text-white'
                : 'text-[#0E2A5C] hover:bg-[#1D6FD8]/10 dark:text-[#EAF2FF] dark:hover:bg-white/10',
            )}
          >
            <HelpCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            {!collapsed && <span>{dict.navbar.help}</span>}
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            title={collapsed ? dict.navbar.logout : undefined}
            className={cn(
              'flex min-h-[44px] w-full items-center gap-3 rounded-2xl px-3 py-2 text-sm sm:text-base font-semibold text-rose-700 transition-colors hover:bg-rose-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 dark:text-rose-300 dark:hover:bg-rose-500/15 cursor-pointer',
              collapsed && 'justify-center px-0',
            )}
          >
            <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
            {!collapsed && <span>{dict.navbar.logout}</span>}
          </button>
        </div>
      </aside>

      <RoleSwitcherModal
        open={switcherOpen}
        currentRole={activeRole}
        onClose={() => setSwitcherOpen(false)}
      />
    </>
  );
}

export default GlassSidebar;
