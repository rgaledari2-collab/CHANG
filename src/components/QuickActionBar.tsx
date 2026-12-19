import React, { useState } from 'react';
import {
  Phone,
  Sparkles,
  X,
  ExternalLink,
  Instagram,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import { useSiteConfig, useBranchData } from '../config/SiteConfigContext';

interface QuickActionBarProps {
  onOpenConsultation?: () => void;
}

export const QuickActionBar: React.FC<QuickActionBarProps> = ({ onOpenConsultation }) => {
  const config = useSiteConfig();
  const { activeBranch, currentBranchInfo } = useBranchData();
  const [showMessengerModal, setShowMessengerModal] = useState(false);
  const [isFabMenuOpen, setIsFabMenuOpen] = useState(false);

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

  const handleBookingClick = () => {
    setIsFabMenuOpen(false);
    if (onOpenConsultation) {
      onOpenConsultation();
    } else {
      window.location.hash = '#contact';
    }
  };

  return (
    <>
      {/* Mobile Floating Action Button */}
      <div className="md:hidden fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-4 z-40 flex flex-col items-start select-none">
        {isFabMenuOpen && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs z-30 transition-opacity"
            onClick={() => setIsFabMenuOpen(false)}
          />
        )}

        {isFabMenuOpen && (
          <div className="relative z-40 mb-3 flex flex-col gap-2 items-start">
            <a
              href={`tel:${phoneNumber}`}
              onClick={() => setIsFabMenuOpen(false)}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#141110] text-[#141414] dark:text-[#f5f0ea] text-[12px] font-bold border border-[#E5DDD2] dark:border-white/15 shadow-lg"
            >
              <Phone className="w-4 h-4 text-[#BF1C2C]" />
              <span className="whitespace-nowrap">تماس تلفنی با آموزشگاه</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setIsFabMenuOpen(false);
                setShowMessengerModal(true);
              }}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#141110] text-[#141414] dark:text-[#f5f0ea] text-[12px] font-bold border border-[#E5DDD2] dark:border-white/15 shadow-lg cursor-pointer"
            >
              <Instagram className="w-4 h-4 text-[#BF1C2C]" />
              <span className="whitespace-nowrap">اینستاگرام، واتساپ و ایتا</span>
            </button>

            <button
              type="button"
              onClick={handleBookingClick}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#BF1C2C] text-white text-[12px] font-bold shadow-lg cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span className="whitespace-nowrap">رزرو نوبت تعیین سطح</span>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsFabMenuOpen(!isFabMenuOpen)}
          aria-expanded={isFabMenuOpen}
          aria-label="دکمه دسترسی سریع، تماس و رزرو تعیین سطح"
          className={`relative z-40 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg border transition-colors cursor-pointer ${
            isFabMenuOpen
              ? 'bg-[#141414] text-white border-white/20'
              : 'bg-[#BF1C2C] text-white border-[#BF1C2C]'
          }`}
        >
          {isFabMenuOpen ? <X className="w-5 h-5" /> : <Phone className="w-5 h-5" />}
        </button>
      </div>

      {/* Desktop Floating Bar (Bottom-Right) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3 pointer-events-auto select-none">
        <div className="bg-white/95 dark:bg-[#141110]/95 backdrop-blur-md border border-[#E5DDD2] dark:border-white/15 rounded-2xl p-1.5 shadow-lg flex items-center gap-1.5">
          <a
            href={`tel:${phoneNumber}`}
            aria-label={`تماس با دفتر آموزشگاه: ${config.phoneDisplay}`}
            title="تماس مستقیم با دفتر آموزشگاه"
            className="w-9 h-9 rounded-xl bg-[#FBF9F6] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] border border-[#E5DDD2] dark:border-white/10 flex items-center justify-center transition-colors"
          >
            <Phone className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858]" />
          </a>

          <button
            type="button"
            onClick={() => setShowMessengerModal(true)}
            aria-label="پیج‌های اینستاگرام شعب، واتساپ و ایتا"
            title="ارتباط در فضای مجازی و شبکه‌های اجتماعی"
            className="w-9 h-9 rounded-xl bg-[#FBF9F6] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] border border-[#E5DDD2] dark:border-white/10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Instagram className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858]" />
          </button>

          <button
            type="button"
            onClick={handleBookingClick}
            aria-label="رزرو برای تعیین سطح حضوری"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[12px] font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>تعیین سطح حضوری</span>
          </button>
        </div>
      </div>

      {/* Social & Messenger Selection Modal */}
      {showMessengerModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="messenger-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/65 backdrop-blur-xs select-none"
          onClick={() => setShowMessengerModal(false)}
        >
          <div
            className="w-full max-w-md bg-[#FBF9F6] dark:bg-[#141110] rounded-2xl p-5 sm:p-6 shadow-2xl border border-[#E5DDD2] dark:border-white/15 text-right max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3.5 border-b border-[#E5DDD2] dark:border-white/10 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858] flex items-center justify-center">
                  <Instagram className="w-5 h-5" />
                </span>
                <div>
                  <h3
                    id="messenger-modal-title"
                    className="text-[15px] font-extrabold text-[#141414] dark:text-white"
                  >
                    پیج‌های رسمی و ارتباط مجازی
                  </h3>
                  <p className="text-[11px] text-[#5C534B] dark:text-[#B8B0A6]">
                    اینستاگرام شعب خرمشهر و آبادان، واتساپ و ایتا
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowMessengerModal(false)}
                aria-label="بستن پنجره"
                className="w-8 h-8 rounded-xl bg-white dark:bg-[#0B0909] border border-[#E5DDD2] dark:border-white/15 text-[#141414] dark:text-white hover:border-[#BF1C2C] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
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
                    className={`flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#0B0909] border text-[#141414] dark:text-white transition-colors ${
                      isCurrent
                        ? 'border-[#BF1C2C] ring-1 ring-[#BF1C2C]/25'
                        : 'border-[#E5DDD2] dark:border-white/10 hover:border-[#BF1C2C]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#BF1C2C]/10 text-[#BF1C2C] flex items-center justify-center">
                        <Instagram className="w-4 h-4" />
                      </div>
                      <div className="text-right">
                        <span className="flex items-center gap-1.5 text-[13px] font-bold">
                          <span>اینستاگرام {branch.name}</span>
                          {isCurrent && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#BF1C2C]/10 text-[#BF1C2C]">
                              شعبه فعال
                            </span>
                          )}
                        </span>
                        <span className="block text-[11px] font-mono text-[#5C534B] dark:text-[#B8B0A6]">
                          @{branch.instagramId}
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#5C534B]" />
                  </a>
                );
              })}

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#0B0909] border border-[#E5DDD2] dark:border-white/10 hover:border-[#BF1C2C] text-[#141414] dark:text-white transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#BF1C2C]/10 text-[#BF1C2C] flex items-center justify-center">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div className="text-right">
                      <span className="block text-[13px] font-bold">ارتباط مستقیم در واتساپ</span>
                      <span className="block text-[11px] font-mono text-[#5C534B] dark:text-[#B8B0A6] dir-ltr tabular-nums">
                        {config.phoneDisplay}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#5C534B]" />
                </a>
              )}

              {eitaaUrl && (
                <a
                  href={eitaaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#0B0909] border border-[#E5DDD2] dark:border-white/10 hover:border-[#BF1C2C] text-[#141414] dark:text-white transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#C29B53]/15 text-[#C29B53] flex items-center justify-center">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div className="text-right">
                      <span className="block text-[13px] font-bold">کانال رسمی در پیام‌رسان ایتا</span>
                      <span className="block text-[11px] font-mono text-[#5C534B] dark:text-[#B8B0A6]">
                        {config.socialLinks.eitaaId || '@Changabadan'}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#5C534B]" />
                </a>
              )}
            </div>

            <div className="mt-4 pt-3.5 border-t border-[#E5DDD2] dark:border-white/10 text-[11px] text-[#5C534B] dark:text-[#B8B0A6] space-y-1.5">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#BF1C2C] shrink-0" />
                <span>
                  {config.branches.khorramshahr.name}: {config.branches.khorramshahr.address}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#BF1C2C] shrink-0" />
                <span>
                  {config.branches.abadan.name}: {config.branches.abadan.address}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
