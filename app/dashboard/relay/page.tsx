'use client';

import { useState } from 'react';
import { Pause, Play, Square, Radio, StepForward } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';

const BATCH_STEPS = [
  { id: 0, en: 'Batch 1', bn: 'ব্যাচ ১' },
  { id: 1, en: 'Batch 2', bn: 'ব্যাচ ২' },
  { id: 2, en: 'Batch 3', bn: 'ব্যাচ ৩' },
  { id: 3, en: 'Fallback', bn: 'বিকল্প ধাপ' },
];

export default function SmartRelayPage() {
  const dict = useT();
  const { lang } = useLanguage();

  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [batchIndex, setBatchIndex] = useState(0);

  const [accepted, setAccepted] = useState(1);
  const [declined, setDeclined] = useState(1);
  const [pending, setPending] = useState(4);
  const potential = 6;

  const progressPct = Math.min(100, Math.round(((accepted + declined) / potential) * 100));

  const [logs, setLogs] = useState<string[]>([
    lang === 'bn' ? 'ব্যাচ ১: ৩ জন সম্ভাব্য দাতার সাথে সিমুলেটেড যোগাযোগ শুরু' : 'Batch 1: Simulated outreach started for 3 candidates',
    lang === 'bn' ? 'দাতা A12 (ডেমো) থেকে সাড়া: সম্মত' : 'Donor A12 (Demo) response: Accepted',
  ]);

  const handleSimulateResponse = (type: 'accept' | 'decline') => {
    if (stopped || pending <= 0) return;
    setPending((p) => Math.max(0, p - 1));
    if (type === 'accept') {
      setAccepted((a) => a + 1);
      setLogs((prev) => [
        lang === 'bn' ? 'সিমুলেটেড সাড়া: একজন দাতা সম্মত হয়েছেন' : 'Simulated response: 1 donor accepted',
        ...prev,
      ]);
    } else {
      setDeclined((d) => d + 1);
      setLogs((prev) => [
        lang === 'bn' ? 'সিমুলেটেড সাড়া: একজন দাতা অপারগতা জানিয়েছেন' : 'Simulated response: 1 donor declined',
        ...prev,
      ]);
    }
  };

  const handleNextBatch = () => {
    if (stopped) return;
    setBatchIndex((i) => Math.min(BATCH_STEPS.length - 1, i + 1));
    setLogs((prev) => [
      lang === 'bn' ? 'পরবর্তী রিলে ব্যাচে অগ্রসর হয়েছে' : 'Advanced to next relay batch',
      ...prev,
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <SimulatedBadge />
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-700 dark:text-sky-300 font-medium">
              {stopped
                ? lang === 'bn' ? 'বন্ধ' : 'Stopped'
                : paused
                  ? lang === 'bn' ? 'বিরতি' : 'Paused'
                  : lang === 'bn' ? 'চলমান' : 'In progress'}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Radio className="w-5 h-5 text-brand-primary" />
            {dict.navbar.relay}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={stopped}
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl glass-panel text-sm font-medium disabled:opacity-50 cursor-pointer"
          >
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            {paused ? (lang === 'bn' ? 'চালু করুন' : 'Resume') : (lang === 'bn' ? 'বিরতি' : 'Pause')}
          </button>
          <button
            type="button"
            disabled={stopped}
            onClick={() => setStopped(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-500/40 text-rose-600 dark:text-rose-400 text-sm font-medium disabled:opacity-50 cursor-pointer"
          >
            <Square className="w-4 h-4" />
            {lang === 'bn' ? 'বন্ধ করুন' : 'Stop'}
          </button>
        </div>
      </div>

      {/* Circular Progress Ring + Counters */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-3">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-32 h-32 -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="42"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-white/30 dark:text-white/10"
              />
              <circle
                cx="50"
                cy="50"
                r="42"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={264}
                strokeDashoffset={264 - (264 * progressPct) / 100}
                className="text-brand-primary transition-all duration-300"
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-2xl font-bold">{progressPct}%</span>
          </div>
          <p className="text-xs text-text-secondary">
            {lang === 'bn' ? 'সিমুলেটেড রিলে অগ্রগতি' : 'Simulated relay progress'}
          </p>
        </div>

        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: lang === 'bn' ? 'সম্ভাব্য' : 'Potential', val: potential },
            { label: lang === 'bn' ? 'সম্মত' : 'Accepted', val: accepted },
            { label: lang === 'bn' ? 'অপারগ' : 'Declined', val: declined },
            { label: lang === 'bn' ? 'অপেক্ষমাণ' : 'Pending', val: pending },
          ].map((c) => (
            <div key={c.label} className="glass-card rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-xs text-text-secondary">{c.label}</span>
              <span className="text-3xl font-bold mt-2">{c.val}</span>
            </div>
          ))}

          {/* Stepper */}
          <div className="col-span-2 sm:col-span-4 glass-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              {BATCH_STEPS.map((step, idx) => (
                <div key={step.id} className="flex items-center gap-2">
                  <span
                    className={cn(
                      'w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center',
                      idx <= batchIndex
                        ? 'bg-brand-primary text-white'
                        : 'glass-panel text-text-secondary',
                    )}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-xs font-medium hidden sm:inline">
                    {lang === 'bn' ? step.bn : step.en}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={() => handleSimulateResponse('accept')}
                disabled={stopped || pending <= 0}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-medium disabled:opacity-50 cursor-pointer"
              >
                {lang === 'bn' ? '+ সম্মত সাড়া' : '+ Simulate Accept'}
              </button>
              <button
                type="button"
                onClick={() => handleSimulateResponse('decline')}
                disabled={stopped || pending <= 0}
                className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-medium disabled:opacity-50 cursor-pointer"
              >
                {lang === 'bn' ? '+ অপারগ সাড়া' : '+ Simulate Decline'}
              </button>
              <button
                type="button"
                onClick={handleNextBatch}
                disabled={stopped || batchIndex >= BATCH_STEPS.length - 1}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg glass-panel text-xs font-medium disabled:opacity-50 cursor-pointer"
              >
                <StepForward className="w-3.5 h-3.5" />
                {lang === 'bn' ? 'পরবর্তী ব্যাচ' : 'Next batch'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Log */}
      <div className="glass-card rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-base">
            {lang === 'bn' ? 'কার্যক্রম লগ' : 'Activity log'}
          </h2>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 font-medium">
            {lang === 'bn' ? 'সিমুলেটেড' : 'Simulated'}
          </span>
        </div>
        <ul className="space-y-2 text-xs text-text-secondary">
          {logs.map((entry, idx) => (
            <li key={idx} className="glass-panel rounded-xl px-3 py-2">
              {entry}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
