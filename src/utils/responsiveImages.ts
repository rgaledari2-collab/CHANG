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

  // Restored Archival Story Monograph Plates
  'images/story-archive-hall.webp': {
    srcSet:
      'images/story-archive-hall_480.webp 480w, images/story-archive-hall.webp 900w',
    fallbackSrc: 'images/story-archive-hall.webp',
    placeholderKey: 'images/story-archive-hall.webp',
    intrinsicWidth: 900,
    intrinsicHeight: 1200,
  },
  'images/story-archive-ensemble.webp': {
    srcSet:
      'images/story-archive-ensemble_640.webp 640w, images/story-archive-ensemble.webp 1280w',
    fallbackSrc: 'images/story-archive-ensemble.webp',
    placeholderKey: 'images/story-archive-ensemble.webp',
    intrinsicWidth: 1280,
    intrinsicHeight: 720,
  },
  'images/story-archive-manuscript.webp': {
    srcSet:
      'images/story-archive-manuscript_480.webp 480w, images/story-archive-manuscript.webp 960w',
    fallbackSrc: 'images/story-archive-manuscript.webp',
    placeholderKey: 'images/story-archive-manuscript.webp',
    intrinsicWidth: 960,
    intrinsicHeight: 720,
  },

  // Real Instrument Course Photography (800x500 + 480x300 responsive WebP)
  ...Object.fromEntries(
    [
      'course-piano',
      'course-tar',
      'course-santoor',
      'course-violin',
      'course-orff',
      'course-vocal',
      'course-guitar',
      'course-percussion',
      'course-oud',
    ].map((slug) => [
      `images/${slug}.webp`,
      {
        srcSet: `images/${slug}_480.webp 480w, images/${slug}.webp 800w`,
        fallbackSrc: `images/${slug}.webp`,
        placeholderKey: `images/${slug}.webp`,
        intrinsicWidth: 800,
        intrinsicHeight: 500,
      },
    ])
  ),

  // Editorial Conservatory Teacher Portraits (600x800 + 400x533 responsive WebP)
  ...Object.fromEntries(
    [
      'teacher-siavash',
      'teacher-sohrab',
      'teacher-arghavan',
      'teacher-mahsa',
      'teacher-ramin',
      'teacher-niloufar',
      'teacher-kianoush',
      'teacher-farzad',
    ].map((slug) => [
      `images/${slug}.webp`,
      {
        srcSet: `images/${slug}_400.webp 400w, images/${slug}.webp 600w`,
        fallbackSrc: `images/${slug}.webp`,
        placeholderKey: `images/${slug}.webp`,
        intrinsicWidth: 600,
        intrinsicHeight: 800,
      },
    ])
  ),

  // Editorial Events Recital Archive Gallery (960x540 + 480x270 responsive WebP)
  ...Object.fromEntries(
    [
      'event-piano-strings',
      'event-persian-ensemble',
      'event-kids-orff',
      'event-guitar-quartet',
    ].map((slug) => [
      `images/${slug}.webp`,
      {
        srcSet: `images/${slug}_480.webp 480w, images/${slug}.webp 960w`,
        fallbackSrc: `images/${slug}.webp`,
        placeholderKey: `images/${slug}.webp`,
        intrinsicWidth: 960,
        intrinsicHeight: 540,
      },
    ])
  ),
};

const PLACEHOLDER_MAP = placeholders as Record<string, string>;

const normalizeAssetKey = (src: string): string => {
  if (!src) return '';
  return src
    .trim()
    .split('?')[0]
    .split('#')[0]
    .replace(/^\.\//, '')
    .replace(/^\/+/, '');
};

export const normalizePublicAssetUrl = (src: string): string => {
  const trimmed = (src || '').trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('data:') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('/wp-content/')
  ) {
    return trimmed;
  }
  const clean = trimmed.replace(/^\.\//, '').replace(/^\/+/, '');
  if (!clean) return '';

  if (typeof window !== 'undefined') {
    const win = window as Record<string, any>;
    const wpThemeUri =
      typeof win.CHANG_WP_THEME_URI === 'string' ? win.CHANG_WP_THEME_URI.trim() : '';
    const wpAssetsUri =
      typeof win.CHANG_WP_ASSETS_URI === 'string' ? win.CHANG_WP_ASSETS_URI.trim() : '';
    const baseUri = wpThemeUri || wpAssetsUri;
    if (baseUri) {
      return `${baseUri.replace(/\/+$/, '')}/${clean}`;
    }
  }
  return `./${clean}`;
};

const prefixSrcSet = (srcSet?: string): string | undefined => {
  if (!srcSet) return undefined;
  return srcSet
    .split(',')
    .map((entry) => {
      const parts = entry.trim().split(/\s+/);
      if (!parts[0]) return '';
      parts[0] = normalizePublicAssetUrl(parts[0]);
      return parts.join(' ');
    })
    .filter(Boolean)
    .join(', ');
};

const withBasePrefix = (meta: ResponsiveImageMeta): ResponsiveImageMeta => ({
  ...meta,
  srcSet: prefixSrcSet(meta.srcSet),
  fallbackSrc: meta.fallbackSrc ? normalizePublicAssetUrl(meta.fallbackSrc) : undefined,
});

export const getResponsiveImageMeta = (src?: string): ResponsiveImageMeta => {
  if (!src || !src.trim()) return {};

  // Remote Unsplash optimization support
  if (src.startsWith('https://images.unsplash.com/')) {
    const base = src.split('?')[0];
    return {
      srcSet: `${base}?auto=format&fit=crop&w=400&q=78 400w, ${base}?auto=format&fit=crop&w=800&q=80 800w, ${base}?auto=format&fit=crop&w=1200&q=82 1200w`,
    };
  }

  const key = normalizeAssetKey(src);
  const direct = LOCAL_RESPONSIVE_REGISTRY[key];
  if (direct) return withBasePrefix(direct);

  // Support pre-generated _480 / _400 variants passed directly for courses, teachers, events & story plates
  const directVariantMatch = key.match(
    /^(images\/(?:course|teacher|event|story)-[a-z0-9-]+)_(?:400|480|640)\.webp$/i
  );
  if (directVariantMatch) {
    const baseMeta = LOCAL_RESPONSIVE_REGISTRY[`${directVariantMatch[1]}.webp`];
    if (baseMeta) return withBasePrefix(baseMeta);
  }

  // Support pre-generated _240 / _400 legacy teacher variants passed directly
  const baseTeacherMatch = key.match(/^(teacher_(?:ali|mehdi|negar|sara))_(?:240|400)\.webp$/);
  if (baseTeacherMatch && LOCAL_RESPONSIVE_REGISTRY[`${baseTeacherMatch[1]}.webp`]) {
    return withBasePrefix(LOCAL_RESPONSIVE_REGISTRY[`${baseTeacherMatch[1]}.webp`]);
  }

  const baseStoryMatch = key.match(/^(story_(?:instruments|practice))_(?:400|600)\.webp$/);
  if (baseStoryMatch && LOCAL_RESPONSIVE_REGISTRY[`${baseStoryMatch[1]}.webp`]) {
    return withBasePrefix(LOCAL_RESPONSIVE_REGISTRY[`${baseStoryMatch[1]}.webp`]);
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

