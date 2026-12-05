'use client';

import Image from 'next/image';
import { cn } from '@/lib/cn';

export interface HospitalAmbulanceProps {
  className?: string;
}

export function HospitalAmbulance({ className }: HospitalAmbulanceProps) {
  return (
    <div className={cn('relative w-full max-w-[380px] mx-auto', className)}>
      <Image
        src="/images/fallback-hospital.svg"
        alt="Hospital and emergency coordination illustration"
        width={380}
        height={240}
        unoptimized
        className="w-full h-auto object-contain"
      />
    </div>
  );
}
