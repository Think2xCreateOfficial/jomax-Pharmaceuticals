import { siteConfig } from '@/config/site.config';
import type {
  BusinessEnquiryPayload,
  QuickEnquiryPayload,
} from '@/types/enquiry.types';
import {
  buildDetailedEnquiryMessage,
  buildQuickEnquiryMessage,
} from './enquiry';

export function isWhatsAppEnabled(): boolean {
  return siteConfig.features.enableWhatsAppEnquiry;
}

export function buildQuickWhatsAppHref(payload: QuickEnquiryPayload): string {
  const text = buildQuickEnquiryMessage(payload);
  return `https://wa.me/${siteConfig.contact.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

export function buildDetailedWhatsAppHref(
  payload: BusinessEnquiryPayload,
): string {
  const text = buildDetailedEnquiryMessage(payload);
  return `https://wa.me/${siteConfig.contact.whatsappDigits}?text=${encodeURIComponent(text)}`;
}
