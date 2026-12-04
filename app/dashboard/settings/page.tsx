'use client';

import { useState } from 'react';
import { User, Bell, Sliders, Shield } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { getSession } from '@/lib/session';
import { SimulatedBadge } from '@/components/shared/SimulatedBadge';
import { maskPhone } from '@/lib/mask';
import { cn } from '@/lib/cn';

type SettingsTab = 'profile' | 'notifications' | 'preferences' | 'security';

const GLASS_CARD =
  'rounded-2xl border border-white/40 bg-white/75 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/65';

export default function SettingsPage() {
  const { language, setLanguage } = useLanguage();
  const isBn = language === 'bn';
  const session = getSession();

  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  const [inAppAlerts, setInAppAlerts] = useState(true);
  const [relayUpdates, setRelayUpdates] = useState(true);
  const [themePref, setThemePref] = useState<'system' | 'light' | 'dark'>('system');

  const tabs: { id: SettingsTab; label: string; labelBn: string; icon: typeof User }[] = [
    { id: 'profile', label: 'Profile', labelBn: 'প্রোফাইল', icon: User },
    { id: 'notifications', label: 'Notifications', labelBn: 'নোটিফিকেশন', icon: Bell },
    { id: 'preferences', label: 'Preferences', labelBn: 'পছন্দসমূহ', icon: Sliders },
    { id: 'security', label: 'Security', labelBn: 'নিরাপত্তা', icon: Shield },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          {isBn ? 'সেটিংস' : 'Settings'}
        </h1>
        <SimulatedBadge variant="demo" />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition',
                active
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-white/70 text-slate-700 hover:bg-white dark:bg-slate-800/70 dark:text-slate-200',
              )}
            >
              <Icon className="h-4 w-4" />
              {isBn ? tab.labelBn : tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className={GLASS_CARD}>
        {activeTab === 'profile' && (
          <div className="space-y-3 text-sm">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {isBn ? 'প্রোফাইল তথ্য (ডেমো)' : 'Profile (Demo)'}
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              {isBn ? 'নাম:' : 'Display Name:'} <strong>{session?.displayName ?? 'Demo User'}</strong>
            </p>
            <p className="text-slate-600 dark:text-slate-300">
              {isBn ? 'রোল:' : 'Role:'} <strong>{session?.role ?? 'donor'}</strong>
            </p>
            <p className="text-slate-600 dark:text-slate-300">
              {isBn ? 'ফোন:' : 'Phone:'} <span className="font-mono">{maskPhone('01712345678')}</span>
            </p>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {isBn ? 'ইন-অ্যাপ নোটিফিকেশন' : 'In-App Notifications Only'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isBn
                ? 'এই প্রোটোটাইপে সব নোটিফিকেশন শুধু অ্যাপের ভেতরেই দেখানো হয়।'
                : 'All notifications stay inside the app in this prototype.'}
            </p>
            <label className="flex items-center justify-between rounded-xl bg-slate-100/70 p-3 text-sm dark:bg-slate-800/60">
              <span>{isBn ? 'জরুরি অনুরোধ সতর্কতা' : 'Urgent request alerts (in-app)'}</span>
              <input
                type="checkbox"
                checked={inAppAlerts}
                onChange={(e) => setInAppAlerts(e.target.checked)}
                className="h-4 w-4"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl bg-slate-100/70 p-3 text-sm dark:bg-slate-800/60">
              <span>{isBn ? 'রিলে স্ট্যাটাস আপডেট' : 'Relay status updates (in-app)'}</span>
              <input
                type="checkbox"
                checked={relayUpdates}
                onChange={(e) => setRelayUpdates(e.target.checked)}
                className="h-4 w-4"
              />
            </label>
          </div>
        )}

        {activeTab === 'preferences' && (
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {isBn ? 'ভাষা ও থিম' : 'Language & Theme'}
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={cn(
                  'rounded-xl px-4 py-2 text-xs font-semibold',
                  language === 'en' ? 'bg-sky-600 text-white' : 'bg-slate-200 dark:bg-slate-800',
                )}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('bn')}
                className={cn(
                  'rounded-xl px-4 py-2 text-xs font-semibold',
                  language === 'bn' ? 'bg-sky-600 text-white' : 'bg-slate-200 dark:bg-slate-800',
                )}
              >
                বাংলা
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['system', 'light', 'dark'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setThemePref(mode)}
                  className={cn(
                    'rounded-xl px-4 py-2 text-xs font-semibold capitalize',
                    themePref === mode ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'bg-slate-200 dark:bg-slate-800',
                  )}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                {isBn ? 'নিরাপত্তা (শুধুমাত্র ডেমো)' : 'Security (Demo only)'}
              </h2>
              <SimulatedBadge variant="demo" />
            </div>
            <p className="text-slate-600 dark:text-slate-300">
              {isBn
                ? 'সেশন তথ্য শুধুমাত্র আপনার ব্রাউজারের লোকাল স্টোরেজে সংরক্ষিত থাকে।'
                : 'Session state is stored locally in your browser for demo purposes only.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
