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
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useSiteConfig, useSiteConfigActions, useBranchData } from '../config/SiteConfigContext';

interface EventsProps {
  onOpenLightbox?: (data: LightboxData) => void;
}

const PERSIAN_INDICES = ['۰۱', '۰۲', '۰۳', '۰۴', '۰۵', '۰۶'];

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
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(max-width: 639px)').matches;
  const resolvedVideoPoster =
    cms.videoPosterImage && cms.videoPosterImage !== 'IMG_0549_1100.webp'
      ? cms.videoPosterImage
      : isCompactMobile
      ? 'IMG_0549_640.webp'
      : 'IMG_0549_1100.webp';

  const sectionRef = useRevealOnScroll<HTMLElement>();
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
      { rootMargin: '250px 0px', threshold: 0.01 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleOpenEventLightbox = () => {
    onOpenLightbox?.({
      src: cms.featuredImage || 'IMG_0549_1600.webp',
      title: cms.featuredTitle,
      subtitle: `${cms.featuredDate} · ${cms.featuredLocation} · ${config.siteName}`,
      badge: cms.featuredBadge1,
      actionText: 'رزرو صندلی یا ثبت‌نام در اجرا',
      onAction: () => {
        window.location.hash = '#contact';
      },
    });
  };

  const handleOpenGalleryItem = (item: GalleryPerformanceItem, plateNum: string) => {
    onOpenLightbox?.({
      src: item.image,
      title: item.title,
      subtitle: `${item.date} · ${item.location} · ${item.category}`,
      badge: `لوح ${plateNum} · آرشیو رسیتال‌های چنگ`,
      actionText: 'ثبت‌نام در دوره‌های اجرایی',
      onAction: () => {
        window.location.hash = '#contact';
      },
    });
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
                <span>ویرایش کنسرت‌ها و گالری</span>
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
                  <span className="w-8 h-8 rounded-full bg-[#141414]/70 text-[#FCFCFB] flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#BF1C2C] transition-all backdrop-blur-sm">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </button>
          </figure>

          {/* Editorial Playbill Strip Below Lead Stage Plate */}
          <div className="reveal-on-scroll reveal-delay-2 mt-6 pt-6 pb-7 border-b border-[#ECEBE8] dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start lg:items-center text-right">
            <div className="lg:col-span-3 lg:border-l lg:border-[#ECEBE8] dark:lg:border-white/10 lg:pl-6">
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

            <div className="lg:col-span-6">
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

            <div className="lg:col-span-3 flex lg:justify-end">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[13.5px] font-bold transition-colors whitespace-nowrap"
              >
                <span>ثبت‌نام در دوره‌ها و اجراها</span>
                <ArrowLeft className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </article>

        {/* Video Reel & Archival Recital Monograph Grid */}
        <div>
          <div className="reveal-on-scroll flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-5 border-b border-[#ECEBE8] dark:border-white/10">
            <div>
              <div className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1.5">
                {cms.galleryEyebrow}
              </div>
              <h3 className="text-[22px] sm:text-[28px] lg:text-[32px] font-black text-[#141414] dark:text-white leading-[1.3]">
                {cms.galleryTitle}
              </h3>
            </div>
            <p className="text-[13.5px] text-[#525250] dark:text-[#B8B0A6] max-w-[44ch] text-right">
              {cms.gallerySubtitle}
            </p>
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
                      <source src="chang_hero_video.webm" type="video/webm" />
                      <source src="chang_hero_video.mp4" type="video/mp4" />
                    </video>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />

                  <button
                    type="button"
                    onClick={toggleVideoMute}
                    className="absolute top-3 left-3 w-9 h-9 rounded-full bg-black/65 hover:bg-black/90 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer z-20 backdrop-blur-sm"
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

            {/* 4-Plate Editorial Concert Archive Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-9">
              {sortedGalleryItems.map((item, idx) => {
                const isBranchMatch = (item.location || '').includes(currentBranchInfo.city);
                const plateNum = PERSIAN_INDICES[idx] || String(idx + 1);
                return (
                  <figure
                    key={item.id || idx}
                    className={`group text-right editorial-plate reveal-delay-${Math.min(6, idx + 1)}`}
                  >
                    <button
                      type="button"
                      onClick={() => handleOpenGalleryItem(item, plateNum)}
                      className={`block w-full text-right bg-white dark:bg-[#141110] border p-2.5 transition-colors cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C] ${
                        isBranchMatch
                          ? 'border-[#C29B53]/55 hover:border-[#BF1C2C]/70'
                          : 'border-[#ECEBE8] dark:border-white/10 hover:border-[#C29B53]/70'
                      }`}
                      aria-label={`بزرگ‌نمایی ${item.title}`}
                    >
                      <div className="editorial-plate-media relative aspect-[16/10] w-full overflow-hidden bg-[#141414]">
                        <ResponsiveImage
                          src={item.image}
                          alt={item.title}
                          width={960}
                          height={540}
                          aspectRatio="16/10"
                          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 390px"
                          referrerPolicy="no-referrer"
                          containerClassName="w-full h-full"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        <span
                          className="absolute bottom-2.5 left-2.5 w-7 h-7 rounded-full bg-[#141414]/70 text-[#FCFCFB] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm"
                          aria-hidden="true"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>

                    <figcaption className="mt-3 pb-3 border-b border-[#ECEBE8] dark:border-white/10">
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
                          لوح {plateNum} · {item.date}
                        </span>
                      </div>
                      <h4
                        onClick={() => handleOpenGalleryItem(item, plateNum)}
                        className="text-[15px] sm:text-[15.5px] font-extrabold text-[#141414] dark:text-white group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors leading-[1.48] cursor-pointer"
                      >
                        {item.title}
                      </h4>
                      <p className="mt-1 text-[12.5px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
                        {item.category}
                      </p>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
