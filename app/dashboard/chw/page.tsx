'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ClipboardList,
  PlusCircle,
  ShieldAlert,
  CheckSquare,
  Square,
  Calendar,
  MapPin,
  Lock,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { maskPhone } from '@/lib/mask';
import { cn } from '@/lib/cn';

interface ChecklistItem {
  id: string;
  label: string;
  labelBn: string;
  done: boolean;
}

interface ChwCase {
  id: string;
  fictionalName: string;
  ward: string;
  caseType: string;
  caseTypeBn: string;
  followUpDate: string;
  status: 'Active' | 'Follow-up Due' | 'Escalated';
  attendantPhone: string;
  checklist: ChecklistItem[];
}

const INITIAL_CASES: ChwCase[] = [
  {
    id: 'CHW-401',
    fictionalName: 'Rahima Begum (Fictional)',
    ward: 'Ward 14, Mirpur',
    caseType: 'Maternal Anaemia Support',
    caseTypeBn: 'মাতৃ রক্তস্বল্পতা সহায়তা',
    followUpDate: '2026-12-02',
    status: 'Follow-up Due',
    attendantPhone: '01712345678',
    checklist: [
      { id: 'c1', label: 'Verify haemoglobin report', labelBn: 'হিমোগ্লোবিন রিপোর্ট যাচাই', done: true },
      { id: 'c2', label: 'Confirm attendant contact', labelBn: 'অ্যাটেনডেন্টের নম্বর নিশ্চিতকরণ', done: false },
      { id: 'c3', label: 'Coordinate transport if needed', labelBn: 'প্রয়োজনে পরিবহন সমন্বয়', done: false },
    ],
  },
  {
    id: 'CHW-402',
    fictionalName: 'Karim Uddin (Fictional)',
    ward: 'Ward 08, Mohammadpur',
    caseType: 'Thalassaemia Regular Relay',
    caseTypeBn: 'থ্যালাসেমিয়া নিয়মিত রিলে',
    followUpDate: '2026-12-05',
    status: 'Active',
    attendantPhone: '01819876543',
    checklist: [
      { id: 'c4', label: 'Check blood group compatibility note', labelBn: 'রক্তের গ্রুপ সামঞ্জস্য নোট পরীক্ষা', done: true },
      { id: 'c5', label: 'Remind family of clinic slot', labelBn: 'ক্লিনিক স্লট মনে করিয়ে দেওয়া', done: true },
    ],
  },
];

const GLASS_CARD =
  'rounded-2xl border border-white/40 bg-white/75 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/65';

export default function ChwDashboardPage() {
  const t = useT();
  const { language } = useLanguage();
  const isBn = language === 'bn';

  const [cases, setCases] = useState<ChwCase[]>(INITIAL_CASES);
  const [escalateTarget, setEscalateTarget] = useState<ChwCase | null>(null);

  const toggleChecklist = (caseId: string, itemId: string) => {
    setCases((prev) =>
      prev.map((c) =>
        c.id !== caseId
          ? c
          : {
              ...c,
              checklist: c.checklist.map((item) =>
                item.id === itemId ? { ...item, done: !item.done } : item,
              ),
            },
      ),
    );
  };

  const confirmEscalate = () => {
    if (!escalateTarget) return;
    setCases((prev) =>
      prev.map((c) => (c.id === escalateTarget.id ? { ...c, status: 'Escalated' } : c)),
    );
    setEscalateTarget(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={cn(GLASS_CARD, 'flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between')}>
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <ClipboardList className="h-5 w-5 text-sky-600 dark:text-sky-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              {isBn ? 'সিএইচডব্লিউ কেস ড্যাশবোর্ড' : 'CHW Case Dashboard'}
            </h1>
            <SimulatedBadge variant="fictional" />
          </div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            <Lock className="h-3.5 w-3.5 text-amber-600" />
            {isBn
              ? 'আপনি শুধুমাত্র আপনার জন্য নির্ধারিত কেসগুলোই দেখতে পারবেন।'
              : 'You only see cases assigned to you.'}
          </p>
        </div>

        <Link
          href="/dashboard/requests/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
        >
          <PlusCircle className="h-4 w-4" />
          {isBn ? 'সহায়তা অনুরোধ তৈরি করুন' : 'Create assisted request'}
        </Link>
      </div>

      {/* Assigned Cases */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {cases.map((c) => (
          <div key={c.id} className={cn(GLASS_CARD, 'flex flex-col justify-between gap-4')}>
            <div className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      {c.fictionalName}
                    </h2>
                    <SimulatedBadge variant="demo" />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {c.id} · {isBn ? c.caseTypeBn : c.caseType}
                  </p>
                </div>
                <span
                  className={cn(
                    'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                    c.status === 'Escalated'
                      ? 'bg-[#E8F1FF] dark:bg-[#1D6FD8]/20 text-[#0E2A5C] dark:text-rose-300'
                      : c.status === 'Follow-up Due'
                        ? 'bg-amber-500/15 text-amber-800 dark:text-amber-200'
                        : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
                  )}
                >
                  {c.status}
                </span>
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {c.ward}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {isBn ? 'ফলো-আপ:' : 'Follow-up:'} {c.followUpDate}
                </span>
                <span>
                  {isBn ? 'অ্যাটেনডেন্ট:' : 'Attendant:'} {maskPhone(c.attendantPhone)}
                </span>
              </div>

              {/* Follow-up checklist */}
              <div className="space-y-2 rounded-xl bg-slate-100/70 p-3 dark:bg-slate-800/60">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {isBn ? 'ফলো-আপ চেকলিস্ট' : 'Follow-up checklist'}
                </p>
                {c.checklist.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleChecklist(c.id, item.id)}
                    className="flex w-full items-center gap-2 text-left text-xs text-slate-700 dark:text-slate-200"
                  >
                    {item.done ? (
                      <CheckSquare className="h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <Square className="h-4 w-4 shrink-0 text-slate-400" />
                    )}
                    <span className={item.done ? 'line-through opacity-70' : ''}>
                      {isBn ? item.labelBn : item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {t.disclaimer.short}
              </span>
              <button
                type="button"
                disabled={c.status === 'Escalated'}
                onClick={() => setEscalateTarget(c)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#1D6FD8]/25 bg-[#E8F1FF] dark:bg-[#1D6FD8]/20 px-3 py-1.5 text-xs font-semibold text-[#0E2A5C] transition hover:bg-rose-500/20 disabled:opacity-50 dark:text-rose-300"
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                {isBn ? 'অনুমোদিত সংস্থায় পাঠান' : 'Escalate to authorised organisation'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Confirmation Dialog */}
      {escalateTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
        >
          <div className={cn(GLASS_CARD, 'w-full max-w-md space-y-4')}>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {isBn ? 'এস্কেলেশন নিশ্চিত করুন' : 'Confirm Escalation'}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {isBn
                ? `আপনি কি নিশ্চিত যে ${escalateTarget.fictionalName} (${escalateTarget.id}) অনুমোদিত সংস্থার কাছে পাঠাতে চান? (ডেমো অ্যাকশন)`
                : `Escalate ${escalateTarget.fictionalName} (${escalateTarget.id}) to an authorised organisation? (Demo action)`}
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEscalateTarget(null)}
                className="rounded-xl bg-slate-200 px-4 py-2 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200"
              >
                {isBn ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={confirmEscalate}
                className="rounded-xl bg-[#1D6FD8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1860BE]"
              >
                {isBn ? 'নিশ্চিত করুন' : 'Confirm Escalate'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
