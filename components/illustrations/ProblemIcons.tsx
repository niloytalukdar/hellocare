import React from 'react';

interface IllustrationProps {
  className?: string;
}

export function FragmentedCareIllustration({ className = 'w-14 h-14' }: IllustrationProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="10" width="22" height="18" rx="4" className="stroke-blue-500" strokeWidth="2" fill="currentColor" fillOpacity="0.06" />
      <rect x="36" y="36" width="22" height="18" rx="4" className="stroke-sky-500" strokeWidth="2" fill="currentColor" fillOpacity="0.06" />
      <path d="M28 19h8v8M36 45h-8v-8" className="stroke-slate-400" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
      <circle cx="17" cy="19" r="3" className="fill-blue-500" />
      <circle cx="47" cy="45" r="3" className="fill-sky-500" />
    </svg>
  );
}

export function EmergencyDelayIllustration({ className = 'w-14 h-14' }: IllustrationProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="34" r="20" className="stroke-amber-500" strokeWidth="2.2" fill="currentColor" fillOpacity="0.06" />
      <path d="M32 22v12l8 4" className="stroke-amber-500" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26 10h12" className="stroke-slate-400" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="48" cy="18" r="5" className="fill-rose-500" />
      <path d="M48 15.5v3M48 20.5h.01" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function BloodGapIllustration({ className = 'w-14 h-14' }: IllustrationProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 10S18 25.5 18 36a14 14 0 0 0 28 0c0-10.5-14-26-14-26Z"
        className="stroke-rose-500"
        strokeWidth="2.2"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path d="M26 36h12M32 30v12" className="stroke-rose-500" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
