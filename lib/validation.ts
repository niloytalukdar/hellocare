import { z } from 'zod';
import { bn } from './i18n/bn';
import { en } from './i18n/en';
import type { Language } from './i18n';
import { ROLE_IDS } from './roles';
import { BLOOD_GROUPS } from './simulated-parser';

/**
 * Bangladesh mobile number format: 01XXXXXXXXX (11 digits starting with 01).
 */
export const BD_PHONE_REGEX = /^01\d{9}$/;

function getValidationMessages(lang: Language = 'en') {
  return lang === 'bn' ? bn.common.validation : en.common.validation;
}

export function createLoginSchema(lang: Language = 'en') {
  const v = getValidationMessages(lang);
  return z.object({
    identifier: z
      .string()
      .trim()
      .min(2, v.nameMin),
    password: z.string().min(8, v.passwordMin),
    role: z.enum(ROLE_IDS, { message: v.roleRequired }),
    displayName: z.string().trim().min(2, v.nameMin).optional(),
  });
}

export function createRegisterStep1Schema(lang: Language = 'en') {
  const v = getValidationMessages(lang);
  return z.object({
    role: z.enum(ROLE_IDS, { message: v.roleRequired }),
    displayName: z.string().trim().min(2, v.nameMin),
  });
}

export function createRegisterStep2Schema(lang: Language = 'en') {
  const v = getValidationMessages(lang);
  return z.object({
    phone: z
      .string()
      .trim()
      .regex(BD_PHONE_REGEX, v.phoneInvalid),
    district: z.string().trim().min(1, v.districtRequired),
    email: z
      .string()
      .trim()
      .email(v.emailInvalid)
      .or(z.literal(''))
      .optional(),
  });
}

export function createRegisterStep3Schema(lang: Language = 'en') {
  const v = getValidationMessages(lang);
  return z.object({
    bloodGroup: z.enum(BLOOD_GROUPS, { message: v.bloodGroupRequired }).optional(),
    organization: z.string().trim().optional(),
    selfDeclaredAcknowledged: z
      .boolean()
      .refine((val) => val === true, { message: v.consentRequired }),
  });
}

export function createRegisterStep4Schema(lang: Language = 'en') {
  const v = getValidationMessages(lang);
  return z
    .object({
      password: z.string().min(8, v.passwordMin),
      confirmPassword: z.string().min(8, v.passwordMin),
      acceptDisclaimer: z
        .boolean()
        .refine((val) => val === true, { message: v.consentRequired }),
      acceptPrivacy: z
        .boolean()
        .refine((val) => val === true, { message: v.consentRequired }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: v.passwordMismatch,
      path: ['confirmPassword'],
    });
}

export function createRegisterSchema(lang: Language = 'en') {
  const v = getValidationMessages(lang);
  return z
    .object({
      // Step 1
      role: z.enum(ROLE_IDS, { message: v.roleRequired }),
      displayName: z.string().trim().min(2, v.nameMin),
      // Step 2
      phone: z.string().trim().regex(BD_PHONE_REGEX, v.phoneInvalid),
      district: z.string().trim().min(1, v.districtRequired),
      email: z
        .string()
        .trim()
        .email(v.emailInvalid)
        .or(z.literal(''))
        .optional(),
      // Step 3
      bloodGroup: z.enum(BLOOD_GROUPS, { message: v.bloodGroupRequired }).optional(),
      organization: z.string().trim().optional(),
      selfDeclaredAcknowledged: z
        .boolean()
        .refine((val) => val === true, { message: v.consentRequired }),
      // Step 4
      password: z.string().min(8, v.passwordMin),
      confirmPassword: z.string().min(8, v.passwordMin),
      acceptDisclaimer: z
        .boolean()
        .refine((val) => val === true, { message: v.consentRequired }),
      acceptPrivacy: z
        .boolean()
        .refine((val) => val === true, { message: v.consentRequired }),
    })
    .superRefine((data, ctx) => {
      if (data.password !== data.confirmPassword) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: v.passwordMismatch,
          path: ['confirmPassword'],
        });
      }
      if (data.role === 'donor' && !data.bloodGroup) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: v.bloodGroupRequired,
          path: ['bloodGroup'],
        });
      }
    });
}

export function createRequestSchema(lang: Language = 'en') {
  const v = getValidationMessages(lang);
  return z.object({
    patientAlias: z.string().trim().min(2, v.nameMin),
    bloodGroup: z.enum(BLOOD_GROUPS, { message: v.bloodGroupRequired }),
    units: z
      .number({ message: v.unitsRange })
      .int(v.unitsRange)
      .min(1, v.unitsRange)
      .max(10, v.unitsRange),
    urgency: z.enum(['critical', 'urgent', 'standard'], {
      message: v.urgencyRequired,
    }),
    hospital: z.string().trim().min(3, v.hospitalMin),
    district: z.string().trim().min(1, v.districtRequired),
    requiredDate: z.string().trim().min(1, v.dateRequired),
    contactPhone: z.string().trim().regex(BD_PHONE_REGEX, v.phoneInvalid),
    notes: z.string().trim().optional(),
  });
}

export function createContactSchema(lang: Language = 'en') {
  const v = getValidationMessages(lang);
  return z.object({
    name: z.string().trim().min(2, v.nameMin),
    email: z.string().trim().email(v.emailInvalid),
    topic: z.string().trim().min(1, v.required),
    message: z.string().trim().min(10, v.messageMin),
  });
}

export const loginSchema = createLoginSchema('en');
export const registerStep1Schema = createRegisterStep1Schema('en');
export const registerStep2Schema = createRegisterStep2Schema('en');
export const registerStep3Schema = createRegisterStep3Schema('en');
export const registerStep4Schema = createRegisterStep4Schema('en');
export const registerSchema = createRegisterSchema('en');
export const requestSchema = createRequestSchema('en');
export const contactSchema = createContactSchema('en');

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterStep1Values = z.infer<typeof registerStep1Schema>;
export type RegisterStep2Values = z.infer<typeof registerStep2Schema>;
export type RegisterStep3Values = z.infer<typeof registerStep3Schema>;
export type RegisterStep4Values = z.infer<typeof registerStep4Schema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type RequestFormValues = z.infer<typeof requestSchema>;
export type ContactFormValues = z.infer<typeof contactSchema>;

export function translateValidationMessage(
  message: string | undefined,
  lang: Language,
): string {
  if (!message) {
    return '';
  }
  const source = lang === 'bn' ? en.common.validation : bn.common.validation;
  const target = lang === 'bn' ? bn.common.validation : en.common.validation;
  const keys = Object.keys(source) as Array<keyof typeof source>;
  for (const key of keys) {
    if (source[key] === message) {
      return target[key];
    }
  }
  return message;
}

export const createBloodRequestSchema = createRequestSchema;
