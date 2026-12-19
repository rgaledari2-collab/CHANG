import React from 'react';
import { ChangLogo } from './ChangLogo';
import { Instagram, MessageCircle, ArrowUpRight, Lock, Settings2 } from 'lucide-react';
import { useSiteConfig, useSiteConfigActions } from '../config/SiteConfigContext';

interface FooterProps {
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const config = useSiteConfig();
  const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
  const { phone, phoneDisplay, workingHours, branches, socialLinks, footerCMS } = config;

  const handleAdminClick = () => {
    if (onOpenAdmin) {
      onOpenAdmin();
    } else {
      openCmsTab('overview');
    }
  };

  return (
    <footer className="bg-[#FBF9F6] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] pt-14 pb-24 md:pb-14 border-t border-[#E5DDD2] dark:border-white/10 transition-colors select-none">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top About & License Strip */}
        <div className="mb-10 pb-8 border-b border-[#E5DDD2] dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-right">
          <div className="max-w-2xl">
            <div className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1">
              {footerCMS.slogan}
            </div>
            <p className="text-[14px] text-[#5C534B] dark:text-[#B8B0A6] leading-relaxed">
              {footerCMS.aboutText}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-[#141110] border border-[#E5DDD2] dark:border-white/10 shrink-0">
            <div className="text-[13px] font-black text-[#141414] dark:text-white">
              {footerCMS.licenseBadgeTitle}
            </div>
            <div className="text-[11.5px] text-[#5C534B] dark:text-[#B8B0A6] mt-0.5">
              {footerCMS.licenseBadgeSubtitle}
            </div>
          </div>
        </div>

        {/* Editorial 4-Column Directory Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-[#E5DDD2] dark:border-white/10 text-right">
          {/* Col 1 */}
          <div>
            <h4 className="text-[13px] font-extrabold text-[#141414] dark:text-white mb-3">
              دسترسی و بخش‌ها
            </h4>
            <ul className="text-[14px] font-medium leading-[2.3] text-[#5C534B] dark:text-[#B8B0A6]">
              <li>
                <a href="#courses" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  سازها و دوره‌ها (خرمشهر و آبادان)
                </a>
              </li>
              <li>
                <a href="#teachers" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  اساتید شعبه خرمشهر و آبادان
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  پیشینه و رسالت آموزشگاه
                </a>
              </li>
              <li>
                <a href="#stats" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  شاخص‌ها و آمار رسمی
                </a>
              </li>
              <li>
                <a href="#events" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  کنسرت‌ها و صحنه اجرا
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  مشاوره و تعیین سطح
                </a>
              </li>
            </ul>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-[13px] font-extrabold text-[#141414] dark:text-white mb-3">
              آموزش به تفکیک شعبه
            </h4>
            <ul className="text-[14px] font-medium leading-[2.3] text-[#5C534B] dark:text-[#B8B0A6]">
              <li>
                <a href="#courses" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  دوره‌های شعبه خرمشهر
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  دوره‌های شعبه آبادان
                </a>
              </li>
              <li>
                <a href="#teachers" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  اساتید شعبه خرمشهر
                </a>
              </li>
              <li>
                <a href="#teachers" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  اساتید شعبه آبادان
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-[13px] font-extrabold text-[#141414] dark:text-white mb-3">
              درباره آموزشگاه چنگ
            </h4>
            <ul className="text-[14px] font-medium leading-[2.3] text-[#5C534B] dark:text-[#B8B0A6]">
              <li>
                <a href="#story" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  تأسیس ۱۳۸۵ تا امروز
                </a>
              </li>
              <li>
                <a href="#stats" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  آمار و دستاوردها
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  رسالت و رویکرد آکادمیک
                </a>
              </li>
              <li>
                <a href="#events" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  گالری رسیتال‌های فصلی
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="text-[13px] font-extrabold text-[#141414] dark:text-white mb-3">
              ارتباط و آدرس شعب
            </h4>
            <div className="text-[14px] font-medium leading-[2.0] text-[#5C534B] dark:text-[#B8B0A6]">
              <p className="mb-2">
                <a
                  href={`tel:${phone}`}
                  className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] font-black text-[16px] text-[#141414] dark:text-white transition-colors dir-ltr inline-block font-mono tabular-nums"
                >
                  {phoneDisplay}
                </a>
              </p>
              <div className="space-y-1.5 text-[13px]">
                <p>
                  <strong className="text-[#141414] dark:text-white">{branches.khorramshahr.name}:</strong>{' '}
                  {branches.khorramshahr.address}
                </p>
                <p>
                  <strong className="text-[#141414] dark:text-white">{branches.abadan.name}:</strong>{' '}
                  {branches.abadan.address}
                </p>
              </div>
              <p className="text-[12px] text-[#5C534B] dark:text-[#B8B0A6] mt-2.5">
                {workingHours}
              </p>

              {/* Official Social Links */}
              <div className="mt-3.5 pt-3 border-t border-[#E5DDD2] dark:border-white/10 space-y-1.5">
                {socialLinks.instagramKhorramshahr && (
                  <a
                    href={socialLinks.instagramKhorramshahr}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-[12px] text-[#141414] dark:text-[#f5f0ea] hover:text-[#BF1C2C] dark:hover:text-[#E04858] font-bold group"
                  >
                    <span className="flex items-center gap-1.5">
                      <Instagram className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" />
                      <span>اینستاگرام خرمشهر</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}

                {socialLinks.instagramAbadan && (
                  <a
                    href={socialLinks.instagramAbadan}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-[12px] text-[#141414] dark:text-[#f5f0ea] hover:text-[#BF1C2C] dark:hover:text-[#E04858] font-bold group"
                  >
                    <span className="flex items-center gap-1.5">
                      <Instagram className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" />
                      <span>اینستاگرام آبادان</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}

                {socialLinks.eitaa && (
                  <a
                    href={socialLinks.eitaa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-[12px] text-[#141414] dark:text-[#f5f0ea] hover:text-[#BF1C2C] dark:hover:text-[#E04858] font-bold group"
                  >
                    <span className="flex items-center gap-1.5">
                      <MessageCircle className="w-3.5 h-3.5 text-[#C29B53]" />
                      <span>کانال ایتا ({socialLinks.eitaaId || 'ایتا'})</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#5C534B] dark:text-[#B8B0A6]">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-12 flex items-center justify-center shrink-0">
              <ChangLogo className="w-full h-full" variant="currentColor" />
            </span>
            <p>{footerCMS.copyrightText}</p>
          </div>

          <div className="flex items-center gap-3">
            <span>{config.siteName}</span>
            <span aria-hidden="true">·</span>
            <span>خرمشهر و آبادان، خوزستان</span>
            <span aria-hidden="true">·</span>

            <button
              type="button"
              onClick={handleAdminClick}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141414] dark:bg-white/10 text-[#E5C787] hover:bg-[#BF1C2C] hover:text-white text-[11.5px] font-bold transition-colors cursor-pointer"
              title="ورود به پیشخوان وردپرسی مدیریت کل سایت"
            >
              {isAdminLoggedIn ? (
                <>
                  <Settings2 className="w-3.5 h-3.5" />
                  <span>پیشخوان مدیریت سایت (فعال)</span>
                </>
              ) : (
                <>
                  <Lock className="w-3 h-3" />
                  <span>پیشخوان مدیریت وردپرسی</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
