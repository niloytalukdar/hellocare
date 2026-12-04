import type { UserRole } from './roles';
import { BLOOD_GROUPS, type BloodGroup, type ParsedUrgency } from './simulated-parser';

export { BLOOD_GROUPS };
export type { BloodGroup };

export type RequestStatus = 'open' | 'coordinating' | 'inRelay' | 'fulfilled' | 'escalated';

export interface MockBloodRequest {
  id: string;
  patientAlias: string;
  patientAliasBn: string;
  bloodGroup: BloodGroup;
  units: number;
  urgency: ParsedUrgency;
  status: RequestStatus;
  hospital: string;
  hospitalBn: string;
  district: string;
  districtBn: string;
  requiredDate: string;
  maskedPhone: string;
  notes: string;
  notesBn: string;
  createdAt: string;
  demoLabel: string;
}

export interface MockDonorProfile {
  id: string;
  codeName: string;
  bloodGroup: BloodGroup;
  district: string;
  districtBn: string;
  distanceBand: string;
  distanceBandBn: string;
  availabilityStatus: 'Availability self-declared';
  availabilityStatusBn: 'উপস্থিতি স্ব-ঘোষিত';
  availabilityState: 'available' | 'standby' | 'unavailable';
  maskedPhone: string;
  lastDeclaredAt: string;
  demoLabel: string;
}

export interface MockBloodBank {
  id: string;
  name: string;
  nameBn: string;
  district: string;
  districtBn: string;
  facilityType: string;
  facilityTypeBn: string;
  availableGroups: BloodGroup[];
  hours: string;
  hoursBn: string;
  maskedPhone: string;
  verificationNote: string;
  verificationNoteBn: string;
  demoLabel: string;
}

export interface MockNotification {
  id: string;
  category: 'request' | 'relay' | 'system';
  title: string;
  titleBn: string;
  message: string;
  messageBn: string;
  timestamp: string;
  read: boolean;
  requestId?: string;
  demoLabel: string;
}

export interface MockChwCase {
  id: string;
  requestId: string;
  chwCode: string;
  hospital: string;
  hospitalBn: string;
  district: string;
  districtBn: string;
  bloodGroup: BloodGroup;
  stage: string;
  stageBn: string;
  fieldNote: string;
  fieldNoteBn: string;
  maskedAttendantPhone: string;
  demoLabel: string;
}

export interface MockHospitalStockItem {
  bloodGroup: BloodGroup;
  simulatedUnits: number;
  level: 'low' | 'moderate' | 'adequate';
  updatedNote: string;
  updatedNoteBn: string;
  demoLabel: string;
}

export interface MockHospitalBedStatus {
  id: string;
  unitName: string;
  unitNameBn: string;
  readyStations: number;
  note: string;
  noteBn: string;
  demoLabel: string;
}

export interface MockHospitalData {
  hospitalName: string;
  hospitalNameBn: string;
  stock: MockHospitalStockItem[];
  beds: MockHospitalBedStatus[];
  incomingRequests: MockBloodRequest[];
  demoLabel: string;
}

export interface MockNgoCampaign {
  id: string;
  title: string;
  titleBn: string;
  district: string;
  districtBn: string;
  scheduledDate: string;
  status: 'active' | 'planned' | 'paused';
  focus: string;
  focusBn: string;
  volunteerSlotsNote: string;
  volunteerSlotsNoteBn: string;
  demoLabel: string;
}

export interface MockAdminUser {
  id: string;
  displayName: string;
  role: UserRole;
  district: string;
  maskedPhone: string;
  status: 'active' | 'paused';
  demoLabel: string;
}

export interface MockAdminOrg {
  id: string;
  name: string;
  type: 'Hospital' | 'NGO' | 'Blood Bank';
  district: string;
  status: 'active' | 'pending';
  demoLabel: string;
}

export interface MockAdminReport {
  id: string;
  summary: string;
  summaryBn: string;
  severity: 'info' | 'review';
  status: 'open' | 'resolved';
  createdAt: string;
  demoLabel: string;
}

export interface MockAuditLogEntry {
  id: string;
  actorRole: UserRole;
  action: string;
  actionBn: string;
  targetId: string;
  timestamp: string;
  demoLabel: string;
}

export interface MockAdminData {
  users: MockAdminUser[];
  orgs: MockAdminOrg[];
  reports: MockAdminReport[];
  auditLog: MockAuditLogEntry[];
  demoLabel: string;
}

export interface MockTimelineEvent {
  id: string;
  requestId: string;
  stepTitle: string;
  stepTitleBn: string;
  actor: string;
  actorBn: string;
  note: string;
  noteBn: string;
  timestamp: string;
  completed: boolean;
  demoLabel: string;
}

