'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, LockKeyhole, ShieldCheck } from 'lucide-react';
import { useT } from '@/lib/i18n/useT';
import { Footer } from '@/components/layout/Footer';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { DisclaimerNote } from '@/components/shared/DisclaimerNote';
import { GlassCard } from '@/components/shared/GlassCard';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';

export default function PrivacyPage() {
  const dict = useT();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen flex flex-col">
      <GlassNavbar />

      <main className="flex-1 space-y-10 py-8 sm:py-12">
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mx-auto w-full max-w-[1200px] space-y-8 px-4 sm:px-6"
        >
          {/* Header Card */}
          <GlassCard sheen className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full border border-[#1D6FD8]/25 bg-[#1D6FD8]/10 px-3 py-1 text-xs font-semibold text-[#0E2A5C] dark:bg-[#1D6FD8]/20 dark:text-[#EAF2FF]">
                <LockKeyhole className="h-3.5 w-3.5 text-[#1D6FD8] dark:text-[#7DD3FC]" aria-hidden="true" />
                {dict.privacy.eyebrow}
              </span>
              <SimulatedBadge variant="demo" label={dict.privacy.draftBadge} />
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E2A5C] sm:text-4xl dark:text-[#EAF2FF]">
              {dict.privacy.title}
            </h1>
            <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {dict.privacy.subtitle}
            </p>
            <p className="mt-3 text-xs sm:text-sm font-semibold text-[#15AFA8]">
              {dict.privacy.lastUpdated}
            </p>
          </GlassCard>

          {/* Commitments Summary */}
          <GlassCard className="p-6 sm:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-[#15AFA8]" aria-hidden="true" />
                  <h2 className="text-xl font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                    {dict.privacy.summaryTitle}
                  </h2>
                </div>
                <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-200">
                  {dict.privacy.summaryPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#15AFA8]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="shrink-0">
                <Link
                  href="/dashboard/settings"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1D6FD8] px-6 py-2.5 text-sm sm:text-base font-semibold text-white shadow-[0_6px_20px_rgba(29,111,216,0.28)] transition-colors hover:bg-[#175BB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]"
                >
                  <span>{dict.privacy.manageSettingsCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </GlassCard>

          {/* Draft Policy Sections */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {dict.privacy.sections.map((section) => (
              <GlassCard key={section.title} hover className="p-6">
                <h2 className="text-lg font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                  {section.title}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
                  {section.body}
                </p>
              </GlassCard>
            ))}
          </div>

          <DisclaimerNote variant="full" />
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
