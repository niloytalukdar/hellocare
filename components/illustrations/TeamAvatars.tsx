import React from 'react';

interface TeamAvatarProps {
  initials: string;
  color?: string;
  className?: string;
}

export function TeamAvatar({ initials, color = '#1D6FD8', className = 'w-12 h-12' }: TeamAvatarProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-label={`Team member ${initials}`}>
      <circle cx="24" cy="24" r="24" fill={color} fillOpacity="0.15" />
      <circle cx="24" cy="24" r="22" stroke={color} strokeOpacity="0.4" strokeWidth="1.5" fill="none" />
      <text
        x="50%"
        y="53%"
        dominantBaseline="middle"
        textAnchor="middle"
        fill={color}
        fontSize="16"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        {initials}
      </text>
    </svg>
  );
}

export const TEAM_AVATAR_PLACEHOLDERS = [
  { id: 'team-1', initials: 'TM', role: 'Product & Architecture', color: '#1D6FD8' },
  { id: 'team-2', initials: 'UI', role: 'Design & Accessibility', color: '#0EA5E9' },
  { id: 'team-3', initials: 'FE', role: 'Frontend Engineering', color: '#10B981' },
  { id: 'team-4', initials: 'QA', role: 'Clinical & Data Review', color: '#8B5CF6' },
];