export const MOCK_REQUESTS: readonly MockBloodRequest[] = [
  {
    id: 'HC-2026-0001',
    patientAlias: 'Patient R.K.',
    patientAliasBn: 'রোগী র.ক.',
    bloodGroup: 'O+',
    units: 2,
    urgency: 'critical',
    status: 'inRelay',
    hospital: 'Dhaka Medical College Hospital',
    hospitalBn: 'ঢাকা মেডিকেল কলেজ হাসপাতাল',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    requiredDate: '2026-11-30',
    maskedPhone: '017••••••42',
    notes: 'Emergency surgery preparation, Ward 204',
    notesBn: 'জরুরি অস্ত্রোপচার প্রস্তুতি, ওয়ার্ড ২০৪',
    createdAt: '2026-11-30T14:20:00Z',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'HC-2026-0002',
    patientAlias: 'Patient S.A.',
    patientAliasBn: 'রোগী স.আ.',
    bloodGroup: 'B+',
    units: 1,
    urgency: 'urgent',
    status: 'coordinating',
    hospital: 'Sir Salimullah Medical College (Mitford) Hospital',
    hospitalBn: 'স্যার সলিমুল্লাহ মেডিকেল কলেজ (মিটফোর্ড) হাসপাতাল',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    requiredDate: '2026-11-30',
    maskedPhone: '018••••••61',
    notes: 'Medicine ward transfusion desk',
    notesBn: 'মেডিসিন ওয়ার্ড ট্রান্সফিউশন ডেস্ক',
    createdAt: '2026-11-30T15:05:00Z',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'HC-2026-0003',
    patientAlias: 'Patient M.H.',
    patientAliasBn: 'রোগী ম.হ.',
    bloodGroup: 'A+',
    units: 2,
    urgency: 'urgent',
    status: 'open',
    hospital: 'Chattogram Medical College Hospital',
    hospitalBn: 'চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল',
    district: 'Chattogram',
    districtBn: 'চট্টগ্রাম',
    requiredDate: '2026-12-01',
    maskedPhone: '019••••••18',
    notes: 'Attendant waiting near main blood bank gate',
    notesBn: 'স্বজন মূল ব্লাড ব্যাংক গেটের কাছে অপেক্ষা করছেন',
    createdAt: '2026-11-30T16:10:00Z',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'HC-2026-0004',
    patientAlias: 'Patient N.T.',
    patientAliasBn: 'রোগী ন.ত.',
    bloodGroup: 'B-',
    units: 1,
    urgency: 'critical',
    status: 'escalated',
    hospital: 'BSMMU (PG Hospital)',
    hospitalBn: 'বিএসএমএমইউ (পিজি হাসপাতাল)',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    requiredDate: '2026-11-30',
    maskedPhone: '016••••••73',
    notes: 'Rare group — fallback blood bank outreach initiated',
    notesBn: 'বিরল গ্রুপ — বিকল্প ব্লাড ব্যাংক যোগাযোগ শুরু হয়েছে',
    createdAt: '2026-11-30T16:45:00Z',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'HC-2026-0005',
    patientAlias: 'Patient F.B.',
    patientAliasBn: 'রোগী ফ.ব.',
    bloodGroup: 'AB+',
    units: 2,
    urgency: 'standard',
    status: 'fulfilled',
    hospital: 'Sylhet MAG Osmani Medical College Hospital',
    hospitalBn: 'সিলেট এমএজি ওসমানী মেডিকেল কলেজ হাসপাতাল',
    district: 'Sylhet',
    districtBn: 'সিলেট',
    requiredDate: '2026-12-02',
    maskedPhone: '017••••••95',
    notes: 'Hospital lab handover completed',
    notesBn: 'হাসপাতাল ল্যাবে হ্যান্ডঅফ সম্পন্ন',
    createdAt: '2026-11-29T11:30:00Z',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'HC-2026-0006',
    patientAlias: 'Patient T.I.',
    patientAliasBn: 'রোগী ত.ই.',
    bloodGroup: 'O-',
    units: 1,
    urgency: 'critical',
    status: 'open',
    hospital: 'Rajshahi Medical College Hospital',
    hospitalBn: 'রাজশাহী মেডিকেল কলেজ হাসপাতাল',
    district: 'Rajshahi',
    districtBn: 'রাজশাহী',
    requiredDate: '2026-11-30',
    maskedPhone: '013••••••54',
    notes: 'Surgical emergency unit — cross-match slip ready',
    notesBn: 'সার্জিক্যাল জরুরি ইউনিট — ক্রস-ম্যাচ স্লিপ প্রস্তুত',
    createdAt: '2026-11-30T17:15:00Z',
    demoLabel: 'Simulated Demo',
  },
];

