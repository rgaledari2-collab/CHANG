import React from 'react';
import { HeartHandshake, Settings2, ZoomIn } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ResponsiveImage } from './ResponsiveImage';
import { LightboxData } from './Lightbox';
import { useSiteConfig, useSiteConfigActions } from '../config/SiteConfigContext';

interface StoryProps {
  onOpenLightbox?: (data: LightboxData) => void;
}

const PERSIAN_INDICES = ['۰۱', '۰۲', '۰۳', '۰۴', '۰۵', '۰۶'];

const ARCHIVE_PLATES = {
  hall: 'images/story-archive-hall.webp',
  manuscript: 'images/story-archive-manuscript.webp',
  ensemble: 'images/story-archive-ensemble.webp',
};

export const Story: React.FC<StoryProps> = ({ onOpenLightbox }) => {
  const config = useSiteConfig();
  const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
  const cms = config.storyCMS;
  const sectionRef = useRevealOnScroll<HTMLElement>();

  // Respect explicit CMS overrides while upgrading legacy default stock filename
  const primaryImageSrc =
    cms.mainImage && cms.mainImage !== 'story_instruments.webp'
      ? cms.mainImage
      : ARCHIVE_PLATES.hall;

  const plate2ImageSrc = cms.plate2Image?.trim() || ARCHIVE_PLATES.manuscript;
  const plate2Caption =
    cms.plate2Caption?.trim() || 'دست‌نویس نت، مترونوم برنجی و مضراب چوبی';
  const plate3ImageSrc = cms.plate3Image?.trim() || ARCHIVE_PLATES.ensemble;

  const primaryCaption =
    cms.imageCaptionTitle?.trim() ||
    'بازسازی تصویری پلاتوی مرکزی، پیانو دیواری و سازهای ایرانی';

  const ensembleCaption =
    cms.imageCaptionSub?.trim() ||
    'نشست تمرین همنوازی استاد و هنرجویان در تالار آکوستیک آموزشگاه موسیقی چنگ';

  const eraStart = cms.eraStart?.trim() || '۱۳۸۵';
  const eraEnd = cms.eraEnd?.trim() || '۱۴۰۴';
  const eraCaption =
    cms.eraCaption?.trim() || 'گاه‌شمار رسمی آموزش موسیقی · خرمشهر و آبادان';
  const pullQuote =
    cms.pullQuote?.trim() ||
    'موسیقی در چنگ تنها نواختن نت نیست؛ تربیت گوش، صبر و حافظه فرهنگی یک نسل است.';
  const pullQuoteAuthor =
    cms.pullQuoteAuthor?.trim() || 'منش آموزشی آکادمی چنگ از نخستین روز تأسیس';
  const commitmentTitle =
    cms.commitmentTitle?.trim() || 'تعهد مستمر به اصالت آموزش';

  const openPlate = (src: string, title: string, subtitle: string, badge: string) => {
    onOpenLightbox?.({ src, title, subtitle, badge });
  };

  return (
    <section
      id="story"
      ref={sectionRef}
      className="py-14 sm:py-20 lg:py-24 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] transition-colors overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Masthead Band */}
        <header className="reveal-on-scroll pb-8 sm:pb-10 lg:pb-12 mb-10 sm:mb-14 lg:mb-16 border-b border-[#ECEBE8] dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-7">
            <div className="flex items-center gap-3">
              <span className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] tabular-nums">
                ۰۳ · پیشینه و آرشیو
              </span>
              <span className="editorial-rule reveal-delay-1 hidden sm:inline-block w-10 h-px bg-[#C29B53]/70" />
              <span className="hidden sm:inline text-[12px] text-[#525250] dark:text-[#B8B0A6]">
                {cms.eyebrow}
              </span>
            </div>

            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={() => openCmsTab('story')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5" />
                <span>ویرایش پیشینه و تایم‌لاین</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-8 text-right">
              <h2 className="text-[26px] sm:text-[36px] lg:text-[48px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.35] sm:leading-[1.22] lg:leading-[1.16] [text-wrap:balance]">
                {cms.titleLine1}{' '}
                <span className="text-[#BF1C2C] dark:text-[#E04858]">
                  {cms.titleAccent}
                </span>
              </h2>
            </div>

            {/* Archival Era Typographic Lockup */}
            <div className="lg:col-span-4 text-right border-t border-[#ECEBE8] dark:border-white/10 pt-5 lg:border-t-0 lg:pt-0">
              <div
                className="flex items-center justify-end gap-3.5 tabular-nums text-[#141414] dark:text-[#f5f0ea]"
                dir="ltr"
              >
                <span className="text-[28px] sm:text-[34px] font-black leading-none">
                  {eraStart}
                </span>
                <span className="w-9 h-[1.5px] bg-[#C29B53]" />
                <span className="text-[28px] sm:text-[34px] font-black leading-none text-[#BF1C2C] dark:text-[#E04858]">
                  {eraEnd}
                </span>
              </div>
              <p className="mt-2.5 text-[12px] text-[#525250] dark:text-[#B8B0A6]">
                {eraCaption}
              </p>
            </div>
          </div>
        </header>

        {/* Main Asymmetric Editorial Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Narrative & Typographic Column (RTL Right) */}
          <article className="lg:col-span-5 text-right reveal-on-scroll reveal-delay-1 lg:sticky lg:top-28">
            <div className="text-[11px] font-bold text-[#9A7A3A] dark:text-[#E5C787] mb-3.5">
              یادداشت بنیان‌گذاری · آرشیو آموزشی چنگ
            </div>

            <p className="text-[16px] sm:text-[18.5px] lg:text-[19.5px] text-[#141414] dark:text-[#f5f0ea] font-bold leading-[1.9] sm:leading-[1.82] mb-5 max-w-[54ch]">
              {cms.leadParagraph}
            </p>

            <p className="text-[14.5px] sm:text-[15.5px] text-[#525250] dark:text-[#B8B0A6] leading-[1.95] sm:leading-[1.88] mb-8 max-w-[56ch]">
              {cms.secondParagraph}
            </p>

            {/* Hairline-Ruled Editorial Pull Quote (no heavy side border) */}
            <blockquote className="my-8 py-6 border-t border-b border-[#ECEBE8] dark:border-white/10">
              <p className="text-[17px] sm:text-[20px] font-extrabold text-[#141414] dark:text-[#f5f0ea] leading-[1.72] [text-wrap:balance]">
                «{pullQuote}»
              </p>
              <footer className="mt-3 text-[12px] text-[#525250] dark:text-[#B8B0A6] flex items-center gap-2.5">
                <span className="w-5 h-px bg-[#BF1C2C] dark:bg-[#E04858]" />
                <span>{pullQuoteAuthor}</span>
              </footer>
            </blockquote>

            {/* Unboxed Architectural Key Figures Strip */}
            <div className="grid grid-cols-3 divide-x divide-x-reverse divide-[#ECEBE8] dark:divide-white/10 py-2">
              <div className="pl-3 sm:pl-4">
                <div className="text-[22px] sm:text-[26px] font-black tabular-nums text-[#141414] dark:text-white leading-tight">
                  ۱۳۸۵
                </div>
                <div className="mt-1 text-[11.5px] sm:text-[12px] text-[#525250] dark:text-[#B8B0A6]">
                  سال بنیان‌گذاری
                </div>
              </div>
              <div className="px-3 sm:px-4">
                <div className="text-[22px] sm:text-[26px] font-black tabular-nums text-[#BF1C2C] dark:text-[#E04858] leading-tight">
                  ۲ شعبه
                </div>
                <div className="mt-1 text-[11.5px] sm:text-[12px] text-[#525250] dark:text-[#B8B0A6]">
                  خرمشهر و آبادان
                </div>
              </div>
              <div className="pr-3 sm:pr-4">
                <div className="text-[22px] sm:text-[26px] font-black tabular-nums text-[#141414] dark:text-white leading-tight">
                  ۱۹ سال
                </div>
                <div className="mt-1 text-[11.5px] sm:text-[12px] text-[#525250] dark:text-[#B8B0A6]">
                  تداوم رسمی
                </div>
              </div>
            </div>
          </article>

          {/* Restored Archival Photo Essay Grid (RTL Left) */}
          <div className="lg:col-span-7 reveal-on-scroll">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-start">
              {/* Plate 01 — Lead Restored Conservatory Hall */}
              <figure className="sm:col-span-7 group editorial-plate reveal-delay-1">
                <button
                  type="button"
                  onClick={() =>
                    openPlate(
                      primaryImageSrc,
                      primaryCaption,
                      'نسخه ترمیم‌شده از فضای کلاس‌های کلاسیک و سنتی آموزشگاه موسیقی چنگ',
                      'لوح ۰۱ · آرشیو چنگ'
                    )
                  }
                  className="block w-full text-right bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 p-2.5 sm:p-3 transition-colors hover:border-[#C29B53]/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C]"
                  aria-label={`بزرگ‌نمایی ${primaryCaption}`}
                >
                  <div className="editorial-plate-media relative aspect-[3/4] overflow-hidden bg-[#1C1814]">
                    <ResponsiveImage
                      src={primaryImageSrc}
                      alt={primaryCaption}
                      width={900}
                      height={1200}
                      aspectRatio="3/4"
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 54vw, 440px"
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover sepia-[0.08] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                    <span
                      className="absolute bottom-3 left-3 w-8 h-8 rounded-full bg-[#141414]/80 text-[#FCFCFB] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-hidden="true"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                </button>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5 text-right">
                  <span className="text-[12.5px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
                    {primaryCaption}
                  </span>
                  <span className="text-[11px] font-bold text-[#BF1C2C] dark:text-[#E04858] tabular-nums shrink-0">
                    لوح ۰۱
                  </span>
                </figcaption>
              </figure>

              {/* Side Stack: Plate 02 + Museum Accession Specification List */}
              <div className="sm:col-span-5 flex flex-col gap-6 sm:pt-8">
                <figure className="group editorial-plate reveal-delay-2">
                  <button
                    type="button"
                    onClick={() =>
                      openPlate(
                        plate2ImageSrc,
                        plate2Caption,
                        'جزئیات آرشیوی از ابزار آموزش کلاسیک و ردیف‌نوازی در کلاس‌های نخستین چنگ',
                        'لوح ۰۲ · آرشیو ابزار'
                      )
                    }
                    className="block w-full text-right bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 p-2.5 transition-colors hover:border-[#C29B53]/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C]"
                    aria-label={`بزرگ‌نمایی ${plate2Caption}`}
                  >
                    <div className="editorial-plate-media relative aspect-[4/3] overflow-hidden bg-[#1C1814]">
                      <ResponsiveImage
                        src={plate2ImageSrc}
                        alt={plate2Caption}
                        width={960}
                        height={720}
                        aspectRatio="4/3"
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 38vw, 320px"
                        containerClassName="w-full h-full"
                        className="w-full h-full object-cover sepia-[0.06] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <span
                        className="absolute bottom-2.5 left-2.5 w-7 h-7 rounded-full bg-[#141414]/80 text-[#FCFCFB] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        aria-hidden="true"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                  <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2 text-right">
                    <span className="text-[12px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
                      {plate2Caption}
                    </span>
                    <span className="text-[11px] font-bold text-[#9A7A3A] dark:text-[#E5C787] tabular-nums shrink-0">
                      لوح ۰۲
                    </span>
                  </figcaption>
                </figure>

                {/* Archival Accession Record (Museum Metadata List) */}
                <dl className="divide-y divide-[#ECEBE8] dark:divide-white/10 border-t border-b border-[#ECEBE8] dark:border-white/10 text-[12.5px]">
                  <div className="py-2.5 flex items-center justify-between gap-3">
                    <dt className="text-[#525250] dark:text-[#B8B0A6]">محدوده فعالیت</dt>
                    <dd className="font-bold text-[#141414] dark:text-[#f5f0ea]">
                      خرمشهر و آبادان
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-3">
                    <dt className="text-[#525250] dark:text-[#B8B0A6]">اسناد تصویری</dt>
                    <dd className="font-bold text-[#141414] dark:text-[#f5f0ea] tabular-nums">
                      ترمیم‌شده · ۱۳۸۵—۱۴۰۴
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-3">
                    <dt className="text-[#525250] dark:text-[#B8B0A6]">مجوز آموزشی</dt>
                    <dd className="font-bold text-[#141414] dark:text-[#f5f0ea]">
                      فرهنگ و ارشاد اسلامی
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Plate 03 — Wide Restored Ensemble Recital */}
              <figure className="sm:col-span-12 group pt-1 editorial-plate reveal-delay-3">
                <button
                  type="button"
                  onClick={() =>
                    openPlate(
                      plate3ImageSrc,
                      'نشست همنوازی سنتی در تالار آکوستیک چنگ',
                      ensembleCaption,
                      'لوح ۰۳ · آرشیو همنوازی'
                    )
                  }
                  className="block w-full text-right bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 p-2.5 sm:p-3 transition-colors hover:border-[#C29B53]/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C]"
                  aria-label="بزرگ‌نمایی نشست همنوازی سنتی چنگ"
                >
                  <div className="editorial-plate-media relative aspect-[16/9] overflow-hidden bg-[#1C1814]">
                    <ResponsiveImage
                      src={plate3ImageSrc}
                      alt={ensembleCaption}
                      width={1280}
                      height={720}
                      aspectRatio="16/9"
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 92vw, 760px"
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover object-center sepia-[0.06] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <span
                      className="absolute bottom-3 left-3 w-8 h-8 rounded-full bg-[#141414]/80 text-[#FCFCFB] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-hidden="true"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                </button>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5 text-right">
                  <span className="text-[12.5px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
                    {ensembleCaption}
                  </span>
                  <span className="text-[11px] font-bold text-[#BF1C2C] dark:text-[#E04858] tabular-nums shrink-0">
                    لوح ۰۳
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Modernized Horizontal Milestone Timeline Grid */}
        <div className="mt-16 sm:mt-20 lg:mt-24 pt-12 sm:pt-14 border-t border-[#ECEBE8] dark:border-white/10 reveal-on-scroll reveal-delay-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <span className="block text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-2">
                {cms.timelineEyebrow || 'خط زمانی و نقاط عطف'}
              </span>
              <h3 className="text-[22px] sm:text-[28px] lg:text-[32px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.35] [text-wrap:balance]">
                {cms.timelineTitle}
              </h3>
            </div>
            <p className="text-[13px] sm:text-[13.5px] text-[#525250] dark:text-[#B8B0A6] max-w-[44ch] text-right">
              مرور چهار نقطه عطف از آغاز فعالیت در خرمشهر تا شکل‌گیری دو شعبه تخصصی
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {cms.timeline.map((step, idx) => {
              const isCrimson = idx % 2 === 0;
              return (
                <li
                  key={step.id || idx}
                  className={`group relative pt-5 border-t border-[#ECEBE8] dark:border-white/10 text-right reveal-on-scroll reveal-delay-${Math.min(6, idx + 1)}`}
                >
                  {/* Delicate animated top hairline marker */}
                  <span
                    aria-hidden="true"
                    className={`editorial-rule reveal-delay-${Math.min(6, idx + 1)} absolute -top-[1px] right-0 h-[2px] w-10 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-20 ${
                      isCrimson
                        ? 'bg-[#BF1C2C] dark:bg-[#E04858]'
                        : 'bg-[#C29B53] dark:bg-[#E5C787]'
                    }`}
                  />

                  <div className="flex items-baseline justify-between gap-2 mb-3.5">
                    <span
                      className={`text-[30px] sm:text-[34px] font-black tabular-nums leading-none ${
                        isCrimson
                          ? 'text-[#141414] dark:text-[#f5f0ea]'
                          : 'text-[#141414] dark:text-[#f5f0ea]'
                      }`}
                    >
                      {step.year}
                    </span>
                    <span className="text-[11px] font-bold tabular-nums text-[#525250]/80 dark:text-[#B8B0A6]/80">
                      فصل {PERSIAN_INDICES[idx] || idx + 1}
                    </span>
                  </div>

                  <h4 className="text-[15.5px] sm:text-[16px] font-extrabold text-[#141414] dark:text-white leading-[1.52] mb-2">
                    {step.title}
                  </h4>

                  <p className="text-[13.5px] sm:text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85]">
                    {step.desc}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Quiet Institutional Commitment Band */}
        <div className="mt-14 sm:mt-16 pt-8 pb-8 border-t border-b border-[#ECEBE8] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 reveal-on-scroll reveal-delay-3">
          <div className="flex items-start sm:items-center gap-4 text-right">
            <span
              className="w-11 h-11 rounded-full border border-[#ECEBE8] dark:border-white/15 bg-white dark:bg-[#141110] flex items-center justify-center shrink-0 text-[#BF1C2C] dark:text-[#E04858]"
              aria-hidden="true"
            >
              <HeartHandshake className="w-5 h-5" />
            </span>
            <div>
              <h4 className="text-[15px] sm:text-[16px] font-extrabold text-[#141414] dark:text-white">
                {commitmentTitle}
              </h4>
              <p className="text-[13.5px] sm:text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed mt-0.5">
                {cms.timelineSubtitle}
              </p>
            </div>
          </div>

          <div className="text-[12px] font-bold text-[#9A7A3A] dark:text-[#E5C787] tabular-nums text-right shrink-0">
            چنگ · خرمشهر / آبادان
          </div>
        </div>
      </div>
    </section>
  );
};
