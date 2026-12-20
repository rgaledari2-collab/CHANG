import placeholders from '../assets/placeholders.json';

export interface ResponsiveImageMeta {
  /** Preferred srcset descriptor list for responsive downloads */
  srcSet?: string;
  /** Optional mobile-first fallback src (avoids shipping multi-megapixel originals) */
  fallbackSrc?: string;
  /** Key used to resolve the micro-base64 LQIP placeholder */
  placeholderKey?: string;
  /** Intrinsic pixel width of the largest srcset variant */
  intrinsicWidth?: number;
  /** Intrinsic pixel height of the largest srcset variant */
  intrinsicHeight?: number;
}

const LOCAL_RESPONSIVE_REGISTRY: Record<string, ResponsiveImageMeta> = {
  // Featured Stage / Hero Concert Banner
  'IMG_0549_480.webp': {
    srcSet:
      'IMG_0549_480.webp 480w, IMG_0549_640.webp 640w, IMG_0549_1100.webp 1100w, IMG_0549_1600.webp 1600w',
    fallbackSrc: 'IMG_0549_1100.webp',
    placeholderKey: 'IMG_0549_640.webp',
    intrinsicWidth: 1600,
    intrinsicHeight: 765,
  },
  'IMG_0549_640.webp': {
    srcSet:
      'IMG_0549_480.webp 480w, IMG_0549_640.webp 640w, IMG_0549_1100.webp 1100w, IMG_0549_1600.webp 1600w',
    fallbackSrc: 'IMG_0549_1100.webp',
    placeholderKey: 'IMG_0549_640.webp',
    intrinsicWidth: 1600,
    intrinsicHeight: 765,
  },
  'IMG_0549_1100.webp': {
    srcSet:
      'IMG_0549_480.webp 480w, IMG_0549_640.webp 640w, IMG_0549_1100.webp 1100w, IMG_0549_1600.webp 1600w',
    fallbackSrc: 'IMG_0549_1100.webp',
    placeholderKey: 'IMG_0549_640.webp',
    intrinsicWidth: 1600,
    intrinsicHeight: 765,
  },
  'IMG_0549_1600.webp': {
    srcSet:
      'IMG_0549_480.webp 480w, IMG_0549_640.webp 640w, IMG_0549_1100.webp 1100w, IMG_0549_1600.webp 1600w',
    fallbackSrc: 'IMG_0549_1100.webp',
    placeholderKey: 'IMG_0549_640.webp',
    intrinsicWidth: 1600,
    intrinsicHeight: 765,
  },
  'IMG_0549_optimized.webp': {
    srcSet:
      'IMG_0549_480.webp 480w, IMG_0549_640.webp 640w, IMG_0549_1100.webp 1100w, IMG_0549_1600.webp 1600w',
    fallbackSrc: 'IMG_0549_1100.webp',
    placeholderKey: 'IMG_0549_640.webp',
    intrinsicWidth: 1600,
    intrinsicHeight: 765,
  },
  'IMG_0549.webp': {
    srcSet:
      'IMG_0549_480.webp 480w, IMG_0549_640.webp 640w, IMG_0549_1100.webp 1100w, IMG_0549_1600.webp 1600w',
    fallbackSrc: 'IMG_0549_1100.webp',
    placeholderKey: 'IMG_0549_640.webp',
    intrinsicWidth: 1600,
    intrinsicHeight: 765,
  },
  'IMG_0549.jpg': {
    srcSet:
      'IMG_0549_480.webp 480w, IMG_0549_640.webp 640w, IMG_0549_1100.webp 1100w, IMG_0549_1600.webp 1600w',
    fallbackSrc: 'IMG_0549_1100.webp',
    placeholderKey: 'IMG_0549_640.webp',
    intrinsicWidth: 1600,
    intrinsicHeight: 765,
  },

  // Teacher Portraits (600x750 originals + 240w & 400w responsive variants)
  'teacher_ali.webp': {
    srcSet: 'teacher_ali_240.webp 240w, teacher_ali_400.webp 400w, teacher_ali.webp 600w',
    fallbackSrc: 'teacher_ali_400.webp',
    placeholderKey: 'teacher_ali.webp',
    intrinsicWidth: 600,
    intrinsicHeight: 750,
  },
  'teacher_mehdi.webp': {
    srcSet: 'teacher_mehdi_240.webp 240w, teacher_mehdi_400.webp 400w, teacher_mehdi.webp 600w',
    fallbackSrc: 'teacher_mehdi_400.webp',
    placeholderKey: 'teacher_mehdi.webp',
    intrinsicWidth: 600,
    intrinsicHeight: 750,
  },
  'teacher_negar.webp': {
    srcSet: 'teacher_negar_240.webp 240w, teacher_negar_400.webp 400w, teacher_negar.webp 600w',
    fallbackSrc: 'teacher_negar_400.webp',
    placeholderKey: 'teacher_negar.webp',
    intrinsicWidth: 600,
    intrinsicHeight: 750,
  },
  'teacher_sara.webp': {
    srcSet: 'teacher_sara_240.webp 240w, teacher_sara_400.webp 400w, teacher_sara.webp 600w',
    fallbackSrc: 'teacher_sara_400.webp',
    placeholderKey: 'teacher_sara.webp',
    intrinsicWidth: 600,
    intrinsicHeight: 750,
  },

  // Archival Story Photos
  'story_instruments.webp': {
    srcSet:
      'story_instruments_400.webp 400w, story_instruments_600.webp 600w, story_instruments.webp 800w',
    fallbackSrc: 'story_instruments_600.webp',
    placeholderKey: 'story_instruments.webp',
    intrinsicWidth: 800,
    intrinsicHeight: 1000,
  },
  'story_practice.webp': {
    srcSet: 'story_practice_400.webp 400w, story_practice.webp 600w',
    fallbackSrc: 'story_practice_400.webp',
    placeholderKey: 'story_practice.webp',
    intrinsicWidth: 600,
    intrinsicHeight: 800,
  },
};

