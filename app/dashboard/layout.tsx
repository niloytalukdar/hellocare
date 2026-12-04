'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowLeftRight, ShieldAlert } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import {
  getRoleDefinition,
  isValidRole,
  type UserRole,
} from '@/lib/roles';
import { getSession, type Session } from '@/lib/session';
import { GlassSidebar, inferRoleFromPathname } from '@/components/layout/GlassSidebar';
import { DashboardTopBar } from '@/components/layout/DashboardTopBar';
import { BottomTabBar } from '@/components/layout/BottomTabBar';
import { RoleSwitcherModal } from '@/components/shared/RoleSwitcherModal';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { lang } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();

  const [session, setSessionState] = useState<Session | null | undefined>(undefined);
  const [switcherOpen, setSwitcherOpen] = useState(false);

  useEffect(() => {
    const syncSession = () => {
      const current = getSession();
      setSessionState(current);
      if (!current) {
        router.replace('/login');
      }
    };

    syncSession();
    window.addEventListener('storage', syncSession);
    window.addEventListener('hellocare-session-updated', syncSession);
    return () => {
      window.removeEventListener('storage', syncSession);
      window.removeEventListener('hellocare-session-updated', syncSession);
    };
  }, [router]);

  // Loading / redirecting state
  if (session === undefined || session === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-canvas">
        <div className="glass-card p-6 rounded-2xl text-sm text-text-secondary animate-pulse">
          {lang === 'bn' ? 'সেশন যাচাই করা হচ্ছে...' : 'Checking session...'}
        </div>
      </div>
    );
  }

  const currentRole: UserRole = isValidRole(session.role) ? session.role : 'patient';
  const routeRole = inferRoleFromPathname(pathname);
  const isWrongRole = routeRole !== null && routeRole !== currentRole;
  const targetRoleDef = routeRole ? getRoleDefinition(routeRole) : null;

  return (
    <div className="min-h-screen flex relative z-10 bg-[#F4F8FF] dark:bg-[#0A1426] text-text-primary">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block shrink-0">
        <GlassSidebar role={currentRole} />
      </div>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardTopBar />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-8">
          <div className="mx-auto w-full max-w-[1280px]">
            {isWrongRole && targetRoleDef ? (
              <div className="glass-card rounded-2xl p-8 max-w-lg mx-auto mt-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div className="flex justify-center">
                  <SimulatedBadge />
                </div>
                <h2 className="text-xl font-semibold">
                  {lang === 'bn'
                    ? `এই পৃষ্ঠাটি ${targetRoleDef.label.bn} ভূমিকার জন্য।`
                    : `This page is for ${targetRoleDef.label.en}.`}
                </h2>
                <p className="text-sm text-text-secondary">
                  {lang === 'bn'
                    ? 'চালিয়ে যেতে আপনার ভূমিকা পরিবর্তন করুন।'
                    : 'Switch role to continue.'}
                </p>
                <div className="pt-2 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSwitcherOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-primary text-white font-medium text-sm hover:opacity-90 transition cursor-pointer"
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                    {lang === 'bn' ? 'ভূমিকা পরিবর্তন করুন' : 'Switch role'}
                  </button>
                </div>
              </div>
            ) : (
              children
            )}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <div className="lg:hidden">
        <BottomTabBar role={currentRole} />
      </div>

      <RoleSwitcherModal
        open={switcherOpen}
        onClose={() => setSwitcherOpen(false)}
      />
    </div>
  );
}