export const MOCK_DONORS: readonly MockDonorProfile[] = [
  {
    id: 'donor-01',
    codeName: 'Donor A12',
    bloodGroup: 'O+',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    distanceBand: 'Within 3km',
    distanceBandBn: '৩ কিমির মধ্যে',
    availabilityStatus: 'Availability self-declared',
    availabilityStatusBn: 'উপস্থিতি স্ব-ঘোষিত',
    availabilityState: 'available',
    maskedPhone: '017••••••42',
    lastDeclaredAt: '2026-11-30T12:00:00Z',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'donor-02',
    codeName: 'Donor B07',
    bloodGroup: 'B+',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    distanceBand: 'Within 3km',
    distanceBandBn: '৩ কিমির মধ্যে',
    availabilityStatus: 'Availability self-declared',
    availabilityStatusBn: 'উপস্থিতি স্ব-ঘোষিত',
    availabilityState: 'available',
    maskedPhone: '019••••••07',
    lastDeclaredAt: '2026-11-30T13:30:00Z',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'donor-03',
    codeName: 'Donor A24',
    bloodGroup: 'A+',
    district: 'Chattogram',
    districtBn: 'চট্টগ্রাম',
    distanceBand: '3-5km',
    distanceBandBn: '৩–৫ কিমি',
    availabilityStatus: 'Availability self-declared',
    availabilityStatusBn: 'উপস্থিতি স্ব-ঘোষিত',
    availabilityState: 'available',
    maskedPhone: '016••••••24',
    lastDeclaredAt: '2026-11-30T10:15:00Z',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'donor-04',
    codeName: 'Donor B18',
    bloodGroup: 'B-',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    distanceBand: '5-10km',
    distanceBandBn: '৫–১০ কিমি',
    availabilityStatus: 'Availability self-declared',
    availabilityStatusBn: 'উপস্থিতি স্ব-ঘোষিত',
    availabilityState: 'standby',
    maskedPhone: '015••••••18',
    lastDeclaredAt: '2026-11-29T18:45:00Z',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'donor-05',
    codeName: 'Donor O09',
    bloodGroup: 'O-',
    district: 'Rajshahi',
    districtBn: 'রাজশাহী',
    distanceBand: '3-5km',
    distanceBandBn: '৩–৫ কিমি',
    availabilityStatus: 'Availability self-declared',
    availabilityStatusBn: 'উপস্থিতি স্ব-ঘোষিত',
    availabilityState: 'available',
    maskedPhone: '013••••••09',
    lastDeclaredAt: '2026-11-30T09:00:00Z',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'donor-06',
    codeName: 'Donor AB04',
    bloodGroup: 'AB+',
    district: 'Sylhet',
    districtBn: 'সিলেট',
    distanceBand: '5-10km',
    distanceBandBn: '৫–১০ কিমি',
    availabilityStatus: 'Availability self-declared',
    availabilityStatusBn: 'উপস্থিতি স্ব-ঘোষিত',
    availabilityState: 'standby',
    maskedPhone: '017••••••04',
    lastDeclaredAt: '2026-11-28T16:20:00Z',
    demoLabel: 'Simulated Demo',
  },
];

export const MOCK_BLOOD_BANKS: readonly MockBloodBank[] = [
  {
    id: 'bb-01',
    name: 'Central Medical Blood Transfusion Desk (Simulated)',
    nameBn: 'সেন্ট্রাল মেডিকেল ব্লাড ট্রান্সফিউশন ডেস্ক (সিমুলেটেড)',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    facilityType: 'Public Hospital Blood Bank',
    facilityTypeBn: 'সরকারি হাসপাতাল ব্লাড ব্যাংক',
    availableGroups: ['A+', 'B+', 'O+', 'AB+'],
    hours: '24/7 Emergency Desk',
    hoursBn: '২৪/৭ জরুরি ডেস্ক',
    maskedPhone: '017••••••11',
    verificationNote: 'Simulated directory entry — confirm live stock directly',
    verificationNoteBn: 'সিমুলেটেড ডিরেক্টরি তথ্য — সরাসরি কল করে মজুত যাচাই করুন',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'bb-02',
    name: 'Red Crescent Voluntary Blood Center Sample',
    nameBn: 'রেড ক্রিসেন্ট স্বেচ্ছা রক্ত কেন্দ্র (নমুনা)',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    facilityType: 'Voluntary Society Blood Bank',
    facilityTypeBn: 'স্বেচ্ছাসেবী সংস্থা ব্লাড ব্যাংক',
    availableGroups: ['A+', 'A-', 'B+', 'O+', 'O-'],
    hours: '8:00 AM – 10:00 PM',
    hoursBn: 'সকাল ৮টা – রাত ১০টা',
    maskedPhone: '018••••••22',
    verificationNote: 'Simulated directory entry — confirm live stock directly',
    verificationNoteBn: 'সিমুলেটেড ডিরেক্টরি তথ্য — সরাসরি কল করে মজুত যাচাই করুন',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'bb-03',
    name: 'Chattogram Regional Blood Bank Sample',
    nameBn: 'চট্টগ্রাম আঞ্চলিক ব্লাড ব্যাংক (নমুনা)',
    district: 'Chattogram',
    districtBn: 'চট্টগ্রাম',
    facilityType: 'Regional Public Blood Center',
    facilityTypeBn: 'আঞ্চলিক সরকারি রক্ত কেন্দ্র',
    availableGroups: ['A+', 'B+', 'AB+', 'O+'],
    hours: '24/7 Cross-Match Desk',
    hoursBn: '২৪/৭ ক্রস-ম্যাচ ডেস্ক',
    maskedPhone: '019••••••33',
    verificationNote: 'Simulated directory entry — confirm live stock directly',
    verificationNoteBn: 'সিমুলেটেড ডিরেক্টরি তথ্য — সরাসরি কল করে মজুত যাচাই করুন',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'bb-04',
    name: 'Sylhet Community Transfusion Unit Sample',
    nameBn: 'সিলেট কমিউনিটি ট্রান্সফিউশন ইউনিট (নমুনা)',
    district: 'Sylhet',
    districtBn: 'সিলেট',
    facilityType: 'Medical College Blood Desk',
    facilityTypeBn: 'মেডিকেল কলেজ ব্লাড ডেস্ক',
    availableGroups: ['A+', 'B+', 'B-', 'O+'],
    hours: '9:00 AM – 9:00 PM',
    hoursBn: 'সকাল ৯টা – রাত ৯টা',
    maskedPhone: '016••••••44',
    verificationNote: 'Simulated directory entry — confirm live stock directly',
    verificationNoteBn: 'সিমুলেটেড ডিরেক্টরি তথ্য — সরাসরি কল করে মজুত যাচাই করুন',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'bb-05',
    name: 'Rajshahi Division Blood Bank Sample',
    nameBn: 'রাজশাহী বিভাগীয় ব্লাড ব্যাংক (নমুনা)',
    district: 'Rajshahi',
    districtBn: 'রাজশাহী',
    facilityType: 'Hospital Blood Bank',
    facilityTypeBn: 'হাসপাতাল ব্লাড ব্যাংক',
    availableGroups: ['A+', 'O+', 'O-', 'AB-'],
    hours: '24/7 Duty Desk',
    hoursBn: '২৪/৭ ডিউটি ডেস্ক',
    maskedPhone: '015••••••55',
    verificationNote: 'Simulated directory entry — confirm live stock directly',
    verificationNoteBn: 'সিমুলেটেড ডিরেক্টরি তথ্য — সরাসরি কল করে মজুত যাচাই করুন',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'bb-06',
    name: 'Khulna Safe Blood Coordination Desk Sample',
    nameBn: 'খুলনা নিরাপদ রক্ত সমন্বয় ডেস্ক (নমুনা)',
    district: 'Khulna',
    districtBn: 'খুলনা',
    facilityType: 'Licensed Community Blood Bank',
    facilityTypeBn: 'অনুমোদিত কমিউনিটি ব্লাড ব্যাংক',
    availableGroups: ['A+', 'A-', 'B+', 'O+'],
    hours: '8:00 AM – 8:00 PM',
    hoursBn: 'সকাল ৮টা – রাত ৮টা',
    maskedPhone: '017••••••66',
    verificationNote: 'Simulated directory entry — confirm live stock directly',
    verificationNoteBn: 'সিমুলেটেড ডিরেক্টরি তথ্য — সরাসরি কল করে মজুত যাচাই করুন',
    demoLabel: 'Simulated Demo',
  },
];

