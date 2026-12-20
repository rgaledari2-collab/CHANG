import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  ArrowLeft,
  ZoomIn,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Settings2,
} from 'lucide-react';
import { GalleryPerformanceItem } from '../types';
import { LightboxData } from './Lightbox';
import { ResponsiveImage } from './ResponsiveImage';
import { useSiteConfig, useSiteConfigActions, useBranchData } from '../config/SiteConfigContext';

interface EventsProps {
  onOpenLightbox?: (data: LightboxData) => void;
}

export const Events: React.FC<EventsProps> = ({ onOpenLightbox }) => {
  const config = useSiteConfig();
  const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
  const { currentBranchInfo } = useBranchData();
  const cms = config.eventsCMS;

  const sortedGalleryItems = [...(cms.galleryItems || [])].sort((a, b) => {
    const aMatch = (a.location || '').includes(currentBranchInfo.city) ? 0 : 1;
    const bMatch = (b.location || '').includes(currentBranchInfo.city) ? 0 : 1;
    return aMatch - bMatch;
  });

  const [isInViewport, setIsInViewport] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const isCompactMobile =
    typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 639px)').matches;
  const resolvedVideoPoster =
    cms.videoPosterImage && cms.videoPosterImage !== 'IMG_0549_1100.webp'
      ? cms.videoPosterImage
      : isCompactMobile
      ? 'IMG_0549_640.webp'
      : 'IMG_0549_1100.webp';

  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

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
      {
        rootMargin: '250px 0px',
        threshold: 0.01,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleOpenEventLightbox = () => {
    if (onOpenLightbox) {
      onOpenLightbox({
        src: cms.featuredImage || 'IMG_0549_1600.webp',
        title: cms.featuredTitle,
        subtitle: `${cms.featuredDate} · ${cms.featuredLocation} · ${config.siteName}`,
        badge: cms.featuredBadge1,
        actionText: 'رزرو صندلی یا ثبت‌نام در اجرا',
        onAction: () => {
          window.location.hash = '#contact';
        },
      });
    }
  };

  const handleOpenGalleryItem = (item: GalleryPerformanceItem) => {
    if (onOpenLightbox) {
      onOpenLightbox({
        src: item.image,
        title: item.title,
        subtitle: `${item.date} · ${item.location} · ${item.category}`,
        badge: 'آرشیو رسیتال‌های چنگ',
        actionText: 'ثبت‌نام در دوره‌های اجرایی',
        onAction: () => {
          window.location.hash = '#contact';
        },
      });
    }
  };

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

  return (
    <section
      ref={sectionRef}
      id="events"
      className="py-14 lg:py-20 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] transition-colors overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Section Header */}
        <div className="max-w-2xl text-right">
          <div className="flex items-center gap-3 mb-1.5">
            <span className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858]">
              ۰۵ · {cms.eyebrow}
            </span>
            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={() => openCmsTab('events')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer"
              >
                <Settings2 className="w-3 h-3" />
                <span>ویرایش کنسرت‌ها و گالری در پیشخوان</span>
              </button>
            )}
          </div>
          <h2 className="text-[22px] sm:text-[30px] lg:text-[36px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.42] sm:leading-[1.3] lg:leading-[1.24] mb-3 [text-wrap:balance]">
            {cms.titleLine1}{' '}
            <span className="text-[#BF1C2C] dark:text-[#E04858]">{cms.titleAccent}</span>
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85] sm:leading-[1.72]">
            {cms.description}
          </p>
        </div>

        {/* Lead Stage Poster */}
        <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 group">
          <div
            className="aspect-[16/8] sm:aspect-[16/7] w-full overflow-hidden bg-[#141414] relative cursor-zoom-in group/poster"
            onClick={handleOpenEventLightbox}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenEventLightbox();
              }
            }}
            title="مشاهده تصویر صحنه با وضوح بالا"
          >
            <ResponsiveImage
              src={cms.featuredImage || 'IMG_0549_1600.webp'}
              alt={cms.featuredTitle}
              width={1600}
              height={765}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 94vw, 1296px"
              referrerPolicy="no-referrer"
              rootMargin="250px 0px"
              containerClassName="w-full h-full"
              className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-700 ease-out"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />

            <div className="absolute bottom-3.5 right-4 left-4 flex items-center justify-between text-[12px] text-white/95 font-medium">
              <span>{cms.featuredBadge1} · {cms.featuredBadge2}</span>
              <span className="inline-flex items-center gap-1.5 text-[#E5C787] font-bold">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>بزرگنمایی تصویر</span>
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 text-right min-w-0">
              <div className="w-full sm:w-auto text-right sm:text-center pb-4 sm:pb-0 sm:pl-6 border-b sm:border-b-0 sm:border-l border-[#ECEBE8] dark:border-white/15 shrink-0">
                <span className="text-lg sm:text-xl font-black text-[#BF1C2C] dark:text-[#E04858] leading-snug block mb-1 tabular-nums">
                  {cms.featuredDate}
                </span>
                <span className="text-[12px] text-[#525250] dark:text-[#B8B0A6] font-bold block">
                  {cms.featuredBadge2}
                </span>
              </div>

              <div>
                <div className="text-[12px] text-[#BF1C2C] dark:text-[#E04858] font-bold mb-1">
                  {cms.featuredBadge1}
                </div>
                <h3
                  className="text-xl sm:text-2xl font-extrabold text-[#141414] dark:text-white mb-1.5 hover:text-[#BF1C2C] dark:hover:text-[#E04858] cursor-pointer transition-colors"
                  onClick={handleOpenEventLightbox}
                >
                  {cms.featuredTitle}
                </h3>
                <p className="text-[14px] text-[#525250] dark:text-[#B8B0A6] max-w-2xl leading-relaxed">
                  {cms.featuredDescription}
                </p>
                <div className="flex items-center gap-1.5 text-[12px] sm:text-[13px] text-[#141414] dark:text-[#f5f0ea] mt-2 font-bold">
                  <MapPin className="w-4 h-4 text-[#BF1C2C] shrink-0" />
                  <span>{cms.featuredLocation}</span>
                </div>
              </div>
            </div>

            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[14px] font-bold transition-colors shrink-0 self-stretch sm:self-start lg:self-auto text-center"
            >
              <span>ثبت‌نام در دوره‌ها و اجراها</span>
              <ArrowLeft className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>

        {/* Real Video Reel & Recital Photography Gallery */}
        <div className="pt-8 border-t border-[#ECEBE8] dark:border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1">
                {cms.galleryEyebrow}
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#141414] dark:text-white">
                {cms.galleryTitle}
              </h3>
            </div>
            <p className="text-[13px] text-[#525250] dark:text-[#B8B0A6]">
              {cms.gallerySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Interactive Real Video Frame */}
            <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 flex flex-col justify-between group">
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
                className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:flex-1 w-full bg-[#141414] overflow-hidden cursor-pointer min-h-[260px]"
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
                    <source src="chang_hero_video.webm" type="video/webm" />
                    <source src="chang_hero_video.mp4" type="video/mp4" />
                  </video>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

                <button
                  type="button"
                  onClick={toggleVideoMute}
                  className="absolute top-3.5 left-3.5 w-9 h-9 rounded-xl bg-black/70 hover:bg-black/90 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer z-20"
                  aria-label={isVideoMuted ? 'پخش صدای ویدیو' : 'قطع صدای ویدیو'}
                >
                  {isVideoMuted ? (
                    <VolumeX className="w-4 h-4 text-white/80" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#E5C787]" />
                  )}
                </button>

                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div
                    className={`w-14 h-14 rounded-full bg-[#BF1C2C] text-white flex items-center justify-center shadow-lg transition-transform duration-200 ${
                      isPlayingVideo ? 'scale-90 opacity-75 group-hover:opacity-100' : 'scale-100'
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

              <div className="p-5 border-t border-[#ECEBE8] dark:border-white/10">
                <div className="text-[11px] text-[#BF1C2C] dark:text-[#E04858] font-bold mb-1">
                  {cms.videoBadge} · {cms.videoDuration}
                </div>
                <h4 className="text-[16px] font-extrabold text-[#141414] dark:text-white mb-1">
                  {cms.videoTitle}
                </h4>
                <p className="text-[13px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
                  {cms.videoSubtitle}
                </p>
              </div>
            </div>

            {/* 4-Card Recital Photo Archive Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sortedGalleryItems.map((item, idx) => {
                const isBranchMatch = (item.location || '').includes(currentBranchInfo.city);
                const persianIndex = String(idx + 1).padStart(2, '0').replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
                return (
                <div
                  key={item.id || idx}
                  onClick={() => handleOpenGalleryItem(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenGalleryItem(item);
                    }
                  }}
                  className={`group rounded-2xl overflow-hidden bg-white dark:bg-[#141110] border hover:border-[#BF1C2C] dark:hover:border-[#E04858] flex flex-col justify-between transition-all cursor-zoom-in ${
                    isBranchMatch
                      ? 'border-[#BF1C2C]/45 dark:border-[#E04858]/45'
                      : 'border-[#ECEBE8] dark:border-white/10'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141414]">
                    <ResponsiveImage
                      src={item.image}
                      alt={item.title}
                      width={640}
                      height={400}
                      aspectRatio="16/10"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 46vw, 380px"
                      referrerPolicy="no-referrer"
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    {isBranchMatch && (
                      <span className="absolute top-2.5 right-3 px-2 py-0.5 rounded-md bg-[#BF1C2C] text-white text-[10px] font-bold">
                        {currentBranchInfo.name}
                      </span>
                    )}
                    <div className="absolute bottom-2.5 right-3 left-3 flex items-center justify-between text-[11px] text-white/95 font-medium">
                      <span>
                        {persianIndex} <span aria-hidden="true">·</span> {item.location}
                      </span>
                      <span className="tabular-nums text-[#E5C787]">{item.date}</span>
                    </div>
                  </div>

                  <div className="p-4 text-right flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-[14px] sm:text-[15px] font-extrabold text-[#141414] dark:text-white group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors mb-1">
                        {item.title}
                      </h4>
                      <p className="text-[12px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed line-clamp-2">
                        {item.category}
                      </p>
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
