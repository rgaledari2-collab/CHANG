import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Phone,
  Sparkles,
  X,
  ExternalLink,
  Instagram,
  MessageCircle,
  MapPin,
  Home,
  Music,
  GraduationCap,
  PhoneCall,
} from 'lucide-react';
import { useSiteConfig, useBranchData } from '../config/SiteConfigContext';
import type { ConservatoryViewId } from './Header';
import { acquireBodyScrollLock } from '../utils/bodyScrollLock';

interface QuickActionBarProps {
  activeView?: ConservatoryViewId;
  onNavigate?: (view: ConservatoryViewId) => void;
  onOpenConsultation?: () => void;
}

export const QuickActionBar: React.FC<QuickActionBarProps> = ({
  activeView = 'home',
  onNavigate,
  onOpenConsultation,
}) => {
  const config = useSiteConfig();
  const { activeBranch, currentBranchInfo } = useBranchData();
  const [showMessengerModal, setShowMessengerModal] = useState(false);
  const [isDesktopExpanded, setIsDesktopExpanded] = useState(false);

  const phoneNumber = config.phone;
  const branchText = currentBranchInfo.name;
  const whatsappUrl = config.socialLinks.whatsapp
    ? `${config.socialLinks.whatsapp}?text=${encodeURIComponent(
        `درود، درخواست مشاوره، دریافت لوکیشن و رزرو تعیین سطح در آموزشگاه موسیقی چنگ (${branchText}) را دارم.`
      )}`
    : `https://wa.me/98${config.phone.replace(/^0/, '')}`;
  const eitaaUrl = config.socialLinks.eitaa;
  const igKhorramshahrUrl = config.socialLinks.instagramKhorramshahr;
  const igAbadanUrl = config.socialLinks.instagramAbadan;
  const isAbadan = activeBranch === 'abadan';

  useEffect(() => {
    if (!showMessengerModal) return;
    const releaseScroll = acquireBodyScrollLock();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowMessengerModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      releaseScroll();
    };
  }, [showMessengerModal]);

  const handleBookingClick = () => {
    setShowMessengerModal(false);
    if (onOpenConsultation) {
      onOpenConsultation();
    } else {
      window.location.hash = '#contact';
    }
  };

  const handleNavClick = (view: ConservatoryViewId) => {
    setShowMessengerModal(false);
    if (onNavigate) {
      onNavigate(view);
    } else {
      window.location.hash = view === 'home' ? '#home' : `#${view}`;
    }
  };

  const mobileNavItems: Array<{
    id: 'home' | 'courses' | 'teachers';
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'home', label: 'خانه', icon: Home },
    { id: 'courses', label: 'دوره‌ها', icon: Music },
    { id: 'teachers', label: 'اساتید', icon: GraduationCap },
  ];

  const isContactActive = activeView === 'contact' || showMessengerModal;

  return (
    <>
      {/* Mobile Docked Glassmorphic Bottom Navigation Bar (Thumb Zone) */}
      <nav
        aria-label="ناوبری سریع موبایل"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 select-none bg-[#FCFCFB]/92 dark:bg-[#0B0909]/92 backdrop-blur-lg border-t border-[#ECEBE8] dark:border-white/10 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_28px_-14px_rgba(20,20,20,0.16)]"
      >
        <div className="grid grid-cols-4 h-[62px] px-1.5 max-w-lg mx-auto">
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id && !showMessengerModal;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 rounded-xl transition-transform active:scale-95 cursor-pointer ${
                  isActive
                    ? 'text-[#BF1C2C] dark:text-[#E04858]'
                    : 'text-[#525250] dark:text-[#B8B0A6]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-bottom-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute top-1.5 inset-x-3 h-[2px] rounded-full bg-[#BF1C2C] dark:bg-[#E04858]"
                  />
                )}
                <Icon className="w-5 h-5" />
                <span className="text-[11.5px] font-bold leading-none">
                  {item.label}
                </span>
              </button>
            );
          })}

          {/* Primary Action Slot: Call / Social / Booking Bottom Sheet */}
          <button
            type="button"
            onClick={() => setShowMessengerModal(true)}
            aria-expanded={showMessengerModal}
            aria-label="تماس، شبکه‌های اجتماعی و رزرو تعیین سطح"
            className="flex items-center justify-center px-1 cursor-pointer active:scale-95 transition-transform"
          >
            <span
              className={`w-full h-11 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors shadow-[0_6px_16px_-6px_rgba(191,28,44,0.55)] ${
                isContactActive
                  ? 'bg-[#141414] dark:bg-[#f5f0ea] text-white dark:text-[#141414]'
                  : 'bg-[#BF1C2C] text-white'
              }`}
            >
              <PhoneCall className="w-4 h-4" />
              <span className="text-[11px] font-extrabold leading-none">
                رزرو و تماس
              </span>
            </span>
          </button>
        </div>
      </nav>

      {/* Desktop Compact Collapsible Floating Dock (Bottom-Right — zero overlap over cards & footer) */}
      <div className="hidden md:flex fixed bottom-5 right-5 z-40 flex-col items-end gap-2 pointer-events-none select-none">
        <AnimatePresence>
          {isDesktopExpanded && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 rounded-2xl p-2 shadow-xl flex flex-col gap-1.5 min-w-[196px]"
            >
              <button
                type="button"
                onClick={() => {
                  setIsDesktopExpanded(false);
                  handleBookingClick();
                }}
                aria-label="رزرو برای تعیین سطح حضوری"
                className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[12.5px] font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>تعیین سطح حضوری</span>
              </button>

              <a
                href={`tel:${phoneNumber}`}
                onClick={() => setIsDesktopExpanded(false)}
                aria-label={`تماس با دفتر آموزشگاه: ${config.phoneDisplay}`}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] border border-[#ECEBE8] dark:border-white/10 text-[12px] font-bold transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" />
                  <span>تماس مستقیم</span>
                </span>
                <span dir="ltr" className="font-mono text-[11px] tabular-nums text-[#525250] dark:text-[#B8B0A6]">
                  {config.phoneDisplay}
                </span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setIsDesktopExpanded(false);
                  setShowMessengerModal(true);
                }}
                aria-label="پیج‌های اینستاگرام شعب، واتساپ و ایتا"
                className="w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] border border-[#ECEBE8] dark:border-white/10 text-[12px] font-bold transition-colors cursor-pointer"
              >
                <Instagram className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" />
                <span>اینستاگرام، واتساپ و ایتا</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setIsDesktopExpanded((prev) => !prev)}
          aria-expanded={isDesktopExpanded}
          aria-label={isDesktopExpanded ? 'بستن دسترسی سریع' : 'باز کردن دسترسی سریع و تعیین سطح'}
          title="دسترسی سریع: تماس، شبکه‌ها و تعیین سطح"
          className={`pointer-events-auto h-11 rounded-full shadow-lg border flex items-center justify-center gap-2 px-3.5 transition-all duration-200 cursor-pointer active:scale-95 ${
            isDesktopExpanded
              ? 'bg-[#141414] dark:bg-[#f5f0ea] text-white dark:text-[#141414] border-transparent'
              : 'bg-[#BF1C2C] hover:bg-[#9E1523] text-white border-[#BF1C2C]/20'
          }`}
        >
          {isDesktopExpanded ? (
            <>
              <X className="w-4 h-4 shrink-0" />
              <span className="text-[12px] font-bold whitespace-nowrap">بستن</span>
            </>
          ) : (
            <>
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span className="text-[12px] font-bold whitespace-nowrap">تماس و رزرو</span>
            </>
          )}
        </button>
      </div>

      {/* Social, Call & Booking Bottom Sheet (Mobile) / Modal (Desktop) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showMessengerModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                dir="rtl"
                role="dialog"
                aria-modal="true"
                aria-labelledby="messenger-modal-title"
                className="fixed inset-0 z-[65] flex items-end sm:items-center justify-center sm:p-4 bg-black/70 select-none"
                onClick={() => setShowMessengerModal(false)}
              >
            <motion.div
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-md bg-[#FCFCFB] dark:bg-[#141110] rounded-t-3xl sm:rounded-2xl px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 mobile-bottom-sheet-shadow sm:shadow-2xl border-t sm:border border-[#ECEBE8] dark:border-white/15 text-right max-h-[90dvh] overflow-y-auto overscroll-contain"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile Grab Handle */}
              <div className="sm:hidden flex justify-center mb-3" aria-hidden="true">
                <span className="w-10 h-1 rounded-full bg-[#ECEBE8] dark:bg-white/20" />
              </div>

              <div className="flex items-center justify-between pb-3.5 border-b border-[#ECEBE8] dark:border-white/10 mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858] flex items-center justify-center shrink-0">
                    <PhoneCall className="w-4 h-4" />
                  </span>
                  <div>
                    <h3
                      id="messenger-modal-title"
                      className="font-display text-[16px] font-extrabold text-[#141414] dark:text-white"
                    >
                      ارتباط سریع و رزرو تعیین سطح
                    </h3>
                    <p className="text-[12px] text-[#525250] dark:text-[#B8B0A6]">
                      شعبه فعال: {currentBranchInfo.name}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMessengerModal(false)}
                  aria-label="بستن پنجره"
                  className="w-9 h-9 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[#141414] dark:text-white hover:border-[#BF1C2C] flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Primary Quick Actions Row (Call + Consultation) */}
              <div className="grid grid-cols-2 gap-2.5 mb-3.5">
                <button
                  type="button"
                  onClick={handleBookingClick}
                  className="min-h-[48px] px-3 py-2.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[13px] font-bold flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>رزرو تعیین سطح</span>
                </button>

                <a
                  href={`tel:${phoneNumber}`}
                  onClick={() => setShowMessengerModal(false)}
                  className="min-h-[48px] px-3 py-2.5 rounded-xl bg-[#141414] dark:bg-white text-white dark:text-[#141414] text-[13px] font-bold flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>تماس تلفنی</span>
                </a>
              </div>

              <div className="space-y-2.5">
                {(isAbadan
                  ? [
                      { id: 'abadan', url: igAbadanUrl, branch: config.branches.abadan },
                      { id: 'khorramshahr', url: igKhorramshahrUrl, branch: config.branches.khorramshahr },
                    ]
                  : [
                      { id: 'khorramshahr', url: igKhorramshahrUrl, branch: config.branches.khorramshahr },
                      { id: 'abadan', url: igAbadanUrl, branch: config.branches.abadan },
                    ]
                ).map(({ id, url, branch }) => {
                  if (!url) return null;
                  const isCurrent = id === activeBranch;
                  return (
                    <a
                      key={id}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#0B0909] border text-[#141414] dark:text-white transition-all active:scale-[0.98] ${
                        isCurrent
                          ? 'border-[#BF1C2C] ring-1 ring-[#BF1C2C]/25'
                          : 'border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#BF1C2C]/10 text-[#BF1C2C] flex items-center justify-center shrink-0">
                          <Instagram className="w-4 h-4" />
                        </div>
                        <div className="text-right">
                          <span className="flex items-center gap-1.5 text-[13px] font-bold">
                            <span>اینستاگرام {branch.name}</span>
                            {isCurrent && (
                              <span className="text-[10.5px] font-bold px-1.5 py-0.5 rounded bg-[#BF1C2C]/10 text-[#BF1C2C]">
                                شعبه فعال
                              </span>
                            )}
                          </span>
                          <span className="block text-[11.5px] font-mono text-[#525250] dark:text-[#B8B0A6]">
                            @{branch.instagramId}
                          </span>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#525250] shrink-0" />
                    </a>
                  );
                })}

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] text-[#141414] dark:text-white transition-all active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#BF1C2C]/10 text-[#BF1C2C] flex items-center justify-center shrink-0">
                        <MessageCircle className="w-4 h-4" />
                      </div>
                      <div className="text-right">
                        <span className="block text-[13px] font-bold">ارتباط مستقیم در واتساپ</span>
                        <span className="block text-[11.5px] font-mono text-[#525250] dark:text-[#B8B0A6] tabular-nums text-right" dir="ltr">
                          {config.phoneDisplay}
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#525250] shrink-0" />
                  </a>
                )}

                {eitaaUrl && (
                  <a
                    href={eitaaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] text-[#141414] dark:text-white transition-all active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#C29B53]/15 text-[#C29B53] flex items-center justify-center shrink-0">
                        <MessageCircle className="w-4 h-4" />
                      </div>
                      <div className="text-right">
                        <span className="block text-[13px] font-bold">کانال رسمی در پیام‌رسان ایتا</span>
                        <span className="block text-[11.5px] font-mono text-[#525250] dark:text-[#B8B0A6]">
                          {config.socialLinks.eitaaId || '@Changabadan'}
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#525250] shrink-0" />
                  </a>
                )}
              </div>

              <div className="mt-4 pt-3.5 border-t border-[#ECEBE8] dark:border-white/10 text-[12px] text-[#525250] dark:text-[#B8B0A6] space-y-1.5 leading-snug">
                <div className="flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#BF1C2C] shrink-0 mt-0.5" />
                  <span>
                    {config.branches.khorramshahr.name}: {config.branches.khorramshahr.address}
                  </span>
                </div>
                <div className="flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#BF1C2C] shrink-0 mt-0.5" />
                  <span>
                    {config.branches.abadan.name}: {config.branches.abadan.address}
                  </span>
                </div>
              </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