export const MOCK_NOTIFICATIONS: readonly MockNotification[] = [
  {
    id: 'notif-01',
    category: 'relay',
    title: 'CHW Relay Assigned for HC-2026-0001',
    titleBn: 'HC-2026-0001-এর জন্য সিএইচডব্লিউ রিলে নির্ধারিত হয়েছে',
    message: 'Simulated CHW Nusrat opened masked relay coordination for Dhaka Medical College Hospital.',
    messageBn: 'সিমুলেটেড সিএইচডব্লিউ নুসরাত ঢাকা মেডিকেল কলেজ হাসপাতালের জন্য মাস্ক করা রিলে সমন্বয় শুরু করেছেন।',
    timestamp: '2026-11-30T17:10:00Z',
    read: false,
    requestId: 'HC-2026-0001',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'notif-02',
    category: 'request',
    title: 'Reason-Tagged Candidate Listed',
    titleBn: 'কারণ-ট্যাগসহ প্রার্থী তালিকাভুক্ত',
    message: 'Donor A12 (O+, Within 3km, Availability self-declared) is available to review for HC-2026-0001.',
    messageBn: 'দাতা A12 (O+, ৩ কিমির মধ্যে, উপস্থিতি স্ব-ঘোষিত) HC-2026-0001-এর জন্য পর্যালোচনায় প্রস্তুত।',
    timestamp: '2026-11-30T16:55:00Z',
    read: false,
    requestId: 'HC-2026-0001',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'notif-03',
    category: 'request',
    title: 'Fallback Escalation Opened for HC-2026-0004',
    titleBn: 'HC-2026-0004-এর জন্য বিকল্প পথ চালু হয়েছে',
    message: 'B- request escalated to Blood Bank Directory preview for parallel outreach.',
    messageBn: 'B- অনুরোধের জন্য সমান্তরালে ব্লাড ব্যাংক ডিরেক্টরি প্রিভিউ চালু করা হয়েছে।',
    timestamp: '2026-11-30T16:48:00Z',
    read: false,
    requestId: 'HC-2026-0004',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'notif-04',
    category: 'system',
    title: 'Safety Reminder: Hospital Screening Required',
    titleBn: 'নিরাপত্তা স্মারক: হাসপাতালে স্ক্রিনিং বাধ্যতামূলক',
    message: 'Donor readiness is always self-declared. Confirm cross-matching at the hospital blood bank.',
    messageBn: 'রক্তদাতার উপস্থিতি সর্বদা স্ব-ঘোষিত। হাসপাতাল ব্লাড ব্যাংকে ক্রস-ম্যাচিং নিশ্চিত করুন।',
    timestamp: '2026-11-30T15:00:00Z',
    read: true,
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'notif-05',
    category: 'relay',
    title: 'Handover Confirmed for HC-2026-0005',
    titleBn: 'HC-2026-0005 হ্যান্ডঅফ নিশ্চিত হয়েছে',
    message: 'Simulated hospital desk confirmed lab arrival in Sylhet.',
    messageBn: 'সিলেটে সিমুলেটেড হাসপাতাল ডেস্ক ল্যাব উপস্থিতি নিশ্চিত করেছে।',
    timestamp: '2026-11-29T18:20:00Z',
    read: true,
    requestId: 'HC-2026-0005',
    demoLabel: 'Simulated Demo',
  },
];

