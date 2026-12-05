'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { LanguageToggle } from '@/components/shared/LanguageToggle';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { GlassDrawer, type NavLinkItem } from './GlassDrawer';

export interface GlassNavbarProps {
  className?: string;
}

export function GlassNavbar({ className }: GlassNavbarProps) {
  const dict = useT();
  const { lang, t } = useLanguage();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState('');

  useEffect(() => {
    const syncHash = () => {
      if (typeof window !== 'undefined') {
        setCurrentHash(window.location.hash);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const isLanding = pathname === '/';

  const navLinks: readonly NavLinkItem[] = [
    {
      id: 'home',
      label: dict.navbar.home,
      href: '/',
    },
    {
      id: 'problem',
      label: t('navbar.problem', lang === 'bn' ? 'সমস্যা' : 'Problem'),
      href: '/problem',
    },
    {
      id: 'how-it-works',
      label: dict.navbar.howItWorks,
      href: '/how-it-works',
    },
    {
      id: 'features',
      label: t('navbar.features', lang === 'bn' ? 'বৈশিষ্ট্য' : 'Features'),
      href: '/features',
    },
    {
      id: 'for-whom',
      label: t('navbar.forWhom', lang === 'bn' ? 'যাদের জন্য' : 'For whom'),
      href: '/for-whom',
    },
    {
      id: 'about',
      label: dict.navbar.about,
      href: '/about',
    },
    {
      id: 'faq',
      label: t('navbar.faq', lang === 'bn' ? 'জিজ্ঞাসা' : 'FAQ'),
      href: '/faq',
    },
  ];

  const isLinkActive = (item: NavLinkItem): boolean => {
    if (item.href === pathname) return true;
    if (currentHash && item.href === currentHash) return true;
    if (currentHash && item.href === `/${currentHash}`) return true;
    return false;
  };

  return (
    <>
      <header
        className={cn(
          'sticky top-3 z-40 mx-auto w-full max-w-[1400px] px-3 sm:px-4',
          className,
        )}
      >
        <div
          className={cn(
            'glass glass-pill flex min-h-[60px] items-center justify-between gap-3 rounded-full px-3.5 py-2 sm:px-5',
            'bg-white/40 dark:bg-[#0D1A33]/50 backdrop-blur-2xl',
            'border border-white/85 dark:border-white/15',
            'shadow-[0_12px_36px_rgba(29,111,216,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]',
          )}
        >
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-full px-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]"
          >
            <BrandLogo size="md" />
          </Link>

          <nav
            aria-label={dict.footer.navigationTitle}
            className="hidden min-[900px]:flex items-center gap-1"
          >
            {navLinks.map((item) => {
              const active = isLinkActive(item);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    if (item.href.startsWith('#')) {
                      setCurrentHash(item.href);
                    }
                  }}
                  className={cn(
                    'inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]',
                    active
                      ? 'bg-[#1D6FD8]/12 text-[#1D6FD8] dark:bg-[#1D6FD8]/25 dark:text-[#BAE6FD]'
                      : 'text-[#0E2A5C] hover:bg-[#1D6FD8]/8 dark:text-[#EAF2FF] dark:hover:bg-white/10',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden min-[900px]:flex items-center gap-2 shrink-0">
            <LanguageToggle />
            <ThemeToggle />
            <Link
              href="/role"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#1D6FD8] px-5 py-2 text-sm sm:text-base font-semibold text-white shadow-[0_6px_20px_rgba(29,111,216,0.3)] whitespace-nowrap transition-colors hover:bg-[#175BB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8]"
            >
              {dict.common.buttons.getStarted}
            </Link>
          </div>

          <div className="flex min-[900px]:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={dict.navbar.openMenu}
              aria-expanded={drawerOpen}
              className="glass-pill inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/75 text-[#0E2A5C] transition-colors hover:bg-[#1D6FD8]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:border-white/15 dark:bg-white/10 dark:text-[#EAF2FF] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <GlassDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        links={navLinks}
        activeHref={pathname}
      />
    </>
  );
}

export default GlassNavbar;
