'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useT } from '@/lib/i18n/useT';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/shared/GlassCard';
import { PillButton } from '@/components/shared/PillButton';

export default function FeaturesPage() {
  const dict = useT();

  return (
    <div className="min-h-screen flex flex-col">
      <GlassNavbar />
      <main className="mx-auto w-full max-w-[1400px] flex-1 space-y-12 px-4 pt-28 pb-16 sm:px-6">
        <div className="max-w-3xl space-y-3">
          <h1 className="text-3xl font-extrabold text-[#0E2A5C] sm:text-4xl dark:text-[#EAF2FF]">
            {dict.features.title}
          </h1>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {dict.features.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {dict.features.items.map((card, idx) => (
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

        <div className="flex flex-wrap gap-3">
          <Link href="/register">
            <PillButton variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
              {dict.hero.getStartedCta}
            </PillButton>
          </Link>
          <Link href="/role">
            <PillButton variant="outline">
              {dict.hero.seeDemoCta}
            </PillButton>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
