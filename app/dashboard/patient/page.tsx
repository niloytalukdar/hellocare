'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  FilePlus2,
  HelpCircle,
  PhoneCall,
  Search,
  Sparkles,
  Users,
  Clock,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { MOCK_BLOOD_REQUESTS, type RequestStatus } from '@/lib/mock-data';
import { getSession, type Session } from '@/lib/session';
import { maskPhone } from '@/lib/mask';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';

function getTimeGreeting(lang: 'en' | 'bn'): string {
  const hour = new Date().getHours();
  if (hour < 12) {
    return lang === 'bn' ? 'সুপ্রভাত' : 'Good morning';
  }
  if (hour < 17) {
    return lang === 'bn' ? 'শুভ অপরাহ্ন' : 'Good afternoon';
  }
  return lang === 'bn' ? 'শুভ সন্ধ্যা' : 'Good evening';
}

function getStatusPillClass(status: RequestStatus): string {
  switch (status) {
    case 'fulfilled':
      return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
    case 'inRelay':
      return 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30';
    case 'coordinating':
      return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30';
    case 'escalated':
      return 'bg-[#E8F1FF] dark:bg-[#1D6FD8]/20 text-[#0E2A5C] dark:text-rose-300 border-[#1D6FD8]/25';
    default:
      return 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30';
  }
}

function getStatusLabel(status: RequestStatus, lang: 'en' | 'bn'): string {
  const map: Record<RequestStatus, { en: string; bn: string }> = {
    open: { en: 'Open', bn: 'খোলা' },
    coordinating: { en: 'Coordinating', bn: 'সমন্বয় চলছে' },
    inRelay: { en: 'In Relay', bn: 'রিলেতে আছে' },
    fulfilled: { en: 'Fulfilled', bn: 'সম্পন্ন' },
    escalated: { en: 'Escalated', bn: 'জরুরি স্তরে' },
  };
  return map[status][lang];
}

