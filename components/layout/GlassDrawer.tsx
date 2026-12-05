'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { LanguageToggle } from '@/components/shared/LanguageToggle';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { ThemeToggle } from '@/components/shared/ThemeToggle';

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface GlassDrawerProps {
  open: boolean;
  onClose: () => void;
  links?: readonly NavLinkItem[];
  activeHref?: string;
}

export function GlassDrawer({
  open,
  onClose,
  links,
  activeHref,
}: GlassDrawerProps) {
  const dict = useT();
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [hash, setHash] = useState('');

  useEffect(() => {
    const syncHash = () => {
      if (typeof window !== 'undefined') {
        setHash(window.location.hash);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const resolvedLinks: readonly NavLinkItem[] = links ?? [
    {
      id: 'problem',
      label: t('navbar.problem', lang === 'bn' ? 'সমস্যা' : 'Problem'),
      href: '/#problem',
    },
    {
      id: 'how-it-works',
      label: dict.navbar.howItWorks,
      href: '/how-it-works',
    },
    {
      id: 'features',
      label: t('navbar.features', lang === 'bn' ? 'বৈশিষ্ট্য' : 'Features'),
      href: '/#features',
    },
    {
      id: 'for-whom',
      label: t('navbar.forWhom', lang === 'bn' ? 'যাদের জন্য' : 'For whom'),
      href: '/#for-whom',
    },
    {
      id: 'about',
      label: dict.navbar.about,
      href: '/about',
    },
    {
      id: 'faq',
      label: t('navbar.faq', lang === 'bn' ? 'জিজ্ঞাসা' : 'FAQ'),
      href: '/#faq',
    },
  ];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={dict.navbar.openMenu}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A1426]/45 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.24,
              ease: 'easeOut',
            }}
            className={cn(
              'glass relative z-10 flex h-full w-full max-w-xs sm:max-w-sm flex-col overflow-y-auto',
              'bg-white/92 dark:bg-[#0A1426]/95 backdrop-blur-2xl',
              'border-l border-white/75 dark:border-white/12 p-5 shadow-2xl',
            )}
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200/70 pb-4 dark:border-white/10">
              <Link
                href="/"
                onClick={onClose}
                className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]"
              >
                <BrandLogo size="sm" />
              </Link>

              <button
                type="button"
                onClick={onClose}
                aria-label={dict.navbar.closeMenu}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4">
              <SimulatedBadge label={dict.navbar.demoModeBadge} variant="demo" />
            </div>

            <nav aria-label={dict.footer.navigationTitle} className="mt-4 flex-1 space-y-1.5">
              {resolvedLinks.map((item) => {
                const isActive =
                  activeHref === item.href ||
                  (hash && item.href.endsWith(hash));

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      'flex min-h-[44px] items-center justify-between rounded-2xl px-4 py-2.5 text-base font-semibold transition-colors',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]',
                      isActive
                        ? 'bg-[#1D6FD8]/12 text-[#1D6FD8] dark:bg-[#1D6FD8]/25 dark:text-[#BAE6FD]'
                        : 'text-[#0E2A5C] hover:bg-slate-900/5 dark:text-[#EAF2FF] dark:hover:bg-white/10',
                    )}
                  >
                    <span>{item.label}</span>
                    <ExternalLink
                      className="h-4 w-4 opacity-50"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 space-y-4 border-t border-slate-200/70 pt-5 dark:border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <LanguageToggle />
                <ThemeToggle showLabel />
              </div>

              <Link
                href="/role"
                onClick={onClose}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#1D6FD8] px-6 py-3 text-base font-semibold text-white shadow-[0_6px_20px_rgba(29,111,216,0.3)] transition-colors hover:bg-[#175BB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]"
              >
                {dict.common.buttons.getStarted}
              </Link>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export default GlassDrawer;
