import type { BloodGroup } from './simulated-parser';

export type DistanceBand = 'Within 3km' | '3-5km' | '5-10km' | '10-20km';

export type AvailabilityWindow = 'Available now' | 'Available today' | 'On standby';

export interface MatchCandidate {
  id: string;
  codeName: string;
  declaredBloodGroup: BloodGroup;
  distanceBand: DistanceBand;
  distanceBandBn: string;
  availabilityStatus: 'Availability self-declared';
  availabilityStatusBn: 'উপস্থিতি স্ব-ঘোষিত';
  availabilityWindow: AvailabilityWindow;
  availabilityWindowBn: string;
  reasonTags: string[];
  reasonTagsBn: string[];
  maskedPhone: string;
  district: string;
  districtBn: string;
  demoLabel: string;
}

interface CandidateSeed {
  id: string;
  codeName: string;
  declaredBloodGroup: BloodGroup;
  distanceBand: DistanceBand;
  distanceBandBn: string;
  availabilityWindow: AvailabilityWindow;
  availabilityWindowBn: string;
  recentDonorNote: boolean;
  maskedPhone: string;
  district: string;
  districtBn: string;
}

const CANDIDATE_SEEDS: readonly CandidateSeed[] = [
  {
    id: 'cand-1',
    codeName: 'Donor A12',
    declaredBloodGroup: 'O+',
    distanceBand: 'Within 3km',
    distanceBandBn: '৩ কিমির মধ্যে',
    availabilityWindow: 'Available now',
    availabilityWindowBn: 'এখনই প্রস্তুত',
    recentDonorNote: true,
    maskedPhone: '017••••••42',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
  },
  {
    id: 'cand-2',
    codeName: 'Donor O19',
    declaredBloodGroup: 'O+',
    distanceBand: '3-5km',
    distanceBandBn: '৩–৫ কিমি',
    availabilityWindow: 'Available today',
    availabilityWindowBn: 'আজকে প্রস্তুত',
    recentDonorNote: false,
    maskedPhone: '018••••••19',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
  },
  {
    id: 'cand-3',
    codeName: 'Donor B07',
    declaredBloodGroup: 'B+',
    distanceBand: 'Within 3km',
    distanceBandBn: '৩ কিমির মধ্যে',
    availabilityWindow: 'Available now',
    availabilityWindowBn: 'এখনই প্রস্তুত',
    recentDonorNote: true,
    maskedPhone: '019••••••07',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
  },
  {
    id: 'cand-4',
    codeName: 'Donor A24',
    declaredBloodGroup: 'A+',
    distanceBand: '3-5km',
    distanceBandBn: '৩–৫ কিমি',
    availabilityWindow: 'Available now',
    availabilityWindowBn: 'এখনই প্রস্তুত',
    recentDonorNote: false,
    maskedPhone: '016••••••24',
    district: 'Chattogram',
    districtBn: 'চট্টগ্রাম',
  },
  {
    id: 'cand-5',
    codeName: 'Donor AB04',
    declaredBloodGroup: 'AB+',
    distanceBand: '5-10km',
    distanceBandBn: '৫–১০ কিমি',
    availabilityWindow: 'Available today',
    availabilityWindowBn: 'আজকে প্রস্তুত',
    recentDonorNote: true,
    maskedPhone: '017••••••04',
    district: 'Sylhet',
    districtBn: 'সিলেট',
  },
  {
    id: 'cand-6',
    codeName: 'Donor B18',
    declaredBloodGroup: 'B-',
    distanceBand: '5-10km',
    distanceBandBn: '৫–১০ কিমি',
    availabilityWindow: 'On standby',
    availabilityWindowBn: 'অপেক্ষমাণ প্রস্তুত',
    recentDonorNote: false,
    maskedPhone: '015••••••18',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
  },
  {
    id: 'cand-7',
    codeName: 'Donor O09',
    declaredBloodGroup: 'O-',
    distanceBand: '3-5km',
    distanceBandBn: '৩–৫ কিমি',
    availabilityWindow: 'Available now',
    availabilityWindowBn: 'এখনই প্রস্তুত',
    recentDonorNote: true,
    maskedPhone: '013••••••09',
    district: 'Rajshahi',
    districtBn: 'রাজশাহী',
  },
  {
    id: 'cand-8',
    codeName: 'Donor A31',
    declaredBloodGroup: 'A-',
    distanceBand: '10-20km',
    distanceBandBn: '১০–২০ কিমি',
    availabilityWindow: 'On standby',
    availabilityWindowBn: 'অপেক্ষমাণ প্রস্তুত',
    recentDonorNote: false,
    maskedPhone: '014••••••31',
    district: 'Khulna',
    districtBn: 'খুলনা',
  },
  {
    id: 'cand-9',
    codeName: 'Donor AB11',
    declaredBloodGroup: 'AB-',
    distanceBand: '5-10km',
    distanceBandBn: '৫–১০ কিমি',
    availabilityWindow: 'Available today',
    availabilityWindowBn: 'আজকে প্রস্তুত',
    recentDonorNote: false,
    maskedPhone: '018••••••11',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
  },
];

