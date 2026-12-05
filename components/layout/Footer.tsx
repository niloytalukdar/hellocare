'use client';

import Link from 'next/link';
import { Github } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { BrandLogo } from '@/components/shared/BrandLogo';

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const dict = useT();
  const { lang } = useLanguage();
  const isBn = lang === 'bn';

  const productLinks = [
    { href: '/problem', label: dict.navbar.problem },
    { href: '/how-it-works', label: dict.navbar.howItWorks },
    { href: '/features', label: dict.navbar.features },
    { href: '/for-whom', label: dict.navbar.forWhom },
    { href: '/faq', label: dict.navbar.faq },
  ];

  const helpLinks = [
    { href: '/dashboard/help', label: isBn ? 'সহায়তা কেন্দ্র' : 'Help centre' },
    { href: '/privacy', label: dict.navbar.privacy },
    { href: '/disclaimer', label: dict.disclaimer.title },
    { href: '/login', label: isBn ? 'সাইন ইন' : 'Sign in' },
  ];

  const companyLinks = [
    { href: '/about', label: dict.navbar.about, external: false },
    {
      href: 'https://github.com/hellocare/hellocare',
      label: 'GitHub',
      external: true,
    },
    { href: '/about#team', label: isBn ? 'টিম' : 'Team', external: false },
  ];

  return (
    <footer className={cn('relative mt-20 px-4 pb-8 sm:px-6', className)}>
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] border border-white/80 bg-white/45 px-6 py-10 shadow-[0_20px_50px_rgba(29,111,216,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl sm:px-10 sm:py-12 dark:border-white/15 dark:bg-[#0D1A33]/55 dark:shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]">
        {/* Ambient glass glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#1D6FD8]/15 blur-3xl dark:bg-[#5BA0FF]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#15AFA8]/15 blur-3xl dark:bg-[#15AFA8]/10"
        />
        {/* Top subtle accent line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#1D6FD8]/50 to-transparent dark:via-[#5BA0FF]/50"
        />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-5">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]"
            >
              <BrandLogo size="md" />
            </Link>

            <p className="text-base font-semibold tracking-tight text-[#0E2A5C] dark:text-[#EAF2FF]">
              Care Today. Healthier Tomorrow.
            </p>

            <p className="max-w-sm text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {isBn
                ? 'বাংলাদেশে জরুরি রক্তের অনুরোধ সমন্বয়ের জন্য একটি বাংলা-প্রথম প্ল্যাটফর্ম।'
                : 'A Bangla-first coordination platform for urgent blood requests in Bangladesh.'}
            </p>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#0E2A5C]/80 dark:text-[#9FB0C8]">
                {isBn ? 'প্রোডাক্ট' : 'Product'}
              </h2>
              <ul className="space-y-1">
                {productLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center text-base font-medium text-slate-700 transition-colors hover:text-[#1D6FD8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:text-slate-300 dark:hover:text-[#5BA0FF]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#0E2A5C]/80 dark:text-[#9FB0C8]">
                {isBn ? 'সহায়তা' : 'Help'}
              </h2>
              <ul className="space-y-1">
                {helpLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center text-base font-medium text-slate-700 transition-colors hover:text-[#1D6FD8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:text-slate-300 dark:hover:text-[#5BA0FF]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#0E2A5C]/80 dark:text-[#9FB0C8]">
                {isBn ? 'প্রতিষ্ঠান' : 'Company'}
              </h2>
              <ul className="space-y-1">
                {companyLinks.map((item) => (
                  <li key={item.href}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-medium text-slate-700 transition-colors hover:text-[#1D6FD8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:text-slate-300 dark:hover:text-[#5BA0FF]"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>{item.label}</span>
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="inline-flex min-h-[44px] items-center text-base font-medium text-slate-700 transition-colors hover:text-[#1D6FD8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:text-slate-300 dark:hover:text-[#5BA0FF]"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200/70 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {isBn
              ? 'HelloCare জরুরি অনুরোধ সমন্বয় করে। এটি রোগ নির্ণয়, ওষুধ প্রেসক্রিপশন, দাতার যোগ্যতা নিশ্চিত করা বা রক্তের নিশ্চয়তা দেয় না। চূড়ান্ত সিদ্ধান্ত যোগ্য চিকিৎসক ও হাসপাতাল বা ব্লাড ব্যাংক কর্মীদের।'
              : 'HelloCare coordinates urgent requests. It does not diagnose, prescribe, certify donor eligibility or guarantee blood. Final decisions rest with qualified doctors and hospital or blood-bank staff.'}
          </p>
          <p className="shrink-0 text-sm font-medium text-slate-500 dark:text-slate-400">
            © 2026 HelloCare. Prototype.
          </p>
        </div>
      </div>
    </footer>
  );
}
