'use client';

import { Bell, Info } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useT } from '@/lib/i18n/useT';
import { MOCK_NOTIFICATIONS } from '@/lib/mock-data';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';

export default function NotificationsPage() {
  const dict = useT();
  const { lang } = useLanguage();

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <SimulatedBadge />
          </div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Bell className="w-5 h-5 text-brand-primary" />
            {dict.navbar.notifications ?? (lang === 'bn' ? 'বিজ্ঞপ্তি' : 'Notifications')}
          </h1>
        </div>
      </div>

      {/* In-app only note */}
      <div className="glass-panel rounded-xl p-4 flex items-center gap-2.5 text-xs text-text-secondary">
        <Info className="w-4 h-4 shrink-0 text-brand-primary" />
        <span>
          {lang === 'bn'
            ? 'অ্যাপের বাইরে কোনো বার্তা, এসএমএস বা ইমেইল পাঠানো হয় না।'
            : 'Nothing is sent outside the app.'}
        </span>
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        {MOCK_NOTIFICATIONS.map((item) => (
          <div
            key={item.id}
            className="glass-card rounded-2xl p-4 flex items-start justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-sm">
                  {lang === 'bn' ? item.titleBn : item.title}
                </h2>
                {!item.read && (
                  <span className="w-2 h-2 rounded-full bg-brand-primary" />
                )}
              </div>
              <p className="text-xs text-text-secondary">
                {lang === 'bn' ? item.messageBn : item.message}
              </p>
              <p className="text-[11px] text-text-secondary/80">{item.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
