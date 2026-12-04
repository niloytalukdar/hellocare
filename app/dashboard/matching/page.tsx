'use client';

import { useState } from 'react';
import { HelpCircle, Info, ChevronDown, ChevronUp, MapPin, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { getMockMatchCandidates } from '@/lib/matching-mock';
import { maskPhone } from '@/lib/mask';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';

export default function MatchingPage() {
  const dict = useT();
  const { lang } = useLanguage();
  const candidates = getMockMatchCandidates('O+');

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [whyModalOpen, setWhyModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Fictional Data Banner */}
      <div className="glass-panel rounded-2xl p-4 border-amber-500/30 bg-amber-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-sm">
          <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
          <span>
            {lang === 'bn'
              ? 'কাল্পনিক ডেটা — এই তালিকার সকল দাতা প্রোফাইল ডেমো উদ্দেশ্যে তৈরি।'
              : 'Fictional data — all donor profiles in this list are simulated for demo purposes.'}
          </span>
        </div>
        <SimulatedBadge />
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {dict.navbar.matching}
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            {lang === 'bn'
              ? 'কোনো শতকরা স্কোর নয় — কেবল স্বচ্ছ কারণ-ট্যাগসহ সম্ভাব্য দাতার তালিকা।'
              : 'No percentage scores — transparent reason-tagged shortlist of potential donors.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setWhyModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card text-sm font-medium hover:border-brand-primary/40 transition cursor-pointer self-start"
        >
          <HelpCircle className="w-4 h-4 text-brand-primary" />
          {lang === 'bn' ? 'এই তালিকা কেন?' : 'Why this list?'}
        </button>
      </div>

      {/* Candidate Rows */}
      <div className="space-y-3">
        {candidates.map((cand) => {
          const isExpanded = expandedId === cand.id;
          const tags = lang === 'bn' ? cand.reasonTagsBn : cand.reasonTags;

          return (
            <div key={cand.id} className="glass-card rounded-2xl p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-brand-primary/15 text-brand-primary font-bold flex items-center justify-center shrink-0">
                    {cand.declaredBloodGroup}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-base">{cand.codeName}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-medium">
                        {lang === 'bn' ? cand.availabilityStatusBn : cand.availabilityStatus}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary flex items-center gap-2 mt-0.5">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {lang === 'bn' ? cand.distanceBandBn : cand.distanceBand}
                      </span>
                      <span>•</span>
                      <span className="font-mono">{maskPhone(cand.maskedPhone)}</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : cand.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-primary hover:underline cursor-pointer self-start sm:self-center"
                >
                  {lang === 'bn' ? 'কারণ দেখুন' : 'View reasons'}
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {/* Reason Tags (NO percentage scores) */}
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-lg glass-panel text-text-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {isExpanded && (
                <div className="pt-3 border-t border-white/20 dark:border-white/10 text-xs text-text-secondary space-y-1">
                  <p className="font-medium text-text-primary flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    {lang === 'bn' ? 'তালিকাভুক্তির ব্যাখ্যা:' : 'Shortlist explanation:'}
                  </p>
                  <p>
                    {lang === 'bn'
                      ? `${cand.codeName} স্ব-ঘোষিতভাবে ${cand.declaredBloodGroup} গ্রুপের এবং ${cand.distanceBandBn} দূরত্বের মধ্যে রয়েছেন (${cand.availabilityWindowBn})।`
                      : `${cand.codeName} self-declared blood group ${cand.declaredBloodGroup} within ${cand.distanceBand} (${cand.availabilityWindow}).`}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Why This List Modal */}
      {whyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="glass-card rounded-2xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-lg font-semibold">
              {lang === 'bn' ? 'এই তালিকা কেন দেখানো হচ্ছে?' : 'Why this list?'}
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              {lang === 'bn'
                ? 'HelloCare কোনো গোপন বা শতকরা স্কোর ব্যবহার করে না। রক্তের গ্রুপ, দূরত্বের ব্যান্ড এবং স্ব-ঘোষিত উপস্থিতির মতো স্পষ্ট কারণগুলোর ভিত্তিতে এই ডেমো তালিকা দেখানো হয়েছে।'
                : 'HelloCare does not use hidden or percentage scores. This demo shortlist is ordered using transparent reason tags such as blood group, distance band, and self-declared availability.'}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setWhyModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-brand-primary text-white text-sm font-medium cursor-pointer"
              >
                {lang === 'bn' ? 'বুঝেছি' : 'Got it'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
