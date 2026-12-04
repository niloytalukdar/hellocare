'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  LockKeyhole,
  Radio,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { MOCK_TIMELINE_EVENTS } from '@/lib/mock-data';
import { Footer } from '@/components/layout/Footer';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { DisclaimerNote } from '@/components/shared/DisclaimerNote';
import { GlassCard } from '@/components/shared/GlassCard';
import { PillButton } from '@/components/shared/PillButton';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { StepperBar } from '@/components/shared/StepperBar';
import { TimelineStep } from '@/components/shared/TimelineStep';

function HowSection({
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

export default function HowItWorksPage() {
  const dict = useT();
  const { lang } = useLanguage();
  const [activeStage, setActiveStage] = useState<number>(1);

  const stageCount = dict.howItWorksPage.stages.length;
  const currentStage = dict.howItWorksPage.stages[activeStage - 1] ?? dict.howItWorksPage.stages[0];

  const relayIcons = [LockKeyhole, Clock, Radio] as const;

  return (
    <div className="min-h-screen flex flex-col">
      <GlassNavbar />

      <main className="flex-1 space-y-12 py-8 sm:py-12">
        {/* Page Header */}
        <HowSection>
          <GlassCard sheen className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full border border-[#1D6FD8]/25 bg-[#1D6FD8]/10 px-3 py-1 text-xs font-semibold text-[#0E2A5C] dark:bg-[#1D6FD8]/20 dark:text-[#EAF2FF]">
                <Radio className="h-3.5 w-3.5 text-[#1D6FD8] dark:text-[#7DD3FC]" aria-hidden="true" />
                {dict.howItWorksPage.eyebrow}
              </span>
              <SimulatedBadge variant="simulated" />
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0E2A5C] sm:text-4xl dark:text-[#EAF2FF]">
              {dict.howItWorksPage.title}
            </h1>
            <p className="mt-3 max-w-3xl text-base sm:text-lg font-medium text-[#1D6FD8] dark:text-[#7DD3FC]">
              {dict.howItWorksPage.subtitle}
            </p>
            <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {dict.howItWorksPage.intro}
            </p>
          </GlassCard>
        </HowSection>

        {/* Interactive Visual Stepper */}
        <HowSection className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-[#0E2A5C] sm:text-3xl dark:text-[#EAF2FF]">
              {dict.howItWorksPage.stepperTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {dict.howItWorksPage.stepperSubtitle}
            </p>
          </div>

          <GlassCard className="p-6 sm:p-8 space-y-8">
            <StepperBar
              steps={dict.howItWorksPage.journeySteps}
              currentStep={activeStage}
              zeroBased={false}
              onStepClick={setActiveStage}
            />

            {currentStage && (
              <div className="glass rounded-[20px] border border-[#1D6FD8]/25 bg-white/75 p-5 sm:p-6 dark:border-white/15 dark:bg-white/5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full bg-[#1D6FD8] px-3 py-1 text-xs font-bold text-white">
                    {currentStage.step}
                  </span>

                  <div className="flex items-center gap-2">
                    <PillButton
                      variant="outline"
                      size="sm"
                      disabled={activeStage <= 1}
                      leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
                      onClick={() => setActiveStage((s) => Math.max(1, s - 1))}
                    >
                      {dict.common.buttons.back}
                    </PillButton>
                    <PillButton
                      variant="primary"
                      size="sm"
                      disabled={activeStage >= stageCount}
                      rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                      onClick={() => setActiveStage((s) => Math.min(stageCount, s + 1))}
                    >
                      {dict.common.buttons.next}
                    </PillButton>
                  </div>
                </div>

                <h3 className="mt-4 text-xl font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                  {currentStage.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
                  {currentStage.summary}
                </p>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {currentStage.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#15AFA8]"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </GlassCard>
        </HowSection>

        {/* All Four Stage Cards */}
        <HowSection>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {dict.howItWorksPage.stages.map((stage, idx) => {
              const stageNumber = idx + 1;
              const isSelected = stageNumber === activeStage;
              return (
                <GlassCard
                  key={stage.step}
                  hover
                  className={cn(
                    'flex flex-col justify-between p-6 transition-all',
                    isSelected &&
                      'ring-2 ring-[#1D6FD8] border-[#1D6FD8]/45 dark:ring-[#7DD3FC]',
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          'inline-flex items-center rounded-full px-3 py-1 text-xs font-bold',
                          isSelected
                            ? 'bg-[#1D6FD8] text-white'
                            : 'bg-[#1D6FD8]/12 text-[#0E2A5C] dark:bg-[#1D6FD8]/25 dark:text-[#EAF2FF]',
                        )}
                      >
                        {stage.step}
                      </span>

                      <button
                        type="button"
                        onClick={() => setActiveStage(stageNumber)}
                        className="inline-flex min-h-[36px] items-center rounded-full px-3 py-1 text-xs font-semibold text-[#1D6FD8] transition-colors hover:bg-[#1D6FD8]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:text-[#7DD3FC] cursor-pointer"
                      >
                        {dict.common.buttons.viewDetails}
                      </button>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {stage.summary}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-200/70 pt-4 text-xs sm:text-sm text-slate-700 dark:border-white/10 dark:text-slate-200">
                    {stage.details.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15AFA8]"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              );
            })}
          </div>
        </HowSection>

        {/* Smart Relay Explanation */}
        <HowSection>
          <GlassCard sheen className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full border border-[#15AFA8]/30 bg-[#15AFA8]/12 px-3 py-1 text-xs font-semibold text-[#0E5955] dark:bg-[#15AFA8]/20 dark:text-[#7CE8E2]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {dict.howItWorksPage.smartRelay.eyebrow}
              </span>
              <SimulatedBadge variant="simulated" label={dict.howItWorksPage.smartRelay.badge} />
            </div>

            <h2 className="mt-4 text-2xl font-bold text-[#0E2A5C] sm:text-3xl dark:text-[#EAF2FF]">
              {dict.howItWorksPage.smartRelay.title}
            </h2>
            <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {dict.howItWorksPage.smartRelay.description}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {dict.howItWorksPage.smartRelay.highlights.map((highlight, idx) => {
                const Icon = relayIcons[idx] ?? ShieldCheck;
                return (
                  <div
                    key={highlight.title}
                    className="glass rounded-[20px] border border-white/75 bg-white/70 p-5 dark:border-white/15 dark:bg-white/5"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1D6FD8]/12 text-[#1D6FD8] dark:bg-[#1D6FD8]/25 dark:text-[#7DD3FC]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 text-base font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                      {highlight.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {highlight.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </HowSection>

        {/* Simulated Visual Timeline Preview */}
        <HowSection>
          <GlassCard className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-[#0E2A5C] sm:text-2xl dark:text-[#EAF2FF]">
                {dict.howItWorksPage.timelinePreviewTitle}
              </h2>
              <SimulatedBadge variant="simulated" />
            </div>

            <div className="mt-6">
              {MOCK_TIMELINE_EVENTS.map((ev, idx) => {
                const isLast = idx === MOCK_TIMELINE_EVENTS.length - 1;
                const status = ev.completed
                  ? 'completed'
                  : idx === MOCK_TIMELINE_EVENTS.findIndex((item) => !item.completed)
                    ? 'current'
                    : 'pending';

                return (
                  <TimelineStep
                    key={ev.id}
                    title={lang === 'bn' ? ev.stepTitleBn : ev.stepTitle}
                    actor={lang === 'bn' ? ev.actorBn : ev.actor}
                    description={lang === 'bn' ? ev.noteBn : ev.note}
                    time={ev.timestamp.slice(11, 16)}
                    status={status}
                    isLast={isLast}
                  />
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-5 dark:border-white/10">
              <Link
                href="/role"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1D6FD8] px-6 py-2.5 text-sm sm:text-base font-semibold text-white shadow-[0_6px_20px_rgba(29,111,216,0.28)] transition-colors hover:bg-[#175BB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]"
              >
                <span>{dict.hero.getStartedCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>

              <Link
                href="/disclaimer"
                className="glass-pill inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#1D6FD8]/30 bg-white/75 px-5 py-2.5 text-sm sm:text-base font-semibold text-[#0E2A5C] transition-colors hover:bg-[#1D6FD8]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:border-white/20 dark:bg-white/10 dark:text-[#EAF2FF]"
              >
                <span>{dict.disclaimer.title}</span>
              </Link>
            </div>
          </GlassCard>
        </HowSection>

        {/* Non-negotiable Safety Guardrails & Disclaimer */}
        <HowSection className="space-y-6">
          <GlassCard className="p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="h-5 w-5 text-amber-600 dark:text-amber-300" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#0E2A5C] sm:text-2xl dark:text-[#EAF2FF]">
                {dict.howItWorksPage.safetyRulesTitle}
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-200">
              {dict.howItWorksPage.safetyRules.map((rule) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#15AFA8]" aria-hidden="true" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </GlassCard>

          <DisclaimerNote variant="full" />
        </HowSection>
      </main>

      <Footer />
    </div>
  );
}
