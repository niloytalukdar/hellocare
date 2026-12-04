'use client';

import { useState } from 'react';
import {
  Shield,
  Building2,
  Flag,
  Activity,
  Check,
  X,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useLanguage } from '@/lib/i18n';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { cn } from '@/lib/cn';

const TREND_DATA = [
  { day: 'Mon', requests: 24 },
  { day: 'Tue', requests: 31 },
  { day: 'Wed', requests: 28 },
  { day: 'Thu', requests: 42 },
  { day: 'Fri', requests: 37 },
];

const BLOOD_GROUP_DATA = [
  { name: 'O+', value: 38 },
  { name: 'A+', value: 24 },
  { name: 'B+', value: 22 },
  { name: 'AB+', value: 16 },
];

const PIE_COLORS = ['#e11d48', '#0284c7', '#10b981', '#f59e0b'];

interface OrgQueueItem {
  id: string;
  name: string;
  type: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

const INITIAL_ORGS: OrgQueueItem[] = [
  { id: 'ORG-11', name: 'Sylhet Community Blood Bank (Demo)', type: 'Blood Bank', status: 'Pending' },
  { id: 'ORG-12', name: 'Rajshahi Relief Clinic (Demo)', type: 'Hospital', status: 'Pending' },
];

const DEMO_REPORTS = [
  { id: 'RPT-09', summary: 'Duplicate request flag on REQ-5092', status: 'Open (Demo)' },
  { id: 'RPT-08', summary: 'Outdated stock timestamp reported', status: 'Under Review (Demo)' },
];

const DEMO_AUDIT = [
  { id: 'AUD-301', actor: 'Admin (Demo)', action: 'Reviewed ORG-10 verification', time: '10:15 AM' },
  { id: 'AUD-300', actor: 'System (Demo)', action: 'Masked attendant phone fields', time: '09:40 AM' },
];

const GLASS_CARD =
  'rounded-2xl border border-white/40 bg-white/75 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/65';

export default function AdminDashboardPage() {
  const { language } = useLanguage();
  const isBn = language === 'bn';

  const [orgs, setOrgs] = useState<OrgQueueItem[]>(INITIAL_ORGS);

  const handleOrgAction = (id: string, status: 'Approved' | 'Rejected') => {
    setOrgs((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-sky-600 dark:text-sky-400" />
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {isBn ? 'অ্যাডমিন ওভারভিউ' : 'Admin Overview'}
          </h1>
        </div>
        <SimulatedBadge variant="demo" />
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className={GLASS_CARD}>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{isBn ? 'মোট অনুরোধ' : 'Total requests'}</span>
            <Activity className="h-4 w-4 text-sky-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">162</p>
          <div className="mt-2">
            
          </div>
        </div>

        <div className={GLASS_CARD}>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{isBn ? 'সংস্থাসমূহ' : 'Organisations'}</span>
            <Building2 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">24</p>
          <div className="mt-2">
            
          </div>
        </div>

        <div className={GLASS_CARD}>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{isBn ? 'খোলা রিপোর্ট' : 'Open reports'}</span>
            <Flag className="h-4 w-4 text-rose-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{DEMO_REPORTS.length}</p>
          <div className="mt-2">
            
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className={GLASS_CARD}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              {isBn ? 'অনুরোধের প্রবণতা' : 'Request Trend'}
            </h2>
            
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="day" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="requests" stroke="#0284c7" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={GLASS_CARD}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              {isBn ? 'রক্তের গ্রুপ অনুযায়ী' : 'Requests by Blood Group'}
            </h2>
            
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={BLOOD_GROUP_DATA}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={85}
                  paddingAngle={4}
                >
                  {BLOOD_GROUP_DATA.map((entry, idx) => (
                    <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Organisation Verification Queue */}
      <section className={GLASS_CARD}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {isBn ? 'সংস্থা যাচাইকরণ সারি' : 'Organisation Verification Queue'}
          </h2>
          
        </div>
        <div className="divide-y divide-slate-200/70 dark:divide-slate-700/60">
          {orgs.map((org) => (
            <div key={org.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{org.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {org.id} · {org.type} · {org.status}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleOrgAction(org.id, 'Approved')}
                  className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <Check className="h-3.5 w-3.5" />
                  {isBn ? 'অনুমোদন (ডেমো)' : 'Approve (Demo action)'}
                </button>
                <button
                  type="button"
                  onClick={() => handleOrgAction(org.id, 'Rejected')}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#1D6FD8] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1860BE]"
                >
                  <X className="h-3.5 w-3.5" />
                  {isBn ? 'বাতিল (ডেমো)' : 'Reject (Demo action)'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reports Queue & Audit Log */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className={GLASS_CARD}>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {isBn ? 'রিপোর্ট সারি' : 'Reports Queue'}
            </h2>
            
          </div>
          <div className="space-y-2">
            {DEMO_REPORTS.map((r) => (
              <div key={r.id} className="rounded-xl bg-slate-100/70 p-3 text-sm dark:bg-slate-800/60">
                <p className="font-medium text-slate-900 dark:text-white">{r.summary}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {r.id} · {r.status}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={GLASS_CARD}>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {isBn ? 'অডিট লগ' : 'Audit Log'}
            </h2>
            
          </div>
          <div className="space-y-2">
            {DEMO_AUDIT.map((a) => (
              <div key={a.id} className="rounded-xl bg-slate-100/70 p-3 text-sm dark:bg-slate-800/60">
                <p className="font-medium text-slate-900 dark:text-white">{a.action}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {a.id} · {a.actor} · {a.time}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
