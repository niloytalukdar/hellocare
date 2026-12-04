'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import {
  BLOOD_GROUPS,
  parseBloodRequestText,
  type BloodGroup,
  type ParsedBloodRequest,
} from '@/lib/simulated-parser';
import { createBloodRequestSchema } from '@/lib/validation';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';

const BANGLA_EXAMPLE = 'মিটফোর্ড হাসপাতালে O পজিটিভ ২ ব্যাগ রক্ত লাগবে';
const ENGLISH_EXAMPLE = 'Need 2 units of O+ blood at Dhaka Medical College Hospital today';

export default function NewRequestPage() {
  const dict = useT();
  const { lang } = useLanguage();

  const [assistantText, setAssistantText] = useState(BANGLA_EXAMPLE);
  const [parsedResult, setParsedResult] = useState<ParsedBloodRequest | null>(null);

  const [bloodGroup, setBloodGroup] = useState<BloodGroup>('O+');
  const [units, setUnits] = useState<string>('2');
  const [hospital, setHospital] = useState<string>('');
  const [district, setDistrict] = useState<string>('Dhaka');
  const [urgency, setUrgency] = useState<'critical' | 'urgent' | 'standard'>('urgent');
  const [requiredDate, setRequiredDate] = useState<string>(
    new Date().toISOString().slice(0, 10),
  );
  const [contactPhone, setContactPhone] = useState<string>('01712345678');
  const [notes, setNotes] = useState<string>('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleAnalyze = () => {
    const result = parseBloodRequestText(assistantText);
    setParsedResult(result);
    if (result.bloodGroup) setBloodGroup(result.bloodGroup);
    if (result.units) setUnits(String(result.units));
    if (result.hospital) setHospital(result.hospital);
    if (result.urgency) setUrgency(result.urgency);
    if (result.requiredDate) setRequiredDate(result.requiredDate);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const schema = createBloodRequestSchema(lang);
    const parsed = schema.safeParse({
      bloodGroup,
      units: Number(units),
      hospital,
      district,
      urgency,
      requiredDate,
      contactPhone,
      notes,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedId('HC-2026-0001');
  };

  if (submittedId) {
    return (
      <div className="glass-card rounded-2xl p-8 max-w-xl mx-auto text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="flex justify-center">
          <SimulatedBadge />
        </div>
        <h1 className="text-2xl font-bold">
          {lang === 'bn' ? 'অনুরোধ জমা হয়েছে' : 'Request Submitted'}
        </h1>
        <p className="text-sm text-text-secondary">
          {lang === 'bn'
            ? 'আপনার ডেমো রক্তের অনুরোধটি সফলভাবে তৈরি হয়েছে।'
            : 'Your demo blood coordination request has been created.'}
        </p>
        <div className="glass-panel rounded-xl p-4 inline-block">
          <p className="text-xs text-text-secondary">
            {lang === 'bn' ? 'অনুরোধ আইডি' : 'Request ID'}
          </p>
          <p className="font-mono text-lg font-bold text-brand-primary">{submittedId}</p>
          <span className="inline-block mt-1 text-xs px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400 font-medium">
            {lang === 'bn' ? 'জমা হয়েছে' : 'Submitted'}
          </span>
        </div>
        <div className="pt-4 flex flex-wrap justify-center gap-3">
          <Link
            href={`/dashboard/requests/${submittedId}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-primary text-white text-sm font-medium hover:opacity-90 transition"
          >
            {lang === 'bn' ? 'অনুরোধ দেখুন' : 'View request'}
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/dashboard/matching"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-card text-sm font-medium hover:border-brand-primary/40 transition"
          >
            {lang === 'bn' ? 'সম্ভাব্য দাতা দেখুন' : 'View matches'}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <SimulatedBadge />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">
          {lang === 'bn' ? 'নতুন রক্তের অনুরোধ' : 'New blood request'}
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          {lang === 'bn' ? 'ডেমো মোড — কোনো বাস্তব বার্তা পাঠানো হয় না' : 'Demo mode — no real messages are sent'}
        </p>
      </div>

      {/* Step 1: Assistant Textarea */}
      <section className="glass-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold text-base flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-primary" />
            {lang === 'bn' ? 'ধাপ ১: বাংলা বা ইংরেজিতে লিখুন' : 'Step 1: Describe in Bangla or English'}
          </h2>
          <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 font-medium">
            {lang === 'bn' ? 'সিমুলেটেড পার্সার — কোনো AI সংযুক্ত নেই' : 'Simulated parser — no AI connected'}
          </span>
        </div>

        <textarea
          rows={3}
          value={assistantText}
          onChange={(e) => setAssistantText(e.target.value)}
          className="w-full rounded-xl border border-white/30 dark:border-white/10 bg-white/60 dark:bg-white/5 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
          placeholder={lang === 'bn' ? BANGLA_EXAMPLE : ENGLISH_EXAMPLE}
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setAssistantText(BANGLA_EXAMPLE)}
              className="text-xs px-3 py-1 rounded-lg glass-panel hover:border-brand-primary/40 transition cursor-pointer"
            >
              {lang === 'bn' ? 'বাংলা উদাহরণ' : 'Bangla example'}
            </button>
            <button
              type="button"
              onClick={() => setAssistantText(ENGLISH_EXAMPLE)}
              className="text-xs px-3 py-1 rounded-lg glass-panel hover:border-brand-primary/40 transition cursor-pointer"
            >
              {lang === 'bn' ? 'ইংরেজি উদাহরণ' : 'English example'}
            </button>
          </div>

          <button
            type="button"
            onClick={handleAnalyze}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-primary text-white text-sm font-medium hover:opacity-90 transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            {lang === 'bn' ? 'বিশ্লেষণ করুন' : 'Analyze'}
          </button>
        </div>

        {parsedResult && (
          <div className="glass-panel rounded-xl p-4 text-xs space-y-1.5">
            <p className="font-semibold text-sm">
              {lang === 'bn' ? 'শনাক্তকৃত তথ্য:' : 'Extracted info:'}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div>
                <span className="text-text-secondary">{lang === 'bn' ? 'রক্তের গ্রুপ:' : 'Blood group:'}</span>{' '}
                <strong>{parsedResult.bloodGroup ?? '—'}</strong>
              </div>
              <div>
                <span className="text-text-secondary">{lang === 'bn' ? 'ব্যাগ:' : 'Units:'}</span>{' '}
                <strong>{parsedResult.units ?? '—'}</strong>
              </div>
              <div className="col-span-2">
                <span className="text-text-secondary">{lang === 'bn' ? 'হাসপাতাল:' : 'Hospital:'}</span>{' '}
                <strong>{parsedResult.hospital ?? '—'}</strong>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Step 2: Review Form */}
      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 space-y-4">
        <h2 className="font-semibold text-base">
          {lang === 'bn' ? 'ধাপ ২: তথ্য যাচাই ও জমা দিন' : 'Step 2: Review & submit'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              {lang === 'bn' ? 'রক্তের গ্রুপ' : 'Blood group'}
            </label>
            <select
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value as BloodGroup)}
              className="w-full rounded-xl border border-white/30 dark:border-white/10 bg-white/60 dark:bg-white/5 p-2.5 text-sm"
            >
              {BLOOD_GROUPS.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
            {errors.bloodGroup && <p className="text-xs text-rose-500 mt-1">{errors.bloodGroup}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              {lang === 'bn' ? 'কত ব্যাগ প্রয়োজন' : 'Units needed'}
            </label>
            <input
              type="number"
              min={1}
              max={10}
              value={units}
              onChange={(e) => setUnits(e.target.value)}
              className="w-full rounded-xl border border-white/30 dark:border-white/10 bg-white/60 dark:bg-white/5 p-2.5 text-sm"
            />
            {errors.units && <p className="text-xs text-rose-500 mt-1">{errors.units}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              {lang === 'bn' ? 'হাসপাতালের নাম' : 'Hospital name'}
            </label>
            <input
              type="text"
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
              placeholder={lang === 'bn' ? 'যেমন: ঢাকা মেডিকেল কলেজ হাসপাতাল' : 'e.g. Dhaka Medical College Hospital'}
              className="w-full rounded-xl border border-white/30 dark:border-white/10 bg-white/60 dark:bg-white/5 p-2.5 text-sm"
            />
            {errors.hospital && <p className="text-xs text-rose-500 mt-1">{errors.hospital}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              {lang === 'bn' ? 'জেলা' : 'District'}
            </label>
            <input
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full rounded-xl border border-white/30 dark:border-white/10 bg-white/60 dark:bg-white/5 p-2.5 text-sm"
            />
            {errors.district && <p className="text-xs text-rose-500 mt-1">{errors.district}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              {lang === 'bn' ? 'জরুরি মাত্রা' : 'Urgency'}
            </label>
            <select
              value={urgency}
              onChange={(e) => setUrgency(e.target.value as 'critical' | 'urgent' | 'standard')}
              className="w-full rounded-xl border border-white/30 dark:border-white/10 bg-white/60 dark:bg-white/5 p-2.5 text-sm"
            >
              <option value="critical">{lang === 'bn' ? 'অতি জরুরি' : 'Critical'}</option>
              <option value="urgent">{lang === 'bn' ? 'জরুরি' : 'Urgent'}</option>
              <option value="standard">{lang === 'bn' ? 'সাধারণ' : 'Standard'}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">
              {lang === 'bn' ? 'প্রয়োজনের তারিখ' : 'Required date'}
            </label>
            <input
              type="date"
              value={requiredDate}
              onChange={(e) => setRequiredDate(e.target.value)}
              className="w-full rounded-xl border border-white/30 dark:border-white/10 bg-white/60 dark:bg-white/5 p-2.5 text-sm"
            />
            {errors.requiredDate && <p className="text-xs text-rose-500 mt-1">{errors.requiredDate}</p>}
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-text-secondary mb-1">
              {lang === 'bn' ? 'যোগাযোগের নম্বর (১১ ডিজিট)' : 'Contact phone (11 digits)'}
            </label>
            <input
              type="text"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder="01712345678"
              className="w-full rounded-xl border border-white/30 dark:border-white/10 bg-white/60 dark:bg-white/5 p-2.5 text-sm"
            />
            {errors.contactPhone && <p className="text-xs text-rose-500 mt-1">{errors.contactPhone}</p>}
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-text-secondary mb-1">
              {lang === 'bn' ? 'অতিরিক্ত নোট (ঐচ্ছিক)' : 'Additional notes (optional)'}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-white/30 dark:border-white/10 bg-white/60 dark:bg-white/5 p-2.5 text-sm"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-brand-primary text-white text-sm font-semibold hover:opacity-90 transition cursor-pointer"
          >
            {lang === 'bn' ? 'অনুরোধ জমা দিন' : 'Submit request'}
          </button>
        </div>
      </form>
    </div>
  );
}
