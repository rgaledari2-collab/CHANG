import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import {
  Menu,
  X,
  Phone,
  GraduationCap,
  History,
  BarChart3,
  Sparkles,
  ArrowLeft,
  MapPin,
  Clock,
  Instagram,
  MessageCircle,
  ExternalLink,
  ChevronLeft,
  Music,
  Home,
  CreditCard,
} from 'lucide-react';
import { ChangLogo } from './ChangLogo';
import { ThemeToggle } from './ThemeToggle';
import { useSiteConfig, useBranchData } from '../config/SiteConfigContext';

export type ConservatoryViewId =
  | 'home'
  | 'courses'
  | 'teachers'
  | 'gateway'
  | 'story'
  | 'stats'
  | 'events'
  | 'contact';

interface HeaderProps {
  activeView: ConservatoryViewId;
  onNavigate: (view: ConservatoryViewId) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeView, onNavigate }) => {
  const config = useSiteConfig();
  const { activeBranch } = useBranchData();
  const { phone, phoneDisplay, workingHours, branches, socialLinks } = config;

  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const closeMenu = (callback?: () => void) => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      if (callback) callback();
    }, 240);
  };

  const openMenu = () => {
    setIsClosing(false);
    setIsOpen(true);
  };

  useEffect(() => {
    if (isOpen) {
      const prevOverflow = document.body.style.overflow;
      const prevTouchAction = document.body.style.touchAction;
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          closeMenu();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = prevOverflow;
        document.body.style.touchAction = prevTouchAction;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen]);

  const navLinks: Array<{
    id: ConservatoryViewId;
    name: string;
    shortName: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    description: string;
    tag: string;
  }> = [
    {
      id: 'courses',
      name: 'سازها و دوره‌ها',
      shortName: 'سازها و دوره‌ها',
      href: '#courses',
      icon: Music,
      description: 'پیانو، تار، گیتار، ویولن، ارف و آواز در دو شعبه',
      tag: 'دپارتمان‌ها',
    },
    {
      id: 'teachers',
      name: 'اساتید و کادر آموزشی',
      shortName: 'اساتید',
      href: '#teachers',
      icon: GraduationCap,
      description: 'آشنایی با اساتید کنسرواتواری و رزومه هنری',
      tag: 'کادر علمی',
    },
    {
      id: 'gateway',
      name: 'درگاه پرداخت آنلاین',
      shortName: 'درگاه',
      href: '#gateway',
      icon: CreditCard,
      description: 'پرداخت شهریه ترم و رزرو تعیین سطح دو شعبه',
      tag: 'پرداخت امن',
    },
    {
      id: 'story',
      name: 'پیشینه و رسالت آموزشگاه',
      shortName: 'پیشینه چنگ',
      href: '#story',
      icon: History,
      description: 'نوزده سال اصالت آموزش موسیقی در خرمشهر و آبادان',
      tag: 'از ۱۳۸۵',
    },
    {
      id: 'stats',
      name: 'شاخص‌ها و آمار رسمی',
      shortName: 'شاخص‌ها و آمار',
      href: '#stats',
      icon: BarChart3,
      description: 'کارنامه عملکردی و سوابق فارغ‌التحصیلان',
      tag: 'دست‌آوردها',
    },
    {
      id: 'events',
      name: 'کنسرت‌ها و صحنه اجرا',
      shortName: 'کنسرت‌ها',
      href: '#events',
      icon: Sparkles,
      description: 'رسیتال‌های صحنه‌ای و تجربه استیج زنده',
      tag: 'استیج هنرجویی',
    },
  ];

  const handleViewSelect = (e: React.MouseEvent, viewId: ConservatoryViewId) => {
    e.preventDefault();
    if (isOpen) {
      closeMenu(() => {
        onNavigate(viewId);
      });
    } else {
      onNavigate(viewId);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full select-none bg-[#FBF9F6]/92 dark:bg-[#0B0909]/92 backdrop-blur-md border-b border-[#E5DDD2] dark:border-white/10 transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[68px] flex items-center justify-between gap-2 sm:gap-4 xl:gap-6">
        
        {/* Zone 1: Brand Wordmark & Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink">
          <button
            type="button"
            onClick={openMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-fullscreen-drawer"
            aria-label="باز کردن منوی بخش‌ها"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white dark:bg-[#141110] border border-[#E5DDD2] dark:border-white/15 text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] active:scale-95 transition-colors cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>

          <a
            href="#home"
            onClick={(e) => handleViewSelect(e, 'home')}
            className="flex items-center gap-1.5 sm:gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C] rounded-lg py-1 cursor-pointer min-w-0 shrink"
            aria-label="آموزشگاه موسیقی چنگ - بازگشت به صفحه نخست"
          >
            <div className="h-8 sm:h-10 w-10 sm:w-12 lg:w-14 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
              <ChangLogo className="w-full h-full" variant="currentColor" />
            </div>
            <span className="font-brand-title text-[14px] sm:text-[17px] xl:text-[18px] text-[#141414] dark:text-[#f5f0ea] tracking-tight whitespace-nowrap truncate">
              <span className="hidden sm:inline">آموزشگاه موسیقی </span>
              <span className="sm:hidden">آموزشگاه </span>چنگ
            </span>
          </a>
        </div>

        {/* Zone 2: Clean Editorial Text Navigation Links (Desktop) */}
        <nav
          className="hidden lg:flex items-center gap-3.5 xl:gap-6 shrink-0"
          aria-label="منوی اصلی آموزشگاه"
        >
          <button
            type="button"
            onClick={(e) => handleViewSelect(e, 'home')}
            aria-current={activeView === 'home' ? 'page' : undefined}
            className={`relative py-2 text-[13px] xl:text-[14px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeView === 'home'
                ? 'text-[#BF1C2C] dark:text-[#E04858]'
                : 'text-[#5C534B] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white'
            }`}
          >
            <span>تالار اصلی</span>
            {activeView === 'home' && (
              <motion.span
                layoutId="header-active-indicator"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute bottom-0 right-0 left-0 h-[2px] bg-[#BF1C2C] dark:bg-[#E04858] rounded-full"
              />
            )}
          </button>

          {navLinks.map((link) => {
            const isActive = activeView === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={(e) => handleViewSelect(e, link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[13px] xl:text-[14px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#BF1C2C] dark:text-[#E04858]'
                    : 'text-[#5C534B] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white'
                }`}
              >
                <span>{link.shortName}</span>
                {isActive && (
                  <motion.span
                    layoutId="header-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-0 right-0 left-0 h-[2px] bg-[#BF1C2C] dark:bg-[#E04858] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme Switcher & Single Primary Action */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <ThemeToggle variant="compact" />

          <button
            type="button"
            onClick={(e) => handleViewSelect(e, 'contact')}
            aria-label="تعیین سطح و مشاوره"
            className={`inline-flex items-center justify-center px-2.5 sm:px-4 h-9 sm:h-auto sm:py-2 rounded-xl text-[12px] sm:text-[13px] font-bold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
              activeView === 'contact'
                ? 'bg-[#141414] dark:bg-[#f5f0ea] text-white dark:text-[#141414]'
                : 'bg-[#BF1C2C] hover:bg-[#9E1523] active:scale-98 text-white'
            }`}
          >
            <span>تعیین سطح</span>
          </button>
        </div>

      </div>

      {/* FULLSCREEN MOBILE DRAWER — HARMONIZED EDITORIAL PALETTE */}
      {isOpen && typeof document !== 'undefined' && createPortal(
        <div
          className={`fixed inset-0 z-[100] lg:hidden flex flex-col bg-[#FBF9F6] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] select-none overflow-hidden will-change-transform ${
            isClosing ? 'drawer-exit' : 'drawer-enter'
          }`}
          role="dialog"
          aria-modal="true"
          id="mobile-fullscreen-drawer"
        >
          {/* Drawer Top Bar */}
          <div className="h-16 px-4 sm:px-6 flex items-center justify-between border-b border-[#E5DDD2] dark:border-white/10 shrink-0 bg-[#FBF9F6] dark:bg-[#0B0909]">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-12 flex items-center justify-center shrink-0">
                <ChangLogo className="w-full h-full" variant="currentColor" />
              </div>
              <span className="font-brand-title text-[17px] text-[#141414] dark:text-[#f5f0ea] whitespace-nowrap">
                آموزشگاه موسیقی چنگ
              </span>
            </div>

            <button
              type="button"
              onClick={() => closeMenu()}
              aria-label="بستن منو"
              className="w-10 h-10 rounded-xl bg-white dark:bg-[#141110] border border-[#E5DDD2] dark:border-white/15 flex items-center justify-center text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-6 pb-[max(2rem,env(safe-area-inset-bottom))]">
            
            {/* Main Hall Card */}
            <button
              type="button"
              onClick={(e) => handleViewSelect(e, 'home')}
              className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-colors cursor-pointer ${
                activeView === 'home'
                  ? 'bg-[#BF1C2C] text-white border-[#BF1C2C]'
                  : 'bg-white dark:bg-[#141110] border-[#E5DDD2] dark:border-white/10 hover:border-[#BF1C2C]'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    activeView === 'home'
                      ? 'bg-white/15 text-white'
                      : 'bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858]'
                  }`}
                >
                  <Home className="w-5 h-5" />
                </div>
                <div className="text-right">
                  <span className="block text-[15px] font-extrabold">
                    تالار اصلی (صفحه نخست)
                  </span>
                  <span
                    className={`block text-[12px] mt-0.5 ${
                      activeView === 'home'
                        ? 'text-white/85'
                        : 'text-[#5C534B] dark:text-[#B8B0A6]'
                    }`}
                  >
                    نمای اصلی و ورودی بخش‌های آموزشگاه
                  </span>
                </div>
              </div>
              <ChevronLeft className="w-5 h-5 shrink-0" />
            </button>

            {/* Navigation Links */}
            <nav className="space-y-2 text-right" aria-label="فهرست بخش‌های آموزشگاه">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeView === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={(e) => handleViewSelect(e, link.id)}
                    className={`w-full group flex items-center justify-between p-4 rounded-2xl border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#BF1C2C] text-white border-[#BF1C2C]'
                        : 'bg-white dark:bg-[#141110] border-[#E5DDD2] dark:border-white/10 hover:border-[#BF1C2C]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? 'bg-white/15 text-white'
                            : 'bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="text-right min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[15px] font-extrabold truncate">
                            {link.name}
                          </span>
                          <span
                            className={`text-[11px] font-medium whitespace-nowrap ${
                              isActive
                                ? 'text-white/80'
                                : 'text-[#5C534B] dark:text-[#B8B0A6]'
                            }`}
                          >
                            · {link.tag}
                          </span>
                        </div>
                        <p
                          className={`text-[12px] truncate mt-0.5 ${
                            isActive
                              ? 'text-white/85'
                              : 'text-[#5C534B] dark:text-[#B8B0A6]'
                          }`}
                        >
                          {link.description}
                        </p>
                      </div>
                    </div>

                    <ChevronLeft className="w-4 h-4 shrink-0" />
                  </button>
                );
              })}
            </nav>

            {/* Quick Actions: Direct Call & Level Assessment */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={`tel:${phone}`}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-white dark:bg-[#141110] border border-[#E5DDD2] dark:border-white/10 hover:border-[#BF1C2C] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858] flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="text-right">
                    <span className="block text-[12px] text-[#5C534B] dark:text-[#B8B0A6]">تماس تلفنی مستقیم</span>
                    <span className="block text-[14px] font-mono font-extrabold text-[#141414] dark:text-white dir-ltr tabular-nums">{phoneDisplay}</span>
                  </div>
                </div>
                <ArrowLeft className="w-4 h-4 text-[#BF1C2C]" />
              </a>

              <button
                type="button"
                onClick={(e) => handleViewSelect(e, 'contact')}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/15 text-white flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="text-right">
                    <span className="block text-[14px] font-extrabold">رزرو برای تعیین سطح</span>
                    <span className="block text-[11px] text-white/85">مشاوره حضوری دو شعبه</span>
                  </div>
                </div>
                <ArrowLeft className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Social Channels */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#141110] border border-[#E5DDD2] dark:border-white/10 space-y-3">
              <span className="text-[12px] font-bold text-[#5C534B] dark:text-[#B8B0A6] block text-right">
                شبکه‌های رسمی و پیام‌رسان‌ها
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(activeBranch === 'abadan'
                  ? (['abadan', 'khorramshahr'] as const)
                  : (['khorramshahr', 'abadan'] as const)
                ).map((bKey) => {
                  const href =
                    bKey === 'abadan'
                      ? socialLinks.instagramAbadan
                      : socialLinks.instagramKhorramshahr;
                  if (!href) return null;
                  const isActiveBranch = activeBranch === bKey;
                  return (
                    <a
                      key={bKey}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between p-3 rounded-xl border text-[12px] font-bold transition-colors ${
                        isActiveBranch
                          ? 'bg-[#BF1C2C]/8 dark:bg-[#BF1C2C]/15 border-[#BF1C2C]/50 text-[#141414] dark:text-white'
                          : 'bg-[#FBF9F6] dark:bg-[#1A1615] border-[#E5DDD2] dark:border-white/10 text-[#141414] dark:text-white hover:border-[#BF1C2C]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Instagram className="w-4 h-4 text-[#BF1C2C]" />
                        <span>
                          {bKey === 'abadan' ? 'اینستاگرام آبادان' : 'اینستاگرام خرمشهر'}
                        </span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-[#5C534B]" />
                    </a>
                  );
                })}
              </div>

              {socialLinks.eitaa && (
                <a
                  href={socialLinks.eitaa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-[#FBF9F6] dark:bg-[#1A1615] border border-[#E5DDD2] dark:border-white/10 text-[#141414] dark:text-white text-[12px] font-bold hover:border-[#BF1C2C] transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-[#C29B53]" />
                    <span>کانال رسمی ایتا ({socialLinks.eitaaId || 'ایتا'})</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-[#5C534B]" />
                </a>
              )}
            </div>

            {/* Branch Addresses */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#141110] border border-[#E5DDD2] dark:border-white/10 text-[12px] text-[#5C534B] dark:text-[#B8B0A6] space-y-2 text-right">
              {(activeBranch === 'abadan'
                ? (['abadan', 'khorramshahr'] as const)
                : (['khorramshahr', 'abadan'] as const)
              ).map((bKey) => {
                const isActiveBranch = activeBranch === bKey;
                const branch = branches[bKey];
                return (
                  <div
                    key={bKey}
                    className={`flex items-start gap-2 rounded-xl ${
                      isActiveBranch ? 'p-2 -mx-2 bg-[#BF1C2C]/6 dark:bg-[#BF1C2C]/12' : ''
                    }`}
                  >
                    <MapPin className="w-4 h-4 text-[#BF1C2C] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#141414] dark:text-white">
                        {branch.name}
                        {isActiveBranch ? ' (شعبه فعال)' : ''}:{' '}
                      </strong>
                      <span>{branch.address}</span>
                    </div>
                  </div>
                );
              })}
              <div className="flex items-center gap-2 pt-2 border-t border-[#E5DDD2] dark:border-white/10 text-[11px]">
                <Clock className="w-3.5 h-3.5 text-[#BF1C2C] shrink-0" />
                <span>ساعات کاری: {workingHours}</span>
              </div>
            </div>

            <div className="pt-1 pb-6">
              <ThemeToggle variant="drawer" />
            </div>

          </div>
        </div>,
        document.body
      )}
    </header>
  );
};