export const MOCK_CHW_CASES: readonly MockChwCase[] = [
  {
    id: 'chw-01',
    requestId: 'HC-2026-0001',
    chwCode: 'CHW-DHK-04',
    hospital: 'Dhaka Medical College Hospital',
    hospitalBn: 'ঢাকা মেডিকেল কলেজ হাসপাতাল',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    bloodGroup: 'O+',
    stage: 'Masked Donor Outreach',
    stageBn: 'মাস্ক করা দাতা যোগাযোগ',
    fieldNote: 'Confirmed requisition slip at Ward 204; coordinating with Donor A12.',
    fieldNoteBn: 'ওয়ার্ড ২০৪-এ রিকুইজিশন স্লিপ নিশ্চিত হয়েছে; দাতা A12-এর সাথে সমন্বয় চলছে।',
    maskedAttendantPhone: '017••••••42',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'chw-02',
    requestId: 'HC-2026-0002',
    chwCode: 'CHW-DHK-09',
    hospital: 'Sir Salimullah Medical College (Mitford) Hospital',
    hospitalBn: 'স্যার সলিমুল্লাহ মেডিকেল কলেজ (মিটফোর্ড) হাসপাতাল',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    bloodGroup: 'B+',
    stage: 'Intake Verification',
    stageBn: 'তথ্য যাচাইকরণ',
    fieldNote: 'Attendant contacted; waiting on Donor B07 confirmation window.',
    fieldNoteBn: 'স্বজনের সাথে কথা হয়েছে; দাতা B07-এর সময় নিশ্চিত হওয়ার অপেক্ষায়।',
    maskedAttendantPhone: '018••••••61',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'chw-03',
    requestId: 'HC-2026-0004',
    chwCode: 'CHW-DHK-02',
    hospital: 'BSMMU (PG Hospital)',
    hospitalBn: 'বিএসএমএমইউ (পিজি হাসপাতাল)',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    bloodGroup: 'B-',
    stage: 'Fallback Escalated',
    stageBn: 'বিকল্প পথে পাঠানো হয়েছে',
    fieldNote: 'Rare B- unit — directing attendant to listed blood bank desks.',
    fieldNoteBn: 'বিরল B- গ্রুপ — স্বজনকে তালিকাভুক্ত ব্লাড ব্যাংক ডেস্কে পাঠানো হয়েছে।',
    maskedAttendantPhone: '016••••••73',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'chw-04',
    requestId: 'HC-2026-0003',
    chwCode: 'CHW-CTG-01',
    hospital: 'Chattogram Medical College Hospital',
    hospitalBn: 'চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল',
    district: 'Chattogram',
    districtBn: 'চট্টগ্রাম',
    bloodGroup: 'A+',
    stage: 'Coordinator Assigned',
    stageBn: 'সমন্বয়কারী যুক্ত হয়েছে',
    fieldNote: 'Reviewing nearby self-declared A+ donors within 5km.',
    fieldNoteBn: '৫ কিমির মধ্যে স্ব-ঘোষিত A+ দাতাদের তালিকা দেখা হচ্ছে।',
    maskedAttendantPhone: '019••••••18',
    demoLabel: 'Simulated Demo',
  },
];