export default function PatientDashboardPage() {
  const dict = useT();
  const { lang } = useLanguage();
  const [session, setSessionState] = useState<Session | null>(null);

  useEffect(() => {
    setSessionState(getSession());
  }, []);

  const displayName = session?.displayName ?? (lang === 'bn' ? 'রহিম (স্বজন ডেমো)' : 'Rahim (Attendant Demo)');
  const greeting = getTimeGreeting(lang);

  const myRequests = MOCK_BLOOD_REQUESTS.slice(0, 4);
  const activeCount = myRequests.filter((r) => r.status !== 'fulfilled').length;

  const stats = [
    {
      label: lang === 'bn' ? 'আমার অনুরোধ' : 'My requests',
      value: myRequests.length,
      icon: Activity,
      color: 'text-blue-600 dark:text-blue-400',
    },
    {
      label: lang === 'bn' ? 'সক্রিয় অনুরোধ' : 'Active requests',
      value: activeCount,
      icon: Clock,
      color: 'text-amber-600 dark:text-amber-400',
    },
    {
      label: lang === 'bn' ? 'দাতার সাড়া' : 'Donor responses',
      value: 3,
      icon: CheckCircle2,
      color: 'text-emerald-600 dark:text-emerald-400',
    },
  ];

  const quickActions = [
    {
      href: '/dashboard/requests/new',
      label: lang === 'bn' ? 'নতুন অনুরোধ' : 'New request',
      desc: lang === 'bn' ? 'সহায়তা ফর্ম বা বাংলা/ইংরেজি টেক্সট দিয়ে শুরু করুন' : 'Start with assistant text or structured form',
      icon: FilePlus2,
    },
    {
      href: '/dashboard/requests',
      label: lang === 'bn' ? 'অনুরোধ ট্র্যাক করুন' : 'Track requests',
      desc: lang === 'bn' ? 'আপনার সব অনুরোধ ও ধাপ দেখুন' : 'View all your requests and timeline steps',
      icon: Search,
    },
    {
      href: '/dashboard/matching',
      label: lang === 'bn' ? 'দাতা খুঁজুন' : 'Find donors',
      desc: lang === 'bn' ? 'কারণ-ট্যাগসহ সম্ভাব্য দাতার তালিকা' : 'Reason-tagged shortlist of potential donors',
      icon: Users,
    },
    {
      href: '/dashboard/fallback',
      label: lang === 'bn' ? 'সহায়তা ও বিকল্প' : 'Help & fallback',
      desc: lang === 'bn' ? 'ব্লাড ব্যাংক, হাসপাতাল ও জরুরি সহায়তা' : 'Blood banks, hospital desk & support options',
      icon: HelpCircle,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <SimulatedBadge />
            <span className="text-xs text-text-secondary">
              {lang === 'bn' ? 'ডেমো মোড' : 'Demo mode'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {greeting}, {lang === 'bn' ? `স্বাগতম, ${displayName}` : `Welcome back, ${displayName}`}
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            {lang === 'bn'
              ? 'রক্তের অনুরোধ তৈরি করুন, সম্ভাব্য দাতা দেখুন এবং রিলে অগ্রগতি পর্যবেক্ষণ করুন।'
              : 'Create blood requests, review reason-tagged matches, and follow relay progress.'}
          </p>
        </div>

        <Link
          href="/dashboard/requests/new"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-primary text-white font-medium text-sm hover:opacity-90 transition shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          {lang === 'bn' ? 'নতুন অনুরোধ তৈরি করুন' : 'New request'}
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-card rounded-2xl p-5 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <SimulatedBadge />
                </div>
                <p className="text-3xl font-bold mt-2">{stat.value}</p>
              </div>
              <div className={cn('w-11 h-11 rounded-xl bg-white/50 dark:bg-white/5 flex items-center justify-center', stat.color)}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Quick Actions + Recent Requests */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Actions */}
          <section className="space-y-3">
            <h2 className="text-lg font-semibold">
              {lang === 'bn' ? 'দ্রুত কার্যক্রম' : 'Quick actions'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.href}
                    href={action.href}
                    className="glass-card rounded-2xl p-4 hover:border-brand-primary/40 transition group flex items-start gap-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">{action.label}</h3>
                      <p className="text-xs text-text-secondary mt-0.5">{action.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Recent Requests */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {lang === 'bn' ? 'সাম্প্রতিক অনুরোধ' : 'Recent requests'}
              </h2>
              <Link
                href="/dashboard/requests"
                className="text-xs font-medium text-brand-primary hover:underline"
              >
                {lang === 'bn' ? 'সব দেখুন' : 'View all'}
              </Link>
            </div>

            <div className="space-y-3">
              {myRequests.map((req) => (
                <Link
                  key={req.id}
                  href={`/dashboard/requests/${req.id}`}
                  className="glass-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-brand-primary/40 transition block"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-md bg-white/60 dark:bg-white/10">
                        {req.id}
                      </span>
                      <span className="font-bold text-sm text-[#1D6FD8] dark:text-rose-400">
                        {req.bloodGroup}
                      </span>
                      <span className="text-xs text-text-secondary">
                        • {req.units} {lang === 'bn' ? 'ব্যাগ' : req.units === 1 ? 'unit' : 'units'}
                      </span>
                    </div>
                    <p className="text-sm font-medium">
                      {lang === 'bn' ? req.hospitalBn : req.hospital}
                    </p>
                    <p className="text-xs text-text-secondary">
                      {lang === 'bn' ? req.districtBn : req.district} • {maskPhone(req.maskedPhone)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <span
                      className={cn(
                        'text-xs font-medium px-2.5 py-1 rounded-full border',
                        getStatusPillClass(req.status),
                      )}
                    >
                      {getStatusLabel(req.status, lang)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Emergency Card */}
        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-5 border-[#1D6FD8]/25 bg-rose-500/5 space-y-4">
            <div className="flex items-center gap-2 text-[#1D6FD8] dark:text-rose-400">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h2 className="font-semibold text-base">
                {lang === 'bn' ? 'জাতীয় জরুরি সেবা: ৯৯৯' : 'National emergency: 999'}
              </h2>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              {lang === 'bn'
                ? 'জীবন-সংশয়ী জরুরি অবস্থায় সরাসরি জাতীয় জরুরি নম্বর ৯৯৯-এ কল করুন অথবা নিকটস্থ হাসপাতালের জরুরি বিভাগে যোগাযোগ করুন।'
                : 'In a life-threatening emergency, call the national emergency number 999 directly or contact the nearest hospital emergency desk.'}
            </p>
            <a
              href="tel:999"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1D6FD8] text-white font-semibold text-sm hover:bg-[#1860BE] transition"
            >
              <PhoneCall className="w-4 h-4" />
              {lang === 'bn' ? '৯৯৯-এ কল করুন' : 'Call 999'}
            </a>
            <p className="text-[11px] text-text-secondary">
              {lang === 'bn'
                ? 'নোট: HelloCare একটি সমন্বয় সহায়ক প্রোটোটাইপ; এটি রক্তের প্রাপ্যতা নিশ্চিত করে না।'
                : 'Note: HelloCare is a coordination prototype and does not guarantee blood availability.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
