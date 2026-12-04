'use client';

import React, { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { Search, MapPin, Clock, Phone, LocateFixed } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { MOCK_BLOOD_BANKS } from '@/lib/mock-data';
import { GlassCard } from '@/components/shared/GlassCard';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { MaskedPhone } from '@/components/shared/MaskedPhone';
import { DistanceBand } from '@/components/shared/DistanceBand';
import { EmptyState } from '@/components/shared/EmptyState';
import { LoadingSkeleton } from '@/components/shared/LoadingSkeleton';
import type { BloodBankLocation } from '@/components/dashboard/BloodBankMap';

const BloodBankMap = dynamic(
  () => import('@/components/dashboard/BloodBankMap'),
  {
    ssr: false,
    loading: () => (
      <div className="h-[360px] w-full lg:h-[520px] flex items-center justify-center">
        <LoadingSkeleton className="h-full w-full rounded-2xl" />
      </div>
    ),
  },
);

const APPROXIMATE_COORDS: Record<string, { lat: number; lng: number; distanceBand: string }> = {
  'bb-01': { lat: 23.7261, lng: 90.3976, distanceBand: '1–3 km' },
  'bb-02': { lat: 23.7465, lng: 90.4021, distanceBand: '2–5 km' },
  'bb-03': { lat: 23.7806, lng: 90.4152, distanceBand: '3–6 km' },
  'bb-04': { lat: 23.7389, lng: 90.3845, distanceBand: '2–4 km' },
  'bb-05': { lat: 22.3569, lng: 91.8325, distanceBand: '5–10 km' },
  'bb-06': { lat: 22.3419, lng: 91.8155, distanceBand: '5–10 km' },
};

export default function BloodBanksPage() {
  const { lang } = useLanguage();
  const isBn = lang === 'bn';

  const [query, setQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState('ALL');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const districts = useMemo(() => {
    const set = new Set(MOCK_BLOOD_BANKS.map((b) => b.district));
    return ['ALL', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    return MOCK_BLOOD_BANKS.filter((b) => {
      if (districtFilter !== 'ALL' && b.district !== districtFilter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        b.name.toLowerCase().includes(q) ||
        b.nameBn.toLowerCase().includes(q) ||
        b.district.toLowerCase().includes(q)
      );
    });
  }, [query, districtFilter]);

  const mapLocations: BloodBankLocation[] = useMemo(() => {
    return filtered.map((b, idx) => {
      const coords = APPROXIMATE_COORDS[b.id] ?? {
        lat: 23.8103 + (idx * 0.012 - 0.02),
        lng: 90.4125 + (idx * 0.015 - 0.02),
        distanceBand: '3–8 km',
      };
      return {
        id: b.id,
        name: isBn ? b.nameBn : b.name,
        district: isBn ? b.districtBn : b.district,
        distanceBand: coords.distanceBand,
        hours: isBn ? b.hoursBn : b.hours,
        lat: coords.lat,
        lng: coords.lng,
      };
    });
  }, [filtered, isBn]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <SimulatedBadge
              label={isBn ? 'ডেমো অবস্থান — যাচাইকৃত নয়' : 'Demo locations — not verified'}
              variant="demo"
            />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            {isBn ? 'ব্লাড ব্যাংক ডিরেক্টরি' : 'Blood bank directory'}
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            {isBn
              ? 'রক্তের মজুত সরাসরি হাসপাতাল বা ব্লাড ব্যাংকের সাথে যোগাযোগ করে নিশ্চিত করুন।'
              : 'Confirm live blood stock directly with the hospital or blood bank.'}
          </p>
        </div>

        <button
          type="button"
          disabled
          title={
            isBn
              ? 'এই প্রোটোটাইপে অবস্থান ব্যবহার করা হয় না'
              : 'Location is not used in the prototype'
          }
          className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-slate-300/70 bg-white/50 px-4 py-2 text-sm font-medium text-slate-500 opacity-70 cursor-not-allowed dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400"
        >
          <LocateFixed className="h-4 w-4" />
          {isBn ? 'আমার এলাকা ব্যবহার করুন' : 'Use my area'}
        </button>
      </div>

      {/* Search & Filter */}
      <GlassCard className="p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isBn ? 'ব্লাড ব্যাংক বা জেলা খুঁজুন...' : 'Search blood bank or district...'}
              className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-white/40 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <select
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            aria-label={isBn ? 'জেলা নির্বাচন করুন' : 'Filter by district'}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-white/40 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
          >
            {districts.map((d) => (
              <option key={d} value={d}>
                {d === 'ALL' ? (isBn ? 'সকল জেলা' : 'All districts') : d}
              </option>
            ))}
          </select>
        </div>
      </GlassCard>

      {/* Mobile: Map above list; Desktop: Map to the right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="order-1 lg:order-2 lg:col-span-6">
          <GlassCard className="p-3">
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-xs font-medium text-text-secondary">
                {isBn ? 'ঢাকা ও চট্টগ্রাম (আনুমানিক অবস্থান)' : 'Dhaka & Chattogram (approximate)'}
              </span>
            </div>
            <BloodBankMap
              locations={mapLocations}
              selectedId={selectedId}
              onSelect={(id) => setSelectedId(id)}
              isBn={isBn}
            />
          </GlassCard>
        </div>

        <div className="order-2 lg:order-1 lg:col-span-6 space-y-3">
          {filtered.length === 0 ? (
            <GlassCard className="p-6">
              <EmptyState
                title={isBn ? 'কোনো ব্লাড ব্যাংক পাওয়া যায়নি' : 'No blood banks found'}
                description={isBn ? 'অন্য জেলা বা নাম দিয়ে খুঁজুন।' : 'Try a different district or search term.'}
              />
            </GlassCard>
          ) : (
            filtered.map((bank, idx) => {
              const isSelected = selectedId === bank.id;
              const band = APPROXIMATE_COORDS[bank.id]?.distanceBand ?? `${2 + idx}–${5 + idx} km`;
              return (
                <GlassCard
                  key={bank.id}
                  hover
                  className={`p-5 cursor-pointer transition-all ${
                    isSelected
                      ? 'ring-2 ring-[#1D6FD8] dark:ring-[#5BA0FF]'
                      : ''
                  }`}
                  onClick={() => setSelectedId(bank.id)}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h2 className="font-semibold text-base">
                        {isBn ? bank.nameBn : bank.name}
                      </h2>
                      <p className="text-xs text-text-secondary">
                        {isBn ? bank.facilityTypeBn : bank.facilityType}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-text-secondary mt-3">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                      {isBn ? bank.districtBn : bank.district}
                    </span>
                    <DistanceBand band={band} />
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      {isBn ? bank.hoursBn : bank.hours}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-primary" />
                      <MaskedPhone phone={bank.maskedPhone} />
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {bank.availableGroups.map((g) => (
                      <span
                        key={g}
                        className="px-2 py-0.5 rounded-full text-xs font-semibold bg-[#E8F1FF] dark:bg-[#1D6FD8]/20 text-[#1D6FD8] dark:text-rose-400"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
