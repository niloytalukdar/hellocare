import React from 'react';

interface StepIconProps {
  className?: string;
}

export function StepSearchIllustration({ className = 'w-12 h-12' }: StepIconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="21" cy="21" r="11" className="stroke-blue-500" strokeWidth="2.2" />
      <path d="m29.5 29.5 8.5 8.5" className="stroke-blue-500" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M21 16v10M16 21h10" className="stroke-sky-500" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function StepMatchIllustration({ className = 'w-12 h-12' }: StepIconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="15" cy="18" r="6" className="stroke-blue-500" strokeWidth="2.2" />
      <circle cx="33" cy="18" r="6" className="stroke-emerald-500" strokeWidth="2.2" />
      <path d="M12 35c0-4 3-7 7-7h10c4 0 7 3 7 7" className="stroke-blue-500" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M21 18h6" className="stroke-emerald-500" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function StepNavigateIllustration({ className = 'w-12 h-12' }: StepIconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 8c-6.6 0-12 5.4-12 12 0 9 12 20 12 20s12-11 12-20c0-6.6-5.4-12-12-12Z"
        className="stroke-blue-500"
        strokeWidth="2.2"
      />
      <circle cx="24" cy="20" r="4" className="fill-sky-500" />
    </svg>
  );
}

export function StepTrackIllustration({ className = 'w-12 h-12' }: StepIconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="10" width="32" height="28" rx="5" className="stroke-blue-500" strokeWidth="2.2" />
      <path d="M14 26h5l3-7 4 12 3-5h5" className="stroke-emerald-500" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
