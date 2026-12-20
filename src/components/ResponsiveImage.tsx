import React, { useState, useEffect, useRef } from 'react';
import { handleImageError } from '../utils/imageFallback';
import { getResponsiveImageMeta, getImagePlaceholder } from '../utils/responsiveImages';

export interface ResponsiveImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  srcSet?: string;
  sizes?: string;
  width?: number | string;
  height?: number | string;
  aspectRatio?: string;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
  fallbackSrc?: string;
  rootMargin?: string;
  placeholder?: string;
}

/**
 * ResponsiveImage Component with Viewport Lazy Loading, Responsive SrcSet & LQIP Blur-up
 *
 * - Automatically attaches responsive WebP srcset for local hero, teacher portrait & story assets
 * - Honors `priority` properly: eager + high fetchPriority when above-the-fold/modal, lazy + low otherwise
 * - Clears stale srcset on error before swapping to fallback URL so browsers never retry broken candidates
 * - Handles cached images safely and eliminates layout shift (CLS: 0) via aspect-ratio & intrinsic dimensions
 */
export const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  src,
  alt,
  srcSet,
  sizes,
  width,
  height,
  aspectRatio,
  priority = false,
  className = '',
  containerClassName = '',
  fallbackSrc,
  rootMargin = '180px 0px',
  placeholder,
  onError,
  onLoad,
  style,
  loading,
  decoding,
  fetchPriority,
  ...props
}) => {
  const [isVisible, setIsVisible] = useState(priority);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const meta = getResponsiveImageMeta(src);
  const lqip = placeholder || getImagePlaceholder(src);

  // Use explicit srcSet first, else resolve from local/CDN responsive registry
  const computedSrcSet = srcSet ?? meta.srcSet;
  const computedSizes = sizes || '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px';
  const resolvedSrc = !srcSet && meta.fallbackSrc ? meta.fallbackSrc : src;

  const computedLoading = loading ?? (priority ? 'eager' : 'lazy');
  const computedDecoding = decoding ?? 'async';
  const computedFetchPriority = fetchPriority ?? (priority ? 'high' : 'low');

  // Reset loaded state when source changes (e.g. opening another teacher modal or lightbox item)
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [resolvedSrc, computedSrcSet]);

  // If priority changes to true, make sure it renders immediately
  useEffect(() => {
    if (priority && !isVisible) {
      setIsVisible(true);
    }
  }, [priority, isVisible]);

  // IntersectionObserver to strictly defer loading until scrolled near viewport
  useEffect(() => {
    if (priority || isVisible) return;

    const target = containerRef.current || imgRef.current;
    if (!target) return;

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin,
        threshold: 0.01,
      }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [priority, isVisible, rootMargin]);

  // Mark cached images as loaded as soon as the <img> mounts
  useEffect(() => {
    if (!isVisible) return;
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [isVisible]);

  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const img = e.currentTarget;
    // Clear srcset so the browser stops picking failing responsive candidates
    img.removeAttribute('srcset');
    img.removeAttribute('sizes');

    if (fallbackSrc) {
      img.onerror = null;
      img.src = fallbackSrc;
    } else {
      handleImageError(e);
    }
    onError?.(e);
  };

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setIsLoaded(true);
    onLoad?.(e);
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#2A1016]/10 dark:bg-white/5 ${containerClassName}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {/* 1. Low-Resolution base64 data-URI placeholder with soft gaussian blur */}
      {lqip && (
        <div
          className={`absolute inset-0 bg-cover bg-center filter blur-md transition-opacity duration-700 scale-105 pointer-events-none ${
            isLoaded ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ backgroundImage: `url("${lqip}")` }}
          aria-hidden="true"
        />
      )}

      {/* 2. Solid color skeleton pulse background if no lqip or before load */}
      <div
        className={`absolute inset-0 bg-gradient-to-tr from-[#3B1720]/15 to-[#B92B3A]/5 dark:from-white/5 dark:to-white/10 animate-pulse transition-opacity duration-500 pointer-events-none ${
          isLoaded ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      />

      {/* 3. Responsive WebP Image */}
      {isVisible && (
        <img
          ref={imgRef}
          src={resolvedSrc}
          srcSet={computedSrcSet}
          sizes={computedSrcSet ? computedSizes : undefined}
          alt={alt}
          width={width ?? meta.intrinsicWidth}
          height={height ?? meta.intrinsicHeight}
          loading={computedLoading}
          decoding={computedDecoding}
          fetchPriority={computedFetchPriority}
          onError={handleError}
          onLoad={handleImageLoad}
          className={`relative z-10 w-full h-full object-cover transition-opacity duration-500 ease-out ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
          style={{
            aspectRatio: aspectRatio || undefined,
            ...style,
          }}
          {...props}
        />
      )}
    </div>
  );
};
