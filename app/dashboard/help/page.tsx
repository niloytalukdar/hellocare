'use client';

import { useState } from 'react';
import { HelpCircle, Search, Mail, PhoneCall } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { cn } from '@/lib/cn';

const FAQS = [
  {
    q: 'Is HelloCare connected to live hospital databases?',
    qBn: 'হ্যালোকেয়ার কি লাইভ হাসপাতালের ডাটাবেসের সাথে যুক্ত?',
    a: 'No. This prototype uses simulated demo data only. Always verify directly with hospitals or emergency services.',
    aBn: 'না। এই প্রোটোটাইপটি শুধুমাত্র সিমুলেটেড ডেমো তথ্য ব্যবহার করে। সর্বদা হাসপাতাল বা জরুরি সেবার সাথে সরাসরি যাচাই করুন।',
  },
  {
    q: 'Why are phone numbers masked?',
    qBn: 'ফোন নম্বর কেন আংশিক আড়াল করা থাকে?',
    a: 'To protect privacy in demo views, phone numbers are masked using our privacy helper.',
    aBn: 'ডেমো ভিউতে গোপনীয়তা রক্ষার জন্য ফোন নম্বরগুলো আংশিকভাবে আড়াল করা হয়।',
  },
  {
    q: 'How do I switch roles in this prototype?',
    qBn: 'এই প্রোটোটাইপে কীভাবে রোল পরিবর্তন করব?',
    a: 'You can switch roles from the sign-in or role switcher flow to preview Donor, CHW, Hospital, NGO, and Admin views.',
    aBn: 'ডোনার, সিএইচডব্লিউ, হাসপাতাল, এনজিও এবং অ্যাডমিন ভিউ দেখতে সাইন-ইন বা রোল সুইচার ব্যবহার করুন।',
  },
];

const GLASS_CARD =
  'rounded-2xl border border-white/40 bg-white/75 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/65';

export default function HelpPage() {
  const { language } = useLanguage();
  const isBn = language === 'bn';
  const [query, setQuery] = useState('');

  const filtered = FAQS.filter((item) => {
    const text = `${item.q} ${item.a} ${item.qBn} ${item.aBn}`.toLowerCase();
    return text.includes(query.toLowerCase());
  });

  return (
    <div className="space-y-6">
      <div className={GLASS_CARD}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-sky-600 dark:text-sky-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              {isBn ? 'সহায়তা ও জিজ্ঞাসা' : 'Help & FAQ'}
            </h1>
          </div>
          <SimulatedBadge variant="demo" />
        </div>

        <div className="relative mt-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isBn ? 'প্রশ্ন খুঁজুন...' : 'Search FAQ...'}
            className="w-full rounded-xl border border-slate-300 bg-white/80 py-2.5 pl-9 pr-4 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((item, idx) => (
          <div key={idx} className={GLASS_CARD}>
            <h2 className="font-semibold text-slate-900 dark:text-white">
              {isBn ? item.qBn : item.q}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {isBn ? item.aBn : item.a}
            </p>
          </div>
        ))}
      </div>

      {/* Support Card */}
      <div className={cn(GLASS_CARD, 'grid grid-cols-1 gap-4 md:grid-cols-2')}>
        <div className="flex items-start gap-3">
          <Mail className="mt-0.5 h-5 w-5 text-sky-600" />
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {isBn ? 'সাপোর্ট ইমেইল (প্লেসহোল্ডার)' : 'Support Contact (Placeholder)'}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">support@hellocare.example</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <PhoneCall className="mt-0.5 h-5 w-5 text-rose-600" />
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {isBn ? 'জরুরি সেবা নোট' : 'Emergency Note'}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {isBn
                ? 'জরুরি চিকিৎসায় বাংলাদেশে ৯৯৯-এ কল করুন।'
                : 'In an emergency in Bangladesh, always call 999 directly.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
