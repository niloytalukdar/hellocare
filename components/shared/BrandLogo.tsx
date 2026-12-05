'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/cn';
import { useT } from '@/lib/i18n/useT';

export type BrandLogoSize = 'sm' | 'md' | 'lg';

export interface BrandLogoProps {
  size?: BrandLogoSize;
  className?: string;
}

const LIGHT_LOGO_PATH = '/brand/hellocare-logo.png';
const DARK_LOGO_PATH = '/brand/hellocare-logo-dark.png';
const SVG_LOGO_PATH = '/brand/hellocare-logo.svg';

const SIZE_CONFIG: Record<
  BrandLogoSize,
  {
    imgHeightClass: string;
    imgWidth: number;
    imgHeight: number;
    markClass: string;
    markTextClass: string;
    wordmarkClass: string;
  }
> = {
  sm: {
    imgHeightClass: 'h-7 sm:h-8 w-auto',
    imgWidth: 120,
    imgHeight: 32,
    markClass: 'h-8 w-8 rounded-[10px]',
    markTextClass: 'text-base',
    wordmarkClass: 'text-lg sm:text-xl',
  },
  md: {
    imgHeightClass: 'h-8 sm:h-10 w-auto',
    imgWidth: 150,
    imgHeight: 40,
    markClass: 'h-9 w-9 sm:h-10 sm:w-10 rounded-[12px]',
    markTextClass: 'text-lg sm:text-xl',
    wordmarkClass: 'text-xl sm:text-2xl',
  },
  lg: {
    imgHeightClass: 'h-10 sm:h-12 w-auto',
    imgWidth: 180,
    imgHeight: 48,
    markClass: 'h-11 w-11 sm:h-12 sm:w-12 rounded-[14px]',
    markTextClass: 'text-xl sm:text-2xl',
    wordmarkClass: 'text-2xl sm:text-3xl',
  },
};

export function BrandLogo({ size = 'md', className }: BrandLogoProps) {
  const dict = useT();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [hasSvgLogo, setHasSvgLogo] = useState(true);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cfg = SIZE_CONFIG[size];
  const isDark = mounted && resolvedTheme === 'dark';

  const activeSrc = hasSvgLogo ? SVG_LOGO_PATH : null;

  if (activeSrc && !imageFailed) {
    const needsDarkFilter = isDark && activeSrc === SVG_LOGO_PATH;
    return (
      <span className={cn('inline-flex items-center select-none', className)}>
        <Image
          src={activeSrc}
          alt={dict.common.appName}
          width={cfg.imgWidth}
          height={cfg.imgHeight}
          unoptimized
          priority
          onError={() => setImageFailed(true)}
          className={cn(
            cfg.imgHeightClass,
            'object-contain transition-all',
          )}
        />
      </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 select-none',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex shrink-0 items-center justify-center font-extrabold tracking-tight text-white',
          'bg-gradient-to-br from-[#1D6FD8] to-[#0E2A5C] shadow-sm ring-1 ring-white/25',
          cfg.markClass,
          cfg.markTextClass,
        )}
      >
        H
      </span>
      <span className={cn('font-bold tracking-tight leading-none font-sans', cfg.wordmarkClass)}>
        <span className="text-[#0E2A5C] dark:text-[#EAF2FF]">
          {dict.navbar.brandHello}
        </span>
        <span className="text-[#15AFA8] dark:text-[#2DD4BF]">
          {dict.navbar.brandCare}
        </span>
      </span>
    </span>
  );
}

export default BrandLogo;
