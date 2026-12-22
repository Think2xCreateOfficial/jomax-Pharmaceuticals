import { siteConfig } from '@/config/site.config';
import type {
  BusinessEnquiryPayload,
  QuickEnquiryPayload,
} from '@/types/enquiry.types';
import { normalizeIndianPhone, stripControlChars } from '@/schemas/enquiry.schema';

export function buildQuickEnquiryMessage(payload: QuickEnquiryPayload): string {
  const fullName = stripControlChars(payload.fullName).trim();
  const phone = normalizeIndianPhone(payload.phone);

  return [
    `Hello ${siteConfig.displayName},`,
    'I would like to enquire about your pharmaceutical wholesale business.',
    `Name: ${fullName}`,
    `Phone: ${phone}`,
    `Business Type: ${payload.businessType}`,
    'Please share the relevant business and product information.',
    'Thank you.',
  ].join('\n');
}

export function buildDetailedEnquiryMessage(
  payload: BusinessEnquiryPayload,
): string {
  const fullName = stripControlChars(payload.fullName).trim();
  const organizationName = stripControlChars(payload.organizationName).trim();
  const phone = normalizeIndianPhone(payload.phone);
  const email = payload.email ? stripControlChars(payload.email).trim() : '';
  const location = payload.businessLocation
    ? stripControlChars(payload.businessLocation).trim()
    : '';
  const message = stripControlChars(payload.message).trim();

  const lines = [
    `Hello ${siteConfig.displayName},`,
    'I would like to connect with your sales team regarding a professional business enquiry.',
    `Name: ${fullName}`,
    `Organization: ${organizationName}`,
    `Phone: ${phone}`,
  ];

  if (email) {
    lines.push(`Email: ${email}`);
  }

  lines.push(`Business Type: ${payload.businessType}`);

  if (location) {
    lines.push(`Location: ${location}`);
  }

  lines.push(`Enquiry Type: ${payload.enquiryType}`);
  lines.push('Requirements:');
  lines.push(message);
  lines.push('Thank you.');

  return lines.join('\n');
}

export function buildQuickMailtoHref(payload: QuickEnquiryPayload): string {
  const subject = `[Quick B2B Enquiry] ${payload.businessType} — ${stripControlChars(payload.fullName).trim()}`;
  const body = buildQuickEnquiryMessage(payload);
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildDetailedMailtoHref(
  payload: BusinessEnquiryPayload,
): string {
  const org = stripControlChars(payload.organizationName).trim();
  const subject = `[B2B Enquiry] ${payload.enquiryType} — ${org}`;
  const body = buildDetailedEnquiryMessage(payload);
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
