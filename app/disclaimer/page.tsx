'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, PhoneCall, ShieldAlert } from 'lucide-react';
import { useT } from '@/lib/i18n/useT';
import { Footer } from '@/components/layout/Footer';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { DisclaimerNote } from '@/components/shared/DisclaimerNote';
import { GlassCard } from '@/components/shared/GlassCard';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';

export default function DisclaimerPage() {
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
          {/* Header */}
          <GlassCard sheen className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/12 px-3 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-200">
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                {dict.disclaimerPage.eyebrow}
              </span>
              <SimulatedBadge variant="demo" label={dict.disclaimerPage.draftBadge} />
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E2A5C] sm:text-4xl dark:text-[#EAF2FF]">
              {dict.disclaimerPage.title}
            </h1>
            <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {dict.disclaimerPage.subtitle}
            </p>
          </GlassCard>

          {/* Primary Clinical Boundary Banner */}
          <DisclaimerNote variant="full" />

          {/* Scope & Boundaries Grid */}
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
              {dict.disclaimerPage.scopeTitle}
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {dict.disclaimerPage.scopeItems.map((item, idx) => (
                <GlassCard key={item.title} hover className="p-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1D6FD8]/12 text-xs font-bold text-[#1D6FD8] dark:bg-[#1D6FD8]/25 dark:text-[#7DD3FC]">
                    {idx + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
                    {item.description}
                  </p>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Emergency Highlight Box */}
          <GlassCard className="border-[#1D6FD8]/25 bg-rose-50/75 p-6 sm:p-8 dark:border-rose-400/30 dark:bg-rose-950/30">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-[#0E2A5C] dark:text-rose-100">
                  {dict.disclaimerPage.emergencyTitle}
                </h2>
                <p className="inline-flex items-center gap-2 text-lg font-extrabold text-[#0E2A5C] dark:text-rose-200">
                  <PhoneCall className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{dict.disclaimer.emergencyLine}</span>
                </p>
                <p className="text-sm text-[#0E2A5C]/85 dark:text-rose-200/85">
                  {dict.disclaimer.emergencyVerify}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#0E2A5C] dark:text-slate-200">
                  {dict.disclaimer.selfDeclaredNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1D6FD8] px-6 py-2.5 text-sm sm:text-base font-semibold text-white shadow-[0_6px_20px_rgba(29,111,216,0.28)] transition-colors hover:bg-[#175BB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]"
                >
                  <span>{dict.disclaimerPage.backHomeCta}</span>
                </Link>
                <Link
                  href="/how-it-works"
                  className="glass-pill inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#1D6FD8]/30 bg-white/80 px-5 py-2.5 text-sm sm:text-base font-semibold text-[#0E2A5C] transition-colors hover:bg-[#1D6FD8]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:border-white/20 dark:bg-white/10 dark:text-[#EAF2FF]"
                >
                  <span>{dict.disclaimerPage.viewHowItWorksCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/privacy"
                  className="glass-pill inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#1D6FD8]/30 bg-white/80 px-5 py-2.5 text-sm sm:text-base font-semibold text-[#0E2A5C] transition-colors hover:bg-[#1D6FD8]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:border-white/20 dark:bg-white/10 dark:text-[#EAF2FF]"
                >
                  {dict.navbar.privacy}
                </Link>
              </div>
            </div>
          </GlassCard>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
