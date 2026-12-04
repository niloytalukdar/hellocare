'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Lock, Mail, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { cn } from '@/lib/cn';
import { setSession } from '@/lib/session';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/shared/GlassCard';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { PillButton } from '@/components/shared/PillButton';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { LoginIllustration } from '@/components/illustrations/LoginIllustration';

type LoginFormValues = {
  email: string;
  password: string;
  rememberMe?: boolean;
};

export default function LoginPage() {
  const router = useRouter();
  const dict = useT();
  const { lang } = useLanguage();
  const isBn = lang === 'bn';

  const [showPassword, setShowPassword] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const schema = z.object({
    email: z
      .string()
      .trim()
      .email(isBn ? dict.common.validation.emailInvalid : dict.common.validation.emailInvalid),
    password: z
      .string()
      .min(
        6,
        isBn
          ? 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে'
          : 'Password must be at least 6 characters',
      ),
    rememberMe: z.boolean().optional(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(schema) as never,
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true,
    },
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const onSubmit = (values: LoginFormValues) => {
    const nameFromEmail = values.email.split('@')[0] || 'Demo User';
    setSession({
      role: 'patient',
      displayName: nameFromEmail,
    });
    router.push('/role');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#EAF2FF] via-[#F5F9FF] to-[#E6F7F6] dark:from-[#070E1A] dark:via-[#0A1426] dark:to-[#091C24]">
      <GlassNavbar />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12 flex items-center justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left blue glass-on-gradient panel */}
          <div className="lg:col-span-6 relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0E2A5C] via-[#1D6FD8] to-[#15AFA8] p-6 sm:p-10 text-white shadow-[0_20px_50px_rgba(14,42,92,0.28)] flex flex-col justify-between">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#15AFA8]/30 blur-3xl"
            />

            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-3 rounded-2xl bg-white/15 backdrop-blur-md px-4 py-2 border border-white/25">
                <BrandLogo size="sm" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
                {isBn
                  ? 'নিরাপদ ও স্বচ্ছ জরুরি স্বাস্থ্য সমন্বয়'
                  : 'Safe, transparent emergency health coordination'}
              </h1>
              <p className="text-sm sm:text-base text-white/85 max-w-md">
                {isBn
                  ? 'হেলোকেয়ার ডেমোতে সাইন ইন করুন এবং আপনার ভূমিকা নির্বাচন করে ড্যাশবোর্ড দেখুন।'
                  : 'Sign in to the HelloCare prototype and choose your role to explore the coordinated dashboard.'}
              </p>
            </div>

            <div className="relative z-10 mt-6 max-w-md mx-auto w-full">
              <LoginIllustration />
            </div>
          </div>

          {/* Right glass card */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <GlassCard className="p-6 sm:p-8">
              {/* Demo banner */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-amber-500/12 border border-amber-500/30 px-4 py-2.5">
                <span className="text-xs sm:text-sm font-medium text-amber-900 dark:text-amber-200">
                  {isBn ? 'ডেমো — কোনো আসল লগইন নয়' : 'Demo — no real login'}
                </span>
                <SimulatedBadge variant="demo" />
              </div>

              {/* Tabs */}
              <div
                role="tablist"
                aria-label={isBn ? 'অথেনটিকেশন ট্যাব' : 'Authentication tabs'}
                className="mb-6 grid grid-cols-2 gap-2 rounded-full bg-[#0E2A5C]/5 dark:bg-white/5 p-1 border border-white/60 dark:border-white/10"
              >
                <span
                  role="tab"
                  aria-selected="true"
                  className="flex min-h-[44px] items-center justify-center rounded-full bg-[#1D6FD8] text-white text-sm font-semibold shadow-sm"
                >
                  {isBn ? 'সাইন ইন' : 'Sign in'}
                </span>
                <Link
                  href="/register"
                  role="tab"
                  aria-selected="false"
                  className="flex min-h-[44px] items-center justify-center rounded-full text-sm font-semibold text-[#0E2A5C] dark:text-[#EAF2FF] hover:bg-white/60 dark:hover:bg-white/10 transition-colors"
                >
                  {isBn ? 'সাইন আপ' : 'Sign up'}
                </Link>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                {/* Email */}
                <div>
                  <label
                    htmlFor="login-email"
                    className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]"
                  >
                    {isBn ? 'ইমেইল ঠিকানা' : 'Email address'}
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0E2A5C]/50 dark:text-white/50" />
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      placeholder="name@example.com"
                      {...register('email')}
                      className={cn(
                        'w-full min-h-[44px] rounded-xl border bg-white/80 dark:bg-[#0A1426]/80 pl-10 pr-4 py-2.5 text-sm text-[#0E2A5C] dark:text-white placeholder:text-[#0E2A5C]/40 dark:placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#1D6FD8]',
                        errors.email
                          ? 'border-red-500'
                          : 'border-[#0E2A5C]/15 dark:border-white/15',
                      )}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="login-password"
                    className="mb-1.5 block text-sm font-medium text-[#0E2A5C] dark:text-[#EAF2FF]"
                  >
                    {isBn ? 'পাসওয়ার্ড' : 'Password'}
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0E2A5C]/50 dark:text-white/50" />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="••••••••"
                      {...register('password')}
                      className={cn(
                        'w-full min-h-[44px] rounded-xl border bg-white/80 dark:bg-[#0A1426]/80 pl-10 pr-11 py-2.5 text-sm text-[#0E2A5C] dark:text-white placeholder:text-[#0E2A5C]/40 dark:placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#1D6FD8]',
                        errors.password
                          ? 'border-red-500'
                          : 'border-[#0E2A5C]/15 dark:border-white/15',
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword
                          ? isBn
                            ? 'পাসওয়ার্ড লুকান'
                            : 'Hide password'
                          : isBn
                            ? 'পাসওয়ার্ড দেখুন'
                            : 'Show password'
                      }
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg text-[#0E2A5C]/60 hover:bg-[#0E2A5C]/10 dark:text-white/60 dark:hover:bg-white/10"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Remember me + Forgot password */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <label className="inline-flex items-center gap-2 text-sm text-[#0E2A5C]/80 dark:text-[#EAF2FF]/80 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register('rememberMe')}
                      className="h-4 w-4 rounded border-[#0E2A5C]/30 text-[#1D6FD8] focus:ring-[#1D6FD8]"
                    />
                    <span>{isBn ? 'আমাকে মনে রাখুন' : 'Remember me'}</span>
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        isBn
                          ? 'শুধুমাত্র ডেমো: পাসওয়ার্ড রিসেট সংযুক্ত নয়।'
                          : 'Demo only: password reset is not connected.',
                      )
                    }
                    className="text-sm font-medium text-[#1D6FD8] dark:text-[#60A5FA] hover:underline"
                  >
                    {isBn ? 'পাসওয়ার্ড ভুলে গেছেন?' : 'Forgot password?'}
                  </button>
                </div>

                {/* Solid blue Sign in button */}
                <PillButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={isSubmitting}
                >
                  {isBn ? 'সাইন ইন করুন' : 'Sign in'}
                </PillButton>

                {/* Disabled Google button with tooltip */}
                <div className="relative group">
                  <button
                    type="button"
                    disabled
                    title={isBn ? 'প্রোটোটাইপে সংযুক্ত নয়' : 'Not connected in prototype'}
                    aria-label={isBn ? 'গুগল দিয়ে সাইন ইন (প্রোটোটাইপে সংযুক্ত নয়)' : 'Continue with Google (Not connected in prototype)'}
                    className="flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full border border-[#0E2A5C]/15 dark:border-white/15 bg-white/50 dark:bg-white/5 px-5 py-2.5 text-sm font-medium text-[#0E2A5C]/50 dark:text-white/40 cursor-not-allowed"
                  >
                    <svg className="h-4 w-4 opacity-60" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
                      />
                    </svg>
                    <span>{isBn ? 'গুগল দিয়ে চালিয়ে যান' : 'Continue with Google'}</span>
                  </button>
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#0E2A5C] px-2.5 py-1 text-xs text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100"
                  >
                    {isBn ? 'প্রোটোটাইপে সংযুক্ত নয়' : 'Not connected in prototype'}
                  </span>
                </div>
              </form>

              {toastMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 flex items-center gap-2 rounded-xl bg-[#0E2A5C] text-white px-4 py-2.5 text-xs sm:text-sm shadow-lg"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#15AFA8] shrink-0" />
                  <span>{toastMessage}</span>
                </div>
              )}
            </GlassCard>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
