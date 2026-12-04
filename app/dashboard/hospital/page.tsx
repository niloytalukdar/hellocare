'use client';

import { useState } from 'react';
import {
  Building2,
  Droplets,
  BedDouble,
  AlertTriangle,
  Activity,
  CheckCircle2,
  Clock,
  Edit3,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { maskPhone } from '@/lib/mask';
import { cn } from '@/lib/cn';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;
type BloodGroup = (typeof BLOOD_GROUPS)[number];

interface IncomingRequest {
  id: string;
  bloodGroup: BloodGroup;
  units: number;
  urgency: 'Critical' | 'Urgent' | 'Standard';
  contactPhone: string;
  status: 'Pending' | 'Accepted' | 'Fulfilled';
}

const INITIAL_STOCK: Record<BloodGroup, { units: number; updated: string }> = {
  'A+': { units: 14, updated: '10 mins ago' },
  'A-': { units: 3, updated: '25 mins ago' },
  'B+': { units: 18, updated: '10 mins ago' },
  'B-': { units: 2, updated: '1 hour ago' },
  'AB+': { units: 7, updated: '30 mins ago' },
  'AB-': { units: 1, updated: '2 hours ago' },
  'O+': { units: 22, updated: '5 mins ago' },
  'O-': { units: 4, updated: '40 mins ago' },
};

const INITIAL_REQUESTS: IncomingRequest[] = [
  {
    id: 'REQ-5101',
    bloodGroup: 'O-',
    units: 2,
    urgency: 'Critical',
    contactPhone: '01711223344',
    status: 'Pending',
  },
  {
    id: 'REQ-5098',
    bloodGroup: 'A+',
    units: 1,
    urgency: 'Urgent',
    contactPhone: '01855667788',
    status: 'Accepted',
  },
];

const GLASS_CARD =
  'rounded-2xl border border-white/40 bg-white/75 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/65';

export default function HospitalDashboardPage() {
  const { language } = useLanguage();
  const isBn = language === 'bn';

  const [verified, setVerified] = useState<boolean>(false);
  const [stock, setStock] = useState(INITIAL_STOCK);
  const [requests, setRequests] = useState<IncomingRequest[]>(INITIAL_REQUESTS);
  const [editingGroup, setEditingGroup] = useState<BloodGroup | null>(null);
  const [editUnits, setEditUnits] = useState<number>(0);

  const totalUnits = Object.values(stock).reduce((sum, item) => sum + item.units, 0);

  const openStockDialog = (group: BloodGroup) => {
    setEditingGroup(group);
    setEditUnits(stock[group].units);
  };

  const saveStock = () => {
    if (!editingGroup) return;
    setStock((prev) => ({
      ...prev,
      [editingGroup]: {
        units: Math.max(0, editUnits),
        updated: isBn ? 'এইমাত্র' : 'Just now',
      },
    }));
    setEditingGroup(null);
  };

  const updateRequestStatus = (id: string, status: IncomingRequest['status']) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={cn(GLASS_CARD, 'flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between')}>
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Building2 className="h-5 w-5 text-sky-600 dark:text-sky-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              {isBn ? 'ঢাকা সেন্ট্রাল মেডিকেল (ডেমো)' : 'Dhaka Central Medical (Demo)'}
            </h1>
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-xs font-semibold',
                verified
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-amber-500/15 text-amber-800 dark:text-amber-200',
              )}
            >
              {verified ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {isBn ? 'যাচাইকৃত (ডেমো)' : 'Verified (demo)'}
                </>
              ) : (
                <>
                  <Clock className="h-3.5 w-3.5" />
                  {isBn ? 'যাচাইকরণ অপেক্ষমাণ' : 'Pending verification'}
                </>
              )}
            </span>
            <SimulatedBadge variant="demo" />
          </div>
          {!verified && (
            <p className="text-xs text-amber-700 dark:text-amber-300">
              {isBn
                ? 'যাচাইকরণ সম্পূর্ণ না হওয়া পর্যন্ত স্টক এবং সাড়া দেওয়ার অ্যাকশন নিষ্ক্রিয়।'
                : 'While pending verification, stock and response actions are disabled.'}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setVerified((v) => !v)}
          className="rounded-xl border border-slate-300/70 bg-white/70 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          {verified
            ? isBn
              ? 'অপেক্ষমাণ অবস্থায় ফিরুন (ডেমো)'
              : 'Switch to Pending (demo)'
            : isBn
              ? 'যাচাইকৃত হিসেবে দেখুন (ডেমো)'
              : 'Simulate Verified (demo)'}
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className={GLASS_CARD}>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{isBn ? 'সক্রিয় অনুরোধ' : 'Active requests'}</span>
            <Activity className="h-4 w-4 text-sky-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{requests.length}</p>
          <div className="mt-2">
            
          </div>
        </div>

        <div className={GLASS_CARD}>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{isBn ? 'রক্তের ইউনিট (ডেমো)' : 'Blood units (demo)'}</span>
            <Droplets className="h-4 w-4 text-rose-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{totalUnits}</p>
          <div className="mt-2">
            
          </div>
        </div>

        <div className={GLASS_CARD}>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{isBn ? 'জরুরি সতর্কতা' : 'Urgent alerts'}</span>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {requests.filter((r) => r.urgency === 'Critical').length}
          </p>
          <div className="mt-2">
            
          </div>
        </div>

        <div className={GLASS_CARD}>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{isBn ? 'বেড সংখ্যা (ডেমো তথ্য)' : 'Bed count (Demo data)'}</span>
            <BedDouble className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">18 / 40</p>
          <div className="mt-2">
            
          </div>
        </div>
      </div>

      {/* Blood Stock Grid */}
      <section className={GLASS_CARD}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {isBn ? 'রক্তের স্টক' : 'Blood Stock Grid'}
          </h2>
          
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {BLOOD_GROUPS.map((group) => (
            <div
              key={group}
              className="rounded-xl border border-slate-200/70 bg-white/60 p-3.5 dark:border-slate-700/60 dark:bg-slate-800/50"
            >
              <div className="flex items-center justify-between">
                <span className="text-base font-bold text-rose-600 dark:text-rose-400">{group}</span>
                <button
                  type="button"
                  disabled={!verified}
                  onClick={() => openStockDialog(group)}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-200/80 px-2 py-1 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-300 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-slate-700 dark:text-slate-200"
                >
                  <Edit3 className="h-3 w-3" />
                  {isBn ? 'আপডেট' : 'Update stock'}
                </button>
              </div>
              <p className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                {stock[group].units} {isBn ? 'ইউনিট' : 'units'}
              </p>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                {isBn ? 'সর্বশেষ আপডেট:' : 'Last updated:'} {stock[group].updated}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Incoming Requests Table */}
      <section className={GLASS_CARD}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {isBn ? 'আগত অনুরোধসমূহ' : 'Incoming Requests'}
          </h2>
          
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200/70 text-xs text-slate-500 dark:border-slate-700/60 dark:text-slate-400">
                <th className="pb-2 font-medium">ID</th>
                <th className="pb-2 font-medium">{isBn ? 'গ্রুপ' : 'Group'}</th>
                <th className="pb-2 font-medium">{isBn ? 'ইউনিট' : 'Units'}</th>
                <th className="pb-2 font-medium">{isBn ? 'যোগাযোগ' : 'Contact'}</th>
                <th className="pb-2 font-medium">{isBn ? 'অবস্থা' : 'Status'}</th>
                <th className="pb-2 font-medium">{isBn ? 'অ্যাকশন' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-700/50">
              {requests.map((req) => (
                <tr key={req.id}>
                  <td className="py-3 font-medium text-slate-900 dark:text-white">{req.id}</td>
                  <td className="py-3 font-bold text-rose-600 dark:text-rose-400">{req.bloodGroup}</td>
                  <td className="py-3">{req.units}</td>
                  <td className="py-3 font-mono text-xs">{maskPhone(req.contactPhone)}</td>
                  <td className="py-3">{req.status}</td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={!verified || req.status === 'Accepted'}
                        onClick={() => updateRequestStatus(req.id, 'Accepted')}
                        className="rounded-lg bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        {isBn ? 'গ্রহণ' : 'Accept'}
                      </button>
                      <button
                        type="button"
                        disabled={!verified || req.status === 'Fulfilled'}
                        onClick={() => updateRequestStatus(req.id, 'Fulfilled')}
                        className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        {isBn ? 'সম্পন্ন' : 'Fulfill'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Update Stock Dialog */}
      {editingGroup && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
        >
          <div className={cn(GLASS_CARD, 'w-full max-w-sm space-y-4')}>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {isBn ? `স্টক আপডেট (${editingGroup})` : `Update Stock (${editingGroup})`}
            </h3>
            <input
              type="number"
              min={0}
              value={editUnits}
              onChange={(e) => setEditUnits(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingGroup(null)}
                className="rounded-xl bg-slate-200 px-4 py-2 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200"
              >
                {isBn ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={saveStock}
                className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700"
              >
                {isBn ? 'সংরক্ষণ' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
