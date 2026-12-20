import React from 'react';
import { HeartHandshake, Settings2 } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ResponsiveImage } from './ResponsiveImage';
import { useSiteConfig, useSiteConfigActions } from '../config/SiteConfigContext';

export const Story: React.FC = () => {
  const config = useSiteConfig();
  const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
  const cms = config.storyCMS;
  const sectionRef = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="story"
      ref={sectionRef}
      className="py-14 lg:py-20 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] transition-colors overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Archival Photography Column */}
          <div className="lg:col-span-5 reveal-on-scroll space-y-4">
            <figure className="rounded-2xl overflow-hidden bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 p-3">
              <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#141414]">
                <ResponsiveImage
                  src={cms.mainImage || 'story_instruments.webp'}
                  alt={cms.imageCaptionTitle || 'فضای سازها و آکوستیک آموزشگاه موسیقی چنگ'}
                  width={600}
                  height={750}
                  aspectRatio="4/5"
                  sizes="(max-width: 640px) 94vw, (max-width: 1024px) 44vw, 500px"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="pt-3 px-1 flex items-center justify-between text-[12px] text-[#525250] dark:text-[#B8B0A6]">
                <span>{cms.imageCaptionTitle}</span>
                <span className="font-mono tabular-nums text-[#BF1C2C] dark:text-[#E04858]">۱۳۸۵—۱۴۰۴</span>
              </figcaption>
            </figure>

            <figure className="rounded-2xl overflow-hidden bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 p-3">
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#141414]">
                <ResponsiveImage
                  src="story_practice.webp"
                  alt="تمرین و اجرای موسیقی در چنگ"
                  width={600}
                  height={338}
                  aspectRatio="16/9"
                  sizes="(max-width: 640px) 94vw, 480px"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="pt-3 px-1 text-[12px] text-[#525250] dark:text-[#B8B0A6] text-right">
                {cms.imageCaptionSub}
              </figcaption>
            </figure>
          </div>

          {/* Story Narrative & Timeline Column */}
          <div className="lg:col-span-7 text-right">
            <div className="reveal-on-scroll reveal-delay-1">
              <div className="flex items-center gap-3 mb-1.5">
                <span className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858]">
                  ۰۳ · {cms.eyebrow}
                </span>
                {isAdminLoggedIn && (
                  <button
                    type="button"
                    onClick={() => openCmsTab('story')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer"
                  >
                    <Settings2 className="w-3 h-3" />
                    <span>ویرایش پیشینه و تایم‌لاین در پیشخوان</span>
                  </button>
                )}
              </div>

              <h2 className="text-[22px] sm:text-[30px] lg:text-[38px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.42] sm:leading-[1.3] lg:leading-[1.22] mb-4 [text-wrap:balance]">
                {cms.titleLine1}{' '}
                <span className="text-[#BF1C2C] dark:text-[#E04858]">
                  {cms.titleAccent}
                </span>
              </h2>

              <p className="text-[15.5px] sm:text-[19px] text-[#141414] dark:text-[#f5f0ea] font-bold mb-4 leading-[1.82] sm:leading-relaxed">
                {cms.leadParagraph}
              </p>

              <p className="text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] leading-[1.88] sm:leading-[1.75] mb-8">
                {cms.secondParagraph}
              </p>
            </div>

            {/* Clean Editorial Timeline */}
            <div className="space-y-6 border-r border-[#ECEBE8] dark:border-white/15 pr-6 mb-8 reveal-on-scroll reveal-delay-2">
              {cms.timeline.map((step, idx) => (
                <div key={step.id || idx} className="relative">
                  <span
                    className={`absolute -right-[29px] top-1.5 w-2.5 h-2.5 rounded-full ${
                      idx % 2 === 0 ? 'bg-[#BF1C2C]' : 'bg-[#C29B53]'
                    }`}
                  />
                  <div className="text-[11px] font-mono tabular-nums font-bold text-[#BF1C2C] dark:text-[#E04858] mb-0.5">
                    سال {step.year}
                  </div>
                  <h3 className="text-[15.5px] sm:text-[16px] font-extrabold text-[#141414] dark:text-white leading-[1.45] mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-[13.5px] sm:text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-[1.82] sm:leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Educational Commitment Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 flex items-start gap-4 reveal-on-scroll reveal-delay-3 text-right">
              <div className="w-10 h-10 rounded-xl bg-[#BF1C2C]/10 flex items-center justify-center shrink-0 text-[#BF1C2C] dark:text-[#E04858]">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-[15px] font-extrabold text-[#141414] dark:text-white mb-1">
                  {cms.timelineTitle}
                </h4>
                <p className="text-[13.5px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
                  {cms.timelineSubtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
