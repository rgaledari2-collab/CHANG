import React from 'react';
import { normalizePublicAssetUrl } from './responsiveImages';

/**
 * Local-First High-Availability Fallback Registry
 *
 * Uses guaranteed local WebP assets bundled in `public/images/` (relative `./` paths
 * matching Vite `base: './'`) plus an inline SVG data-URI as the ultimate safety net,
 * so no <img> ever fails against blocked external hosts or renders with an empty src.
 */
export const DEFAULT_LOCAL_FALLBACKS = {
  course: './images/course-piano.webp',
  santoor: './images/course-santoor.webp',
  tar: './images/course-tar.webp',
  violin: './images/course-violin.webp',
  guitar: './images/course-guitar.webp',
  vocal: './images/course-vocal.webp',
  orff: './images/course-orff.webp',
  percussion: './images/course-percussion.webp',
  oud: './images/course-oud.webp',
  teacherMale: './images/teacher-siavash.webp',
  teacherFemale: './images/teacher-arghavan.webp',
  event: './images/event-piano-strings.webp',
  story: './images/story-archive-hall.webp',
} as const;

export const INLINE_SVG_FALLBACK =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1E1816"/>
          <stop offset="100%" stop-color="#3B1720"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#bg)"/>
      <circle cx="400" cy="230" r="64" fill="none" stroke="#C29B53" stroke-opacity="0.45" stroke-width="2"/>
      <text x="400" y="242" text-anchor="middle" fill="#F5F0EA" font-family="sans-serif" font-size="34" font-weight="700">چنگ</text>
      <text x="400" y="340" text-anchor="middle" fill="#E5C787" font-family="sans-serif" font-size="18">آموزشگاه موسیقی چنگ</text>
    </svg>`
  );

export function getLocalFallbackForContext(alt = '', src = ''): string {
  const text = `${alt} ${src}`.toLowerCase();

  if (text.includes('سنتور') || text.includes('santoor') || text.includes('کمانچه')) {
    return DEFAULT_LOCAL_FALLBACKS.santoor;
  }
  if (text.includes('تار') || text.includes('سه') || text.includes('tar')) {
    return DEFAULT_LOCAL_FALLBACKS.tar;
  }
  if (text.includes('ویولن') || text.includes('violin') || text.includes('cello')) {
    return DEFAULT_LOCAL_FALLBACKS.violin;
  }
  if (text.includes('گیتار') || text.includes('guitar')) {
    return DEFAULT_LOCAL_FALLBACKS.guitar;
  }
  if (text.includes('آواز') || text.includes('vocal') || text.includes('سولفژ')) {
    return DEFAULT_LOCAL_FALLBACKS.vocal;
  }
  if (text.includes('ارف') || text.includes('اُرف') || text.includes('orff') || text.includes('کودک')) {
    return DEFAULT_LOCAL_FALLBACKS.orff;
  }
  if (text.includes('تنبک') || text.includes('دف') || text.includes('percussion')) {
    return DEFAULT_LOCAL_FALLBACKS.percussion;
  }
  if (text.includes('عود') || text.includes('بربط') || text.includes('oud')) {
    return DEFAULT_LOCAL_FALLBACKS.oud;
  }
  if (
    text.includes('ارغوان') ||
    text.includes('مهسا') ||
    text.includes('نیلوفر') ||
    text.includes('نگار') ||
    text.includes('سارا') ||
    text.includes('arghavan') ||
    text.includes('mahsa') ||
    text.includes('niloufar')
  ) {
    return DEFAULT_LOCAL_FALLBACKS.teacherFemale;
  }
  if (
    text.includes('استاد') ||
    text.includes('teacher') ||
    text.includes('سهراب') ||
    text.includes('سیاوش') ||
    text.includes('رامین') ||
    text.includes('کیانوش') ||
    text.includes('فرزاد')
  ) {
    return DEFAULT_LOCAL_FALLBACKS.teacherMale;
  }
  if (text.includes('کنسرت') || text.includes('رویداد') || text.includes('event') || text.includes('رسیتال')) {
    return DEFAULT_LOCAL_FALLBACKS.event;
  }
  if (text.includes('تاریخ') || text.includes('آرشیو') || text.includes('story')) {
    return DEFAULT_LOCAL_FALLBACKS.story;
  }

  return DEFAULT_LOCAL_FALLBACKS.course;
}

export const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
  const img = e.currentTarget;
  img.removeAttribute('srcset');
  img.removeAttribute('sizes');

  const attempt = img.dataset.fallbackAttempt || '0';
  if (attempt === '0') {
    img.dataset.fallbackAttempt = '1';
    const localFallback = getLocalFallbackForContext(img.alt || '', img.getAttribute('src') || '');
    const normalizedFallback = normalizePublicAssetUrl(localFallback) || localFallback;
    const currentSrc = img.getAttribute('src') || '';
    const cleanFallbackTail = localFallback.replace(/^\.\//, '');
    img.src =
      currentSrc && currentSrc.replace(/^\.\//, '').endsWith(cleanFallbackTail)
        ? INLINE_SVG_FALLBACK
        : normalizedFallback;
    return;
  }

  img.onerror = null;
  img.src = INLINE_SVG_FALLBACK;
};
