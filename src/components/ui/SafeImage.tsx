'use client';

import React, { useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import { Package } from 'lucide-react';
import { logger } from '@/lib/logger';

interface SafeImageProps extends Omit<ImageProps, 'onError'> {
  fallbackLabel?: string;
}

/**
 * Static-export safe image wrapper with single-shot error fallback.
 * Never retries failed loads repeatedly and never fabricates missing packaging.
 */
export function SafeImage({
  fallbackLabel,
  alt,
  className = '',
  src,
  ...rest
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[120px] bg-[#F5F7F8] border border-[#DFE9E5] rounded-[8px] flex flex-col items-center justify-center p-4 text-center"
      >
        <Package
          className="w-6 h-6 text-[#006B50] mb-1.5"
          aria-hidden="true"
        />
        <span className="text-[12px] font-semibold text-[#101C38]">
          {fallbackLabel || alt}
        </span>
        <span className="text-[11px] text-[#44545C] mt-0.5">
          Visual currently unavailable
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      onError={() => {
        logger.warn('Image asset failed to load', {
          src: typeof src === 'string' ? src : 'static-import',
        });
        setHasError(true);
      }}
      {...rest}
    />
  );
}