export const MOCK_HOSPITAL_DATA: MockHospitalData = {
  hospitalName: 'Dhaka Medical College Hospital (Simulated Desk)',
  hospitalNameBn: 'ঢাকা মেডিকেল কলেজ হাসপাতাল (সিমুলেটেড ডেস্ক)',
  demoLabel: 'Simulated Demo',
  stock: [
    {
      bloodGroup: 'O+',
      simulatedUnits: 6,
      level: 'moderate',
      updatedNote: 'Cross-match queue active (Demo)',
      updatedNoteBn: 'ক্রস-ম্যাচ সারি সক্রিয় (ডেমো)',
      demoLabel: 'Simulated Demo',
    },
    {
      bloodGroup: 'A+',
      simulatedUnits: 5,
      level: 'moderate',
      updatedNote: 'Routine desk check (Demo)',
      updatedNoteBn: 'নিয়মিত ডেস্ক যাচাই (ডেমো)',
      demoLabel: 'Simulated Demo',
    },
    {
      bloodGroup: 'B+',
      simulatedUnits: 7,
      level: 'adequate',
      updatedNote: 'Standard buffer (Demo)',
      updatedNoteBn: 'সাধারণ মজুত (ডেমো)',
      demoLabel: 'Simulated Demo',
    },
    {
      bloodGroup: 'AB+',
      simulatedUnits: 3,
      level: 'moderate',
      updatedNote: 'Verify lab shelf directly (Demo)',
      updatedNoteBn: 'সরাসরি ল্যাব যাচাই করুন (ডেমো)',
      demoLabel: 'Simulated Demo',
    },
    {
      bloodGroup: 'O-',
      simulatedUnits: 1,
      level: 'low',
      updatedNote: 'Low reserve — prioritize donor relay (Demo)',
      updatedNoteBn: 'কম মজুত — দাতা রিলে অগ্রাধিকার (ডেমো)',
      demoLabel: 'Simulated Demo',
    },
    {
      bloodGroup: 'A-',
      simulatedUnits: 2,
      level: 'low',
      updatedNote: 'Low reserve — verify before dispatch (Demo)',
      updatedNoteBn: 'কম মজুত — পাঠানোর আগে যাচাই করুন (ডেমো)',
      demoLabel: 'Simulated Demo',
    },
    {
      bloodGroup: 'B-',
      simulatedUnits: 1,
      level: 'low',
      updatedNote: 'Critical reserve — fallback active (Demo)',
      updatedNoteBn: 'স্বল্প মজুত — বিকল্প পথ সক্রিয় (ডেমো)',
      demoLabel: 'Simulated Demo',
    },
    {
      bloodGroup: 'AB-',
      simulatedUnits: 1,
      level: 'low',
      updatedNote: 'Rare group — lab confirmation only (Demo)',
      updatedNoteBn: 'বিরল গ্রুপ — কেবল ল্যাব নিশ্চিতকরণ (ডেমো)',
      demoLabel: 'Simulated Demo',
    },
  ],
  beds: [
    {
      id: 'desk-1',
      unitName: 'Emergency Cross-Match Bay',
      unitNameBn: 'জরুরি ক্রস-ম্যাচ বে',
      readyStations: 4,
      note: 'Simulated station availability for blood intake',
      noteBn: 'রক্ত গ্রহণের জন্য সিমুলেটেড স্টেশন প্রস্তুতি',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'desk-2',
      unitName: 'Donor Screening & Observation Chairs',
      unitNameBn: 'দাতা স্ক্রিনিং ও বিশ্রাম আসন',
      readyStations: 6,
      note: 'Simulated hospital blood bank capacity preview',
      noteBn: 'সিমুলেটেড হাসপাতাল ব্লাড ব্যাংক ধারণক্ষমতা প্রিভিউ',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'desk-3',
      unitName: 'Surgical Transfusion Liaison Desk',
      unitNameBn: 'সার্জিক্যাল ট্রান্সফিউশন লিয়াজোঁ ডেস্ক',
      readyStations: 2,
      note: 'Active liaison for emergency ward handoffs (Demo)',
      noteBn: 'জরুরি ওয়ার্ড হ্যান্ডঅফের জন্য সক্রিয় ডেস্ক (ডেমো)',
      demoLabel: 'Simulated Demo',
    },
  ],
  incomingRequests: [...MOCK_REQUESTS.slice(0, 4)],
};

export const MOCK_NGO_CAMPAIGNS: readonly MockNgoCampaign[] = [
  {
    id: 'ngo-01',
    title: 'University Campus Voluntary Registry Orientation',
    titleBn: 'বিশ্ববিদ্যালয় ক্যাম্পাসে স্বেচ্ছা রক্তদাতা পরিচিতি কর্মসূচি',
    district: 'Dhaka',
    districtBn: 'ঢাকা',
    scheduledDate: '2026-12-06',
    status: 'active',
    focus: 'Educating students on self-declared availability and hospital screening',
    focusBn: 'স্ব-ঘোষিত উপস্থিতি ও হাসপাতালে স্ক্রিনিং সম্পর্কে সচেতনতা',
    volunteerSlotsNote: 'Simulated planning item — 12 volunteer coordinators',
    volunteerSlotsNoteBn: 'সিমুলেটেড পরিকল্পনা — ১২ জন স্বেচ্ছাসেবক সমন্বয়কারী',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'ngo-02',
    title: 'Chattogram CHW Relay Training Session',
    titleBn: 'চট্টগ্রাম সিএইচডব্লিউ রিলে প্রশিক্ষণ সেশন',
    district: 'Chattogram',
    districtBn: 'চট্টগ্রাম',
    scheduledDate: '2026-12-10',
    status: 'planned',
    focus: 'Training local health workers on masked-phone intake verification',
    focusBn: 'মাস্ক করা নম্বরে তথ্য যাচাই বিষয়ে স্থানীয় স্বাস্থ্যকর্মীদের প্রশিক্ষণ',
    volunteerSlotsNote: 'Simulated planning item — 8 CHW coordinators',
    volunteerSlotsNoteBn: 'সিমুলেটেড পরিকল্পনা — ৮ জন সিএইচডব্লিউ সমন্বয়কারী',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'ngo-03',
    title: 'Sylhet Community Blood Bank Directory Audit',
    titleBn: 'সিলেট কমিউনিটি ব্লাড ব্যাংক ডিরেক্টরি হালনাগাদ',
    district: 'Sylhet',
    districtBn: 'সিলেট',
    scheduledDate: '2026-12-14',
    status: 'planned',
    focus: 'Verifying public blood bank hours and emergency desk contacts',
    focusBn: 'সরকারি ব্লাড ব্যাংকের সময়সূচি ও জরুরি ডেস্কের তথ্য হালনাগাদ',
    volunteerSlotsNote: 'Simulated planning item — 5 regional leads',
    volunteerSlotsNoteBn: 'সিমুলেটেড পরিকল্পনা — ৫ জন আঞ্চলিক সমন্বয়কারী',
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'ngo-04',
    title: 'Rajshahi Rare-Group Standby Circle',
    titleBn: 'রাজশাহী বিরল গ্রুপ স্ট্যান্ডবাই সার্কেল',
    district: 'Rajshahi',
    districtBn: 'রাজশাহী',
    scheduledDate: '2026-12-18',
    status: 'paused',
    focus: 'Coordinating negative blood group awareness with local blood banks',
    focusBn: 'স্থানীয় ব্লাড ব্যাংকের সাথে নেগেটিভ গ্রুপ সচেতনতা সমন্বয়',
    volunteerSlotsNote: 'Simulated planning item — pending partner review',
    volunteerSlotsNoteBn: 'সিমুলেটেড পরিকল্পনা — অংশীদার পর্যালোচনাধীন',
    demoLabel: 'Simulated Demo',
  },
];

