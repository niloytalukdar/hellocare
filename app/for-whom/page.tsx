'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { ROLES } from '@/lib/roles';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/shared/GlassCard';
import { PillButton } from '@/components/shared/PillButton';

export default function ForWhomPage() {
  const dict = useT();
  const { lang } = useLanguage();
  const isBn = lang === 'bn';

  return (
    <div className="min-h-screen flex flex-col">
      <GlassNavbar />
      <main className="mx-auto w-full max-w-[1400px] flex-1 space-y-12 px-4 pt-28 pb-16 sm:px-6">
        <div className="max-w-3xl space-y-3">
          <h1 className="text-3xl font-extrabold text-[#0E2A5C] sm:text-4xl dark:text-[#EAF2FF]">
            {dict.forWhom.title}
          </h1>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {dict.forWhom.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ROLES.map((role) => (
            <GlassCard key={role.id} hover className="p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                {role.label[lang]}
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {role.description[lang]}
              </p>
            </GlassCard>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/role">
            <PillButton variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
              {dict.hero.seeDemoCta}
            </PillButton>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
