'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useT } from '@/lib/i18n/useT';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/shared/GlassCard';
import { PillButton } from '@/components/shared/PillButton';

export default function ProblemPage() {
  const dict = useT();

  return (
    <div className="min-h-screen flex flex-col">
      <GlassNavbar />
      <main className="mx-auto w-full max-w-[1400px] flex-1 space-y-12 px-4 pt-28 pb-16 sm:px-6">
        <div className="max-w-3xl space-y-3">
          <h1 className="text-3xl font-extrabold text-[#0E2A5C] sm:text-4xl dark:text-[#EAF2FF]">
            {dict.problem.title}
          </h1>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {dict.problem.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {dict.problem.cards.map((card, idx) => (
            <GlassCard key={idx} hover className="p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                {card.title}
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {card.description}
              </p>
            </GlassCard>
          ))}
        </div>

        <GlassCard className="p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
            {dict.solution.title}
          </h2>
          <p className="text-base text-slate-700 dark:text-slate-300">
            {dict.solution.subtitle}
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 pt-2">
            {dict.solution.pillars.map((pt, idx) => (
              <div key={idx} className="rounded-2xl bg-white/50 dark:bg-slate-900/50 p-4 space-y-1.5">
                <h3 className="font-semibold text-[#0E2A5C] dark:text-[#EAF2FF]">{pt.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{pt.description}</p>
              </div>
            ))}
          </div>
          <div className="pt-2">
            <Link href="/how-it-works">
              <PillButton variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                {dict.navbar.howItWorks}
              </PillButton>
            </Link>
          </div>
        </GlassCard>
      </main>
      <Footer />
    </div>
  );
}
