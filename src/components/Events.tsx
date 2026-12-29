import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  ZoomIn,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Settings2,
  ChevronRight,
  ChevronLeft,
  Images,
} from 'lucide-react';
import { BranchId, GalleryPerformanceItem, GalleryPhotoItem } from '../types';
import { LightboxData } from './Lightbox';
import { ResponsiveImage } from './ResponsiveImage';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useSiteConfig, useSiteConfigActions, useBranchData } from '../config/SiteConfigContext';
import { normalizePublicAssetUrl } from '../utils/responsiveImages';

interface EventsProps {
  onOpenLightbox?: (data: LightboxData) => void;
}

type GalleryBranchFilter = 'all' | BranchId;

const toPersianDigits = (num: number): string =>
  String(num).padStart(2, '0').replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

function resolveAlbumPhotos(item: GalleryPerformanceItem): GalleryPhotoItem[] {
  if (Array.isArray(item.photos) && item.photos.length > 0) {
    return item.photos.filter((p) => p && p.src && p.src.trim().length > 0);
  }
  return item.image ? [{ src: item.image, caption: item.title }] : [];
}

function resolveItemBranch(item: GalleryPerformanceItem): BranchId | 'both' {
  if (item.branch === 'khorramshahr' || item.branch === 'abadan' || item.branch === 'both') {
    return item.branch;
  }
  const loc = item.location || '';
  const hasKh = loc.includes('خرمشهر');
  const hasAb = loc.includes('آبادان');
  if (hasKh && hasAb) return 'both';
  if (hasAb) return 'abadan';
  return 'khorramshahr';
}

interface ConcertAlbumCardProps {
  item: GalleryPerformanceItem;
  plateNum: string;
  isBranchMatch: boolean;
  revealIndex: number;
  preloadedRef: React.MutableRefObject<Set<string>>;
  onOpenAlbum: (item: GalleryPerformanceItem, plateNum: string, startIndex: number) => void;
}

