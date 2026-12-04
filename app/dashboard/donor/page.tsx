'use client';

import { useState } from 'react';
import {
  HeartHandshake,
  MapPin,
  Clock,
  Droplets,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Calendar,
  Activity,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { cn } from '@/lib/cn';

type AvailabilityState = 'available' | 'unavailable';
type ResponseAction = 'available' | 'unavailable' | 'more_info';

interface DonorRequestItem {
  id: string;
  bloodGroup: string;
  hospital: string;
  hospitalBn: string;
  distanceBand: string;
  distanceBandBn: string;
  urgency: 'Critical' | 'Urgent' | 'Standard';
  urgencyBn: string;
  timeAgo: string;
  timeAgoBn: string;
}

interface ResponseHistoryItem {
  id: string;
  requestId: string;
  bloodGroup: string;
  hospital: string;
  action: ResponseAction;
  timestamp: string;
}

const DEMO_REQUESTS: DonorRequestItem[] = [
  {
    id: 'REQ-2041',
    bloodGroup: 'O+',
    hospital: 'Dhaka Medical College Hospital',
    hospitalBn: 'ঢাকা মেডিকেল কলেজ হাসপাতাল',
    distanceBand: '2–5 km away',
    distanceBandBn: '২–৫ কিমি দূরে',
    urgency: 'Critical',
    urgencyBn: 'জরুরি',
    timeAgo: '18 mins ago',
    timeAgoBn: '১৮ মিনিট আগে',
  },
  {
    id: 'REQ-2038',
    bloodGroup: 'O+',
    hospital: 'Square Hospital, Panthapath',
    hospitalBn: 'স্কয়ার হাসপাতাল, পান্থপথ',
    distanceBand: '5–10 km away',
    distanceBandBn: '৫–১০ কিমি দূরে',
    urgency: 'Urgent',
    urgencyBn: 'তাৎক্ষণিক',
    timeAgo: '1 hour ago',
    timeAgoBn: '১ ঘণ্টা আগে',
  },
  {
    id: 'REQ-2033',
    bloodGroup: 'A+',
    hospital: 'Kurmitola General Hospital',
    hospitalBn: 'কুর্মিটোলা জেনারেল হাসপাতাল',
    distanceBand: '10–15 km away',
    distanceBandBn: '১০–১৫ কিমি দূরে',
    urgency: 'Standard',
    urgencyBn: 'সাধারণ',
    timeAgo: '3 hours ago',
    timeAgoBn: '৩ ঘণ্টা আগে',
  },
];

const INITIAL_HISTORY: ResponseHistoryItem[] = [
  {
    id: 'RES-901',
    requestId: 'REQ-1988',
    bloodGroup: 'O+',
    hospital: 'Dhaka Medical College Hospital',
    action: 'available',
    timestamp: '2026-11-24 14:20',
  },
  {
    id: 'RES-887',
    requestId: 'REQ-1950',
    bloodGroup: 'O+',
    hospital: 'Shaheed Suhrawardy Medical College',
    action: 'more_info',
    timestamp: '2026-11-12 09:45',
  },
];

const GLASS_CARD =
  'rounded-2xl border border-white/40 bg-white/75 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/65';

export default function DonorDashboardPage() {
  const t = useT();
  const { language } = useLanguage();
  const isBn = language === 'bn';

  const [availability, setAvailability] = useState<AvailabilityState>('available');
  const [lastUpdated, setLastUpdated] = useState<string>('Today, 09:30 AM');
  const [responses, setResponses] = useState<Record<string, ResponseAction>>({});
  const [history, setHistory] = useState<ResponseHistoryItem[]>(INITIAL_HISTORY);

  const handleToggleAvailability = () => {
    const next: AvailabilityState = availability === 'available' ? 'unavailable' : 'available';
    setAvailability(next);
    setLastUpdated(isBn ? 'এইমাত্র' : 'Just now');
  };

  const handleRequestAction = (req: DonorRequestItem, action: ResponseAction) => {
    setResponses((prev) => ({ ...prev, [req.id]: action }));
    setHistory((prev) => [
      {
        id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
        requestId: req.id,
        bloodGroup: req.bloodGroup,
        hospital: isBn ? req.hospitalBn : req.hospital,
        action,
        timestamp: isBn ? 'এইমাত্র' : 'Just now',
      },
      ...prev,
    ]);
  };

  const actionLabel = (action: ResponseAction) => {
    if (action === 'available') return isBn ? 'আমি প্রস্তুত' : "I'm available";
    if (action === 'unavailable') return isBn ? 'এখন সম্ভব নয়' : 'Not available now';
    return isBn ? 'আরও তথ্য প্রয়োজন' : 'Need more information';
  };

  return (
    <div className="space-y-6">
      {/* Welcome & Availability */}
      <div className={cn(GLASS_CARD, 'flex flex-col gap-5 md:flex-row md:items-center md:justify-between')}>
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8F1FF] dark:bg-[#1D6FD8]/20 text-[#1D6FD8] dark:text-rose-400">
              <HeartHandshake className="h-5 w-5" />
            </span>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              {isBn ? 'জীবন বাঁচাতে এগিয়ে আসার জন্য ধন্যবাদ' : 'Thank you for being a lifesaver'}
            </h1>
            <SimulatedBadge variant="demo" />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {t.disclaimer.short}
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 rounded-xl border border-slate-200/70 bg-white/60 p-3.5 dark:border-slate-700/60 dark:bg-slate-800/50 md:items-end">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
              {isBn ? 'উপস্থিতি স্ব-ঘোষিত' : 'Availability self-declared'}
            </span>
            <button
              type="button"
              onClick={handleToggleAvailability}
              aria-pressed={availability === 'available'}
              className={cn(
                'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition',
                availability === 'available'
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-slate-300 text-slate-800 hover:bg-slate-400 dark:bg-slate-700 dark:text-slate-200',
              )}
            >
              <span
                className={cn(
                  'h-2 w-2 rounded-full',
                  availability === 'available' ? 'bg-white' : 'bg-slate-500',
                )}
              />
              {availability === 'available'
                ? isBn
                  ? 'প্রস্তুত'
                  : 'Available'
                : isBn
                  ? 'অনুপস্থিত'
                  : 'Unavailable'}
            </button>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {isBn ? 'সর্বশেষ আপডেট:' : 'Last updated:'} {lastUpdated}
          </p>
        </div>
      </div>

      {/* Stat Cards (Demo) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className={GLASS_CARD}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {isBn ? 'সর্বশেষ রক্তদান (স্ব-ঘোষিত)' : 'Last donation (self-reported)'}
            </span>
            <Calendar className="h-4 w-4 text-rose-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {isBn ? '৯৮ দিন আগে' : '98 days ago'}
          </p>
          <div className="mt-2">
            
          </div>
        </div>

        <div className={GLASS_CARD}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {isBn ? 'প্রেরিত সাড়া' : 'Responses sent'}
            </span>
            <Activity className="h-4 w-4 text-sky-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{history.length}</p>
          <div className="mt-2">
            
          </div>
        </div>

        <div className={GLASS_CARD}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {isBn ? 'আপনার কাছাকাছি অনুরোধ' : 'Requests near you'}
            </span>
            <MapPin className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {DEMO_REQUESTS.length}
          </p>
          <div className="mt-2">
            
          </div>
        </div>
      </div>

      {/* Nearby Requests (No patient name/phone) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {isBn ? 'কাছাকাছি রক্তের অনুরোধ' : 'Nearby Blood Requests'}
          </h2>
          
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {DEMO_REQUESTS.map((req) => {
            const selected = responses[req.id];
            return (
              <div key={req.id} className={cn(GLASS_CARD, 'flex flex-col justify-between gap-4')}>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#E8F1FF] dark:bg-[#1D6FD8]/20 px-2.5 py-1 text-sm font-bold text-[#0E2A5C] dark:text-rose-300">
                      <Droplets className="h-4 w-4" />
                      {req.bloodGroup}
                    </span>
                    <span
                      className={cn(
                        'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                        req.urgency === 'Critical'
                          ? 'bg-[#1D6FD8] text-white'
                          : req.urgency === 'Urgent'
                            ? 'bg-amber-500/20 text-amber-800 dark:text-amber-200'
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
                      )}
                    >
                      {isBn ? req.urgencyBn : req.urgency}
                    </span>
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {isBn ? req.hospitalBn : req.hospital}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {isBn ? req.distanceBandBn : req.distanceBand}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {isBn ? req.timeAgoBn : req.timeAgo}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => handleRequestAction(req, 'available')}
                    className={cn(
                      'inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition',
                      selected === 'available'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-emerald-500/15 text-emerald-800 hover:bg-emerald-500/25 dark:text-emerald-200',
                    )}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {isBn ? 'আমি প্রস্তুত' : "I'm available"}
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleRequestAction(req, 'unavailable')}
                      className={cn(
                        'inline-flex items-center justify-center gap-1 rounded-xl px-2.5 py-2 text-xs font-medium transition',
                        selected === 'unavailable'
                          ? 'bg-slate-700 text-white'
                          : 'bg-slate-200/70 text-slate-700 hover:bg-slate-300/70 dark:bg-slate-800 dark:text-slate-300',
                      )}
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      {isBn ? 'এখন সম্ভব নয়' : 'Not available now'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRequestAction(req, 'more_info')}
                      className={cn(
                        'inline-flex items-center justify-center gap-1 rounded-xl px-2.5 py-2 text-xs font-medium transition',
                        selected === 'more_info'
                          ? 'bg-sky-600 text-white'
                          : 'bg-sky-500/15 text-sky-800 hover:bg-sky-500/25 dark:text-sky-200',
                      )}
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                      {isBn ? 'আরও তথ্য প্রয়োজন' : 'Need more information'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Response History (Demo) */}
      <section className={GLASS_CARD}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {isBn ? 'সাড়া দেওয়ার ইতিহাস' : 'Response History'}
          </h2>
          
        </div>
        <div className="divide-y divide-slate-200/70 dark:divide-slate-700/60">
          {history.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
              <div>
                <p className="font-medium text-slate-900 dark:text-white">
                  {item.requestId} · {item.bloodGroup} — {item.hospital}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.timestamp}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {actionLabel(item.action)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
