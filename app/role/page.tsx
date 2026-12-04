'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { ROLES, type RoleDefinition } from '@/lib/roles';
import { getSession, setSession } from '@/lib/session';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/shared/GlassCard';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { RoleCard } from '@/components/shared/RoleCard';

export default function RolePickerPage() {
  const router = useRouter();
  const dict = useT();
  const { lang } = useLanguage();
  const isBn = lang === 'bn';

  const handleSelectRole = (roleDef: RoleDefinition) => {
    const existing = getSession();
    const displayName =
      existing?.displayName ||
      (isBn ? roleDef.demoDefaultName.bn : roleDef.demoDefaultName.en);

    setSession({
      role: roleDef.id,
      displayName,
    });

    router.push(roleDef.dashboardRoute);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#EAF2FF] via-[#F5F9FF] to-[#E6F7F6] dark:from-[#070E1A] dark:via-[#0A1426] dark:to-[#091C24]">
      <GlassNavbar />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        <GlassCard className="p-6 sm:p-8">
          <div className="mb-4">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/70 bg-white/60 px-4 py-2 text-sm font-medium text-[#0E2A5C] transition hover:bg-white/80 dark:border-white/15 dark:bg-white/10 dark:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              {isBn ? 'ফিরে যান' : 'Back'}
            </Link>
          </div>
          <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0E2A5C] dark:text-white">
                {isBn ? 'আপনার ভূমিকা নির্বাচন করুন' : 'Choose your role'}
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-[#0E2A5C]/70 dark:text-white/70 max-w-2xl">
                {isBn
                  ? 'হেলোকেয়ার ডেমো ড্যাশবোর্ড দেখতে নিচের ৬টি ভূমিকার যেকোনো একটি নির্বাচন করুন।'
                  : 'Select any of the 6 roles below to enter its demo dashboard.'}
              </p>
            </div>
            <SimulatedBadge variant="demo" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ROLES.map((roleDef) => (
              <RoleCard
                key={roleDef.id}
                role={roleDef}
                onClick={() => handleSelectRole(roleDef)}
              />
            ))}
          </div>
        </GlassCard>
      </main>

      <Footer />
    </div>
  );
}