const ConcertAlbumCard: React.FC<ConcertAlbumCardProps> = ({
  item,
  plateNum,
  isBranchMatch,
  revealIndex,
  preloadedRef,
  onOpenAlbum,
}) => {
  const photos = useMemo(() => resolveAlbumPhotos(item), [item]);
  const total = photos.length;
  const hasMultiple = total > 1;
  const [slideIndex, setSlideIndex] = useState(0);
  const swipeStartX = useRef<number | null>(null);
  const didSwipeRef = useRef(false);

  const safeIndex = Math.min(slideIndex, Math.max(0, total - 1));
  const activePhoto = photos[safeIndex] || { src: item.image, caption: item.title };

  // Preload ONLY adjacent prev/next image URL on intent (hover / focus / flip)
  const preloadNeighbors = useCallback(
    (centerIdx: number) => {
      if (!hasMultiple || typeof Image === 'undefined') return;
      const candidates = [
        photos[(centerIdx + 1) % total]?.src,
        photos[(centerIdx - 1 + total) % total]?.src,
      ];
      candidates.forEach((raw) => {
        if (!raw) return;
        const url = normalizePublicAssetUrl(raw) || raw;
        if (preloadedRef.current.has(url)) return;
        preloadedRef.current.add(url);
        const img = new Image();
        img.decoding = 'async';
        img.src = url;
      });
    },
    [hasMultiple, photos, total, preloadedRef]
  );

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIdx = (safeIndex - 1 + total) % total;
    setSlideIndex(nextIdx);
    preloadNeighbors(nextIdx);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIdx = (safeIndex + 1) % total;
    setSlideIndex(nextIdx);
    preloadNeighbors(nextIdx);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!hasMultiple) return;
    swipeStartX.current = e.clientX;
    didSwipeRef.current = false;
    preloadNeighbors(safeIndex);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!hasMultiple || swipeStartX.current === null) return;
    const deltaX = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(deltaX) < 38) return;
    didSwipeRef.current = true;
    const nextIdx = deltaX > 0 ? (safeIndex + 1) % total : (safeIndex - 1 + total) % total;
    setSlideIndex(nextIdx);
    preloadNeighbors(nextIdx);
  };

  const openLightbox = () => {
    if (didSwipeRef.current) {
      didSwipeRef.current = false;
      return;
    }
    onOpenAlbum(item, plateNum, safeIndex);
  };

  return (
    <figure
      className={`group text-right editorial-plate reveal-delay-${Math.min(6, revealIndex + 1)}`}
      onMouseEnter={() => preloadNeighbors(safeIndex)}
      onFocus={() => preloadNeighbors(safeIndex)}
    >
      {/* Subtle stacked plate edge indicates multi-photo album */}
      <div className="relative">
        {hasMultiple && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 -left-1.5 right-2 bottom-2 border border-[#C29B53]/35 bg-[#F4F1EB] dark:bg-[#1A1513] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
          />
        )}

        <div
          className={`relative bg-white dark:bg-[#141110] border p-2.5 transition-colors ${
            isBranchMatch
              ? 'border-[#C29B53]/55 hover:border-[#BF1C2C]/70'
              : 'border-[#ECEBE8] dark:border-white/10 hover:border-[#C29B53]/70'
          }`}
        >
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              swipeStartX.current = null;
            }}
            onClick={openLightbox}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox();
              } else if (hasMultiple && e.key === 'ArrowLeft') {
                e.preventDefault();
                const nextIdx = (safeIndex + 1) % total;
                setSlideIndex(nextIdx);
                preloadNeighbors(nextIdx);
              } else if (hasMultiple && e.key === 'ArrowRight') {
                e.preventDefault();
                const nextIdx = (safeIndex - 1 + total) % total;
                setSlideIndex(nextIdx);
                preloadNeighbors(nextIdx);
              }
            }}
            aria-label={`باز کردن آلبوم ${item.title} — تصویر ${toPersianDigits(safeIndex + 1)} از ${toPersianDigits(total)}`}
            className="editorial-plate-media relative aspect-[16/10] w-full overflow-hidden bg-[#141414] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C] touch-pan-y select-none"
          >
            {/* Only the active photo renders in DOM for maximum speed */}
            <ResponsiveImage
              key={activePhoto.src}
              src={activePhoto.src}
              alt={activePhoto.caption || item.title}
              width={960}
              height={600}
              aspectRatio="16/10"
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 390px"
              referrerPolicy="no-referrer"
              containerClassName="w-full h-full"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

            {/* Top-right unboxed slide indicator */}
            {hasMultiple && (
              <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 text-[11px] font-bold text-white/95 tabular-nums pointer-events-none">
                <Images className="w-3.5 h-3.5 text-[#E5C787]" />
                <span>
                  {toPersianDigits(safeIndex + 1)} / {toPersianDigits(total)}
                </span>
              </div>
            )}

            {/* Inline Flip Controls (RTL-aware, visible on mobile & crisp on hover on desktop) */}
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="عکس قبلی آلبوم"
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-black/70 hover:bg-[#BF1C2C] text-white border border-white/25 flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-200 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="عکس بعدی آلبوم"
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-black/70 hover:bg-[#BF1C2C] text-white border border-white/25 flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-200 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </>
            )}

            {/* Bottom hairline progress bar & zoom cue */}
            <div className="absolute bottom-2.5 right-3 left-3 flex items-center justify-between gap-3 pointer-events-none">
              {hasMultiple ? (
                <div className="flex items-center gap-1 flex-1 max-w-[140px]">
                  {photos.map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-[2px] flex-1 transition-all duration-300 ${
                        idx === safeIndex ? 'bg-[#E5C787]' : 'bg-white/35'
                      }`}
                    />
                  ))}
                </div>
              ) : (
                <span />
              )}

              <span
                className="w-7 h-7 rounded-full bg-[#141414]/80 text-[#FCFCFB] flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-[#BF1C2C] transition-colors shrink-0"
                aria-hidden="true"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-3.5 pb-3.5 border-b border-[#ECEBE8] dark:border-white/10">
        <div className="flex items-baseline justify-between gap-2 text-[11px] font-bold mb-1 tabular-nums">
          <span className="text-[#525250] dark:text-[#B8B0A6]">
            {item.location}
            {isBranchMatch && (
              <span className="text-[#BF1C2C] dark:text-[#E04858]">
                {' '}· شعبه منتخب
              </span>
            )}
          </span>
          <span className="text-[#9A7A3A] dark:text-[#E5C787] shrink-0">
            آلبوم {plateNum} · {item.date}
          </span>
        </div>

        <h4
          onClick={openLightbox}
          className="text-[15px] sm:text-[15.5px] font-extrabold text-[#141414] dark:text-white group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors leading-[1.48] cursor-pointer"
        >
          {item.title}
        </h4>

        <p className="mt-1 text-[12.5px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
          {item.category}
          {hasMultiple && (
            <>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">{toPersianDigits(total)} تصویر</span>
            </>
          )}
        </p>

        {item.description && (
          <p className="mt-1.5 text-[12px] text-[#6B6B68] dark:text-[#9E958C] leading-[1.7] line-clamp-2">
            {item.description}
          </p>
        )}
      </figcaption>
    </figure>
  );
};

export const Events: React.FC<EventsProps> = ({ onOpenLightbox }) => {
  const config = useSiteConfig();
  const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
  const { currentBranchInfo } = useBranchData();
  const cms = config.eventsCMS;

  const [branchFilter, setBranchFilter] = useState<GalleryBranchFilter>('all');
  const [isInViewport, setIsInViewport] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const preloadedRef = useRef<Set<string>>(new Set());

  const isCompactMobile =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(max-width: 639px)').matches;
  const resolvedVideoPoster =
    cms.videoPosterImage && cms.videoPosterImage !== 'IMG_0549_1100.webp'
      ? normalizePublicAssetUrl(cms.videoPosterImage) || cms.videoPosterImage
      : normalizePublicAssetUrl(isCompactMobile ? 'IMG_0549_640.webp' : 'IMG_0549_1100.webp');

  const directVideoUrl = useMemo(() => {
    const raw = (cms.videoEmbedUrl || '').trim();
    if (raw && /\.(mp4|webm|ogg)(\?.*)?$/i.test(raw)) {
      return normalizePublicAssetUrl(raw) || raw;
    }
    return '';
  }, [cms.videoEmbedUrl]);

  const sectionRef = useRevealOnScroll<HTMLElement>();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const allItems = useMemo(() => cms.galleryItems || [], [cms.galleryItems]);

  const branchCounts = useMemo(() => {
    let kh = 0;
    let ab = 0;
    allItems.forEach((it) => {
      const b = resolveItemBranch(it);
      if (b === 'khorramshahr' || b === 'both') kh += 1;
      if (b === 'abadan' || b === 'both') ab += 1;
    });
    return { all: allItems.length, khorramshahr: kh, abadan: ab };
  }, [allItems]);

  const visibleGalleryItems = useMemo(() => {
    const filtered =
      branchFilter === 'all'
        ? allItems
        : allItems.filter((it) => {
            const b = resolveItemBranch(it);
            return b === 'both' || b === branchFilter;
          });

    return [...filtered].sort((a, b) => {
      const aMatch = (a.location || '').includes(currentBranchInfo.city) ? 0 : 1;
      const bMatch = (b.location || '').includes(currentBranchInfo.city) ? 0 : 1;
      return aMatch - bMatch;
    });
  }, [allItems, branchFilter, currentBranchInfo.city]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setIsInViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInViewport(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: '250px 0px', threshold: 0.01 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleOpenEventLightbox = () => {
    const featuredAlbum = allItems.find(
      (it) => it.image === cms.featuredImage || it.title === cms.featuredTitle
    );
    const gallery = featuredAlbum ? resolveAlbumPhotos(featuredAlbum) : undefined;
    onOpenLightbox?.({
      src: cms.featuredImage || 'IMG_0549_1600.webp',
      title: cms.featuredTitle,
      subtitle: `${cms.featuredDate} · ${cms.featuredLocation} · ${config.siteName}`,
      badge: cms.featuredBadge1,
      gallery,
      initialIndex: 0,
    });
  };

  const handleOpenAlbumLightbox = useCallback(
    (item: GalleryPerformanceItem, plateNum: string, startIndex: number) => {
      const gallery = resolveAlbumPhotos(item);
      onOpenLightbox?.({
        src: gallery[startIndex]?.src || item.image,
        title: item.title,
        subtitle: `${item.date} · ${item.location} · ${item.category}`,
        badge: `آلبوم ${plateNum} · آرشیو رسیتال‌های چنگ`,
        gallery,
        initialIndex: startIndex,
      });
    },
    [onOpenLightbox]
  );

  const toggleVideoPlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlayingVideo(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlayingVideo(false);
    }
  };

  const toggleVideoMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsVideoMuted(vid.muted);
  };

  const filterOptions: Array<{ id: GalleryBranchFilter; label: string; count: number }> = [
    { id: 'all', label: 'همه اجراها', count: branchCounts.all },
    {
      id: 'khorramshahr',
      label: config.branches.khorramshahr.name || 'شعبه خرمشهر',
      count: branchCounts.khorramshahr,
    },
    {
      id: 'abadan',
      label: config.branches.abadan.name || 'شعبه آبادان',
      count: branchCounts.abadan,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="events"
      className="py-14 sm:py-20 lg:py-24 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] transition-colors overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Masthead Band */}
        <header className="reveal-on-scroll pb-8 sm:pb-10 lg:pb-12 mb-10 sm:mb-14 border-b border-[#ECEBE8] dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] tabular-nums">
                ۰۵ · صحنه و اجراها
              </span>
              <span className="editorial-rule hidden sm:inline-block w-10 h-px bg-[#C29B53]/70" />
              <span className="hidden sm:inline text-[12px] text-[#525250] dark:text-[#B8B0A6]">
                {cms.eyebrow}
              </span>
            </div>

            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={() => openCmsTab('events')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5" />
                <span>ویرایش کنسرت‌ها و آلبوم‌ها</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-8 text-right">
              <h2 className="text-[26px] sm:text-[36px] lg:text-[46px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.35] sm:leading-[1.22] lg:leading-[1.18] [text-wrap:balance]">
                {cms.titleLine1}{' '}
                <span className="text-[#BF1C2C] dark:text-[#E04858]">{cms.titleAccent}</span>
              </h2>
            </div>

            <div className="lg:col-span-4 text-right">
              <p className="text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85] sm:leading-[1.78]">
                {cms.description}
              </p>
            </div>
          </div>
        </header>

        {/* Lead Exhibition Stage Plate */}
        <article className="mb-16 sm:mb-20 lg:mb-24">
          <figure className="group editorial-plate reveal-delay-1">
            <button
              type="button"
              onClick={handleOpenEventLightbox}
              className="block w-full text-right bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 p-2.5 sm:p-3 transition-colors hover:border-[#C29B53]/70 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C]"
              aria-label={`بزرگ‌نمایی ${cms.featuredTitle}`}
            >
              <div className="editorial-plate-media aspect-[16/8.5] sm:aspect-[16/7] w-full overflow-hidden bg-[#141414] relative">
                <ResponsiveImage
                  src={cms.featuredImage || 'IMG_0549_1600.webp'}
                  alt={cms.featuredTitle}
                  width={1600}
                  height={765}
                  sizes="(max-width: 640px) 94vw, (max-width: 1024px) 94vw, 1296px"
                  referrerPolicy="no-referrer"
                  rootMargin="250px 0px"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />
                <div className="absolute bottom-3.5 right-4 left-4 flex items-center justify-between text-[12px] text-white/95 font-medium">
                  <span>
                    برنامه ویژه فصل <span aria-hidden="true">·</span> {cms.featuredBadge2}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#141414]/80 text-[#FCFCFB] flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#BF1C2C] transition-colors">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </button>
          </figure>

          {/* Editorial Playbill Strip Below Lead Stage Plate */}
          <div className="reveal-on-scroll reveal-delay-2 mt-6 pt-6 pb-7 border-b border-[#ECEBE8] dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start lg:items-center text-right">
            <div className="lg:col-span-4 lg:border-l lg:border-[#ECEBE8] dark:lg:border-white/10 lg:pl-6">
              <div className="text-[11px] font-bold text-[#9A7A3A] dark:text-[#E5C787] mb-1">
                {cms.featuredBadge1}
              </div>
              <div className="text-[22px] sm:text-[26px] font-black text-[#BF1C2C] dark:text-[#E04858] leading-tight tabular-nums">
                {cms.featuredDate}
              </div>
              <div className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-[#525250] dark:text-[#B8B0A6]">
                <MapPin className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858] shrink-0" />
                <span>{cms.featuredLocation}</span>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h3
                className="text-[20px] sm:text-[24px] font-black text-[#141414] dark:text-white leading-[1.4] mb-2 hover:text-[#BF1C2C] dark:hover:text-[#E04858] cursor-pointer transition-colors [text-wrap:balance]"
                onClick={handleOpenEventLightbox}
              >
                {cms.featuredTitle}
              </h3>
              <p className="text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85]">
                {cms.featuredDescription}
              </p>
            </div>
          </div>
        </article>

        {/* Video Reel & Multi-Photo Concert Archive Albums */}
        <div>
          <div className="reveal-on-scroll flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-5 border-b border-[#ECEBE8] dark:border-white/10">
            <div>
              <div className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1.5">
                {cms.galleryEyebrow}
              </div>
              <h3 className="text-[22px] sm:text-[28px] lg:text-[32px] font-black text-[#141414] dark:text-white leading-[1.3]">
                {cms.galleryTitle}
              </h3>
              <p className="mt-1.5 text-[13px] text-[#525250] dark:text-[#B8B0A6]">
                {cms.gallerySubtitle ||
                  'عکس‌های هر کنسرت را با دکمه یا کشیدن انگشت ورق بزنید و برای نمای کامل روی آن بزنید.'}
              </p>
            </div>

            {/* Clean interactive branch tabs */}
            <div
              role="tablist"
              aria-label="فیلتر آلبوم‌های کنسرت بر اساس شعبه"
              className="flex items-center gap-5 border-b border-transparent overflow-x-auto pb-0.5 shrink-0"
            >
              {filterOptions.map((opt) => {
                const isActive = branchFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setBranchFilter(opt.id)}
                    className={`relative pb-2 text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#BF1C2C] dark:text-[#E5C787]'
                        : 'text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="mr-1.5 text-[11px] opacity-75 tabular-nums">
                      ({toPersianDigits(opt.count)})
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="events-branch-underline"
                        className="absolute bottom-0 right-0 left-0 h-[2px] bg-[#BF1C2C] dark:bg-[#E5C787]"
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Editorial Video Reel Column */}
            <figure className="lg:col-span-5 group lg:sticky lg:top-28 editorial-plate reveal-delay-1">
              <div className="bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 p-2.5 sm:p-3 transition-colors hover:border-[#C29B53]/70">
                <div
                  onClick={toggleVideoPlay}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleVideoPlay();
                    }
                  }}
                  className="relative aspect-[16/10] sm:aspect-[4/3] w-full bg-[#141414] overflow-hidden cursor-pointer"
                >
                  {isInViewport && (
                    <video
                      ref={videoRef}
                      poster={resolvedVideoPoster}
                      muted={isVideoMuted}
                      loop
                      playsInline
                      preload="metadata"
                      onPlay={() => setIsPlayingVideo(true)}
                      onPause={() => setIsPlayingVideo(false)}
                      className="w-full h-full object-cover"
                    >
                      {directVideoUrl ? (
                        <source src={directVideoUrl} />
                      ) : (
                        <>
                          <source src={normalizePublicAssetUrl('chang_hero_video.webm')} type="video/webm" />
                          <source src={normalizePublicAssetUrl('chang_hero_video.mp4')} type="video/mp4" />
                        </>
                      )}
                    </video>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />

                  <button
                    type="button"
                    onClick={toggleVideoMute}
                    className="absolute top-3 left-3 w-9 h-9 rounded-full bg-black/75 hover:bg-black/95 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer z-20"
                    aria-label={isVideoMuted ? 'پخش صدای ویدیو' : 'قطع صدای ویدیو'}
                  >
                    {isVideoMuted ? (
                      <VolumeX className="w-4 h-4 text-white/85" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#E5C787]" />
                    )}
                  </button>

                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div
                      className={`w-14 h-14 rounded-full bg-[#BF1C2C] text-white flex items-center justify-center shadow-lg transition-transform duration-300 ${
                        isPlayingVideo
                          ? 'scale-90 opacity-75 group-hover:opacity-100'
                          : 'scale-100 group-hover:scale-105'
                      }`}
                    >
                      {isPlayingVideo ? (
                        <Pause className="w-6 h-6" />
                      ) : (
                        <Play className="w-6 h-6 translate-x-0.5" />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <figcaption className="mt-4 pb-4 border-b border-[#ECEBE8] dark:border-white/10 text-right">
                <div className="flex items-center justify-between gap-3 text-[11.5px] font-bold mb-1.5 tabular-nums">
                  <span className="text-[#BF1C2C] dark:text-[#E04858]">
                    {cms.videoBadge}
                  </span>
                  <span className="text-[#9A7A3A] dark:text-[#E5C787]">
                    {cms.videoDuration}
                  </span>
                </div>
                <h4 className="text-[17px] font-extrabold text-[#141414] dark:text-white mb-1 leading-[1.45]">
                  {cms.videoTitle}
                </h4>
                <p className="text-[13.5px] text-[#525250] dark:text-[#B8B0A6] leading-[1.82]">
                  {cms.videoSubtitle}
                </p>
              </figcaption>
            </figure>

            {/* Multi-Photo Concert Archive Album Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10">
              {visibleGalleryItems.length === 0 ? (
                <div className="sm:col-span-2 py-12 text-center border border-dashed border-[#ECEBE8] dark:border-white/15">
                  <p className="text-[14px] font-bold text-[#525250] dark:text-[#B8B0A6]">
                    هنوز آلبومی برای این شعبه ثبت نشده است.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBranchFilter('all')}
                    className="mt-3 text-[13px] font-bold text-[#BF1C2C] dark:text-[#E5C787] hover:underline cursor-pointer"
                  >
                    نمایش همه اجراها
                  </button>
                </div>
              ) : (
                visibleGalleryItems.map((item, idx) => {
                  const isBranchMatch = (item.location || '').includes(currentBranchInfo.city);
                  const plateNum = toPersianDigits(idx + 1);
                  return (
                    <ConcertAlbumCard
                      key={item.id || idx}
                      item={item}
                      plateNum={plateNum}
                      isBranchMatch={isBranchMatch}
                      revealIndex={idx}
                      preloadedRef={preloadedRef}
                      onOpenAlbum={handleOpenAlbumLightbox}
                    />
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
