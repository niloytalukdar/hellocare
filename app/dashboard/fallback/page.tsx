'use client';

import Link from 'next/link';
import {
  Building2,
  Compass,
  HeartHandshake,
  Hospital,
  Info,
  PhoneCall,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';

export default function FallbackPage() {
  const dict = useT();
  const { lang } = useLanguage();

  const options = [
    {
      title: lang === 'bn' ? 'হাসপাতাল ডেস্কে যোগাযোগ করুন' : 'Contact hospital blood desk',
      desc: lang === 'bn'
        ? 'রোগী যে হাসপাতালে ভর্তি আছেন, সেখানকার ব্লাড ব্যাংক বা ডিউটি অফিসারের সাথে কথা বলুন।'
        : 'Speak directly with the admitting hospital blood bank or duty officer.',
      icon: Hospital,
      href: '/dashboard/requests',
    },
    {
      title: lang === 'bn' ? 'ব্লাড ব্যাংক ডিরেক্টরি' : 'Blood bank directory',
      desc: lang === 'bn'
        ? 'কাছাকাছি ডেমো ব্লাড ব্যাংক ও সময়সূচি দেখুন।'
        : 'Browse nearby demo blood banks and operating hours.',
      icon: Building2,
      href: '/dashboard/blood-banks',
    },
    {
      title: lang === 'bn' ? 'অনুসন্ধান পরিসর বাড়ান' : 'Expand search',
      desc: lang === 'bn'
        ? 'পাশের জেলা বা বৃহত্তর দূরত্বের ব্যান্ডে সম্ভাব্য দাতা খুঁজুন।'
        : 'Look for potential donors in adjacent districts or wider distance bands.',
      icon: Compass,
      href: '/dashboard/matching',
    },
    {
      title: lang === 'bn' ? 'CHW সহায়তা নিন' : 'Community Health Worker (CHW) help',
      desc: lang === 'bn'
        ? 'স্থানীয় স্বাস্থ্যকর্মীর মাধ্যমে সমন্বয় সহায়তা অনুরোধ করুন।'
        : 'Request coordination assistance from a community health worker.',
      icon: HeartHandshake,
      href: '/dashboard/patient',
    },
  ];

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">
          {dict.navbar.fallback ?? (lang === 'bn' ? 'বিকল্প সহায়তা' : 'Fallback options')}
        </h1>
        <SimulatedBadge />
      </div>

      {/* Calm Card */}
      <div className="glass-card rounded-2xl p-6 space-y-2 border-sky-500/30 bg-sky-500/5">
        <h2 className="text-lg font-semibold">
          {lang === 'bn' ? 'এখনও কোনো সাড়া পাওয়া যায়নি' : 'No responses yet'}
        </h2>
        <p className="text-sm text-text-secondary leading-relaxed">
          {lang === 'bn'
            ? 'চিন্তার কিছু নেই — দাতাদের সাড়া পেতে কখনো কখনো কিছুটা সময় লাগে। ইতিমধ্যে নিচের সমন্বয় বিকল্পগুলো ব্যবহার করতে পারেন।'
            : 'It can take a little time for donors to respond. In the meantime, you can explore the coordination options below.'}
        </p>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map((opt) => {
          const Icon = opt.icon;
          return (
            <Link
              key={opt.title}
              href={opt.href}
              className="glass-card rounded-2xl p-5 hover:border-brand-primary/40 transition flex items-start gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">{opt.title}</h3>
                <p className="text-xs text-text-secondary mt-1">{opt.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* 999 Card */}
      <div className="glass-card rounded-2xl p-5 border-[#1D6FD8]/25 bg-rose-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold text-base text-[#1D6FD8] dark:text-rose-400">
            {lang === 'bn' ? 'জাতীয় জরুরি সেবা: ৯৯৯' : 'National emergency: 999'}
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            {lang === 'bn'
              ? 'জরুরি চিকিৎসা সহায়তার জন্য সরাসরি ৯৯৯-এ কল করুন।'
              : 'Call 999 directly for urgent medical emergency support.'}
          </p>
        </div>
        <a
          href="tel:999"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D6FD8] text-white text-sm font-semibold hover:bg-[#1860BE] transition shrink-0"
        >
          <PhoneCall className="w-4 h-4" />
          999
        </a>
      </div>

      {/* Coordination Note */}
      <div className="glass-panel rounded-xl p-4 flex items-start gap-2.5 text-xs text-text-secondary">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-brand-primary" />
        <span>
          {lang === 'bn'
            ? 'এগুলো কেবল সমন্বয় বিকল্প, রক্তের প্রাপ্যতার কোনো নিশ্চয়তা নয়।'
            : 'These are coordination options, not a guarantee.'}
        </span>
      </div>
    </div>
  );
}
