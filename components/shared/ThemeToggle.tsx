'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/cn';
import { useT } from '@/lib/i18n/useT';

export interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

export function ThemeToggle({ showLabel = false, className }: ThemeToggleProps) {
  const dict = useT();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === 'dark';
  const nextLabel = isDark ? dict.navbar.lightMode : dict.navbar.darkMode;

  const handleToggle = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={`${dict.navbar.themeLabel}: ${nextLabel}`}
      title={`${dict.navbar.themeLabel}: ${nextLabel}`}
      className={cn(
        'glass-pill inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-white/70 bg-white/75 px-3 text-[#0E2A5C] backdrop-blur-md transition-colors hover:bg-[#1D6FD8]/10',
        'dark:border-white/15 dark:bg-white/10 dark:text-[#EAF2FF] dark:hover:bg-white/15',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] cursor-pointer',
        className,
      )}
    >
      {isDark ? (
        <Sun className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5 shrink-0 text-[#0E2A5C]" aria-hidden="true" />
      )}
      {showLabel && (
        <span className="text-sm font-semibold">
          {isDark ? dict.navbar.darkMode : dict.navbar.lightMode}
        </span>
      )}
    </button>
  );
}

export default ThemeToggle;
