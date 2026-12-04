'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FilePlus2, Filter, Inbox } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { MOCK_BLOOD_REQUESTS, type RequestStatus } from '@/lib/mock-data';
import { maskPhone } from '@/lib/mask';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';

type FilterTab = 'all' | 'in_progress' | 'completed' | 'cancelled';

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

export default function RequestsListPage() {
  const dict = useT();
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const tabs: { id: FilterTab; label: string }[] = [
    { id: 'all', label: lang === 'bn' ? 'সব' : 'All' },
    { id: 'in_progress', label: lang === 'bn' ? 'চলমান' : 'In progress' },
    { id: 'completed', label: lang === 'bn' ? 'সম্পন্ন' : 'Completed' },
    { id: 'cancelled', label: lang === 'bn' ? 'বাতিল' : 'Cancelled' },
  ];

  const filteredRequests = MOCK_BLOOD_REQUESTS.filter((req) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'in_progress') {
      return req.status === 'open' || req.status === 'coordinating' || req.status === 'inRelay' || req.status === 'escalated';
    }
    if (activeTab === 'completed') {
      return req.status === 'fulfilled';
    }
    if (activeTab === 'cancelled') {
      return false; // Demo dataset has no cancelled items by default
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <SimulatedBadge />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            {dict.navbar.requests}
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            {lang === 'bn'
              ? 'আপনার রক্তের অনুরোধগুলোর অবস্থা ও বিবরণ দেখুন।'
              : 'View status and details of your blood coordination requests.'}
          </p>
        </div>

        <Link
          href="/dashboard/requests/new"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-primary text-white font-medium text-sm hover:opacity-90 transition shrink-0"
        >
          <FilePlus2 className="w-4 h-4" />
          {lang === 'bn' ? 'নতুন অনুরোধ' : 'New request'}
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <Filter className="w-4 h-4 text-text-secondary shrink-0 mr-1" />
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'px-4 py-1.5 rounded-full text-sm font-medium transition cursor-pointer shrink-0',
              activeTab === tab.id
                ? 'bg-brand-primary text-white shadow-sm'
                : 'glass-card text-text-secondary hover:text-text-primary',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Request Cards or Empty State */}
      {filteredRequests.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center mx-auto">
            <Inbox className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-semibold">
            {lang === 'bn' ? 'আপনার প্রথম অনুরোধ তৈরি করুন' : 'Create your first request'}
          </h2>
          <p className="text-sm text-text-secondary max-w-md mx-auto">
            {lang === 'bn'
              ? 'এই ফিল্টারে কোনো অনুরোধ পাওয়া যায়নি। নতুন একটি রক্তের অনুরোধ শুরু করতে পারেন।'
              : 'No requests found in this filter. You can start a new blood coordination request.'}
          </p>
          <Link
            href="/dashboard/requests/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-primary text-white text-sm font-medium hover:opacity-90 transition"
          >
            <FilePlus2 className="w-4 h-4" />
            {lang === 'bn' ? 'অনুরোধ তৈরি করুন' : 'Create your first request'}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRequests.map((req) => (
            <Link
              key={req.id}
              href={`/dashboard/requests/${req.id}`}
              className="glass-card rounded-2xl p-5 hover:border-brand-primary/40 transition flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-md bg-white/60 dark:bg-white/10">
                    {req.id}
                  </span>
                  <span
                    className={cn(
                      'text-xs font-medium px-2.5 py-0.5 rounded-full border',
                      getStatusPillClass(req.status),
                    )}
                  >
                    {req.status}
                  </span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-[#1D6FD8] dark:text-rose-400">
                    {req.bloodGroup}
                  </span>
                  <span className="text-sm text-text-secondary">
                    • {req.units} {lang === 'bn' ? 'ব্যাগ' : req.units === 1 ? 'unit' : 'units'}
                  </span>
                </div>

                <p className="font-medium text-sm">
                  {lang === 'bn' ? req.hospitalBn : req.hospital}
                </p>
                <p className="text-xs text-text-secondary">
                  {lang === 'bn' ? req.districtBn : req.district} • {maskPhone(req.maskedPhone)}
                </p>
              </div>

              <div className="pt-3 border-t border-white/20 dark:border-white/10 flex items-center justify-between text-xs text-text-secondary">
                <span>{req.requiredDate}</span>
                <span className="text-brand-primary font-medium">
                  {lang === 'bn' ? 'বিস্তারিত দেখুন →' : 'View details →'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
