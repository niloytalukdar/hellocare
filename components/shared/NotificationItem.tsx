'use client';

import { useEffect, useState } from 'react';
import { Bell, CheckCircle2, Droplets, Radio, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import type { MockNotification } from '@/lib/mock-data';
import { SimulatedBadge } from './SimulatedBadge';

export interface NotificationItemProps {
  notification?: MockNotification;
  category?: 'request' | 'relay' | 'system';
  title?: string;
  message?: string;
  time?: string;
  read?: boolean;
  onClick?: () => void;
  className?: string;
}

function formatStaticDate(isoString: string): string {
  const datePart = isoString.split('T')[0];
  return datePart || isoString;
}

function formatRelativeTime(isoString: string, lang: 'en' | 'bn'): string {
  const parsed = Date.parse(isoString);
  if (Number.isNaN(parsed)) return isoString;

  const diffSeconds = Math.round((parsed - Date.now()) / 1000);
  const absSeconds = Math.abs(diffSeconds);
  const rtf = new Intl.RelativeTimeFormat(lang === 'bn' ? 'bn' : 'en', {
    numeric: 'auto',
  });

  if (absSeconds < 60) return rtf.format(diffSeconds, 'second');
  const diffMinutes = Math.round(diffSeconds / 60);
  if (Math.abs(diffMinutes) < 60) return rtf.format(diffMinutes, 'minute');
  const diffHours = Math.round(diffMinutes / 60);
  if (Math.abs(diffHours) < 24) return rtf.format(diffHours, 'hour');
  const diffDays = Math.round(diffHours / 24);
  return rtf.format(diffDays, 'day');
}

export function NotificationItem({
  notification,
  category,
  title,
  message,
  time,
  read,
  onClick,
  className,
}: NotificationItemProps) {
  const dict = useT();
  const { lang } = useLanguage();

  const resolvedCategory = notification?.category ?? category ?? 'system';
  const resolvedTitle = notification
    ? lang === 'bn'
      ? notification.titleBn
      : notification.title
    : (title ?? '');
  const resolvedMessage = notification
    ? lang === 'bn'
      ? notification.messageBn
      : notification.message
    : (message ?? '');
  const rawTimestamp = notification?.timestamp ?? time ?? '';
  const isRead = notification?.read ?? read ?? false;

  const [timeText, setTimeText] = useState<string>(() =>
    rawTimestamp ? formatStaticDate(rawTimestamp) : '',
  );

  useEffect(() => {
    if (!rawTimestamp) {
      setTimeText('');
      return;
    }
    setTimeText(formatRelativeTime(rawTimestamp, lang));
  }, [rawTimestamp, lang]);

  const Icon =
    resolvedCategory === 'relay'
      ? Radio
      : resolvedCategory === 'request'
        ? Droplets
        : resolvedCategory === 'system'
          ? ShieldAlert
          : Bell;

  const content = (
    <div
      className={cn(
        'glass flex w-full items-start gap-3.5 rounded-[20px] border p-4 text-left transition-colors',
        !isRead
          ? 'border-[#1D6FD8]/35 bg-[#1D6FD8]/8 dark:border-[#60A5FA]/35 dark:bg-[#1D6FD8]/18'
          : 'border-white/60 bg-white/65 dark:border-white/10 dark:bg-[#0E1D36]/60',
        onClick &&
          'hover:border-[#1D6FD8]/50 hover:bg-white/85 dark:hover:bg-[#0E1D36]/85',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl',
          resolvedCategory === 'relay' &&
            'bg-[#15AFA8]/15 text-[#0E5955] dark:bg-[#15AFA8]/25 dark:text-[#7CE8E2]',
          resolvedCategory === 'request' &&
            'bg-[#E8F1FF] dark:bg-[#1D6FD8]/20 text-[#0E2A5C] dark:bg-rose-500/20 dark:text-rose-200',
          resolvedCategory === 'system' &&
            'bg-amber-500/15 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200',
        )}
      >
        <Icon className="h-5 w-5" />
      </span>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {resolvedTitle && (
              <h4 className="text-sm sm:text-base font-bold text-[#0E2A5C] dark:text-[#EAF2FF]">
                {resolvedTitle}
              </h4>
            )}
            <SimulatedBadge label={dict.common.simulatedBadge} variant="demo" />
          </div>

          {!isRead ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D6FD8] px-2.5 py-0.5 text-xs font-semibold text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
              <span>{dict.notifications.unreadBadge}</span>
            </span>
          ) : (
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"
              aria-hidden="true"
            />
          )}
        </div>

        {resolvedMessage && (
          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {resolvedMessage}
          </p>
        )}

        {timeText && (
          <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
            {timeText}
          </p>
        )}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="block min-h-[44px] w-full rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FD8] cursor-pointer"
      >
        {content}
      </button>
    );
  }

  return content;
}

export default NotificationItem;
