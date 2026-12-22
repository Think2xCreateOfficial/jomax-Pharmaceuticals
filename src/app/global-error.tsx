'use client';

import { useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import { logger } from '@/lib/logger';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logger.error('Global root error boundary triggered', error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F0F7FA] text-[#44545C] flex items-center justify-center p-6 font-sans">
        <div className="max-w-[540px] w-full bg-white border border-[#DFE9E5] rounded-[12px] p-8 text-center shadow-sm">
          <p className="text-[12px] font-bold uppercase tracking-widest text-[#009F95]">
            {siteConfig.displayName}
          </p>
          <h1 className="mt-2 text-[26px] font-bold text-[#101C38]">
            Something went wrong.
          </h1>
          <p className="mt-2 text-[14.5px] leading-relaxed text-[#44545C]">
            We couldn&apos;t load the page properly. Please try again or reach
            out to us at {siteConfig.contact.email}.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 bg-[#006B50] text-white text-[14px] font-semibold px-5 py-2.5 rounded-[8px] cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Try Again</span>
            </button>
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 bg-white text-[#101C38] border border-[#DFE9E5] text-[14px] font-semibold px-5 py-2.5 rounded-[8px]"
            >
              <span>Call {siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
