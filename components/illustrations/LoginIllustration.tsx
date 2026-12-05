'use client';

import Image from 'next/image';
import { cn } from '@/lib/cn';

export interface LoginIllustrationProps {
  className?: string;
}

export function LoginIllustration({ className }: LoginIllustrationProps) {
  return (
    <div className={cn('relative w-full max-w-[360px] mx-auto', className)}>
      <Image
        src="/images/login-illustration.svg"
        alt="HelloCare sign in illustration"
        width={360}
        height={360}
        unoptimized
        className="w-full h-auto object-contain"
      />
    </div>
  );
}
