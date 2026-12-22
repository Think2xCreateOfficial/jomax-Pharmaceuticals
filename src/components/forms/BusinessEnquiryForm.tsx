'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Mail,
  CheckCircle2,
  MessageSquare,
  AlertCircle,
} from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import { useLandingInteraction } from '@/components/providers/LandingInteractionProvider';
import {
  ENQUIRY_LIMITS,
  detailedEnquirySchema,
  type DetailedEnquiryFormValues,
} from '@/schemas/enquiry.schema';
import { buildDetailedMailtoHref } from '@/lib/enquiry';
import { buildDetailedWhatsAppHref, isWhatsAppEnabled } from '@/lib/whatsapp';
import { logger } from '@/lib/logger';
import type {
  BusinessTypeOption,
  EnquiryTypeOption,
} from '@/types/enquiry.types';

export function BusinessEnquiryForm() {
  const {
    preselectedBusinessType,
    preselectedEnquiryType,
    preselectedMessageNote,
  } = useLandingInteraction();

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorFeedback, setErrorFeedback] = useState<string | null>(null);
  const [isCoolingDown, setIsCoolingDown] = useState(false);
  const cooldownRef = useRef<number | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    trigger,
    formState: { errors },
  } = useForm<DetailedEnquiryFormValues>({
    resolver: zodResolver(detailedEnquirySchema),
    defaultValues: {
      fullName: '',
      organizationName: '',
      phone: '',
      email: '',
      businessType: '' as unknown as BusinessTypeOption,
      businessLocation: '',
      enquiryType: '' as unknown as EnquiryTypeOption,
      message: '',
    },
  });

  useEffect(() => {
    if (preselectedBusinessType) {
      setValue('businessType', preselectedBusinessType, {
        shouldValidate: true,
      });
    }
  }, [preselectedBusinessType, setValue]);

  useEffect(() => {
    if (preselectedEnquiryType) {
      setValue('enquiryType', preselectedEnquiryType, { shouldValidate: true });
    }
    if (preselectedMessageNote) {
      setValue('message', preselectedMessageNote, { shouldValidate: true });
    }
  }, [preselectedEnquiryType, preselectedMessageNote, setValue]);

  useEffect(() => {
    return () => {
      if (cooldownRef.current !== null) {
        window.clearTimeout(cooldownRef.current);
      }
    };
  }, []);

  const sendViaWhatsApp = (data: DetailedEnquiryFormValues) => {
    if (isCoolingDown) return;
    setErrorFeedback(null);
    setIsCoolingDown(true);

    try {
      const whatsappHref = buildDetailedWhatsAppHref(data);
      const opened = window.open(whatsappHref, '_blank', 'noopener,noreferrer');
      if (!opened) {
        window.location.href = whatsappHref;
      }
      setStatusMessage(
        `Continue in WhatsApp to send your enquiry to ${siteConfig.displayName} (${siteConfig.contact.phoneDisplay}).`,
      );
    } catch (err) {
      logger.warn('Failed to open WhatsApp detailed enquiry link', {
        reason: err instanceof Error ? err.message : 'unknown',
      });
      setErrorFeedback(
        `Could not open WhatsApp automatically. Please try "Send via Email" or call ${siteConfig.contact.phoneDisplay}.`,
      );
    } finally {
      cooldownRef.current = window.setTimeout(() => {
        setIsCoolingDown(false);
      }, 3000);
    }
  };

  const handleEmailSubmit = async () => {
    if (isCoolingDown) return;
    setErrorFeedback(null);
    const valid = await trigger();
    if (!valid) return;
    const parsed = detailedEnquirySchema.safeParse(getValues());
    if (!parsed.success) return;

    setIsCoolingDown(true);
    try {
      window.location.href = buildDetailedMailtoHref(parsed.data);
      setStatusMessage(
        `Continue in your email application to send your enquiry to ${siteConfig.contact.email}.`,
      );
    } catch (err) {
      logger.warn('Failed to open email client for detailed enquiry', {
        reason: err instanceof Error ? err.message : 'unknown',
      });
      setErrorFeedback(
        `Could not launch your email application automatically. Please email ${siteConfig.contact.email} or call ${siteConfig.contact.phoneDisplay}.`,
      );
    } finally {
      cooldownRef.current = window.setTimeout(() => {
        setIsCoolingDown(false);
      }, 3000);
    }
  };

  const onSubmit = (data: DetailedEnquiryFormValues) => {
    if (isWhatsAppEnabled()) {
      sendViaWhatsApp(data);
      return;
    }
    void handleEmailSubmit();
  };

  return (
    <div className="min-w-0 bg-white border border-[#DFE9E5] rounded-[12px] p-5 sm:p-7">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Full Name */}
          <div className="min-w-0">
            <label
              htmlFor="enquiry-full-name"
              className="block text-[13px] font-semibold text-[#101C38] mb-1.5"
            >
              Full Name <span className="text-[#B42318]">*</span>
            </label>
            <input
              id="enquiry-full-name"
              type="text"
              maxLength={ENQUIRY_LIMITS.fullName}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'error-full-name' : undefined}
              placeholder="Enter your full name"
              {...register('fullName')}
              className={`w-full h-11 px-3.5 rounded-[8px] border text-[16px] md:text-[14px] text-[#101C38] bg-[#F5F7F8] focus:bg-white focus:outline-none ${
                errors.fullName
                  ? 'border-[#B42318]'
                  : 'border-[#DFE9E5] focus:border-[#006B50]'
              }`}
            />
            {errors.fullName && (
              <p
                id="error-full-name"
                role="alert"
                className="mt-1 text-[12px] text-[#B42318]"
              >
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Business / Organization Name */}
          <div className="min-w-0">
            <label
              htmlFor="enquiry-organization"
              className="block text-[13px] font-semibold text-[#101C38] mb-1.5"
            >
              Business / Organization Name{' '}
              <span className="text-[#B42318]">*</span>
            </label>
            <input
              id="enquiry-organization"
              type="text"
              maxLength={ENQUIRY_LIMITS.organizationName}
              aria-invalid={Boolean(errors.organizationName)}
              aria-describedby={
                errors.organizationName ? 'error-organization' : undefined
              }
              placeholder="Pharmacy, retailer, or organization"
              {...register('organizationName')}
              className={`w-full h-11 px-3.5 rounded-[8px] border text-[16px] md:text-[14px] text-[#101C38] bg-[#F5F7F8] focus:bg-white focus:outline-none ${
                errors.organizationName
                  ? 'border-[#B42318]'
                  : 'border-[#DFE9E5] focus:border-[#006B50]'
              }`}
            />
            {errors.organizationName && (
              <p
                id="error-organization"
                role="alert"
                className="mt-1 text-[12px] text-[#B42318]"
              >
                {errors.organizationName.message}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div className="min-w-0">
            <label
              htmlFor="enquiry-phone"
              className="block text-[13px] font-semibold text-[#101C38] mb-1.5"
            >
              Phone Number <span className="text-[#B42318]">*</span>
            </label>
            <input
              id="enquiry-phone"
              type="tel"
              maxLength={ENQUIRY_LIMITS.phone}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'error-phone' : undefined}
              placeholder="+91 98765 43210"
              {...register('phone')}
              className={`w-full h-11 px-3.5 rounded-[8px] border text-[16px] md:text-[14px] text-[#101C38] bg-[#F5F7F8] focus:bg-white focus:outline-none ${
                errors.phone
                  ? 'border-[#B42318]'
                  : 'border-[#DFE9E5] focus:border-[#006B50]'
              }`}
            />
            {errors.phone && (
              <p
                id="error-phone"
                role="alert"
                className="mt-1 text-[12px] text-[#B42318]"
              >
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Email (Optional) */}
          <div className="min-w-0">
            <label
              htmlFor="enquiry-email"
              className="block text-[13px] font-semibold text-[#101C38] mb-1.5"
            >
              Email <span className="text-[#44545C] font-normal">(Optional)</span>
            </label>
            <input
              id="enquiry-email"
              type="email"
              maxLength={ENQUIRY_LIMITS.email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'error-email' : undefined}
              placeholder="name@business.com"
              {...register('email')}
              className={`w-full h-11 px-3.5 rounded-[8px] border text-[16px] md:text-[14px] text-[#101C38] bg-[#F5F7F8] focus:bg-white focus:outline-none ${
                errors.email
                  ? 'border-[#B42318]'
                  : 'border-[#DFE9E5] focus:border-[#006B50]'
              }`}
            />
            {errors.email && (
              <p
                id="error-email"
                role="alert"
                className="mt-1 text-[12px] text-[#B42318]"
              >
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Business Type */}
          <div className="min-w-0">
            <label
              htmlFor="enquiry-business-type"
              className="block text-[13px] font-semibold text-[#101C38] mb-1.5"
            >
              Business Type <span className="text-[#B42318]">*</span>
            </label>
            <select
              id="enquiry-business-type"
              aria-invalid={Boolean(errors.businessType)}
              aria-describedby={
                errors.businessType ? 'error-business-type' : undefined
              }
              {...register('businessType')}
              className={`w-full h-11 px-3 rounded-[8px] border text-[16px] md:text-[14px] text-[#101C38] bg-[#F5F7F8] focus:bg-white focus:outline-none cursor-pointer ${
                errors.businessType
                  ? 'border-[#B42318]'
                  : 'border-[#DFE9E5] focus:border-[#006B50]'
              }`}
            >
              <option value="" disabled>
                Select business type
              </option>
              {siteConfig.businessTypeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.businessType && (
              <p
                id="error-business-type"
                role="alert"
                className="mt-1 text-[12px] text-[#B42318]"
              >
                {errors.businessType.message}
              </p>
            )}
          </div>

          {/* Business Location (Optional) */}
          <div className="min-w-0">
            <label
              htmlFor="enquiry-location"
              className="block text-[13px] font-semibold text-[#101C38] mb-1.5"
            >
              Business Location{' '}
              <span className="text-[#44545C] font-normal">(Optional)</span>
            </label>
            <input
              id="enquiry-location"
              type="text"
              maxLength={ENQUIRY_LIMITS.businessLocation}
              placeholder="City / District / State"
              {...register('businessLocation')}
              className="w-full h-11 px-3.5 rounded-[8px] border border-[#DFE9E5] text-[16px] md:text-[14px] text-[#101C38] bg-[#F5F7F8] focus:bg-white focus:border-[#006B50] focus:outline-none"
            />
          </div>
        </div>

        {/* Enquiry Type */}
        <div className="min-w-0">
          <label
            htmlFor="enquiry-type"
            className="block text-[13px] font-semibold text-[#101C38] mb-1.5"
          >
            Enquiry Type <span className="text-[#B42318]">*</span>
          </label>
          <select
            id="enquiry-type"
            aria-invalid={Boolean(errors.enquiryType)}
            aria-describedby={
              errors.enquiryType ? 'error-enquiry-type' : undefined
            }
            {...register('enquiryType')}
            className={`w-full h-11 px-3 rounded-[8px] border text-[16px] md:text-[14px] text-[#101C38] bg-[#F5F7F8] focus:bg-white focus:outline-none cursor-pointer ${
              errors.enquiryType
                ? 'border-[#B42318]'
                : 'border-[#DFE9E5] focus:border-[#006B50]'
            }`}
          >
            <option value="" disabled>
              Select enquiry type
            </option>
            {siteConfig.enquiryTypeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.enquiryType && (
            <p
              id="error-enquiry-type"
              role="alert"
              className="mt-1 text-[12px] text-[#B42318]"
            >
              {errors.enquiryType.message}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="min-w-0">
          <label
            htmlFor="enquiry-message"
            className="block text-[13px] font-semibold text-[#101C38] mb-1.5"
          >
            Message <span className="text-[#B42318]">*</span>
          </label>
          <textarea
            id="enquiry-message"
            rows={4}
            maxLength={ENQUIRY_LIMITS.message}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'error-message' : undefined}
            placeholder="Share your business enquiry or product portfolio questions..."
            {...register('message')}
            className={`w-full p-3.5 rounded-[8px] border text-[16px] md:text-[14px] text-[#101C38] bg-[#F5F7F8] focus:bg-white focus:outline-none resize-y ${
              errors.message
                ? 'border-[#B42318]'
                : 'border-[#DFE9E5] focus:border-[#006B50]'
            }`}
          />
          {errors.message && (
            <p
              id="error-message"
              role="alert"
              className="mt-1 text-[12px] text-[#B42318]"
            >
              {errors.message.message}
            </p>
          )}
        </div>

        {statusMessage && (
          <div
            role="status"
            className="rounded-[8px] bg-[#E8F5EF] border border-[#83BFAE] p-3.5 flex items-start gap-2.5 text-[13px] text-[#101C38]"
          >
            <CheckCircle2
              className="w-4.5 h-4.5 text-[#006B50] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <span>{statusMessage}</span>
          </div>
        )}

        {errorFeedback && (
          <div
            role="alert"
            className="rounded-[8px] bg-[#FEF3F2] border border-[#FECDCA] p-3.5 flex items-start gap-2.5 text-[13px] text-[#B42318]"
          >
            <AlertCircle
              className="w-4.5 h-4.5 mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <span>{errorFeedback}</span>
          </div>
        )}

        <div className="pt-1 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          {isWhatsAppEnabled() && (
            <button
              type="submit"
              disabled={isCoolingDown}
              className="inline-flex items-center justify-center gap-2 bg-[#006B50] hover:bg-[#004B3B] disabled:opacity-60 text-white text-[14px] font-semibold px-6 py-3 rounded-[8px] transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>
                {isCoolingDown ? 'Opening WhatsApp...' : 'Send via WhatsApp'}
              </span>
            </button>
          )}

          <button
            type={isWhatsAppEnabled() ? 'button' : 'submit'}
            disabled={isCoolingDown}
            onClick={isWhatsAppEnabled() ? handleEmailSubmit : undefined}
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F5F7F8] text-[#101C38] border border-[#DFE9E5] text-[14px] font-semibold px-5 py-3 rounded-[8px] transition-colors cursor-pointer"
          >
            <Mail className="w-4 h-4 text-[#006B50]" aria-hidden="true" />
            <span>Send via Email</span>
          </button>
        </div>
      </form>
    </div>
  );
}
