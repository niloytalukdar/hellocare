export const BLOOD_GROUPS = [
  'A+',
  'A-',
  'B+',
  'B-',
  'AB+',
  'AB-',
  'O+',
  'O-',
] as const;

export type BloodGroup = (typeof BLOOD_GROUPS)[number];

export type ParsedUrgency = 'critical' | 'urgent' | 'standard';

export interface ParsedBloodRequest {
  bloodGroup: BloodGroup | null;
  units: number | null;
  hospital: string | null;
  urgency: ParsedUrgency | null;
  requiredDate: string | null;
}

const BANGLA_DIGIT_MAP: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

export function normalizeBanglaDigits(input: string): string {
  return input.replace(/[০-৯]/g, (ch) => BANGLA_DIGIT_MAP[ch] ?? ch);
}

interface HospitalEntry {
  canonical: string;
  patterns: RegExp[];
}

const KNOWN_HOSPITALS: readonly HospitalEntry[] = [
  {
    canonical: 'Dhaka Medical College Hospital',
    patterns: [
      /\bdhaka\s+medical(?:\s+college)?(?:\s+hospital)?\b/i,
      /\bdmch\b/i,
      /ঢাকা\s*মেডিকেল(?:\s*কলেজ)?(?:\s*হাসপাতাল)?/,
      /ঢামেক/,
    ],
  },
  {
    canonical: 'Sir Salimullah Medical College (Mitford) Hospital',
    patterns: [
      /\bmitford(?:\s+hospital)?\b/i,
      /\bssmc\b/i,
      /\bsalimullah\s+medical\b/i,
      /মিটফোর্ড(?:\s*হাসপাতাল)?/,
      /সলিমুল্লাহ\s*মেডিকেল/,
    ],
  },
  {
    canonical: 'BSMMU (PG Hospital)',
    patterns: [
      /\bbsmmu\b/i,
      /\bpg\s+hospital\b/i,
      /\bbangabandhu\s+sheikh\s+mujib\s+medical\b/i,
      /বিএসএমএমইউ/,
      /পিজি\s*হাসপাতাল/,
    ],
  },
  {
    canonical: 'Shaheed Suhrawardy Medical College Hospital',
    patterns: [
      /\bsuhrawardy(?:\s+medical)?(?:\s+hospital)?\b/i,
      /\bshsmc\b/i,
      /সোহরাওয়ার্দী(?:\s*মেডিকেল)?/,
    ],
  },
  {
    canonical: 'Mugda Medical College Hospital',
    patterns: [
      /\bmugda(?:\s+medical)?(?:\s+hospital)?\b/i,
      /মুগদা\s*মেডিকেল/,
    ],
  },
  {
    canonical: 'Kurmitola General Hospital',
    patterns: [
      /\bkurmitola(?:\s+general)?(?:\s+hospital)?\b/i,
      /কুর্মিটোলা\s*(?:জেনারেল\s*)?হাসপাতাল/,
    ],
  },
  {
    canonical: 'Square Hospital, Dhaka',
    patterns: [/\bsquare\s+hospital\b/i, /স্কয়ার\s*হাসপাতাল/],
  },
  {
    canonical: 'Evercare Hospital Dhaka',
    patterns: [/\bevercare(?:\s+hospital)?\b/i, /এভারকেয়ার/],
  },
  {
    canonical: 'United Hospital, Dhaka',
    patterns: [/\bunited\s+hospital\b/i, /ইউনাইটেড\s*হাসপাতাল/],
  },
  {
    canonical: 'BIRDEM General Hospital',
    patterns: [/\bbirdem(?:\s+general)?(?:\s+hospital)?\b/i, /বারডেম/],
  },
  {
    canonical: 'NICVD (National Heart Institute)',
    patterns: [
      /\bnicvd\b/i,
      /\bnational\s+heart\s+institute\b/i,
      /হৃদরোগ\s*ইনস্টিটিউট/,
    ],
  },
  {
    canonical: 'Bangladesh Shishu Hospital & Institute',
    patterns: [
      /\bdhaka\s+shishu\s+hospital\b/i,
      /\bbangladesh\s+shishu\s+hospital\b/i,
      /শিশু\s*হাসপাতাল/,
    ],
  },
  {
    canonical: 'Chattogram Medical College Hospital',
    patterns: [
      /\bchattogram\s+medical(?:\s+college)?(?:\s+hospital)?\b/i,
      /\bchittagong\s+medical(?:\s+college)?(?:\s+hospital)?\b/i,
      /\bcmch\b/i,
      /চট্টগ্রাম\s*মেডিকেল/,
      /চমেক/,
    ],
  },
  {
    canonical: 'Sylhet MAG Osmani Medical College Hospital',
    patterns: [
      /\bosmani\s+medical(?:\s+college)?(?:\s+hospital)?\b/i,
      /\bsylhet\s+medical\b/i,
      /\bsomch\b/i,
      /ওসমানী\s*মেডিকেল/,
      /সিলেট\s*মেডিকেল/,
    ],
  },
  {
    canonical: 'Rajshahi Medical College Hospital',
    patterns: [
      /\brajshahi\s+medical(?:\s+college)?(?:\s+hospital)?\b/i,
      /\brmch\b/i,
      /রাজশাহী\s*মেডিকেল/,
      /রমেক/,
    ],
  },
  {
    canonical: 'Khulna Medical College Hospital',
    patterns: [
      /\bkhulna\s+medical(?:\s+college)?(?:\s+hospital)?\b/i,
      /\bkmch\b/i,
      /খুলনা\s*মেডিকেল/,
    ],
  },
  {
    canonical: 'Sher-e-Bangla Medical College Hospital, Barishal',
    patterns: [
      /\bsher-e-bangla\s+medical\b/i,
      /\bbarishal\s+medical\b/i,
      /\bsbmch\b/i,
      /শের-ই-বাংলা\s*মেডিকেল/,
      /বরিশাল\s*মেডিকেল/,
    ],
  },
  {
    canonical: 'Mymensingh Medical College Hospital',
    patterns: [
      /\bmymensingh\s+medical(?:\s+college)?(?:\s+hospital)?\b/i,
      /\bmmch\b/i,
      /ময়মনসিংহ\s*মেডিকেল/,
    ],
  },
  {
    canonical: 'Rangpur Medical College Hospital',
    patterns: [
      /\brangpur\s+medical(?:\s+college)?(?:\s+hospital)?\b/i,
      /\brpmch\b/i,
      /রংপুর\s*মেডিকেল/,
    ],
  },
];

