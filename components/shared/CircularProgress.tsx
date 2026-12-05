'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';

export interface CircularProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  color?: string;
  className?: string;
}

export function CircularProgress({
  value,
  max = 100,
  size = 112,
  strokeWidth = 10,
  label,
  sublabel,
  color = '#1D6FD8',
  className,
}: CircularProgressProps) {
  const prefersReducedMotion = useReducedMotion();
  const safeMax = max > 0 ? max : 1;
  const clampedValue = Math.max(0, Math.min(value, safeMax));
  const ratio = clampedValue / safeMax;

  const radius = Math.max(8, (size - strokeWidth) / 2);
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - ratio);

  return (
    <div className={cn('inline-flex flex-col items-center gap-2', className)}>
      <div
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-label={label}
        className="relative inline-flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          aria-hidden="true"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-slate-200/80 dark:text-white/12"
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={
              prefersReducedMotion
                ? { strokeDashoffset: targetOffset }
                : { strokeDashoffset: circumference }
            }
            animate={{ strokeDashoffset: targetOffset }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.8, ease: 'easeOut' }
            }
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-2 text-center">
          <span className="text-lg font-bold tabular-nums text-[#0E2A5C] dark:text-[#EAF2FF]">
            {max !== 100 ? `${clampedValue}/${safeMax}` : clampedValue}
          </span>
          {sublabel && (
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300 leading-tight">
              {sublabel}
            </span>
          )}
        </div>
      </div>

      {label && (
        <span className="text-sm font-semibold text-center text-[#0E2A5C] dark:text-[#EAF2FF]">
          {label}
        </span>
      )}
    </div>
  );
}

export default CircularProgress;
