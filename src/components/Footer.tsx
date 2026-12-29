import React, { useState } from 'react';
import { ChangLogo } from './ChangLogo';
import {
  Instagram,
  MessageCircle,
  ArrowUpRight,
  Lock,
  Settings2,
  MapPin,
  CreditCard,
  ChevronDown,
  HardDrive,
} from 'lucide-react';
import {
  useSiteConfig,
  useSiteConfigActions,
  useBranchData,
} from '../config/SiteConfigContext';
import { isWordPressConnected } from '../config/siteConfig';
import { BranchId } from '../types';

interface FooterProps {
  onOpenAdmin?: () => void;
  onOpenDrive?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin, onOpenDrive }) => {
  const config = useSiteConfig();
  const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
  const { activeBranch, setActiveBranch, currentBranchInfo } = useBranchData();
  const { phone, phoneDisplay, workingHours, branches, socialLinks, footerCMS } = config;
  const [openSection, setOpenSection] = useState<string | null>('contact');

  const toggleSection = (key: string) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  const handleAdminClick = () => {
    if (typeof window !== 'undefined') {
      const wpAdminUrl = (window as Record<string, any>).CHANG_WP_ADMIN_URL;
      if (typeof wpAdminUrl === 'string' && wpAdminUrl.trim()) {
        window.location.href = wpAdminUrl;
        return;
      }
    }
    if (onOpenAdmin) {
      onOpenAdmin();
    } else {
      openCmsTab('overview');
    }
  };

  const navigateWithBranch = (branch: BranchId, hash: string) => {
    setActiveBranch(branch);
    window.location.hash = hash;
  };

  const isAbadan = activeBranch === 'abadan';
  const orderedBranches: Array<{ id: BranchId; data: typeof branches.khorramshahr }> = isAbadan
    ? [
        { id: 'abadan', data: branches.abadan },
        { id: 'khorramshahr', data: branches.khorramshahr },
      ]
    : [
        { id: 'khorramshahr', data: branches.khorramshahr },
        { id: 'abadan', data: branches.abadan },
      ];

  const showWordPressAdminLink = isWordPressConnected() || isAdminLoggedIn;

  return (
    <footer className="bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] pt-12 sm:pt-14 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-24 border-t border-[#ECEBE8] dark:border-white/10 transition-colors select-none">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top About & License Strip */}
        <div className="mb-10 pb-8 border-b border-[#ECEBE8] dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-right">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1">
              <span>{footerCMS.slogan}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#141414] dark:text-[#f5f0ea]">
                <MapPin className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" />
                <span>شعبه فعال: {currentBranchInfo.name}</span>
              </span>
            </div>
            <p className="text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
              {footerCMS.aboutText}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 shrink-0">
            <div className="text-[13px] font-black text-[#141414] dark:text-white">
              {footerCMS.licenseBadgeTitle}
            </div>
            <div className="text-[11.5px] text-[#525250] dark:text-[#B8B0A6] mt-0.5">
              {footerCMS.licenseBadgeSubtitle}
            </div>
          </div>
        </div>

        {/* Editorial 4-Column Directory Grid (Collapsible Accordions on Mobile < sm) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 sm:gap-8 pb-8 sm:pb-12 border-b border-[#ECEBE8] dark:border-white/10 text-right divide-y divide-[#ECEBE8] dark:divide-white/10 sm:divide-y-0">
          {/* Col 1 */}
          <div className="py-3 sm:py-0">
            <button
              type="button"
              onClick={() => toggleSection('access')}
              aria-expanded={openSection === 'access'}
              className="sm:hidden w-full flex items-center justify-between py-2 text-[14px] font-extrabold text-[#141414] dark:text-white cursor-pointer"
            >
              <span>دسترسی و بخش‌ها</span>
              <ChevronDown
                className={`w-4 h-4 text-[#BF1C2C] transition-transform duration-200 ${
                  openSection === 'access' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <h4 className="hidden sm:block text-[13px] font-extrabold text-[#141414] dark:text-white mb-3">
              دسترسی و بخش‌ها
            </h4>
            <ul
              className={`${
                openSection === 'access' ? 'block' : 'hidden'
              } sm:block text-[14px] font-medium leading-[2.3] text-[#525250] dark:text-[#B8B0A6] pt-1 sm:pt-0`}
            >
              <li>
                <a href="#courses" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  سازها و دوره‌ها ({currentBranchInfo.city})
                </a>
              </li>
              <li>
                <a href="#teachers" className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors">
                  اساتید ({currentBranchInfo.city})
                </a>
              </li>
              <li>
                <a href="#gateway" className="inline-flex items-center gap-1.5 font-bold text-[#BF1C2C] dark:text-[#E04858] hover:underline underline-offset-4 transition-colors">
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>پرداخت آنلاین شهریه</span>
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

          {/* Col 2 — Branch-aware direct navigation */}
          <div className="py-3 sm:py-0">
            <button
              type="button"
              onClick={() => toggleSection('branches')}
              aria-expanded={openSection === 'branches'}
              className="sm:hidden w-full flex items-center justify-between py-2 text-[14px] font-extrabold text-[#141414] dark:text-white cursor-pointer"
            >
              <span>آموزش به تفکیک شعبه</span>
              <ChevronDown
                className={`w-4 h-4 text-[#BF1C2C] transition-transform duration-200 ${
                  openSection === 'branches' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <h4 className="hidden sm:block text-[13px] font-extrabold text-[#141414] dark:text-white mb-3">
              آموزش به تفکیک شعبه
            </h4>
            <ul
              className={`${
                openSection === 'branches' ? 'block' : 'hidden'
              } sm:block text-[14px] font-medium leading-[2.3] text-[#525250] dark:text-[#B8B0A6] pt-1 sm:pt-0`}
            >
              <li>
                <button
                  type="button"
                  onClick={() => navigateWithBranch('abadan', '#courses')}
                  className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors cursor-pointer"
                >
                  دوره‌های شعبه آبادان
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateWithBranch('khorramshahr', '#courses')}
                  className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors cursor-pointer"
                >
                  دوره‌های شعبه خرمشهر
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateWithBranch('abadan', '#teachers')}
                  className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors cursor-pointer"
                >
                  اساتید شعبه آبادان
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateWithBranch('khorramshahr', '#teachers')}
                  className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors cursor-pointer"
                >
                  اساتید شعبه خرمشهر
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="py-3 sm:py-0">
            <button
              type="button"
              onClick={() => toggleSection('about')}
              aria-expanded={openSection === 'about'}
              className="sm:hidden w-full flex items-center justify-between py-2 text-[14px] font-extrabold text-[#141414] dark:text-white cursor-pointer"
            >
              <span>درباره آموزشگاه چنگ</span>
              <ChevronDown
                className={`w-4 h-4 text-[#BF1C2C] transition-transform duration-200 ${
                  openSection === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <h4 className="hidden sm:block text-[13px] font-extrabold text-[#141414] dark:text-white mb-3">
              درباره آموزشگاه چنگ
            </h4>
            <ul
              className={`${
                openSection === 'about' ? 'block' : 'hidden'
              } sm:block text-[14px] font-medium leading-[2.3] text-[#525250] dark:text-[#B8B0A6] pt-1 sm:pt-0`}
            >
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

          {/* Col 4 — Active branch placed first & highlighted */}
          <div className="py-3 sm:py-0">
            <button
              type="button"
              onClick={() => toggleSection('contact')}
              aria-expanded={openSection === 'contact'}
              className="sm:hidden w-full flex items-center justify-between py-2 text-[14px] font-extrabold text-[#141414] dark:text-white cursor-pointer"
            >
              <span>ارتباط و آدرس شعب</span>
              <ChevronDown
                className={`w-4 h-4 text-[#BF1C2C] transition-transform duration-200 ${
                  openSection === 'contact' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <h4 className="hidden sm:block text-[13px] font-extrabold text-[#141414] dark:text-white mb-3">
              ارتباط و آدرس شعب
            </h4>
            <div
              className={`${
                openSection === 'contact' ? 'block' : 'hidden'
              } sm:block text-[14px] font-medium leading-[2.0] text-[#525250] dark:text-[#B8B0A6] pt-2 sm:pt-0`}
            >
              <p className="mb-2">
                <a
                  href={`tel:${phone}`}
                  dir="ltr"
                  className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] font-black text-[16px] text-[#141414] dark:text-white transition-colors inline-block font-mono tabular-nums"
                >
                  {phoneDisplay}
                </a>
              </p>
              <div className="space-y-1.5 text-[13px]">
                {orderedBranches.map(({ id, data }) => {
                  const isCurrent = id === activeBranch;
                  return (
                    <p
                      key={id}
                      className={
                        isCurrent
                          ? 'text-[#141414] dark:text-[#f5f0ea] font-semibold pr-2 border-r-2 border-[#BF1C2C]'
                          : ''
                      }
                    >
                      <strong className={isCurrent ? 'text-[#BF1C2C] dark:text-[#E04858]' : 'text-[#141414] dark:text-white'}>
                        {data.name}:
                      </strong>{' '}
                      {data.address}
                    </p>
                  );
                })}
              </div>
              <p className="text-[12px] text-[#525250] dark:text-[#B8B0A6] mt-2.5">
                {workingHours}
              </p>

              {/* Official Social Links (Active branch Instagram first) */}
              <div className="mt-3.5 pt-3 border-t border-[#ECEBE8] dark:border-white/10 space-y-1.5">
                {orderedBranches.map(({ id, data }) => {
                  const igUrl =
                    id === 'abadan'
                      ? socialLinks.instagramAbadan
                      : socialLinks.instagramKhorramshahr;
                  if (!igUrl) return null;
                  const isCurrent = id === activeBranch;
                  return (
                    <a
                      key={`ig-${id}`}
                      href={igUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between text-[12px] hover:text-[#BF1C2C] dark:hover:text-[#E04858] font-bold group ${
                        isCurrent
                          ? 'text-[#BF1C2C] dark:text-[#E04858]'
                          : 'text-[#141414] dark:text-[#f5f0ea]'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <Instagram className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" />
                        <span>اینستاگرام {data.city}</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  );
                })}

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
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#525250] dark:text-[#B8B0A6]">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-12 flex items-center justify-center shrink-0">
              <ChangLogo className="w-full h-full" variant="currentColor" />
            </span>
            <p>{footerCMS.copyrightText}</p>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span>{config.siteName}</span>
            <span aria-hidden="true">·</span>
            <span>
              {footerCMS.locationSummary ||
                `${branches.khorramshahr.city} و ${branches.abadan.city}، ${branches.khorramshahr.province}`}
            </span>
            {onOpenDrive && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onOpenDrive}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-white/10 border border-[#E5E3DD] dark:border-white/15 text-[#141414] dark:text-[#F5F0EA] hover:border-[#BF1C2C] hover:text-[#BF1C2C] dark:hover:text-[#E5C787] text-[11.5px] font-bold transition-colors cursor-pointer"
                  title="مدیریت فایل‌ها و پشتیبان‌ها در Google Drive"
                >
                  <HardDrive className="w-3.5 h-3.5" />
                  <span>بایگانی Google Drive</span>
                </button>
              </>
            )}
            {showWordPressAdminLink && (
              <>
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
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