const DISTANCE_RANK: Record<DistanceBand, number> = {
  'Within 3km': 0,
  '3-5km': 1,
  '5-10km': 2,
  '10-20km': 3,
};

function buildReasonTags(
  seed: CandidateSeed,
  criteria?: { bloodGroup?: BloodGroup | null; district?: string | null },
): { en: string[]; bn: string[] } {
  const en: string[] = [];
  const bn: string[] = [];

  if (!criteria?.bloodGroup || seed.declaredBloodGroup === criteria.bloodGroup) {
    en.push('Same blood group');
    bn.push('একই রক্তের গ্রুপ');
  } else {
    en.push('Hospital cross-match required');
    bn.push('হাসপাতালে ক্রস-ম্যাচিং প্রয়োজন');
  }

  if (criteria?.district && seed.district.toLowerCase() === criteria.district.toLowerCase()) {
    en.push('Same district');
    bn.push('একই জেলা');
  }

  en.push(seed.distanceBand);
  bn.push(seed.distanceBandBn);

  en.push(seed.availabilityWindow);
  bn.push(seed.availabilityWindowBn);

  if (seed.recentDonorNote) {
    en.push('Recent donor');
    bn.push('সাম্প্রতিক দাতা');
  }

  return { en, bn };
}

function toMatchCandidate(
  seed: CandidateSeed,
  criteria?: { bloodGroup?: BloodGroup | null; district?: string | null },
): MatchCandidate {
  const tags = buildReasonTags(seed, criteria);
  return {
    id: seed.id,
    codeName: seed.codeName,
    declaredBloodGroup: seed.declaredBloodGroup,
    distanceBand: seed.distanceBand,
    distanceBandBn: seed.distanceBandBn,
    availabilityStatus: 'Availability self-declared',
    availabilityStatusBn: 'উপস্থিতি স্ব-ঘোষিত',
    availabilityWindow: seed.availabilityWindow,
    availabilityWindowBn: seed.availabilityWindowBn,
    reasonTags: tags.en,
    reasonTagsBn: tags.bn,
    maskedPhone: seed.maskedPhone,
    district: seed.district,
    districtBn: seed.districtBn,
    demoLabel: 'Simulated Demo',
  };
}

export interface MatchCriteria {
  bloodGroup?: BloodGroup | null;
  district?: string | null;
}

/**
 * Returns simulated donor candidates ordered by blood group match, district, and distance band.
 * Strictly avoids percentage compatibility scores and uses reason tags only.
 */
export function getMockMatches(criteria: MatchCriteria = {}): MatchCandidate[] {
  const { bloodGroup, district } = criteria;

  const filtered = CANDIDATE_SEEDS.filter((seed) => {
    if (bloodGroup && seed.declaredBloodGroup !== bloodGroup) {
      return false;
    }
    if (district && seed.district.toLowerCase() !== district.trim().toLowerCase()) {
      return false;
    }
    return true;
  });

  // If both filters together narrow to empty, fall back to same blood group across districts
  // so coordinators can still view reason-tagged options clearly.
  const pool =
    filtered.length > 0
      ? filtered
      : bloodGroup
        ? CANDIDATE_SEEDS.filter((seed) => seed.declaredBloodGroup === bloodGroup)
        : CANDIDATE_SEEDS;

  const sorted = [...pool].sort((a, b) => {
    const aDistrictMatch =
      district && a.district.toLowerCase() === district.trim().toLowerCase() ? 0 : 1;
    const bDistrictMatch =
      district && b.district.toLowerCase() === district.trim().toLowerCase() ? 0 : 1;
    if (aDistrictMatch !== bDistrictMatch) {
      return aDistrictMatch - bDistrictMatch;
    }
    return DISTANCE_RANK[a.distanceBand] - DISTANCE_RANK[b.distanceBand];
  });

  return sorted.map((seed) => toMatchCandidate(seed, criteria));
}

export const MOCK_MATCH_CANDIDATES: readonly MatchCandidate[] = CANDIDATE_SEEDS.map((seed) =>
  toMatchCandidate(seed),
);

export function getMockMatchCandidates(_bloodGroup?: string) {
  return MOCK_MATCH_CANDIDATES;
}
