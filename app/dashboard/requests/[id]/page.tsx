'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Hospital,
  Phone,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { MOCK_BLOOD_REQUESTS } from '@/lib/mock-data';
import { maskPhone } from '@/lib/mask';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';

const TIMELINE_STEPS = [
  { id: 'created', en: 'Request created', bn: 'অনুরোধ তৈরি হয়েছে', done: true },
  { id: 'checked', en: 'Details checked', bn: 'তথ্য যাচাই করা হয়েছে', done: true },
  { id: 'shortlist', en: 'Shortlist', bn: 'সম্ভাব্য দাতার তালিকা', done: true },
  { id: 'outreach', en: 'Outreach', bn: 'যোগাযোগ শুরু', done: true },
  { id: 'responses', en: 'Responses', bn: 'দাতার সাড়া', done: false },
  { id: 'followup', en: 'Follow-up', bn: 'ফলো-আপ', done: false },
  { id: 'resolved', en: 'Resolved', bn: 'সমাধান সম্পন্ন', done: false },
];

export default function RequestDetailPage() {
  const dict = useT();
  const { lang } = useLanguage();
  const params = useParams<{ id: string }>();
  const requestId = params?.id ?? 'HC-2026-0001';

  const found =
    MOCK_BLOOD_REQUESTS.find((r) => r.id === requestId) ?? MOCK_BLOOD_REQUESTS[0];

  const [cancelled, setCancelled] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/dashboard/requests"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'bn' ? 'সব অনুরোধ' : 'All requests'}
        </Link>
        <SimulatedBadge />
      </div>

      {/* Header */}
      <div className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="font-mono text-sm font-bold px-3 py-1 rounded-lg bg-white/60 dark:bg-white/10">
              {requestId}
            </span>
            <span className="text-xl font-bold text-rose-600 dark:text-rose-400">
              {found.bloodGroup}
            </span>
            <span className="text-sm text-text-secondary">
              • {found.units} {lang === 'bn' ? 'ব্যাগ' : found.units === 1 ? 'unit' : 'units'}
            </span>
          </div>
          <h1 className="text-lg font-semibold flex items-center gap-2">
            <Hospital className="w-4 h-4 text-brand-primary" />
            {lang === 'bn' ? found.hospitalBn : found.hospital}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={cn(
              'text-xs font-semibold px-3 py-1.5 rounded-full border',
              cancelled
                ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30'
                : 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
            )}
          >
            {cancelled
              ? lang === 'bn'
                ? 'বাতিল'
                : 'Cancelled'
              : found.status}
          </span>
        </div>
      </div>

      {/* Grid: Timeline + Quick Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vertical Timeline */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 space-y-5">
          <h2 className="font-semibold text-base">
            {lang === 'bn' ? 'সমন্বয় টাইমলাইন' : 'Coordination timeline'}
          </h2>
          <div className="space-y-4">
            {TIMELINE_STEPS.map((step, idx) => (
              <div key={step.id} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      'w-7 h-7 rounded-full flex items-center justify-center shrink-0',
                      step.done
                        ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                        : 'bg-white/50 dark:bg-white/10 text-text-secondary',
                    )}
                  >
                    {step.done ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Clock className="w-4 h-4" />
                    )}
                  </div>
                  {idx < TIMELINE_STEPS.length - 1 && (
                    <div className="w-0.5 h-6 bg-white/30 dark:bg-white/10 my-1" />
                  )}
                </div>
                <div className="pt-1">
                  <p className={cn('text-sm font-medium', !step.done && 'text-text-secondary')}>
                    {lang === 'bn' ? step.bn : step.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Info & Cancel */}
        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-5 space-y-3">
            <h2 className="font-semibold text-base">
              {lang === 'bn' ? 'সংক্ষিপ্ত তথ্য' : 'Quick info'}
            </h2>
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-text-secondary">{lang === 'bn' ? 'জেলা' : 'District'}</span>
                <span className="font-medium">{lang === 'bn' ? found.districtBn : found.district}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">{lang === 'bn' ? 'প্রয়োজনের তারিখ' : 'Required date'}</span>
                <span className="font-medium">{found.requiredDate}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">{lang === 'bn' ? 'যোগাযোগ' : 'Contact'}</span>
                <span className="font-mono text-xs flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" />
                  {maskPhone(found.maskedPhone)}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-white/20 dark:border-white/10 text-xs text-text-secondary flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
              <span>
                {lang === 'bn'
                  ? 'সর্বশেষ আপডেট: ৫ মিনিট আগে (ডেমো/পুরনো তথ্য হতে পারে)'
                  : 'Last updated: 5 mins ago (demo data may be stale)'}
              </span>
            </div>

            {!cancelled && (
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-rose-500/40 text-rose-600 dark:text-rose-400 text-sm font-medium hover:bg-rose-500/10 transition cursor-pointer"
              >
                <XCircle className="w-4 h-4" />
                {lang === 'bn' ? 'অনুরোধ বাতিল করুন' : 'Cancel request'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Confirm Cancel Dialog */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="glass-card rounded-2xl p-6 max-w-sm w-full space-y-4">
            <h3 className="text-lg font-semibold">
              {lang === 'bn' ? 'অনুরোধ বাতিল করবেন?' : 'Cancel this request?'}
            </h3>
            <p className="text-sm text-text-secondary">
              {lang === 'bn'
                ? 'এটি কেবল একটি ডেমো অ্যাকশন এবং কোনো বাস্তব রেকর্ড পরিবর্তন করে না।'
                : 'This is a demo action and does not modify any real records.'}
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="px-4 py-2 rounded-xl glass-panel text-sm font-medium cursor-pointer"
              >
                {lang === 'bn' ? 'ফিরে যান' : 'Keep'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCancelled(true);
                  setConfirmOpen(false);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-medium cursor-pointer"
              >
                {lang === 'bn' ? 'হ্যাঁ, বাতিল করুন' : 'Yes, cancel'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