export const MOCK_ADMIN_DATA: MockAdminData = {
  demoLabel: 'Simulated Demo',
  users: [
    {
      id: 'usr-01',
      displayName: 'Rahim (Attendant Demo)',
      role: 'patient',
      district: 'Dhaka',
      maskedPhone: '017••••••42',
      status: 'active',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'usr-02',
      displayName: 'Donor A12 (Demo)',
      role: 'donor',
      district: 'Dhaka',
      maskedPhone: '017••••••12',
      status: 'active',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'usr-03',
      displayName: 'CHW Nusrat (Demo)',
      role: 'chw',
      district: 'Dhaka',
      maskedPhone: '018••••••04',
      status: 'active',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'usr-04',
      displayName: 'DMCH Desk Lead (Demo)',
      role: 'hospital',
      district: 'Dhaka',
      maskedPhone: '019••••••88',
      status: 'active',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'usr-05',
      displayName: 'Sylhet NGO Lead (Demo)',
      role: 'ngo',
      district: 'Sylhet',
      maskedPhone: '016••••••27',
      status: 'active',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'usr-06',
      displayName: 'Donor B18 (Standby Demo)',
      role: 'donor',
      district: 'Dhaka',
      maskedPhone: '015••••••18',
      status: 'paused',
      demoLabel: 'Simulated Demo',
    },
  ],
  orgs: [
    {
      id: 'org-01',
      name: 'Dhaka Medical College Blood Desk (Simulated)',
      type: 'Hospital',
      district: 'Dhaka',
      status: 'active',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'org-02',
      name: 'Red Crescent Voluntary Center (Sample)',
      type: 'Blood Bank',
      district: 'Dhaka',
      status: 'active',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'org-03',
      name: 'Chattogram Community Volunteers (Sample)',
      type: 'NGO',
      district: 'Chattogram',
      status: 'active',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'org-04',
      name: 'Rajshahi Regional Blood Bank (Sample)',
      type: 'Blood Bank',
      district: 'Rajshahi',
      status: 'pending',
      demoLabel: 'Simulated Demo',
    },
  ],
  reports: [
    {
      id: 'rep-01',
      summary: 'Verified masked-phone enforcement on all public request cards',
      summaryBn: 'সকল অনুরোধ কার্ডে মাস্ক করা ফোন নম্বর প্রদর্শন নিশ্চিত করা হয়েছে',
      severity: 'info',
      status: 'resolved',
      createdAt: '2026-11-30T11:00:00Z',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'rep-02',
      summary: 'Hospital cross-match reminder banner checked on donor handoff view',
      summaryBn: 'দাতা হ্যান্ডঅফ ভিউতে হাসপাতালের ক্রস-ম্যাচ স্মারক ব্যানার যাচাইকৃত',
      severity: 'info',
      status: 'resolved',
      createdAt: '2026-11-30T13:15:00Z',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'rep-03',
      summary: 'Sample blood bank hours pending verification call in Rajshahi',
      summaryBn: 'রাজশাহীর নমুনা ব্লাড ব্যাংকের সময়সূচি যাচাই অপেক্ষমাণ',
      severity: 'review',
      status: 'open',
      createdAt: '2026-11-30T15:40:00Z',
      demoLabel: 'Simulated Demo',
    },
  ],
  auditLog: [
    {
      id: 'aud-01',
      actorRole: 'patient',
      action: 'Created simulated blood request HC-2026-0001 (O+, 2 bags)',
      actionBn: 'সিমুলেটেড রক্তের অনুরোধ HC-2026-0001 তৈরি করা হয়েছে (O+, ২ ব্যাগ)',
      targetId: 'HC-2026-0001',
      timestamp: '2026-11-30T14:20:00Z',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'aud-02',
      actorRole: 'chw',
      action: 'Assigned CHW relay coordinator and checked requisition slip',
      actionBn: 'সিএইচডব্লিউ রিলে সমন্বয়কারী যুক্ত ও রিকুইজিশন স্লিপ যাচাই',
      targetId: 'HC-2026-0001',
      timestamp: '2026-11-30T14:35:00Z',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'aud-03',
      actorRole: 'donor',
      action: 'Donor A12 updated Availability self-declared status',
      actionBn: 'দাতা A12 স্ব-ঘোষিত উপস্থিতি হালনাগাদ করেছেন',
      targetId: 'donor-01',
      timestamp: '2026-11-30T15:10:00Z',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'aud-04',
      actorRole: 'hospital',
      action: 'Hospital desk acknowledged relay handoff for HC-2026-0001',
      actionBn: 'হাসপাতাল ডেস্ক HC-2026-0001-এর রিলে হ্যান্ডঅফ গ্রহণ করেছে',
      targetId: 'HC-2026-0001',
      timestamp: '2026-11-30T16:05:00Z',
      demoLabel: 'Simulated Demo',
    },
    {
      id: 'aud-05',
      actorRole: 'chw',
      action: 'Escalated B- request HC-2026-0004 to Fallback Blood Bank Directory',
      actionBn: 'B- অনুরোধ HC-2026-0004 বিকল্প ব্লাড ব্যাংক ডিরেক্টরিতে পাঠানো হয়েছে',
      targetId: 'HC-2026-0004',
      timestamp: '2026-11-30T16:48:00Z',
      demoLabel: 'Simulated Demo',
    },
  ],
};

