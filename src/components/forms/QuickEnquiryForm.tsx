'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ChevronDown,
  CheckCircle2,
  MessageSquare,
  Mail,
  AlertCircle,
} from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import {
  ENQUIRY_LIMITS,
  quickEnquirySchema,
  type QuickEnquiryFormValues,
} from '@/schemas/enquiry.schema';
import { buildQuickMailtoHref } from '@/lib/enquiry';
import { buildQuickWhatsAppHref, isWhatsAppEnabled } from '@/lib/whatsapp';
import { logger } from '@/lib/logger';
import type { BusinessTypeOption } from '@/types/enquiry.types';

export function QuickEnquiryForm() {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorFeedback, setErrorFeedback] = useState<string | null>(null);
  const [coolingDown, setCoolingDown] = useState(false);
  const timerRef = useRef<number | null>(null);

  const {
    register,
    handleSubmit,
    getValues,
    trigger,
    formState: { errors },
  } = useForm<QuickEnquiryFormValues>({
    resolver: zodResolver(quickEnquirySchema),
    defaultValues: {
      fullName: '',
      phone: '',
      businessType: '' as unknown as BusinessTypeOption,
    },
  });

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const sendViaWhatsApp = (data: QuickEnquiryFormValues) => {
    if (coolingDown) return;
    setErrorFeedback(null);
    setCoolingDown(true);

    try {
      const whatsappHref = buildQuickWhatsAppHref(data);
      const opened = window.open(whatsappHref, '_blank', 'noopener,noreferrer');
      if (!opened) {
        window.location.href = whatsappHref;
      }
      setStatusMessage(
        `Continue in WhatsApp to send your enquiry to ${siteConfig.displayName} (${siteConfig.contact.phoneDisplay}).`,
      );
    } catch (err) {
      logger.warn('Failed to open WhatsApp quick enquiry link', {
        reason: err instanceof Error ? err.message : 'unknown',
      });
      setErrorFeedback(
        `Could not open WhatsApp automatically. Please try Email or call ${siteConfig.contact.phoneDisplay}.`,
      );
    } finally {
      timerRef.current = window.setTimeout(() => {
        setCoolingDown(false);
      }, 3000);
    }
  };

  const handleEmailEnquiry = async () => {
    if (coolingDown) return;
    setErrorFeedback(null);
    const valid = await trigger();
    if (!valid) return;
    const parsed = quickEnquirySchema.safeParse(getValues());
    if (!parsed.success) return;

    setCoolingDown(true);
    try {
      window.location.href = buildQuickMailtoHref(parsed.data);
      setStatusMessage(
        `Continue in your email application to send your enquiry to ${siteConfig.contact.email}.`,
      );
    } catch (err) {
      logger.warn('Failed to open mail application for quick enquiry', {
        reason: err instanceof Error ? err.message : 'unknown',
      });
      setErrorFeedback(
        `Could not open an email client automatically. Please contact ${siteConfig.contact.email} or call ${siteConfig.contact.phoneDisplay}.`,
      );
    } finally {
      timerRef.current = window.setTimeout(() => {
        setCoolingDown(false);
      }, 3000);
    }
  };

  const onSubmit = (data: QuickEnquiryFormValues) => {
    if (isWhatsAppEnabled()) {
      sendViaWhatsApp(data);
      return;
    }
    void handleEmailEnquiry();
  };

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2.5">
          <span
            className="w-6 h-[2px] bg-[#009F95] inline-block shrink-0"
            aria-hidden="true"
          />
          <h2 className="text-[15px] sm:text-[16px] font-bold text-[#101C38]">
            Quick Business Enquiry
          </h2>
        </div>

        <span className="text-[12px] font-medium text-[#44545C]">
          Direct WhatsApp &amp; Email Enquiry
        </span>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-start"
      >
        {/* Full Name */}
        <div className="min-w-0 lg:col-span-3">
          <label htmlFor="quick-full-name" className="sr-only">
            Full Name
          </label>
          <input
            id="quick-full-name"
            type="text"
            maxLength={ENQUIRY_LIMITS.fullName}
            placeholder="Full Name *"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'quick-err-name' : undefined}
            {...register('fullName')}
            className={`w-full h-11 bg-[#F5F7F8] focus:bg-white border rounded-[6px] px-3.5 text-[16px] md:text-[13.5px] text-[#101C38] placeholder:text-[#44545C]/75 focus:outline-none ${
              errors.fullName
                ? 'border-[#B42318]'
                : 'border-[#DFE9E5] focus:border-[#006B50]'
            }`}
          />
          {errors.fullName && (
            <p
              id="quick-err-name"
              role="alert"
              className="mt-1 text-[11.5px] text-[#B42318]"
            >
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div className="min-w-0 lg:col-span-3">
          <label htmlFor="quick-phone" className="sr-only">
            Mobile Number
          </label>
          <input
            id="quick-phone"
            type="tel"
            maxLength={ENQUIRY_LIMITS.phone}
            placeholder="Mobile Number *"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'quick-err-phone' : undefined}
            {...register('phone')}
            className={`w-full h-11 bg-[#F5F7F8] focus:bg-white border rounded-[6px] px-3.5 text-[16px] md:text-[13.5px] text-[#101C38] placeholder:text-[#44545C]/75 focus:outline-none ${
              errors.phone
                ? 'border-[#B42318]'
                : 'border-[#DFE9E5] focus:border-[#006B50]'
            }`}
          />
          {errors.phone && (
            <p
              id="quick-err-phone"
              role="alert"
              className="mt-1 text-[11.5px] text-[#B42318]"
            >
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Business Type */}
        <div className="min-w-0 lg:col-span-3 relative">
          <label htmlFor="quick-business-type" className="sr-only">
            Business Type
          </label>
          <select
            id="quick-business-type"
            aria-invalid={Boolean(errors.businessType)}
            aria-describedby={
              errors.businessType ? 'quick-err-btype' : undefined
            }
            {...register('businessType')}
            className={`w-full h-11 appearance-none bg-[#F5F7F8] focus:bg-white border rounded-[6px] pl-3.5 pr-9 text-[16px] md:text-[13.5px] font-medium text-[#101C38] focus:outline-none cursor-pointer ${
              errors.businessType
                ? 'border-[#B42318]'
                : 'border-[#DFE9E5] focus:border-[#006B50]'
            }`}
          >
            <option value="" disabled>
              Business Type *
            </option>
            {siteConfig.businessTypeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <ChevronDown
            className="w-4 h-4 text-[#44545C] pointer-events-none absolute right-3 top-3.5"
            aria-hidden="true"
          />
          {errors.businessType && (
            <p
              id="quick-err-btype"
              role="alert"
              className="mt-1 text-[11.5px] text-[#B42318]"
            >
              {errors.businessType.message}
            </p>
          )}
        </div>

        {/* Submit via WhatsApp + Secondary Email Action */}
        <div className="min-w-0 lg:col-span-3 flex gap-2">
          <button
            type="submit"
            disabled={coolingDown}
            className="w-full h-11 inline-flex items-center justify-center gap-2 bg-[#006B50] hover:bg-[#004B3B] disabled:opacity-60 text-white text-[14px] md:text-[13.5px] font-semibold px-3.5 rounded-[6px] transition-colors cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {coolingDown
                ? 'Opening...'
                : isWhatsAppEnabled()
                  ? 'WhatsApp Enquiry'
                  : 'Send Enquiry'}
            </span>
          </button>

          <button
            type="button"
            disabled={coolingDown}
            onClick={handleEmailEnquiry}
            title={`Send via Email (${siteConfig.contact.email})`}
            aria-label="Send quick enquiry via Email"
            className="h-11 px-3 inline-flex items-center justify-center bg-[#F5F7F8] hover:bg-[#E8F5EF] text-[#101C38] hover:text-[#006B50] border border-[#DFE9E5] rounded-[6px] transition-colors shrink-0 cursor-pointer"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </form>

      {statusMessage && (
        <p
          role="status"
          className="mt-3 flex items-start gap-2 text-[12.5px] font-medium text-[#006B50]"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{statusMessage}</span>
        </p>
      )}

      {errorFeedback && (
        <p
          role="alert"
          className="mt-3 flex items-start gap-2 text-[12.5px] font-medium text-[#B42318]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorFeedback}</span>
        </p>
      )}
    </div>
  );
}
