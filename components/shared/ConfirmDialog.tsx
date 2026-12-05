'use client';

import { useEffect, useId } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useT } from '@/lib/i18n/useT';
import { PillButton } from './PillButton';

export interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  className?: string;
}

export function ConfirmDialog({
  open,
  title,
  message,
  onConfirm,
  onCancel,
  confirmLabel,
  cancelLabel,
  destructive = false,
  className,
}: ConfirmDialogProps) {
  const dict = useT();
  const prefersReducedMotion = useReducedMotion();
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onCancel]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descId}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
            onClick={onCancel}
            className="fixed inset-0 bg-[#0A1426]/45 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: 'easeOut' }}
            className={cn(
              'glass relative z-10 w-full max-w-md rounded-[24px] p-6',
              'bg-white/90 dark:bg-[#0E1D36]/95 backdrop-blur-2xl',
              'border border-white/75 dark:border-white/15 shadow-2xl',
              className,
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl',
                    destructive
                      ? 'bg-[#E8F1FF] dark:bg-[#1D6FD8]/20 text-[#0E2A5C] dark:bg-rose-500/20 dark:text-rose-200'
                      : 'bg-[#1D6FD8]/12 text-[#1D6FD8] dark:bg-[#1D6FD8]/25 dark:text-[#60A5FA]',
                  )}
                >
                  <AlertTriangle className="h-5 w-5" />
                </span>
                <h2
                  id={titleId}
                  className="text-lg font-bold text-[#0E2A5C] dark:text-[#EAF2FF]"
                >
                  {title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onCancel}
                aria-label={dict.common.buttons.close}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-900/5 hover:text-[#0E2A5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p
              id={descId}
              className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300"
            >
              {message}
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <PillButton variant="outline" size="md" onClick={onCancel}>
                {cancelLabel ?? dict.common.buttons.cancel}
              </PillButton>
              <PillButton
                variant="primary"
                size="md"
                onClick={onConfirm}
                className={
                  destructive
                    ? 'bg-[#1D6FD8] hover:bg-[#1860BE] focus-visible:ring-rose-600 shadow-[0_6px_20px_rgba(225,29,72,0.3)]'
                    : undefined
                }
              >
                {confirmLabel ?? dict.common.buttons.confirm}
              </PillButton>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default ConfirmDialog;