const BLOOD_GROUP_PATTERNS: readonly { group: BloodGroup; pattern: RegExp }[] = [
  // Order AB before A and B so AB+ / AB- never mis-matches A+ or B-.
  {
    group: 'AB+',
    pattern:
      /(?:^|[\s,.;:!?()[\]{}"'/\-])(?:AB|এবি)\s*(?:\(\s*)?(?:\+(?:ve)?|positive|pos|পজিটিভ|পজেটিভ|পজিটিব)(?:\s*\))?(?=$|[\s,.;:!?()[\]{}"'/\-]|রক্ত|ব্যাগ|গ্রুপ)/i,
  },
  {
    group: 'AB-',
    pattern:
      /(?:^|[\s,.;:!?()[\]{}"'/\-])(?:AB|এবি)\s*(?:\(\s*)?(?:-(?:ve)?|negative|neg|নেগেটিভ|নেগেটিব)(?:\s*\))?(?=$|[\s,.;:!?()[\]{}"'/\-]|রক্ত|ব্যাগ|গ্রুপ)/i,
  },
  {
    group: 'A+',
    pattern:
      /(?:^|[\s,.;:!?()[\]{}"'/\-])(?:A|এ)\s*(?:\(\s*)?(?:\+(?:ve)?|positive|pos|পজিটিভ|পজেটিভ|পজিটিব)(?:\s*\))?(?=$|[\s,.;:!?()[\]{}"'/\-]|রক্ত|ব্যাগ|গ্রুপ)/i,
  },
  {
    group: 'A-',
    pattern:
      /(?:^|[\s,.;:!?()[\]{}"'/\-])(?:A|এ)\s*(?:\(\s*)?(?:-(?:ve)?|negative|neg|নেগেটিভ|নেগেটিব)(?:\s*\))?(?=$|[\s,.;:!?()[\]{}"'/\-]|রক্ত|ব্যাগ|গ্রুপ)/i,
  },
  {
    group: 'B+',
    pattern:
      /(?:^|[\s,.;:!?()[\]{}"'/\-])(?:B|বি)\s*(?:\(\s*)?(?:\+(?:ve)?|positive|pos|পজিটিভ|পজেটিভ|পজিটিব)(?:\s*\))?(?=$|[\s,.;:!?()[\]{}"'/\-]|রক্ত|ব্যাগ|গ্রুপ)/i,
  },
  {
    group: 'B-',
    pattern:
      /(?:^|[\s,.;:!?()[\]{}"'/\-])(?:B|বি)\s*(?:\(\s*)?(?:-(?:ve)?|negative|neg|নেগেটিভ|নেগেটিব)(?:\s*\))?(?=$|[\s,.;:!?()[\]{}"'/\-]|রক্ত|ব্যাগ|গ্রুপ)/i,
  },
  {
    group: 'O+',
    pattern:
      /(?:^|[\s,.;:!?()[\]{}"'/\-])(?:O|ও)\s*(?:\(\s*)?(?:\+(?:ve)?|positive|pos|পজিটিভ|পজেটিভ|পজিটিব)(?:\s*\))?(?=$|[\s,.;:!?()[\]{}"'/\-]|রক্ত|ব্যাগ|গ্রুপ)/i,
  },
  {
    group: 'O-',
    pattern:
      /(?:^|[\s,.;:!?()[\]{}"'/\-])(?:O|ও)\s*(?:\(\s*)?(?:-(?:ve)?|negative|neg|নেগেটিভ|নেগেটিব)(?:\s*\))?(?=$|[\s,.;:!?()[\]{}"'/\-]|রক্ত|ব্যাগ|গ্রুপ)/i,
  },
];

const WORD_UNIT_MAP: readonly { pattern: RegExp; value: number }[] = [
  { pattern: /(?:^|\s)(?:one|a\s+single|এক|একটি|১টি)\s*(?:bag|bags|unit|units|ব্যাগ|ইউনিট)/i, value: 1 },
  { pattern: /(?:^|\s)(?:two|দুই|দুটি|২টি)\s*(?:bag|bags|unit|units|ব্যাগ|ইউনিট)/i, value: 2 },
  { pattern: /(?:^|\s)(?:three|তিন|তিনটি|৩টি)\s*(?:bag|bags|unit|units|ব্যাগ|ইউনিট)/i, value: 3 },
  { pattern: /(?:^|\s)(?:four|চার|চারটি|৪টি)\s*(?:bag|bags|unit|units|ব্যাগ|ইউনিট)/i, value: 4 },
  { pattern: /(?:^|\s)(?:five|পাঁচ|পাঁচটি|৫টি)\s*(?:bag|bags|unit|units|ব্যাগ|ইউনিট)/i, value: 5 },
];

export function detectBloodGroup(text: string): BloodGroup | null {
  for (const entry of BLOOD_GROUP_PATTERNS) {
    if (entry.pattern.test(text)) {
      return entry.group;
    }
  }
  return null;
}

export function detectUnits(text: string): number | null {
  const normalized = normalizeBanglaDigits(text);
  const numericMatch = normalized.match(
    /(?:^|[^\d])(\d{1,2})\s*(?:bag|bags|unit|units|pack|packs|pint|pints|ব্যাগ|ইউনিট|প্যাক)(?=$|[\s,.;:!?()[\]{}"'/\-]|রক্ত)/i,
  );
  if (numericMatch) {
    const parsed = Number.parseInt(numericMatch[1], 10);
    if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 20) {
      return parsed;
    }
  }

  for (const item of WORD_UNIT_MAP) {
    if (item.pattern.test(normalized)) {
      return item.value;
    }
  }

  return null;
}

export function detectHospital(text: string): string | null {
  for (const hospital of KNOWN_HOSPITALS) {
    if (hospital.patterns.some((pattern) => pattern.test(text))) {
      return hospital.canonical;
    }
  }
  return null;
}

export function detectUrgency(text: string): ParsedUrgency | null {
  const lower = text.toLowerCase();

  if (
    /\b(critical|emergency|immediately|right\s+now|asap|stat|icu)\b/i.test(lower) ||
    /(?:অত্যন্ত\s*জরুরি|খুব\s*জরুরি|জরুরি|তাৎক্ষণিক|এখনই|আইসিইউ|অপারেশন)/.test(text)
  ) {
    return 'critical';
  }

  if (
    /\b(urgent|urgently|today|tonight|soon)\b/i.test(lower) ||
    /(?:আজকে|আজই|দ্রুত|তাড়াতাড়ি|দরকার|প্রয়োজন)/.test(text)
  ) {
    return 'urgent';
  }

  if (
    /\b(scheduled|planned|routine|next\s+week)\b/i.test(lower) ||
    /(?:পরিকল্পিত|রুটিন|নির্ধারিত|আগামী\s*সপ্তাহ)/.test(text)
  ) {
    return 'standard';
  }

  return null;
}

function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function detectRequiredDate(
  text: string,
  referenceDate: Date = new Date(),
): string | null {
  const normalized = normalizeBanglaDigits(text);

  // Explicit YYYY-MM-DD
  const isoMatch = normalized.match(/\b(20\d{2})[-/](0?[1-9]|1[0-2])[-/](0?[1-9]|[12]\d|3[01])\b/);
  if (isoMatch) {
    const [, y, m, d] = isoMatch;
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
  }

  // Explicit DD/MM/YYYY or DD-MM-YYYY
  const dmyMatch = normalized.match(/\b(0?[1-9]|[12]\d|3[01])[-/](0?[1-9]|1[0-2])[-/](20\d{2})\b/);
  if (dmyMatch) {
    const [, d, m, y] = dmyMatch;
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
  }

  // Relative day keywords (only when explicitly mentioned)
  if (
    /\b(today|tonight|right\s+now|immediately)\b/i.test(normalized) ||
    /(?:আজকে|আজই|আজ|এখনই)/.test(text)
  ) {
    return formatIsoDate(referenceDate);
  }

  if (/\btomorrow\b/i.test(normalized) || /(?:আগামীকাল|আগামী\s*কাল)/.test(text)) {
    const tomorrow = new Date(referenceDate);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return formatIsoDate(tomorrow);
  }

  return null;
}

/**
 * Rule-based local parser for Bangla/English blood request text.
 * Never invents missing values — undetected fields always return null.
 */
export function parseBloodRequest(
  rawText: string,
  referenceDate: Date = new Date(),
): ParsedBloodRequest {
  const text = rawText.trim();
  if (!text) {
    return {
      bloodGroup: null,
      units: null,
      hospital: null,
      urgency: null,
      requiredDate: null,
    };
  }

  return {
    bloodGroup: detectBloodGroup(text),
    units: detectUnits(text),
    hospital: detectHospital(text),
    urgency: detectUrgency(text),
    requiredDate: detectRequiredDate(text, referenceDate),
  };
}

export const parseBloodRequestText = parseBloodRequest;
