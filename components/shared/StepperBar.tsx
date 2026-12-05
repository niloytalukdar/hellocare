'use client';

import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';

export type StepItem =
  | string
  | {
      step?: string | number;
      title?: string;
      label?: string;
      description?: string;
    };

export interface StepperBarProps {
  steps: readonly StepItem[];
  currentStep: number;
  zeroBased?: boolean;
  onStepClick?: (stepIndex: number) => void;
  className?: string;
}

function getStepLabel(item: StepItem, fallbackIndex: number): string {
  if (typeof item === 'string') {
    return item;
  }
  return item.title ?? item.label ?? String(item.step ?? fallbackIndex + 1);
}

function getStepDescription(item: StepItem): string | undefined {
  if (typeof item === 'string') {
    return undefined;
  }
  return item.description;
}

export function StepperBar({
  steps,
  currentStep,
  zeroBased = true,
  onStepClick,
  className,
}: StepperBarProps) {
  const activeIndex = zeroBased ? currentStep : currentStep - 1;

  return (
    <nav aria-label="Progress" className={cn('w-full', className)}>
      <ol className="flex w-full items-start justify-between gap-2 overflow-x-auto pb-2 sm:overflow-visible sm:pb-0">
        {steps.map((item, idx) => {
          const isCompleted = idx < activeIndex;
          const isCurrent = idx === activeIndex;
          const title = getStepLabel(item, idx);
          const description = getStepDescription(item);
          const isInteractive = Boolean(onStepClick);

          const indicator = (
            <span
              className={cn(
                'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm font-bold transition-colors',
                isCompleted &&
                  'bg-[#15AFA8] border-[#15AFA8] text-white shadow-sm',
                isCurrent &&
                  'bg-[#1D6FD8] border-[#1D6FD8] text-white ring-4 ring-[#1D6FD8]/20 shadow-sm',
                !isCompleted &&
                  !isCurrent &&
                  'glass bg-white/70 border-slate-300/80 text-slate-600 dark:bg-white/10 dark:border-white/20 dark:text-slate-300',
              )}
            >
              {isCompleted ? (
                <Check className="h-5 w-5" aria-hidden="true" />
              ) : (
                <span>{idx + 1}</span>
              )}
            </span>
          );

          return (
            <li
              key={`${title}-${idx}`}
              className="relative flex min-w-[92px] flex-1 flex-col items-center text-center"
            >
              {idx < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute left-[calc(50%+22px)] right-[calc(-50%+22px)] top-5 h-0.5 rounded-full',
                    isCompleted
                      ? 'bg-[#15AFA8]'
                      : 'bg-slate-300/75 dark:bg-white/15',
                  )}
                />
              )}

              {isInteractive ? (
                <button
                  type="button"
                  onClick={() => onStepClick?.(zeroBased ? idx : idx + 1)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className="group relative z-10 flex min-h-[44px] flex-col items-center rounded-2xl px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] cursor-pointer"
                >
                  {indicator}
                  <span
                    className={cn(
                      'mt-2 text-xs sm:text-sm font-semibold leading-tight',
                      isCurrent
                        ? 'text-[#1D6FD8] dark:text-[#7DD3FC]'
                        : isCompleted
                          ? 'text-[#0E2A5C] dark:text-[#EAF2FF]'
                          : 'text-slate-600 dark:text-slate-400',
                    )}
                  >
                    {title}
                  </span>
                  {description && (
                    <span className="mt-0.5 hidden text-xs text-slate-600 dark:text-slate-400 md:block">
                      {description}
                    </span>
                  )}
                </button>
              ) : (
                <div
                  aria-current={isCurrent ? 'step' : undefined}
                  className="relative z-10 flex flex-col items-center px-1.5 py-1"
                >
                  {indicator}
                  <span
                    className={cn(
                      'mt-2 text-xs sm:text-sm font-semibold leading-tight',
                      isCurrent
                        ? 'text-[#1D6FD8] dark:text-[#7DD3FC]'
                        : isCompleted
                          ? 'text-[#0E2A5C] dark:text-[#EAF2FF]'
                          : 'text-slate-600 dark:text-slate-400',
                    )}
                  >
                    {title}
                  </span>
                  {description && (
                    <span className="mt-0.5 hidden text-xs text-slate-600 dark:text-slate-400 md:block">
                      {description}
                    </span>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default StepperBar;
