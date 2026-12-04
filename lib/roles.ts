export type UserRole = 'patient' | 'donor' | 'chw' | 'hospital' | 'ngo' | 'admin';

export type RoleIconName =
  | 'HeartPulse'
  | 'Droplets'
  | 'Stethoscope'
  | 'Hospital'
  | 'HandHeart'
  | 'ShieldCheck';

export interface RoleDefinition {
  id: UserRole;
  icon: RoleIconName;
  dashboardRoute: string;
  accentColor: string;
  label: {
    en: string;
    bn: string;
  };
  shortLabel: {
    en: string;
    bn: string;
  };
  description: {
    en: string;
    bn: string;
  };
  demoDefaultName: {
    en: string;
    bn: string;
  };
}

export const ROLE_IDS = [
  'patient',
  'donor',
  'chw',
  'hospital',
  'ngo',
  'admin',
] as const;

export const ROLES: readonly RoleDefinition[] = [
  {
    id: 'patient',
    icon: 'HeartPulse',
    dashboardRoute: '/dashboard/patient',
    accentColor: '#1D6FD8',
    label: {
      en: 'Patient / Attendant',
      bn: 'রোগী / স্বজন',
    },
    shortLabel: {
      en: 'Patient',
      bn: 'স্বজন',
    },
    description: {
      en: 'Post urgent blood requests, review reason-tagged matches, and follow relay progress.',
      bn: 'জরুরি রক্তের অনুরোধ দিন, কারণ-ট্যাগসহ তালিকা দেখুন এবং রিলের অগ্রগতি অনুসরণ করুন।',
    },
    demoDefaultName: {
      en: 'Rahim (Attendant Demo)',
      bn: 'রহিম (স্বজন ডেমো)',
    },
  },
  {
    id: 'donor',
    icon: 'Droplets',
    dashboardRoute: '/dashboard/donor',
    accentColor: '#15AFA8',
    label: {
      en: 'Voluntary Donor',
      bn: 'স্বেচ্ছাসেবী রক্তদাতা',
    },
    shortLabel: {
      en: 'Donor',
      bn: 'রক্তদাতা',
    },
    description: {
      en: 'Manage self-declared availability and view nearby district requests safely.',
      bn: 'স্ব-ঘোষিত উপস্থিতি সেট করুন এবং কাছাকাছি জেলার অনুরোধ নিরাপদে দেখুন।',
    },
    demoDefaultName: {
      en: 'Donor A12 (Demo)',
      bn: 'দাতা A12 (ডেমো)',
    },
  },
  {
    id: 'chw',
    icon: 'Stethoscope',
    dashboardRoute: '/dashboard/chw',
    accentColor: '#0E2A5C',
    label: {
      en: 'Community Health Worker',
      bn: 'কমিউনিটি স্বাস্থ্যকর্মী',
    },
    shortLabel: {
      en: 'CHW',
      bn: 'স্বাস্থ্যকর্মী',
    },
    description: {
      en: 'Assist families with intake verification, coordinate relays, and escalate fallbacks.',
      bn: 'পরিবারকে তথ্য যাচাইয়ে সাহায্য করুন, দাতা রিলে সমন্বয় করুন এবং বিকল্প পথে সহায়ত করুন।',
    },
    demoDefaultName: {
      en: 'CHW Nusrat (Demo)',
      bn: 'সিএইচডব্লিউ নুসরাত (ডেমো)',
    },
  },
  {
    id: 'hospital',
    icon: 'Hospital',
    dashboardRoute: '/dashboard/hospital',
    accentColor: '#1D6FD8',
    label: {
      en: 'Hospital Blood Desk',
      bn: 'হাসপাতাল ব্লাড ডেস্ক',
    },
    shortLabel: {
      en: 'Hospital',
      bn: 'হাসপাতাল',
    },
    description: {
      en: 'Review incoming request handoffs, simulated stock notes, and cross-match reminders.',
      bn: 'আগত অনুরোধ হ্যান্ডঅফ, সিমুলেটেড মজুত নোট এবং ক্রস-ম্যাচিং নির্দেশনা দেখুন।',
    },
    demoDefaultName: {
      en: 'DMCH Blood Desk (Demo)',
      bn: 'ঢামেক ব্লাড ডেস্ক (ডেমো)',
    },
  },
  {
    id: 'ngo',
    icon: 'HandHeart',
    dashboardRoute: '/dashboard/ngo',
    accentColor: '#15AFA8',
    label: {
      en: 'NGO Coordinator',
      bn: 'এনজিও সমন্বয়কারী',
    },
    shortLabel: {
      en: 'NGO',
      bn: 'এনজিও',
    },
    description: {
      en: 'Coordinate volunteer campaigns, district coverage, and awareness outreach.',
      bn: 'স্বেচ্ছাসেবী প্রচারণা, জেলার কভারেজ এবং সচেতনতা কার্যক্রম সমন্বয় করুন।',
    },
    demoDefaultName: {
      en: 'Volunteer Coordinator (Demo)',
      bn: 'স্বেচ্ছাসেবক সমন্বয়কারী (ডেমো)',
    },
  },
  {
    id: 'admin',
    icon: 'ShieldCheck',
    dashboardRoute: '/dashboard/admin',
    accentColor: '#0E2A5C',
    label: {
      en: 'System Admin',
      bn: 'সিস্টেম অ্যাডমিন',
    },
    shortLabel: {
      en: 'Admin',
      bn: 'অ্যাডমিন',
    },
    description: {
      en: 'Inspect simulated users, partner organizations, safety reports, and audit logs.',
      bn: 'সিমুলেটেড ব্যবহারকারী, অংশীদার সংস্থা, নিরাপত্তা প্রতিবেদন এবং অডিট লগ দেখুন।',
    },
    demoDefaultName: {
      en: 'Prototype Admin (Demo)',
      bn: 'প্রোটোটাইপ অ্যাডমিন (ডেমো)',
    },
  },
] as const;

export const ROLE_MAP: Record<UserRole, RoleDefinition> = {
  patient: ROLES[0],
  donor: ROLES[1],
  chw: ROLES[2],
  hospital: ROLES[3],
  ngo: ROLES[4],
  admin: ROLES[5],
};

export function isValidRole(value: unknown): value is UserRole {
  return typeof value === 'string' && value in ROLE_MAP;
}

export function getRoleDefinition(role: UserRole): RoleDefinition {
  return ROLE_MAP[role];
}

export function getDashboardRoute(role: UserRole): string {
  return ROLE_MAP[role].dashboardRoute;
}
