'use client';

import Image from 'next/image';
import { cn } from '@/lib/cn';

export interface EmptyStateIllustrationProps {
  className?: string;
}

export function EmptyStateIllustration({ className }: EmptyStateIllustrationProps) {
  return (
    <div className={cn('relative w-full max-w-[220px] mx-auto', className)}>
      <Image
        src="/images/empty-state.svg"
        alt="No items found"
        width={220}
        height={180}
        unoptimized
        className="w-full h-auto object-contain"
      />
    </div>
  );
}
