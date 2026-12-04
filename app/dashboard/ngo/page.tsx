'use client';

import { useState } from 'react';
import {
  Megaphone,
  Users,
  ShieldCheck,
  Plus,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useLanguage } from '@/lib/i18n';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { cn } from '@/lib/cn';

interface CampaignItem {
  id: string;
  title: string;
  district: string;
  registrations: number;
  status: string;
}

const INITIAL_CAMPAIGNS: CampaignItem[] = [
  { id: 'CMP-101', title: 'Winter Community Blood Drive', district: 'Dhaka', registrations: 142, status: 'Active (Demo)' },
  { id: 'CMP-102', title: 'University Campus Awareness', district: 'Chattogram', registrations: 89, status: 'Planned (Demo)' },
];

const BAR_DATA = [
  { district: 'Dhaka', registrations: 142 },
  { district: 'Chattogram', registrations: 89 },
  { district: 'Sylhet', registrations: 64 },
  { district: 'Rajshahi', registrations: 51 },
];

const LINE_DATA = [
  { week: 'W1', count: 40 },
  { week: 'W2', count: 68 },
  { week: 'W3', count: 95 },
  { week: 'W4', count: 142 },
];

const GLASS_CARD =
  'rounded-2xl border border-white/40 bg-white/75 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/65';

export default function NgoDashboardPage() {
  const { language } = useLanguage();
  const isBn = language === 'bn';

  const [campaigns, setCampaigns] = useState<CampaignItem[]>(INITIAL_CAMPAIGNS);
  const [title, setTitle] = useState('');
  const [district, setDistrict] = useState('Dhaka');

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setCampaigns((prev) => [
      {
        id: `CMP-${Math.floor(200 + Math.random() * 800)}`,
        title: title.trim(),
        district,
        registrations: 0,
        status: 'Simulated',
      },
      ...prev,
    ]);
    setTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Header & Privacy Note */}
      <div className={cn(GLASS_CARD, 'flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between')}>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Megaphone className="h-5 w-5 text-sky-600 dark:text-sky-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              {isBn ? 'এনজিও ও কমিউনিটি ড্যাশবোর্ড' : 'NGO & Community Dashboard'}
            </h1>
            <SimulatedBadge variant="demo" />
          </div>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            {isBn
              ? 'শুধুমাত্র সমষ্টিগত তথ্য। কোনো শনাক্তযোগ্য রোগীর রেকর্ড নেই।'
              : 'Aggregate data only. No identifiable patient records.'}
          </p>
        </div>
      </div>

      {/* Campaign Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {campaigns.map((c) => (
          <div key={c.id} className={GLASS_CARD}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-semibold text-slate-900 dark:text-white">{c.title}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {c.id} · {c.district}
                </p>
              </div>
              
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
              <Users className="h-4 w-4 text-sky-500" />
              {isBn ? 'নিবন্ধন (ডেমো):' : 'Registrations (demo):'} {c.registrations}
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className={GLASS_CARD}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              {isBn ? 'জেলাভিত্তিক নিবন্ধন (বেনামী)' : 'Anonymised Registrations by District'}
            </h2>
            
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={BAR_DATA}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="district" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="registrations" fill="#0284c7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={GLASS_CARD}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              {isBn ? 'সাপ্তাহিক ক্যাম্পেইন প্রবণতা' : 'Weekly Campaign Trend'}
            </h2>
            
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={LINE_DATA}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="week" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#e11d48" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Campaign Creation Form (Simulated) */}
      <section className={GLASS_CARD}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {isBn ? 'নতুন ক্যাম্পেইন তৈরি করুন' : 'Create Campaign'}
          </h2>
          
        </div>
        <form onSubmit={handleCreateCampaign} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={isBn ? 'ক্যাম্পেইনের শিরোনাম' : 'Campaign title'}
            className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          <input
            type="text"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            placeholder={isBn ? 'জেলা' : 'District'}
            className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            <Plus className="h-4 w-4" />
            {isBn ? 'ক্যাম্পেইন যোগ করুন (সিমুলেটেড)' : 'Add Campaign (Simulated)'}
          </button>
        </form>
      </section>
    </div>
  );
}
