'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  FlaskConical,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { useT } from '@/lib/i18n/useT';
import { Footer } from '@/components/layout/Footer';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { DisclaimerNote } from '@/components/shared/DisclaimerNote';
import { GlassCard } from '@/components/shared/GlassCard';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';

function AboutSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={cn('mx-auto w-full max-w-[1400px] px-4 sm:px-6', className)}
    >
      {children}
    </motion.section>
  );
}

export default function AboutPage() {
  const dict = useT();

  const statusColumns = [
    {
      key: 'implemented',
      data: dict.about.columns.implemented,
      icon: CheckCircle2,
      iconBg:
        'bg-[#15AFA8]/15 text-[#0E5955] border-[#15AFA8]/30 dark:bg-[#15AFA8]/20 dark:text-[#7CE8E2]',
      badgeClass:
        'bg-[#15AFA8]/15 text-[#0E5955] border-[#15AFA8]/35 dark:bg-[#15AFA8]/20 dark:text-[#7CE8E2]',
      isSimulated: false,
    },
    {
      key: 'simulated',
      data: dict.about.columns.simulated,
      icon: FlaskConical,
      iconBg:
        'bg-[#1D6FD8]/15 text-[#1D6FD8] border-[#1D6FD8]/30 dark:bg-[#1D6FD8]/25 dark:text-[#7DD3FC]',
      badgeClass:
        'bg-amber-500/15 text-amber-900 border-amber-500/35 dark:bg-amber-400/15 dark:text-amber-200',
      isSimulated: true,
    },
    {
      key: 'planned',
      data: dict.about.columns.planned,
      icon: Compass,
      iconBg:
        'bg-[#0E2A5C]/10 text-[#0E2A5C] border-[#0E2A5C]/20 dark:bg-white/10 dark:text-[#EAF2FF]',
      badgeClass:
        'bg-[#0E2A5C]/10 text-[#0E2A5C] border-[#0E2A5C]/25 dark:bg-white/10 dark:text-[#EAF2FF] dark:border-white/20',
      isSimulated: false,
    },
  ] as const;

  return (
    <div className="min-h-screen flex flex-col">
      <GlassNavbar />

      <main className="flex-1 space-y-12 py-8 sm:py-12">
        {/* Hero & Mission */}
        <AboutSection>
          <GlassCard sheen className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full border border-[#1D6FD8]/25 bg-[#1D6FD8]/10 px-3 py-1 text-xs font-semibold text-[#0E2A5C] dark:bg-[#1D6FD8]/20 dark:text-[#EAF2FF]">
                <HeartHandshake className="h-3.5 w-3.5 text-[#1D6FD8] dark:text-[#7DD3FC]" aria-hidden="true" />
                {dict.about.eyebrow}
              </span>
              <SimulatedBadge variant="demo" />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="space-y-4 lg:col-span-7">
                <h1 className="text-3xl font-extrabold tracking-tight text-[#0E2A5C] sm:text-4xl dark:text-[#EAF2FF]">
                  {dict.about.title}
                </h1>
                <p className="text-base sm:text-lg font-medium text-[#1D6FD8] dark:text-[#7DD3FC]">
                  {dict.about.subtitle}
                </p>

                <div className="pt-2 space-y-2">
                  <h2 className="text-xl font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                    {dict.about.missionTitle}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
                    {dict.about.missionBody}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/how-it-works"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1D6FD8] px-6 py-2.5 text-sm sm:text-base font-semibold text-white shadow-[0_6px_20px_rgba(29,111,216,0.28)] transition-colors hover:bg-[#175BB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]"
                  >
                    <span>{dict.navbar.howItWorks}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>

                  <Link
                    href="/role"
                    className="glass-pill inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#1D6FD8]/30 bg-white/75 px-5 py-2.5 text-sm sm:text-base font-semibold text-[#0E2A5C] transition-colors hover:bg-[#1D6FD8]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:border-white/20 dark:bg-white/10 dark:text-[#EAF2FF]"
                  >
                    <span>{dict.dashboard.common.switchRole}</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="glass rounded-[20px] border border-white/75 bg-white/70 p-5 sm:p-6 dark:border-white/15 dark:bg-white/5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-5 w-5 text-[#15AFA8]" aria-hidden="true" />
                      <h2 className="text-base font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                        {dict.about.statusTitle}
                      </h2>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {dict.about.statusBody}
                  </p>
                  <div className="mt-4">
                    <SimulatedBadge variant="simulated" />
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </AboutSection>

        {/* Three Glass Columns: Implemented / Simulated / Planned */}
        <AboutSection className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-[#0E2A5C] sm:text-3xl dark:text-[#EAF2FF]">
              {dict.about.transparencyTitle}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {dict.about.transparencySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {statusColumns.map((col) => {
              const Icon = col.icon;
              return (
                <GlassCard key={col.key} hover className="flex flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border',
                        col.iconBg,
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    {col.isSimulated ? (
                      <SimulatedBadge variant="demo" label={col.data.badge} />
                    ) : (
                      <span
                        className={cn(
                          'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold',
                          col.badgeClass,
                        )}
                      >
                        {col.data.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                    {col.data.title}
                  </h3>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {col.data.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D6FD8] dark:bg-[#7DD3FC]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              );
            })}
          </div>
        </AboutSection>

        {/* Future Plans as Chips */}
        <AboutSection>
          <GlassCard className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-[#1D6FD8] dark:text-[#7DD3FC]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#0E2A5C] sm:text-2xl dark:text-[#EAF2FF]">
                {dict.about.futurePlansTitle}
              </h2>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {dict.about.futurePlanChips.map((chip) => (
                <span
                  key={chip}
                  className="glass-pill inline-flex min-h-[40px] items-center rounded-full border border-[#1D6FD8]/25 bg-white/75 px-4 py-2 text-sm font-medium text-[#0E2A5C] dark:border-white/15 dark:bg-white/10 dark:text-[#EAF2FF]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </GlassCard>
        </AboutSection>

        {/* Core Design Principles */}
        <AboutSection className="space-y-6">
          <h2 className="text-2xl font-bold text-[#0E2A5C] sm:text-3xl dark:text-[#EAF2FF]">
            {dict.about.principlesTitle}
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {dict.about.principles.map((principle, idx) => (
              <GlassCard key={principle.title} hover className="p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1D6FD8]/12 text-xs font-bold text-[#1D6FD8] dark:bg-[#1D6FD8]/25 dark:text-[#7DD3FC]">
                  {idx + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {principle.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </AboutSection>

        {/* Team Placeholder Section */}
        <AboutSection className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <Users className="h-5 w-5 text-[#15AFA8]" aria-hidden="true" />
              <h2 className="text-2xl font-bold text-[#0E2A5C] sm:text-3xl dark:text-[#EAF2FF]">
                {dict.about.teamTitle}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {dict.about.teamSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {dict.about.teamMembers.map((member) => (
              <GlassCard key={member.name} hover className="flex flex-col justify-between p-6">
                <div className="space-y-3">
                  <SimulatedBadge variant="sample" label={dict.about.teamPlaceholderBadge} />
                  <h3 className="text-lg font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                    {member.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#1D6FD8] dark:text-[#7DD3FC]">
                    {member.role}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {member.bio}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        </AboutSection>

        {/* Disclaimer */}
        <AboutSection>
          <DisclaimerNote variant="full" />
        </AboutSection>
      </main>

      <Footer />
    </div>
  );
}
