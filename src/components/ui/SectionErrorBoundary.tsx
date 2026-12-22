'use client';

import React from 'react';
import { RefreshCw, AlertCircle } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import { logger } from '@/lib/logger';

interface SectionErrorBoundaryProps {
  sectionTitle: string;
  children: React.ReactNode;
}

interface SectionErrorBoundaryState {
  hasError: boolean;
}

export class SectionErrorBoundary extends React.Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  constructor(props: SectionErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): SectionErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    logger.error(`Section error in ${this.props.sectionTitle}`, error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="container-jomak py-8"
        >
          <div className="bg-[#F5F7F8] border border-[#DFE9E5] rounded-[12px] p-6 text-center max-w-[600px] mx-auto">
            <div className="w-10 h-10 rounded-full bg-white border border-[#DFE9E5] text-[#006B50] flex items-center justify-center mx-auto mb-3">
              <AlertCircle className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-[17px] font-bold text-[#101C38]">
              Something went wrong.
            </h3>
            <p className="mt-1.5 text-[13.5px] text-[#44545C]">
              We couldn&apos;t display this part of the website. Please try
              again or contact our team at {siteConfig.contact.phoneDisplay}.
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="mt-4 inline-flex items-center gap-2 bg-[#006B50] hover:bg-[#004B3B] text-white text-[13px] font-semibold px-4 py-2 rounded-[8px] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Try Again</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
