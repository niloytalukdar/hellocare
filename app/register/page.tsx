'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { cn } from '@/lib/cn';
import { ROLES, getRoleDefinition, type UserRole } from '@/lib/roles';
import { BD_DISTRICTS } from '@/lib/bd-districts';
import { BD_PHONE_REGEX } from '@/lib/validation';
import { maskPhone } from '@/lib/mask';
import { setSession } from '@/lib/session';
import { BLOOD_GROUPS, type BloodGroup } from '@/lib/simulated-parser';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/shared/GlassCard';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { StepperBar } from '@/components/shared/StepperBar';
import { RoleCard } from '@/components/shared/RoleCard';
import { PillButton } from '@/components/shared/PillButton';

type FormState = {
  role: UserRole;
  name: string;
  email: string;
  phone: string;
  district: string;
  password: string;
  confirmPassword: string;
  consent: boolean;
  // Role-specific fields
  bloodGroup: BloodGroup;
  patientRelation: string;
  donorLastDonation: string;
  donorSelfDeclared: boolean;
  chwArea: string;
  chwId: string;
  hospitalName: string;
  hospitalLicense: string;
  ngoName: string;
  ngoFocus: string;
  adminDepartment: string;
};

const INITIAL_STATE: FormState = {
  role: 'patient',
  name: '',
  email: '',
  phone: '',
  district: 'dhaka',
  password: '',
  confirmPassword: '',
  consent: false,
  bloodGroup: 'O+',
  patientRelation: '',
  donorLastDonation: '',
  donorSelfDeclared: false,
  chwArea: '',
  chwId: '',
  hospitalName: '',
  hospitalLicense: '',
  ngoName: '',
  ngoFocus: '',
  adminDepartment: '',
};

const NOTIFICATIONS_STORAGE_KEY = 'hellocare-notifications';

function addWelcomeNotification(role: UserRole, displayName: string, isBn: boolean) {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
    const existing = raw ? JSON.parse(raw) : [];
    const list = Array.isArray(existing) ? existing : [];
    const roleDef = getRoleDefinition(role);
    const roleLabel = isBn ? roleDef.label.bn : roleDef.label.en;
    const item = {
      id: `welcome-${Date.now()}`,
      title: isBn ? 'হেলোকেয়ার ডেমোতে স্বাগতম' : 'Welcome to HelloCare Demo',
      body: isBn
        ? `${displayName} (${roleLabel}) হিসেবে আপনার ডেমো অ্যাকাউন্ট তৈরি হয়েছে।`
        : `Your demo account as ${displayName} (${roleLabel}) is ready.`,
      createdAt: new Date().toISOString(),
      read: false,
    };
    window.localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify([item, ...list]));
  } catch {
    // Ignore storage errors in restricted contexts.
  }
}

