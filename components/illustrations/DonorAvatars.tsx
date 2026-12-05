import React from 'react';

interface AvatarProps {
  initials: string;
  color?: string;
  className?: string;
}

export function DonorAvatar({ initials, color = '#1D6FD8', className = 'w-10 h-10' }: AvatarProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-label={`Donor ${initials}`}>
      <circle cx="20" cy="20" r="20" fill={color} fillOpacity="0.16" />
      <circle cx="20" cy="20" r="18.5" stroke={color} strokeOpacity="0.45" strokeWidth="1.5" fill="none" />
      <text
        x="50%"
        y="53%"
        dominantBaseline="middle"
        textAnchor="middle"
        fill={color}
        fontSize="14"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        {initials}
      </text>
    </svg>
  );
}

export const FICTIONAL_DONOR_AVATARS = [
  { id: 'donor-1', initials: 'AR', color: '#E11D48' },
  { id: 'donor-2', initials: 'NT', color: '#1D6FD8' },
  { id: 'donor-3', initials: 'MH', color: '#059669' },
  { id: 'donor-4', initials: 'SK', color: '#7C3AED' },
];
