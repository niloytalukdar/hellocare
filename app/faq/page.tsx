'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useT } from '@/lib/i18n/useT';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/shared/GlassCard';
import { cn } from '@/lib/cn';

export default function FaqPage() {
  const dict = useT();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col">
      <GlassNavbar />
      <main className="mx-auto w-full max-w-[1100px] flex-1 space-y-8 px-4 pt-28 pb-16 sm:px-6">
        <div className="space-y-3">
          <h1 className="text-3xl font-extrabold text-[#0E2A5C] sm:text-4xl dark:text-[#EAF2FF]">
            {dict.faq.title}
          </h1>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {dict.faq.subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {dict.faq.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <GlassCard key={idx} className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full min-h-[56px] items-center justify-between gap-4 p-5 text-left font-semibold text-[#0E2A5C] dark:text-[#EAF2FF] cursor-pointer"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 shrink-0 transition-transform duration-200',
                      isOpen && 'rotate-180',
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-200/70 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-700 dark:border-white/10 dark:text-slate-300">
                    {item.answer}
                  </div>
                )}
              </GlassCard>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
