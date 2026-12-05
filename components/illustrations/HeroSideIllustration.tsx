'use client';

import Image from 'next/image';
import { cn } from '@/lib/cn';

export interface HeroSideIllustrationProps {
  className?: string;
}

export function HeroSideIllustration({ className }: HeroSideIllustrationProps) {
  return (
    <div className={cn('relative w-full max-w-[460px] mx-auto', className)}>
      <Image
        src="/images/hero-illustration.svg"
        alt="HelloCare urgent blood coordination illustration"
        width={460}
        height={360}
        unoptimized
        priority
        className="w-full h-auto object-contain"
      />
    </div>
  );
}
