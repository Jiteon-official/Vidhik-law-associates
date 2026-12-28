'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';
import { imageBlurData } from '@/generated/image-blur-data';

export type ImageFallback = 'advocate' | 'article' | 'general';

type OptimizedImageProps = Omit<ImageProps, 'onError' | 'placeholder' | 'blurDataURL'> & {
  fallback?: ImageFallback;
  onError?: ImageProps['onError'];
  previewWhileLoading?: boolean;
};

const fallbackSources: Record<ImageFallback, string> = {
  advocate: '/images/fallback/advocate.svg',
  article: '/images/fallback/article.svg',
  general: '/images/fallback/general.svg',
};

export default function OptimizedImage({
  fallback = 'general',
  onError,
  onLoad,
  previewWhileLoading = false,
  ...imageProps
}: OptimizedImageProps) {
  const [failedSource, setFailedSource] = useState<ImageProps['src'] | null>(null);
  const [failedFallbackSource, setFailedFallbackSource] = useState<ImageProps['src'] | null>(null);
  const [loadedSource, setLoadedSource] = useState<ImageProps['src'] | null>(null);
  const sourceFailed = failedSource === imageProps.src;
  const fallbackFailed = failedFallbackSource === imageProps.src;
  const source = typeof imageProps.src === 'string' ? imageProps.src.split(/[?#]/, 1)[0] : '';
  const blurSource = sourceFailed ? fallbackSources[fallback] : source;
  const blurDataURL = imageBlurData[blurSource];
  const previewEnabled = previewWhileLoading && Boolean(imageProps.fill) && Boolean(blurDataURL);
  const showPreview = previewEnabled && loadedSource !== imageProps.src;

  const handleError: NonNullable<ImageProps['onError']> = (event) => {
    onError?.(event);
    if (sourceFailed) {
      setFailedFallbackSource(imageProps.src);
    } else {
      setFailedSource(imageProps.src);
    }
  };

  const handleLoad: NonNullable<ImageProps['onLoad']> = (event) => {
    setLoadedSource(imageProps.src);
    onLoad?.(event);
  };

  if (fallbackFailed) {
    const { fill, width, height, style, className, alt } = imageProps;
    return (
      <div
        role={alt ? 'img' : 'presentation'}
        aria-label={alt || undefined}
        className={`flex items-center justify-center bg-primary/5 ${className ?? ''}`}
        style={{
          ...style,
          ...(fill ? { position: 'absolute', inset: 0 } : { width, height }),
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          className="h-10 w-10 text-secondary"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        >
          <rect x="7" y="9" width="34" height="30" rx="2" />
          <circle cx="18" cy="19" r="3" />
          <path d="m9 35 10-10 7 7 5-5 8 8" />
        </svg>
      </div>
    );
  }

  return (
    <>
      {showPreview && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center opacity-90 grayscale blur-[2px]"
          style={{ backgroundImage: `url("${blurDataURL}")`, transform: 'scale(1.02)' }}
        />
      )}
      <Image
        {...imageProps}
        src={sourceFailed ? fallbackSources[fallback] : imageProps.src}
        alt={imageProps.alt}
        placeholder={previewEnabled ? 'empty' : blurDataURL ? 'blur' : 'empty'}
        blurDataURL={blurDataURL}
        style={showPreview ? { ...imageProps.style, opacity: 0 } : imageProps.style}
        onError={handleError}
        onLoad={handleLoad}
      />
    </>
  );
}
