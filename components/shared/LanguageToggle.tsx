'use client';

import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';

export interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const dict = useT();
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label={dict.navbar.languageLabel}
      className={cn(
        'glass-pill inline-flex items-center rounded-full border border-white/70 bg-white/75 p-1 backdrop-blur-md',
        'dark:border-white/15 dark:bg-white/10',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={cn(
          'inline-flex min-h-[36px] min-w-[44px] items-center justify-center rounded-full px-3 text-sm font-semibold transition-colors cursor-pointer',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]',
          lang === 'en'
            ? 'bg-[#1D6FD8] text-white shadow-sm'
            : 'text-[#0E2A5C] hover:bg-[#1D6FD8]/10 dark:text-[#EAF2FF] dark:hover:bg-white/10',
        )}
      >
        {dict.navbar.switchToEn}
      </button>

      <span
        aria-hidden="true"
        className="mx-0.5 h-4 w-px bg-slate-300/80 dark:bg-white/20"
      />

      <button
        type="button"
        onClick={() => setLang('bn')}
        aria-pressed={lang === 'bn'}
        className={cn(
          'inline-flex min-h-[36px] min-w-[44px] items-center justify-center rounded-full px-3 text-sm font-semibold transition-colors cursor-pointer',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]',
          lang === 'bn'
            ? 'bg-[#1D6FD8] text-white shadow-sm'
            : 'text-[#0E2A5C] hover:bg-[#1D6FD8]/10 dark:text-[#EAF2FF] dark:hover:bg-white/10',
        )}
      >
        {dict.navbar.switchToBn}
      </button>
    </div>
  );
}

export default LanguageToggle;
