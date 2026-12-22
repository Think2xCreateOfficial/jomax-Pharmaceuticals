import { z } from 'zod';
import {
  BUSINESS_TYPE_OPTIONS,
  ENQUIRY_TYPE_OPTIONS,
} from '@/types/enquiry.types';

export const ENQUIRY_LIMITS = {
  fullName: 80,
  organizationName: 120,
  phone: 20,
  email: 120,
  businessLocation: 100,
  message: 1000,
} as const;

export function stripControlChars(value: string): string {
  // Remove ASCII control characters except standard newlines/tabs where allowed
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
}

export function normalizeIndianPhone(value: string): string {
  const cleaned = stripControlChars(value).trim();
  const digits = cleaned.replace(/\D/g, '');
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return cleaned;
}

const phoneSchema = z
  .string()
  .transform((val) => stripControlChars(val).trim())
  .refine((val) => val.length > 0, {
    message: 'Please enter your mobile number.',
  })
  .refine(
    (val) => {
      const digits = val.replace(/\D/g, '');
      const pattern = /^[+\d][\d\s\-()]{6,19}$/;
      return pattern.test(val) && digits.length >= 10 && digits.length <= 15;
    },
    {
      message:
        'Enter a valid 10 to 15 digit phone number (e.g., +91 84890 82417).',
    },
  )
  .transform(normalizeIndianPhone);

export const quickEnquirySchema = z.object({
  fullName: z
    .string()
    .transform((val) => stripControlChars(val).trim())
    .pipe(
      z
        .string()
        .min(2, 'Full name must be at least 2 characters.')
        .max(
          ENQUIRY_LIMITS.fullName,
          `Full name must be at most ${ENQUIRY_LIMITS.fullName} characters.`,
        ),
    ),
  phone: phoneSchema,
  businessType: z.enum(BUSINESS_TYPE_OPTIONS, {
    errorMap: () => ({ message: 'Please select your business type.' }),
  }),
});

export const detailedEnquirySchema = z.object({
  fullName: z
    .string()
    .transform((val) => stripControlChars(val).trim())
    .pipe(
      z
        .string()
        .min(2, 'Full name must be at least 2 characters.')
        .max(
          ENQUIRY_LIMITS.fullName,
          `Full name must be at most ${ENQUIRY_LIMITS.fullName} characters.`,
        ),
    ),
  organizationName: z
    .string()
    .transform((val) => stripControlChars(val).trim())
    .pipe(
      z
        .string()
        .min(2, 'Business or organization name must be at least 2 characters.')
        .max(
          ENQUIRY_LIMITS.organizationName,
          `Organization name must be at most ${ENQUIRY_LIMITS.organizationName} characters.`,
        ),
    ),
  phone: phoneSchema,
  email: z
    .string()
    .transform((val) => stripControlChars(val).trim())
    .refine(
      (val) =>
        val === '' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val),
      'Please enter a valid email address or leave it blank.',
    )
    .refine(
      (val) => val.length <= ENQUIRY_LIMITS.email,
      `Email must be at most ${ENQUIRY_LIMITS.email} characters.`,
    )
    .optional(),
  businessType: z.enum(BUSINESS_TYPE_OPTIONS, {
    errorMap: () => ({ message: 'Please select your business type.' }),
  }),
  businessLocation: z
    .string()
    .transform((val) => stripControlChars(val).trim())
    .refine(
      (val) => val.length <= ENQUIRY_LIMITS.businessLocation,
      `Location must be at most ${ENQUIRY_LIMITS.businessLocation} characters.`,
    )
    .optional(),
  enquiryType: z.enum(ENQUIRY_TYPE_OPTIONS, {
    errorMap: () => ({ message: 'Please select an enquiry type.' }),
  }),
  message: z
    .string()
    .transform((val) => stripControlChars(val).trim())
    .pipe(
      z
        .string()
        .min(10, 'Please provide at least 10 characters in your message.')
        .max(
          ENQUIRY_LIMITS.message,
          `Message must be at most ${ENQUIRY_LIMITS.message} characters.`,
        ),
    ),
});

export type QuickEnquiryFormValues = z.infer<typeof quickEnquirySchema>;
export type DetailedEnquiryFormValues = z.infer<typeof detailedEnquirySchema>;
