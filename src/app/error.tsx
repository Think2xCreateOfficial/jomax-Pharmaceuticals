'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, ArrowLeft, Mail } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import { logger } from '@/lib/logger';

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logger.error('Application route error boundary triggered', error);
  }, [error]);

  return (
    <main className="min-h-[70vh] bg-[#F0F7FA] flex items-center justify-center p-6">
      <div className="max-w-[540px] w-full bg-white border border-[#DFE9E5] rounded-[12px] p-8 text-center shadow-sm">
        <p className="text-[12px] font-bold uppercase tracking-widest text-[#009F95]">
          {siteConfig.displayName}
        </p>
        <h1 className="mt-2 text-[26px] font-extrabold text-[#101C38]">
          Something went wrong.
        </h1>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#44545C]">
          We couldn&apos;t display this part of the website. Please try again or
          contact our team.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 bg-[#006B50] hover:bg-[#004B3B] text-white text-[14px] font-semibold px-5 py-2.5 rounded-[8px] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            prefetch={false}
            className="inline-flex items-center gap-2 bg-white hover:bg-[#F5F7F8] text-[#101C38] border border-[#DFE9E5] text-[14px] font-semibold px-5 py-2.5 rounded-[8px] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>

          <a
            href={siteConfig.contact.emailHref}
            className="inline-flex items-center gap-2 bg-white hover:bg-[#F5F7F8] text-[#006B50] border border-[#DFE9E5] text-[14px] font-semibold px-5 py-2.5 rounded-[8px] transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Contact Us</span>
          </a>
        </div>
      </div>
    </main>
  );
}