export default function RegisterPage() {
  const router = useRouter();
  const dict = useT();
  const { lang } = useLanguage();
  const isBn = lang === 'bn';

  const [step, setStep] = useState<number>(1);
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [districtQuery, setDistrictQuery] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const steps = useMemo(
    () => [
      { title: isBn ? 'ভূমিকা' : 'Role' },
      { title: isBn ? 'মৌলিক তথ্য' : 'Details' },
      { title: isBn ? 'ভূমিকাভিত্তিক' : 'Role Info' },
      { title: isBn ? 'পর্যালোচনা' : 'Review' },
      { title: isBn ? 'সম্পন্ন' : 'Done' },
    ],
    [isBn],
  );

  const filteredDistricts = useMemo(() => {
    const q = districtQuery.trim().toLowerCase();
    if (!q) return BD_DISTRICTS;
    return BD_DISTRICTS.filter(
      (d) =>
        d.nameEn.toLowerCase().includes(q) ||
        d.nameBn.toLowerCase().includes(q) ||
        d.divisionEn.toLowerCase().includes(q),
    );
  }, [districtQuery]);

  const selectedDistrict = useMemo(
    () => BD_DISTRICTS.find((d) => d.id === form.district) ?? BD_DISTRICTS[0],
    [form.district],
  );

  const selectedRoleDef = useMemo(() => getRoleDefinition(form.role), [form.role]);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const validateStep2 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = dict.common.validation.nameMin;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = dict.common.validation.emailInvalid;
    }
    if (!BD_PHONE_REGEX.test(form.phone.trim())) {
      nextErrors.phone = dict.common.validation.phoneInvalid;
    }
    if (!form.district) {
      nextErrors.district = dict.common.validation.districtRequired;
    }
    if (form.password.length < 8) {
      nextErrors.password = dict.common.validation.passwordMin;
    }
    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = dict.common.validation.passwordMismatch;
    }
    if (!form.consent) {
      nextErrors.consent = dict.common.validation.consentRequired;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 2 && !validateStep2()) {
      return;
    }
    setStep((prev) => Math.min(5, prev + 1));
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleCreateDemoAccount = () => {
    const displayName = form.name.trim() || (isBn ? selectedRoleDef.demoDefaultName.bn : selectedRoleDef.demoDefaultName.en);
    setSession({
      role: form.role,
      displayName,
    });
    addWelcomeNotification(form.role, displayName, isBn);
    setStep(5);
  };

  const progressPercent = Math.round((step / 5) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#EAF2FF] via-[#F5F9FF] to-[#E6F7F6] dark:from-[#070E1A] dark:via-[#0A1426] dark:to-[#091C24]">
      <GlassNavbar />

      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0E2A5C] dark:text-white">
              {isBn ? 'হেলোকেয়ার ডেমো অ্যাকাউন্ট তৈরি করুন' : 'Create HelloCare Demo Account'}
            </h1>
            <p className="mt-1 text-sm text-[#0E2A5C]/70 dark:text-white/70">
              {isBn
                ? 'ডেমো নিবন্ধন — শুধু ফোন নম্বর ফরম্যাট যাচাই, সম্পূর্ণ ব্রাউজার-ভিত্তিক প্রোটোটাইপ।'
                : 'Demo registration — phone number format check only, 100% browser-based prototype.'}
            </p>
          </div>
          <SimulatedBadge variant="demo" />
        </div>

        {/* Glass progress bar + Stepper */}
        <GlassCard className="mb-6 p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between text-xs font-semibold text-[#0E2A5C]/75 dark:text-white/75">
            <span>
              {isBn ? `ধাপ ${step} / ৫` : `Step ${step} of 5`}
            </span>
            <span>{progressPercent}%</span>
          </div>
          <div className="mb-5 h-2.5 w-full overflow-hidden rounded-full bg-[#0E2A5C]/10 dark:bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1D6FD8] to-[#15AFA8] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <StepperBar steps={steps} currentStep={step} zeroBased={false} />
        </GlassCard>

        <GlassCard className="p-6 sm:p-8">
          {/* Step 1: Choose Role */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#0E2A5C] dark:text-white">
                  {isBn ? 'আপনার ভূমিকা নির্বাচন করুন' : 'Choose your role'}
                </h2>
                <p className="mt-1 text-sm text-[#0E2A5C]/70 dark:text-white/70">
                  {isBn
                    ? 'আপনি কোন ভূমিকায় ড্যাশবোর্ড দেখতে চান তা বাছাই করুন।'
                    : 'Select one of the 6 roles to tailor your demo registration.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ROLES.map((roleDef) => (
                  <RoleCard
                    key={roleDef.id}
                    role={roleDef}
                    selected={form.role === roleDef.id}
                    onClick={() => updateField('role', roleDef.id)}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <Link
                  href="/login"
                  className="text-sm font-medium text-[#1D6FD8] dark:text-[#60A5FA] hover:underline"
                >
                  {isBn ? 'আগে থেকেই অ্যাকাউন্ট আছে? সাইন ইন' : 'Already have an account? Sign in'}
                </Link>
                <PillButton
                  variant="primary"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={handleNext}
                >
                  {isBn ? 'পরবর্তী' : 'Continue'}
                </PillButton>
              </div>
            </div>
          )}

          {/* Step 2: Basic Details */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-[#0E2A5C] dark:text-white">
                  {isBn ? 'মৌলিক তথ্য' : 'Basic details'}
                </h2>
                <p className="mt-1 text-sm text-[#0E2A5C]/70 dark:text-white/70">
                  {isBn
                    ? 'সব ভূমিকার জন্য প্রয়োজনীয় প্রাথমিক তথ্য।'
                    : 'Required information for all demo roles.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                    {isBn ? 'পূর্ণ নাম' : 'Full name'}
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder={isBn ? 'যেমন: রহিম আহমেদ' : 'e.g. Rahim Ahmed'}
                    className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1D6FD8]"
                  />
                  {errors.name && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                    {isBn ? 'ইমেইল' : 'Email'}
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="name@example.com"
                    className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1D6FD8]"
                  />
                  {errors.email && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                    {isBn ? 'মোবাইল নম্বর (01XXXXXXXXX)' : 'Phone (01XXXXXXXXX)'}
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="01712345678"
                    className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1D6FD8]"
                  />
                  {errors.phone && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Searchable District */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                    {isBn ? 'জেলা (খুঁজুন ও নির্বাচন করুন)' : 'District (searchable)'}
                  </label>
                  <div className="relative mb-1.5">
                    <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#0E2A5C]/50 dark:text-white/50" />
                    <input
                      type="text"
                      value={districtQuery}
                      onChange={(e) => setDistrictQuery(e.target.value)}
                      placeholder={isBn ? 'জেলা খুঁজুন...' : 'Search district...'}
                      className="w-full rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 pl-8 pr-3 py-1.5 text-xs text-[#0E2A5C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1D6FD8]"
                    />
                  </div>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0E2A5C]/50 dark:text-white/50" />
                    <select
                      value={form.district}
                      onChange={(e) => updateField('district', e.target.value)}
                      className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 pl-9 pr-3 py-2 text-sm text-[#0E2A5C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1D6FD8]"
                    >
                      {filteredDistricts.map((d) => (
                        <option key={d.id} value={d.id}>
                          {isBn ? `${d.nameBn} (${d.divisionBn})` : `${d.nameEn} (${d.divisionEn})`}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.district && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.district}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                    {isBn ? 'পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)' : 'Password (min 8 chars)'}
                  </label>
                  <input
                    type="password"
                    value={form.password}
                    onChange={(e) => updateField('password', e.target.value)}
                    placeholder="••••••••"
                    className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1D6FD8]"
                  />
                  {errors.password && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                    {isBn ? 'পাসওয়ার্ড নিশ্চিত করুন' : 'Confirm password'}
                  </label>
                  <input
                    type="password"
                    value={form.confirmPassword}
                    onChange={(e) => updateField('confirmPassword', e.target.value)}
                    placeholder="••••••••"
                    className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1D6FD8]"
                  />
                  {errors.confirmPassword && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </div>

              {/* Consent */}
              <div className="pt-1">
                <label className="inline-flex items-start gap-2.5 text-sm text-[#0E2A5C]/85 dark:text-[#EAF2FF]/85 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => updateField('consent', e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#0E2A5C]/30 text-[#1D6FD8] focus:ring-[#1D6FD8]"
                  />
                  <span>
                    {isBn
                      ? 'আমি বুঝেছি এটি একটি সিমুলেটেড প্রোটোটাইপ এবং কোনো আসল চিকিৎসা বা ব্যক্তিগত তথ্য সংরক্ষণ করে না।'
                      : 'I understand this is a simulated prototype and does not store real medical or personal data.'}
                  </span>
                </label>
                {errors.consent && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.consent}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between pt-2">
                <PillButton
                  variant="outline"
                  leftIcon={<ArrowLeft className="h-4 w-4" />}
                  onClick={handleBack}
                >
                  {isBn ? 'পেছনে' : 'Back'}
                </PillButton>
                <PillButton
                  variant="primary"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={handleNext}
                >
                  {isBn ? 'পরবর্তী' : 'Continue'}
                </PillButton>
              </div>
            </div>
          )}

          {/* Step 3: Role-specific fields */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-[#0E2A5C] dark:text-white">
                  {isBn
                    ? `${selectedRoleDef.label.bn} — অতিরিক্ত তথ্য`
                    : `${selectedRoleDef.label.en} — Role Details`}
                </h2>
                <p className="mt-1 text-sm text-[#0E2A5C]/70 dark:text-white/70">
                  {isBn
                    ? 'আপনার নির্বাচিত ভূমিকার জন্য প্রাসঙ্গিক তথ্য দিন।'
                    : 'Provide details tailored to your selected role.'}
                </p>
              </div>

              {form.role === 'patient' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                      {isBn ? 'প্রয়োজনীয় রক্তের গ্রুপ' : 'Needed blood group'}
                    </label>
                    <select
                      value={form.bloodGroup}
                      onChange={(e) => updateField('bloodGroup', e.target.value as BloodGroup)}
                      className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white"
                    >
                      {BLOOD_GROUPS.map((bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                      {isBn ? 'রোগীর সাথে সম্পর্ক' : 'Relation to patient'}
                    </label>
                    <input
                      type="text"
                      value={form.patientRelation}
                      onChange={(e) => updateField('patientRelation', e.target.value)}
                      placeholder={isBn ? 'যেমন: ভাই / স্বজন' : 'e.g. Sibling / Attendant'}
                      className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white"
                    />
                  </div>
                </div>
              )}

              {form.role === 'donor' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                        {isBn ? 'রক্তের গ্রুপ' : 'Blood group'}
                      </label>
                      <select
                        value={form.bloodGroup}
                        onChange={(e) => updateField('bloodGroup', e.target.value as BloodGroup)}
                        className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white"
                      >
                        {BLOOD_GROUPS.map((bg) => (
                          <option key={bg} value={bg}>
                            {bg}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                        {isBn ? 'সর্বশেষ রক্তদানের তারিখ (ঐচ্ছিক)' : 'Last donation date (optional)'}
                      </label>
                      <input
                        type="date"
                        value={form.donorLastDonation}
                        onChange={(e) => updateField('donorLastDonation', e.target.value)}
                        className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white"
                      />
                    </div>
                  </div>
                  <label className="inline-flex items-center gap-2 text-sm text-[#0E2A5C]/85 dark:text-[#EAF2FF]/85 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.donorSelfDeclared}
                      onChange={(e) => updateField('donorSelfDeclared', e.target.checked)}
                      className="h-4 w-4 rounded border-[#0E2A5C]/30 text-[#1D6FD8]"
                    />
                    <span>
                      {isBn
                        ? 'আমি স্ব-ঘোষিতভাবে রক্তদানে আগ্রহী (ডেমো)'
                        : 'I self-declare my availability to donate (demo)'}
                    </span>
                  </label>
                </div>
              )}

              {form.role === 'chw' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                      {isBn ? 'কর্মক্ষেত্র / ইউনিয়ন' : 'Assigned area / Union'}
                    </label>
                    <input
                      type="text"
                      value={form.chwArea}
                      onChange={(e) => updateField('chwArea', e.target.value)}
                      placeholder={isBn ? 'যেমন: মিরপুর-১০' : 'e.g. Mirpur-10'}
                      className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                      {isBn ? 'স্বাস্থ্যকর্মী আইডি (ডেমো)' : 'CHW ID (demo)'}
                    </label>
                    <input
                      type="text"
                      value={form.chwId}
                      onChange={(e) => updateField('chwId', e.target.value)}
                      placeholder="CHW-204"
                      className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white"
                    />
                  </div>
                </div>
              )}

              {form.role === 'hospital' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                      {isBn ? 'হাসপাতাল / ব্লাড ব্যাংকের নাম' : 'Hospital / Blood bank name'}
                    </label>
                    <input
                      type="text"
                      value={form.hospitalName}
                      onChange={(e) => updateField('hospitalName', e.target.value)}
                      placeholder={isBn ? 'যেমন: ঢাকা মেডিকেল (ডেমো)' : 'e.g. Dhaka Medical (Demo)'}
                      className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                      {isBn ? 'রেজিস্ট্রেশন কোড (ডেমো)' : 'Registration code (demo)'}
                    </label>
                    <input
                      type="text"
                      value={form.hospitalLicense}
                      onChange={(e) => updateField('hospitalLicense', e.target.value)}
                      placeholder="HSP-DEMO-01"
                      className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white"
                    />
                  </div>
                </div>
              )}

              {form.role === 'ngo' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                      {isBn ? 'সংস্থার নাম' : 'Organization name'}
                    </label>
                    <input
                      type="text"
                      value={form.ngoName}
                      onChange={(e) => updateField('ngoName', e.target.value)}
                      placeholder={isBn ? 'যেমন: সন্ধানী / বাঁধন (ডেমো)' : 'e.g. Sandhani / Badhan (Demo)'}
                      className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                      {isBn ? 'কার্যক্রমের ক্ষেত্র' : 'Focus area'}
                    </label>
                    <input
                      type="text"
                      value={form.ngoFocus}
                      onChange={(e) => updateField('ngoFocus', e.target.value)}
                      placeholder={isBn ? 'জরুরি রক্ত ও স্বাস্থ্য সহায়তা' : 'Emergency blood & health relay'}
                      className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white"
                    />
                  </div>
                </div>
              )}

              {form.role === 'admin' && (
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]">
                    {isBn ? 'প্রশাসনিক বিভাগ (ডেমো)' : 'Admin department (demo)'}
                  </label>
                  <input
                    type="text"
                    value={form.adminDepartment}
                    onChange={(e) => updateField('adminDepartment', e.target.value)}
                    placeholder={isBn ? 'সিস্টেম ও ডেটা তদারকি' : 'System & data oversight'}
                    className="w-full min-h-[44px] rounded-xl border border-[#0E2A5C]/15 dark:border-white/15 bg-white/80 dark:bg-[#0A1426]/80 px-3.5 py-2 text-sm text-[#0E2A5C] dark:text-white"
                  />
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <PillButton
                  variant="outline"
                  leftIcon={<ArrowLeft className="h-4 w-4" />}
                  onClick={handleBack}
                >
                  {isBn ? 'পেছনে' : 'Back'}
                </PillButton>
                <PillButton
                  variant="primary"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={handleNext}
                >
                  {isBn ? 'পর্যালোচনা করুন' : 'Review'}
                </PillButton>
              </div>
            </div>
          )}

          {/* Step 4: Review Summary */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#0E2A5C] dark:text-white">
                  {isBn ? 'তথ্য যাচাই ও সারসংক্ষেপ' : 'Review summary'}
                </h2>
                <p className="mt-1 text-sm text-[#0E2A5C]/70 dark:text-white/70">
                  {isBn
                    ? 'গোপনীয়তার জন্য ফোন নম্বর মাস্ক করা হয়েছে।'
                    : 'Phone numbers are masked for privacy.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-[#0E2A5C]/5 dark:bg-white/5 p-5 border border-[#0E2A5C]/10 dark:border-white/10 text-sm">
                <div>
                  <span className="block text-xs text-[#0E2A5C]/60 dark:text-white/60">
                    {isBn ? 'ভূমিকা' : 'Role'}
                  </span>
                  <span className="font-semibold text-[#0E2A5C] dark:text-white">
                    {isBn ? selectedRoleDef.label.bn : selectedRoleDef.label.en}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#0E2A5C]/60 dark:text-white/60">
                    {isBn ? 'নাম' : 'Name'}
                  </span>
                  <span className="font-semibold text-[#0E2A5C] dark:text-white">
                    {form.name}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#0E2A5C]/60 dark:text-white/60">
                    {isBn ? 'ইমেইল' : 'Email'}
                  </span>
                  <span className="font-semibold text-[#0E2A5C] dark:text-white">
                    {form.email}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#0E2A5C]/60 dark:text-white/60">
                    {isBn ? 'ফোন (মাস্ক করা)' : 'Phone (masked)'}
                  </span>
                  <span className="font-mono font-semibold text-[#0E2A5C] dark:text-white">
                    {maskPhone(form.phone)}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#0E2A5C]/60 dark:text-white/60">
                    {isBn ? 'জেলা' : 'District'}
                  </span>
                  <span className="font-semibold text-[#0E2A5C] dark:text-white">
                    {isBn ? selectedDistrict.nameBn : selectedDistrict.nameEn}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <PillButton
                  variant="outline"
                  leftIcon={<ArrowLeft className="h-4 w-4" />}
                  onClick={handleBack}
                >
                  {isBn ? 'পেছনে' : 'Back'}
                </PillButton>
                <PillButton
                  variant="primary"
                  leftIcon={<Sparkles className="h-4 w-4" />}
                  onClick={handleCreateDemoAccount}
                >
                  {isBn ? 'ডেমো অ্যাকাউন্ট তৈরি করুন' : 'Create demo account'}
                </PillButton>
              </div>
            </div>
          )}

          {/* Step 5: Done */}
          {step === 5 && (
            <div className="py-6 text-center space-y-5">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#15AFA8]/15 text-[#15AFA8]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-[#0E2A5C] dark:text-white">
                  {isBn ? 'ডেমো অ্যাকাউন্ট তৈরি হয়েছে!' : 'Demo account created!'}
                </h2>
                <p className="text-sm text-[#0E2A5C]/75 dark:text-white/75">
                  {isBn ? 'নির্বাচিত ভূমিকা: ' : 'Active role: '}
                  <span className="font-semibold text-[#1D6FD8] dark:text-[#60A5FA]">
                    {isBn ? selectedRoleDef.label.bn : selectedRoleDef.label.en}
                  </span>
                </p>
              </div>

              <div className="pt-2">
                <PillButton
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => router.push(selectedRoleDef.dashboardRoute)}
                >
                  {isBn ? 'আমার ড্যাশবোর্ডে যান' : 'Go to my dashboard'}
                </PillButton>
              </div>
            </div>
          )}
        </GlassCard>
      </main>

      <Footer />
    </div>
  );
}
