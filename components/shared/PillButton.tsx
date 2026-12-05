'use client';

import React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';

export type PillButtonVariant = 'primary' | 'outline' | 'ghost';
export type PillButtonSize = 'sm' | 'md' | 'lg';

export type PillButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'
> & {
  variant?: PillButtonVariant;
  size?: PillButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  loading?: boolean;
  fullWidth?: boolean;
};

const VARIANT_CLASSES: Record<PillButtonVariant, string> = {
  primary:
    'bg-[#1D6FD8] text-white border border-transparent shadow-[0_6px_20px_rgba(29,111,216,0.3)] hover:bg-[#175BB5] focus-visible:ring-2 focus-visible:ring-[#1D6FD8] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0A1426]',
  outline:
    'glass-pill bg-white/60 dark:bg-white/5 text-[#0E2A5C] dark:text-[#EAF2FF] border border-[#1D6FD8]/35 dark:border-white/20 hover:bg-[#1D6FD8]/10 dark:hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#1D6FD8]',
  ghost:
    'bg-transparent text-[#0E2A5C] dark:text-[#EAF2FF] border border-transparent hover:bg-[#1D6FD8]/10 dark:hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#1D6FD8]',
};

const SIZE_CLASSES: Record<PillButtonSize, string> = {
  sm: 'min-h-[44px] px-4 py-2 text-sm gap-1.5',
  md: 'min-h-[44px] px-5 py-2.5 text-base gap-2',
  lg: 'min-h-[48px] px-7 py-3 text-base font-semibold gap-2.5',
};

export const PillButton = React.forwardRef<HTMLButtonElement, PillButtonProps>(
  function PillButton(
    {
      variant = 'primary',
      size = 'md',
      leftIcon,
      rightIcon,
      loading = false,
      fullWidth = false,
      disabled,
      className,
      children,
      type = 'button',
      ...rest
    },
    ref,
  ) {
    const prefersReducedMotion = useReducedMotion();
    const isDisabled = Boolean(disabled || loading);

    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={isDisabled}
        whileTap={!prefersReducedMotion && !isDisabled ? { scale: 0.98 } : undefined}
        className={cn(
          'inline-flex items-center justify-center rounded-full font-semibold transition-colors duration-150 cursor-pointer select-none',
          'disabled:opacity-55 disabled:cursor-not-allowed',
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          fullWidth && 'w-full',
          className,
        )}
        {...(rest as HTMLMotionProps<'button'>)}
      >
        {loading ? (
          <Loader2 className="h-5 w-5 shrink-0 animate-spin" aria-hidden="true" />
        ) : (
          leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>
        )}
        <span>{children}</span>
        {!loading && rightIcon && (
          <span className="inline-flex shrink-0">{rightIcon}</span>
        )}
      </motion.button>
    );
  },
);

export default PillButton;
