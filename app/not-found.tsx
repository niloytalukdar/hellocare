'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Compass, Droplets } from 'lucide-react';
import { useT } from '@/lib/i18n/useT';
import { Footer } from '@/components/layout/Footer';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { DisclaimerNote } from '@/components/shared/DisclaimerNote';
import { GlassCard } from '@/components/shared/GlassCard';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';

export default function NotFoundPage() {
  const dict = useT();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen flex flex-col">
      <GlassNavbar />

      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full max-w-2xl space-y-6"
        >
          <GlassCard sheen className="p-8 text-center sm:p-12">
            <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-[#1D6FD8]/12 text-[#1D6FD8] dark:bg-[#1D6FD8]/25 dark:text-[#7DD3FC]">
              <Droplets className="h-8 w-8" aria-hidden="true" />
            </div>

            <div className="mt-5 flex justify-center">
              <SimulatedBadge variant="demo" label={dict.notFound.badge} />
            </div>

            <p className="mt-4 bg-gradient-to-r from-[#0E2A5C] via-[#1D6FD8] to-[#15AFA8] bg-clip-text text-6xl font-extrabold tracking-tight text-transparent sm:text-7xl dark:from-[#EAF2FF] dark:via-[#7DD3FC] dark:to-[#15AFA8]">
              {dict.notFound.code}
            </p>

            <h1 className="mt-3 text-2xl font-bold text-[#0E2A5C] sm:text-3xl dark:text-[#EAF2FF]">
              {dict.notFound.title}
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {dict.notFound.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1D6FD8] px-7 py-3 text-base font-semibold text-white shadow-[0_6px_20px_rgba(29,111,216,0.3)] transition-colors hover:bg-[#175BB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]"
              >
                <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{dict.notFound.backHomeCta}</span>
              </Link>

              <Link
                href="/how-it-works"
                className="glass-pill inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#1D6FD8]/30 bg-white/75 px-6 py-3 text-base font-semibold text-[#0E2A5C] transition-colors hover:bg-[#1D6FD8]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:border-white/20 dark:bg-white/10 dark:text-[#EAF2FF]"
              >
                <Compass className="h-5 w-5 shrink-0 text-[#15AFA8]" aria-hidden="true" />
                <span>{dict.notFound.howItWorksCta}</span>
              </Link>
            </div>
          </GlassCard>

          <DisclaimerNote variant="compact" />
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
