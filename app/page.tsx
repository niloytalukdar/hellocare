'use client';

import React, { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Droplets,
  FileSearch2,
  HeartHandshake,
  Hospital,
  Languages,
  LayoutGrid,
  LockKeyhole,
  MessageSquareWarning,
  PhoneCall,
  PhoneOff,
  Quote,
  Radio,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Tags,
  Users,
  X,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { MOCK_MATCH_CANDIDATES } from '@/lib/matching-mock';
import { MOCK_REQUESTS } from '@/lib/mock-data';
import { ROLES, type RoleIconName } from '@/lib/roles';
import { parseBloodRequest } from '@/lib/simulated-parser';
import {
  createContactSchema,
  translateValidationMessage,
  type ContactFormValues,
} from '@/lib/validation';
import { Footer } from '@/components/layout/Footer';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { IntroSplash } from '@/components/shared/IntroSplash';
import { HeroSideIllustration } from '@/components/illustrations/HeroSideIllustration';
import { HeroStaticFallback } from '@/components/illustrations/HeroStaticFallback';
import { DisclaimerNote } from '@/components/shared/DisclaimerNote';
import { DonorCard } from '@/components/shared/DonorCard';
import { GlassCard } from '@/components/shared/GlassCard';
import { PillButton } from '@/components/shared/PillButton';
import { RequestCard } from '@/components/shared/RequestCard';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { StatusPill } from '@/components/shared/StatusPill';

const Hero3DCanvas = dynamic(
  () => import('@/components/marketing/Hero3DCanvas'),
  {
    ssr: false,
    loading: () => <HeroStaticFallback />,
  },
);

const ROLE_ICON_MAP: Record<RoleIconName, typeof HeartHandshake> = {
  HeartPulse: HeartHandshake,
  Droplets,
  Stethoscope,
  Hospital,
  HandHeart: Users,
  ShieldCheck,
};

const PROBLEM_ICONS = [MessageSquareWarning, PhoneOff, Radio] as const;

const FEATURE_ICONS = [
  Languages,
  FileSearch2,
  Tags,
  ShieldCheck,
  LockKeyhole,
  LayoutGrid,
] as const;

function FadeUpSection({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={cn('mx-auto w-full max-w-[1400px] scroll-mt-24 px-4 sm:px-6', className)}
    >
      {children}
    </motion.section>
  );
}

export default function LandingPage() {
  const dict = useT();
  const { lang } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  // Quick request parser state
  const [quickInput, setQuickInput] = useState('');
  const [parsedResult, setParsedResult] = useState(() => parseBloodRequest(''));
  const [hasParsed, setHasParsed] = useState(false);

  // Interactive preview browser tabs
  const [previewTab, setPreviewTab] = useState<'requests' | 'matching' | 'fallback'>('requests');

  // Interactive How It Works active card highlight
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  // FAQ accordion state
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Contact form + simulated toast state
  const [submittedNote, setSubmittedNote] = useState<ContactFormValues | null>(null);
  const [toastOpen, setToastOpen] = useState(false);

  const contactSchema = useMemo(() => createContactSchema(lang), [lang]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      topic: 'feedback',
      message: '',
    },
  });

  const handleQuickParse = () => {
    setParsedResult(parseBloodRequest(quickInput));
    setHasParsed(true);
  };

  const handleLoadSample = () => {
    const sample = dict.hero.quickParserSampleText;
    setQuickInput(sample);
    setParsedResult(parseBloodRequest(sample));
    setHasParsed(true);
  };

  const handleResetQuickParser = () => {
    setQuickInput('');
    setParsedResult(parseBloodRequest(''));
    setHasParsed(false);
  };

  const onContactSubmit = (values: ContactFormValues) => {
    setSubmittedNote(values);
    setToastOpen(true);
  };

  const fivePrimaryRoles = ROLES.slice(0, 5);
  const threeProblemCards = dict.problem.cards.slice(0, 3);

  return (
    <>
      <IntroSplash />
      {/* (1) Navbar */}
      <GlassNavbar />

      <main className="flex-1 space-y-20 pb-8 pt-6 sm:space-y-24 sm:pt-10">
        {/* (2) Hero + Overlapping Quick Request Card */}
        <section className="mx-auto w-full max-w-[1400px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="space-y-6 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="glass-pill inline-flex items-center gap-1.5 border border-[#15AFA8]/35 bg-[#15AFA8]/12 px-3 py-1 text-xs font-semibold text-[#0E5955] dark:bg-[#15AFA8]/20 dark:text-[#7CE8E2]">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{dict.hero.badge}</span>
                </span>
              </div>

              <div className="space-y-3">
                <p className="inline-block rounded-2xl bg-[#1D6FD8]/10 px-3.5 py-1.5 text-lg font-bold text-[#1D6FD8] sm:text-xl dark:bg-[#1D6FD8]/25 dark:text-[#7DD3FC]">
                  {lang === 'bn' ? dict.hero.banglaHeadline : 'Here for you in every emergency.'}
                </p>
                <h1 className="text-3xl font-extrabold tracking-tight text-[#0E2A5C] sm:text-5xl sm:leading-[1.12] dark:text-[#EAF2FF]">
                  {dict.hero.headline}
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
                  {dict.hero.subheadline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/role"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1D6FD8] px-7 py-3 text-base font-semibold text-white shadow-[0_8px_24px_rgba(29,111,216,0.32)] transition-colors hover:bg-[#175BB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]"
                >
                  <span>{dict.hero.getStartedCta}</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  href="#dashboard-preview"
                  className="glass-pill inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#1D6FD8]/35 bg-white/70 px-6 py-3 text-base font-semibold text-[#0E2A5C] transition-colors hover:bg-[#1D6FD8]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:border-white/20 dark:bg-white/10 dark:text-[#EAF2FF] dark:hover:bg-white/15"
                >
                  <span>{dict.hero.seeDemoCta}</span>
                </Link>
              </div>

              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {dict.hero.trustLine}
              </p>
            </motion.div>

            {/* Right: 3D Glass Hero Visual with guarded static SVG fallback */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.08 }}
              className="lg:col-span-5"
            >
              <GlassCard
                sheen
                className="relative flex min-h-[300px] items-center justify-center p-4 sm:min-h-[360px]"
              >
                <Hero3DCanvas className="h-[300px] w-full sm:h-[340px]" />
              </GlassCard>
            </motion.div>
          </div>

          {/* Quick Request Card */}
          <div className="relative z-20 mx-auto mt-10">
            <GlassCard sheen className="p-5 sm:p-7">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-xl space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <SimulatedBadge variant="demo" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#15AFA8] dark:text-[#7CE8E2]">
                      {dict.hero.quickParserEyebrow}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-[#0E2A5C] sm:text-xl dark:text-[#EAF2FF]">
                    {dict.hero.quickParserTitle}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                    {dict.hero.quickParserSubtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <PillButton
                    variant="outline"
                    size="sm"
                    onClick={handleLoadSample}
                  >
                    {dict.hero.quickParserSampleBtn}
                  </PillButton>
                  <Link
                    href="/role"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#0E2A5C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D6FD8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:bg-[#1D6FD8] dark:hover:bg-[#175BB5]"
                  >
                    <span>{dict.hero.quickParserContinueCta}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-6">
                  <label htmlFor="hero-quick-parser" className="sr-only">
                    {dict.hero.quickParserTitle}
                  </label>
                  <textarea
                    id="hero-quick-parser"
                    rows={3}
                    value={quickInput}
                    onChange={(e) => setQuickInput(e.target.value)}
                    placeholder={dict.hero.quickParserPlaceholder}
                    className="glass-input w-full resize-none px-4 py-3 text-sm sm:text-base"
                  />
                  <div className="flex flex-wrap items-center gap-2.5">
                    <PillButton
                      variant="primary"
                      size="sm"
                      onClick={handleQuickParse}
                      leftIcon={<FileSearch2 className="h-4 w-4" aria-hidden="true" />}
                    >
                      {dict.hero.quickParserButton}
                    </PillButton>
                    {(quickInput || hasParsed) && (
                      <PillButton
                        variant="ghost"
                        size="sm"
                        onClick={handleResetQuickParser}
                        leftIcon={<RotateCcw className="h-4 w-4" aria-hidden="true" />}
                      >
                        {dict.hero.quickParserReset}
                      </PillButton>
                    )}
                  </div>
                </div>

                <div className="rounded-[20px] border border-white/60 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/5">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wide text-[#0E2A5C] dark:text-[#EAF2FF]">
                    {dict.hero.quickParserResultTitle}
                  </p>
                  <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                    <div className="rounded-xl bg-white/75 p-2.5 dark:bg-white/5">
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {dict.hero.parserFields.bloodGroup}
                      </dt>
                      <dd className="mt-0.5 font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                        {hasParsed && parsedResult.bloodGroup
                          ? parsedResult.bloodGroup
                          : dict.hero.quickParserUndetected}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white/75 p-2.5 dark:bg-white/5">
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {dict.hero.parserFields.units}
                      </dt>
                      <dd className="mt-0.5 font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                        {hasParsed && parsedResult.units !== null
                          ? `${parsedResult.units} ${dict.common.labels.bags}`
                          : dict.hero.quickParserUndetected}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white/75 p-2.5 dark:bg-white/5">
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {dict.hero.parserFields.urgency}
                      </dt>
                      <dd className="mt-0.5 font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                        {hasParsed && parsedResult.urgency
                          ? dict.common.urgencyLevels[parsedResult.urgency]
                          : dict.hero.quickParserUndetected}
                      </dd>
                    </div>
                    <div className="col-span-2 rounded-xl bg-white/75 p-2.5 dark:bg-white/5">
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {dict.hero.parserFields.hospital}
                      </dt>
                      <dd className="mt-0.5 font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                        {hasParsed && parsedResult.hospital
                          ? parsedResult.hospital
                          : dict.hero.quickParserUndetected}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white/75 p-2.5 dark:bg-white/5">
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {dict.hero.parserFields.requiredDate}
                      </dt>
                      <dd className="mt-0.5 font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                        {hasParsed && parsedResult.requiredDate
                          ? parsedResult.requiredDate
                          : dict.hero.quickParserUndetected}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">
                    {dict.hero.quickParserNote}
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

      </main>

      {/* Contact Demo Toast */}
      <AnimatePresence>
        {toastOpen && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            className="fixed bottom-5 right-4 z-50 max-w-sm sm:right-6"
          >
            <GlassCard className="border-[#15AFA8]/40 bg-white/90 p-4 shadow-xl dark:bg-[#0E1D36]/95">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15AFA8]" aria-hidden="true" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                      {dict.contact.toastTitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => setToastOpen(false)}
                      aria-label={dict.common.buttons.close}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-500 hover:bg-slate-200/60 dark:hover:bg-white/10 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {dict.contact.toastMessage}
                  </p>
                  <SimulatedBadge variant="demo" label={dict.contact.demoBadge} />
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* (14) Footer */}
      <Footer />
    </>
  );
}