const PLACEHOLDER_MAP = placeholders as Record<string, string>;

const normalizeAssetKey = (src: string): string => {
  if (!src) return '';
  return src
    .split('?')[0]
    .split('#')[0]
    .replace(/^\.\//, '')
    .replace(/^\/+/, '');
};

export const getResponsiveImageMeta = (src?: string): ResponsiveImageMeta => {
  if (!src) return {};

  // Remote Unsplash optimization support
  if (src.startsWith('https://images.unsplash.com/')) {
    const base = src.split('?')[0];
    return {
      srcSet: `${base}?auto=format&fit=crop&w=400&q=78 400w, ${base}?auto=format&fit=crop&w=800&q=80 800w, ${base}?auto=format&fit=crop&w=1200&q=82 1200w`,
    };
  }

  const key = normalizeAssetKey(src);
  const direct = LOCAL_RESPONSIVE_REGISTRY[key];
  if (direct) return direct;

  // Support pre-generated _240 / _400 / _600 variants passed directly
  const baseTeacherMatch = key.match(/^(teacher_(?:ali|mehdi|negar|sara))_(?:240|400)\.webp$/);
  if (baseTeacherMatch) {
    return LOCAL_RESPONSIVE_REGISTRY[`${baseTeacherMatch[1]}.webp`] || {};
  }

  const baseStoryMatch = key.match(/^(story_(?:instruments|practice))_(?:400|600)\.webp$/);
  if (baseStoryMatch) {
    return LOCAL_RESPONSIVE_REGISTRY[`${baseStoryMatch[1]}.webp`] || {};
  }

  return {};
};

export const getImagePlaceholder = (src?: string): string | undefined => {
  if (!src) return undefined;
  if (PLACEHOLDER_MAP[src]) return PLACEHOLDER_MAP[src];

  const key = normalizeAssetKey(src);
  if (PLACEHOLDER_MAP[key]) return PLACEHOLDER_MAP[key];

  const meta = getResponsiveImageMeta(src);
  if (meta.placeholderKey && PLACEHOLDER_MAP[meta.placeholderKey]) {
    return PLACEHOLDER_MAP[meta.placeholderKey];
  }

  return undefined;
};