export const MOCK_TIMELINE_EVENTS: readonly MockTimelineEvent[] = [
  {
    id: 'tl-01',
    requestId: 'HC-2026-0001',
    stepTitle: 'Request Logged',
    stepTitleBn: 'অনুরোধ নথিভুক্ত',
    actor: 'Patient R.K. (Attendant)',
    actorBn: 'রোগী র.ক. (স্বজন)',
    note: 'Logged 2 bags O+ needed at Dhaka Medical College Hospital (Ward 204).',
    noteBn: 'ঢাকা মেডিকেল কলেজ হাসপাতালে (ওয়ার্ড ২০৪) ২ ব্যাগ O+ রক্তের অনুরোধ নথিভুক্ত।',
    timestamp: '2026-11-30T14:20:00Z',
    completed: true,
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'tl-02',
    requestId: 'HC-2026-0001',
    stepTitle: 'CHW / Coordinator Assigned',
    stepTitleBn: 'সিএইচডব্লিউ / সমন্বয়কারী যুক্ত',
    actor: 'CHW-DHK-04',
    actorBn: 'সিএইচডব্লিউ-ঢাকা-০৪',
    note: 'Verified hospital requisition details and masked attendant contact (017••••••42).',
    noteBn: 'হাসপাতালের রিকুইজিশন ও মাস্ক করা যোগাযোগ নম্বর (০১৭••••••৪২) যাচাইকৃত।',
    timestamp: '2026-11-30T14:35:00Z',
    completed: true,
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'tl-03',
    requestId: 'HC-2026-0001',
    stepTitle: 'Masked Donor Outreach',
    stepTitleBn: 'মাস্ক করা নম্বরে দাতার সাথে যোগাযোগ',
    actor: 'Donor A12 (Availability self-declared)',
    actorBn: 'দাতা A12 (উপস্থিতি স্ব-ঘোষিত)',
    note: 'Listed via reason tags: Same blood group, Within 3km, Available now.',
    noteBn: 'কারণ ট্যাগে নির্বাচিত: একই রক্তের গ্রুপ, ৩ কিমির মধ্যে, এখনই প্রস্তুত।',
    timestamp: '2026-11-30T15:10:00Z',
    completed: true,
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'tl-04',
    requestId: 'HC-2026-0001',
    stepTitle: 'Hospital Desk Notified',
    stepTitleBn: 'হাসপাতাল ডেস্ক অবহিত',
    actor: 'DMCH Blood Desk (Demo)',
    actorBn: 'ঢামেক ব্লাড ডেস্ক (ডেমো)',
    note: 'Blood bank desk prepared for incoming donor screening & cross-matching.',
    noteBn: 'আগত দাতার স্ক্রিনিং ও ক্রস-ম্যাচিংয়ের জন্য ব্লাড ব্যাংক ডেস্ক প্রস্তুত।',
    timestamp: '2026-11-30T16:05:00Z',
    completed: true,
    demoLabel: 'Simulated Demo',
  },
  {
    id: 'tl-05',
    requestId: 'HC-2026-0001',
    stepTitle: 'Arrival & Lab Handover',
    stepTitleBn: 'উপস্থিতি ও ল্যাব হ্যান্ডঅফ',
    actor: 'Hospital Transfusion Lab',
    actorBn: 'হাসপাতাল ট্রান্সফিউশন ল্যাব',
    note: 'Pending formal hospital medical screening and cross-match confirmation.',
    noteBn: 'হাসপাতালে আনুষ্ঠানিক মেডিকেল স্ক্রিনিং ও ক্রস-ম্যাচ নিশ্চিতকরণ অপেক্ষমাণ।',
    timestamp: '2026-11-30T17:15:00Z',
    completed: false,
    demoLabel: 'Simulated Demo',
  },
];

export const MOCK_BLOOD_REQUESTS = MOCK_REQUESTS;
