import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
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
  CheckCircle2,
} from 'lucide-react';
import { ChangLogo } from './ChangLogo';
import { acquireBodyScrollLock } from '../utils/bodyScrollLock';
import { ThemeToggle } from './ThemeToggle';
import { useSiteConfig, useBranchData } from '../config/SiteConfigContext';
import { preloadHall } from '../utils/hallPreloaders';
import type { BranchId } from '../types';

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

const DRAWER_ITEM_MOTION = {
  hidden: { opacity: 0, x: 16 },
  visible: (idx: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.24,
      delay: 0.04 + idx * 0.03,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export const Header: React.FC<HeaderProps> = ({ activeView, onNavigate }) => {
  const config = useSiteConfig();
  const {
    activeBranch,
    setActiveBranch,
    khorramshahrCourses,
    abadanCourses,
    khorramshahrTeachers,
    abadanTeachers,
  } = useBranchData();
  const { phone, phoneDisplay, workingHours, branches, socialLinks } = config;

  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const openMenu = useCallback(() => {
    setIsOpen(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const releaseScroll = acquireBodyScrollLock();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      releaseScroll();
    };
  }, [isOpen, closeMenu]);

  const navLinks: Array<{
    id: ConservatoryViewId;
    name: string;
    shortName: string;
    compactName: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    tag: string;
  }> = [
    {
      id: 'courses',
      name: 'سازها و دوره‌ها',
      shortName: 'سازها و دوره‌ها',
      compactName: 'دوره‌ها',
      href: '#courses',
      icon: Music,
      tag: 'دپارتمان‌ها',
    },
    {
      id: 'teachers',
      name: 'اساتید و کادر آموزشی',
      shortName: 'اساتید',
      compactName: 'اساتید',
      href: '#teachers',
      icon: GraduationCap,
      tag: 'کادر علمی',
    },
    {
      id: 'gateway',
      name: 'پرداخت شهریه',
      shortName: 'پرداخت',
      compactName: 'پرداخت',
      href: '#gateway',
      icon: CreditCard,
      tag: 'پرداخت امن',
    },
    {
      id: 'story',
      name: 'پیشینه چنگ',
      shortName: 'پیشینه چنگ',
      compactName: 'پیشینه',
      href: '#story',
      icon: History,
      tag: 'از ۱۳۸۵',
    },
    {
      id: 'stats',
      name: 'شاخص‌ها و آمار',
      shortName: 'شاخص‌ها و آمار',
      compactName: 'آمار',
      href: '#stats',
      icon: BarChart3,
      tag: 'کارنامه',
    },
    {
      id: 'events',
      name: 'کنسرت‌ها و اجراها',
      shortName: 'کنسرت‌ها',
      compactName: 'کنسرت‌ها',
      href: '#events',
      icon: Sparkles,
      tag: 'استیج زنده',
    },
  ];

  const handleViewSelect = (e: React.MouseEvent, viewId: ConservatoryViewId) => {
    e.preventDefault();
    if (isOpen) {
      setIsOpen(false);
    }
    onNavigate(viewId);
  };

  const handleBranchQuickNav = (branchId: BranchId, viewId: ConservatoryViewId) => {
    setActiveBranch(branchId);
    setIsOpen(false);
    onNavigate(viewId);
  };

  const branchItems: Array<{
    id: BranchId;
    label: string;
    city: string;
    address: string;
    coursesCount: number;
    teachersCount: number;
  }> = [
    {
      id: 'khorramshahr',
      label: branches.khorramshahr.name || 'شعبه خرمشهر',
      city: branches.khorramshahr.city || 'خرمشهر',
      address: branches.khorramshahr.address,
      coursesCount: khorramshahrCourses.length,
      teachersCount: khorramshahrTeachers.length,
    },
    {
      id: 'abadan',
      label: branches.abadan.name || 'شعبه آبادان',
      city: branches.abadan.city || 'آبادان',
      address: branches.abadan.address,
      coursesCount: abadanCourses.length,
      teachersCount: abadanTeachers.length,
    },
  ];

  const currentBranchMeta =
    branchItems.find((b) => b.id === activeBranch) || branchItems[0];

  const orderedBranchIds: BranchId[] =
    activeBranch === 'abadan'
      ? ['abadan', 'khorramshahr']
      : ['khorramshahr', 'abadan'];

  return (
    <header className="sticky top-0 z-40 w-full select-none bg-[#FCFCFB]/94 dark:bg-[#0B0909]/94 backdrop-blur-md border-b border-[#ECEBE8] dark:border-white/10 transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto px-2.5 sm:px-5 lg:px-6 xl:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Mobile Menu Trigger + Full Brand Wordmark (Always «آموزشگاه موسیقی چنگ») */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 shrink">
          <button
            type="button"
            onClick={openMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-fullscreen-drawer"
            aria-label="باز کردن منو و انتخاب شعبه"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] active:scale-95 transition-all cursor-pointer shrink-0"
          >
            <Menu className="w-[18px] h-[18px]" />
          </button>

          <a
            href="#home"
            onClick={(e) => handleViewSelect(e, 'home')}
            className="flex items-center gap-1.5 sm:gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C] rounded-lg py-1 cursor-pointer min-w-0 shrink"
            aria-label="آموزشگاه موسیقی چنگ - بازگشت به صفحه نخست"
          >
            <div className="h-7 w-9 sm:h-9 sm:w-11 lg:w-12 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
              <ChangLogo className="w-full h-full" variant="currentColor" />
            </div>
            <span className="font-brand-title text-[13px] min-[390px]:text-[14px] sm:text-[16.5px] lg:text-[15px] xl:text-[18px] text-[#141414] dark:text-[#f5f0ea] whitespace-nowrap leading-none">
              آموزشگاه موسیقی چنگ
            </span>
          </a>
        </div>

        {/* Zone 2: Clean Editorial Navigation (Desktop lg+) */}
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
                : 'text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white'
            }`}
          >
            <span className="hidden xl:inline">تالار اصلی</span>
            <span className="xl:hidden">خانه</span>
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
                onMouseEnter={() => preloadHall(link.id)}
                onFocus={() => preloadHall(link.id)}
                onTouchStart={() => preloadHall(link.id)}
                onClick={(e) => handleViewSelect(e, link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[13px] xl:text-[14px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#BF1C2C] dark:text-[#E04858]'
                    : 'text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white'
                }`}
              >
                <span className="hidden xl:inline">{link.shortName}</span>
                <span className="xl:hidden">{link.compactName}</span>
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

        {/* Zone 3: Theme Switcher & CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <ThemeToggle variant="compact" className="hidden min-[420px]:inline-flex" />

          <button
            type="button"
            onMouseEnter={() => preloadHall('contact')}
            onFocus={() => preloadHall('contact')}
            onClick={(e) => handleViewSelect(e, 'contact')}
            aria-label="تعیین سطح و مشاوره"
            className={`inline-flex items-center justify-center px-2.5 sm:px-4 h-9 rounded-xl text-[11.5px] sm:text-[13px] font-bold transition-all duration-150 active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
              activeView === 'contact'
                ? 'bg-[#141414] dark:bg-[#f5f0ea] text-white dark:text-[#141414]'
                : 'bg-[#BF1C2C] hover:bg-[#9E1523] text-white'
            }`}
          >
            <span>تعیین سطح</span>
          </button>
        </div>
      </div>

      {/* SMOOTH SLIDE-OUT MOBILE DRAWER (Spring + Backdrop Tap + Swipe-to-Close) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <div
                className="fixed inset-0 h-dvh max-h-dvh z-[105] lg:hidden flex justify-start select-none"
                role="dialog"
                aria-modal="true"
                aria-label="منوی اصلی و دسترسی سریع شعب"
                id="mobile-fullscreen-drawer"
              >
                {/* Dimmed Interactive Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  onClick={closeMenu}
                  className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
                  aria-hidden="true"
                />

                {/* Smooth RTL Side Sheet Panel (supports dragging right to dismiss) */}
                <motion.aside
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 36,
                    mass: 0.9,
                  }}
                  drag="x"
                  dragDirectionLock
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={{ left: 0, right: 0.5 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x > 85 || info.velocity.x > 420) {
                      closeMenu();
                    }
                  }}
                  className="relative z-10 w-[min(92vw,390px)] h-full max-h-dvh min-h-0 flex flex-col bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] border-l border-[#ECEBE8] dark:border-white/10 shadow-2xl overflow-hidden will-change-transform"
                >
                  {/* Drawer Top Bar */}
                  <div className="h-14 px-3.5 sm:px-4 flex items-center justify-between border-b border-[#ECEBE8] dark:border-white/10 shrink-0 bg-white/80 dark:bg-[#141110]/80 backdrop-blur-sm">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="h-7 w-10 flex items-center justify-center shrink-0">
                        <ChangLogo className="w-full h-full" variant="currentColor" />
                      </div>
                      <span className="font-brand-title text-[15px] text-[#141414] dark:text-[#f5f0ea] whitespace-nowrap truncate">
                        آموزشگاه موسیقی چنگ
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={closeMenu}
                      aria-label="بستن منو"
                      className="w-9 h-9 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 flex items-center justify-center text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] active:scale-95 transition-all cursor-pointer shrink-0"
                    >
                      <X className="w-4.5 h-4.5" />
                    </button>
                  </div>

                  {/* Subtle Swipe Hint Handle Bar */}
                  <div
                    className="sm:hidden flex items-center justify-center gap-1.5 pt-1.5 text-[10.5px] font-medium text-[#786E65] dark:text-[#8E867E] shrink-0"
                    aria-hidden="true"
                  >
                    <span className="w-8 h-1 rounded-full bg-[#ECEBE8] dark:bg-white/15" />
                  </div>

                  {/* Scrollable Drawer Content */}
                  <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-3.5 sm:px-4 py-3 space-y-3 pb-[max(2rem,calc(env(safe-area-inset-bottom)+1.5rem))]">
                    {/* 1) Fast Branch Switcher + 1-Tap Direct Action Strip */}
                    <motion.div
                      custom={0}
                      variants={DRAWER_ITEM_MOTION}
                      initial="hidden"
                      animate="visible"
                      className="p-2.5 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 shadow-[0_6px_18px_-14px_rgba(20,20,20,0.12)]"
                    >
                      <div
                        className="grid grid-cols-2 gap-1.5"
                        role="tablist"
                        aria-label="انتخاب سریع شعبه"
                      >
                        {branchItems.map((b) => {
                          const isSelected = activeBranch === b.id;
                          return (
                            <button
                              key={b.id}
                              type="button"
                              role="tab"
                              aria-selected={isSelected}
                              onClick={() => setActiveBranch(b.id)}
                              className={`relative rounded-xl px-2.5 py-2 text-right transition-transform active:scale-[0.97] cursor-pointer overflow-hidden ${
                                isSelected
                                  ? 'text-white'
                                  : 'bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 text-[#141414] dark:text-[#f5f0ea]'
                              }`}
                            >
                              {isSelected && (
                                <motion.span
                                  layoutId="drawer-branch-pill"
                                  transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                                  className="absolute inset-0 bg-[#BF1C2C] rounded-xl shadow-[0_6px_16px_-6px_rgba(191,28,44,0.5)]"
                                />
                              )}
                              <div className="relative z-10 flex items-center justify-between gap-1">
                                <span className="flex items-center gap-1 text-[13px] font-black leading-tight">
                                  <MapPin
                                    className={`w-3.5 h-3.5 shrink-0 ${
                                      isSelected
                                        ? 'text-[#E5C787]'
                                        : 'text-[#BF1C2C] dark:text-[#E04858]'
                                    }`}
                                  />
                                  <span>{b.city}</span>
                                </span>
                                {isSelected && (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#E5C787] shrink-0" />
                                )}
                              </div>
                              <span
                                className={`relative z-10 block text-[11px] font-bold tabular-nums mt-0.5 ${
                                  isSelected
                                    ? 'text-white/90'
                                    : 'text-[#525250] dark:text-[#B8B0A6]'
                                }`}
                              >
                                {b.coursesCount.toLocaleString('fa-IR')} دوره ·{' '}
                                {b.teachersCount.toLocaleString('fa-IR')} استاد
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Smooth Cross-Fading Active Branch Address */}
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={activeBranch}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="text-[11.5px] text-[#525250] dark:text-[#B8B0A6] leading-snug mt-2 px-1 flex items-start gap-1.5"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858] shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-[#141414] dark:text-white">
                              {currentBranchMeta.label}:
                            </strong>{' '}
                            {currentBranchMeta.address}
                          </span>
                        </motion.p>
                      </AnimatePresence>

                      {/* 3-Column Instant Branch Shortcuts: Courses, Teachers, Payment Gateway */}
                      <div className="grid grid-cols-3 gap-1.5 mt-2 pt-2 border-t border-[#ECEBE8]/80 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => handleBranchQuickNav(activeBranch, 'courses')}
                          className="h-9 px-1.5 rounded-lg bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] text-[11.5px] font-bold text-[#141414] dark:text-[#f5f0ea] flex items-center justify-center gap-1 active:scale-[0.96] transition-all cursor-pointer"
                        >
                          <Music className="w-3.5 h-3.5 text-[#BF1C2C] shrink-0" />
                          <span className="truncate">دوره‌ها</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleBranchQuickNav(activeBranch, 'teachers')}
                          className="h-9 px-1.5 rounded-lg bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] text-[11.5px] font-bold text-[#141414] dark:text-[#f5f0ea] flex items-center justify-center gap-1 active:scale-[0.96] transition-all cursor-pointer"
                        >
                          <GraduationCap className="w-3.5 h-3.5 text-[#BF1C2C] shrink-0" />
                          <span className="truncate">اساتید</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleBranchQuickNav(activeBranch, 'gateway')}
                          className="h-9 px-1.5 rounded-lg bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] text-[11.5px] font-bold text-[#141414] dark:text-[#f5f0ea] flex items-center justify-center gap-1 active:scale-[0.96] transition-all cursor-pointer"
                        >
                          <CreditCard className="w-3.5 h-3.5 text-[#C29B53] shrink-0" />
                          <span className="truncate">شهریه</span>
                        </button>
                      </div>
                    </motion.div>

                    {/* 2) Compact Home Row + 2-Column Section Grid */}
                    <motion.nav
                      custom={1}
                      variants={DRAWER_ITEM_MOTION}
                      initial="hidden"
                      animate="visible"
                      className="space-y-2 text-right"
                      aria-label="فهرست بخش‌های آموزشگاه"
                    >
                      <button
                        type="button"
                        onClick={(e) => handleViewSelect(e, 'home')}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border transition-all active:scale-[0.98] cursor-pointer ${
                          activeView === 'home'
                            ? 'bg-[#BF1C2C] text-white border-[#BF1C2C]'
                            : 'bg-white dark:bg-[#141110] border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 text-[13.5px] font-extrabold">
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                              activeView === 'home'
                                ? 'bg-white/15 text-white'
                                : 'bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858]'
                            }`}
                          >
                            <Home className="w-4 h-4" />
                          </span>
                          <span>صفحه نخست (تالار اصلی)</span>
                        </span>
                        <ChevronLeft className="w-4 h-4 shrink-0" />
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        {navLinks.map((link) => {
                          const Icon = link.icon;
                          const isActive = activeView === link.id;
                          return (
                            <button
                              key={link.id}
                              type="button"
                              onMouseEnter={() => preloadHall(link.id)}
                              onFocus={() => preloadHall(link.id)}
                              onTouchStart={() => preloadHall(link.id)}
                              onClick={(e) => handleViewSelect(e, link.id)}
                              className={`flex items-center gap-2 p-2.5 rounded-xl border text-right transition-all active:scale-[0.97] cursor-pointer min-w-0 ${
                                isActive
                                  ? 'bg-[#BF1C2C] text-white border-[#BF1C2C]'
                                  : 'bg-white dark:bg-[#141110] border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]'
                              }`}
                            >
                              <span
                                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                  isActive
                                    ? 'bg-white/15 text-white'
                                    : 'bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858]'
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-[13px] font-extrabold truncate leading-tight">
                                  {link.compactName}
                                </span>
                                <span
                                  className={`block text-[10.5px] truncate mt-0.5 ${
                                    isActive
                                      ? 'text-white/85'
                                      : 'text-[#525250] dark:text-[#B8B0A6]'
                                  }`}
                                >
                                  {link.tag}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.nav>

                    {/* 3) Compact Dual Primary Action Strip */}
                    <motion.div
                      custom={2}
                      variants={DRAWER_ITEM_MOTION}
                      initial="hidden"
                      animate="visible"
                      className="grid grid-cols-2 gap-2"
                    >
                      <a
                        href={`tel:${phone}`}
                        className="flex items-center px-3 py-2.5 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] active:scale-[0.97] transition-all min-w-0"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Phone className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858] shrink-0" />
                          <div className="text-right min-w-0">
                            <span className="block text-[11px] text-[#525250] dark:text-[#B8B0A6] leading-tight">
                              تماس مستقیم
                            </span>
                            <span
                              dir="ltr"
                              className="block text-[12px] font-mono font-extrabold text-[#141414] dark:text-white tabular-nums truncate text-right"
                            >
                              {phoneDisplay}
                            </span>
                          </div>
                        </div>
                      </a>

                      <button
                        type="button"
                        onClick={(e) => handleViewSelect(e, 'contact')}
                        className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[13px] font-extrabold active:scale-[0.97] transition-all cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 shrink-0" />
                        <span>تعیین سطح</span>
                        <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    </motion.div>

                    {/* 4) Compact Social Row (Active Branch Instagram First) */}
                    <motion.div
                      custom={3}
                      variants={DRAWER_ITEM_MOTION}
                      initial="hidden"
                      animate="visible"
                      className="grid grid-cols-3 gap-1.5"
                    >
                      {orderedBranchIds.map((bKey) => {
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
                            className={`flex items-center justify-center gap-1 py-2 px-1.5 rounded-xl border text-[11.5px] font-bold transition-all active:scale-[0.97] min-w-0 ${
                              isActiveBranch
                                ? 'bg-[#BF1C2C]/8 dark:bg-[#BF1C2C]/15 border-[#BF1C2C]/60 text-[#BF1C2C] dark:text-[#E04858]'
                                : 'bg-white dark:bg-[#141110] border-[#ECEBE8] dark:border-white/10 text-[#141414] dark:text-white'
                            }`}
                          >
                            <Instagram className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">
                              {bKey === 'abadan' ? 'آبادان' : 'خرمشهر'}
                            </span>
                          </a>
                        );
                      })}

                      {socialLinks.eitaa && (
                        <a
                          href={socialLinks.eitaa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1 py-2 px-1.5 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 text-[#141414] dark:text-white text-[11.5px] font-bold active:scale-[0.97] transition-all min-w-0"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#C29B53] shrink-0" />
                          <span className="truncate">ایتا</span>
                          <ExternalLink className="w-3 h-3 text-[#525250] shrink-0" />
                        </a>
                      )}
                    </motion.div>

                    {/* 5) Theme Switcher & Working Hours */}
                    <motion.div
                      custom={4}
                      variants={DRAWER_ITEM_MOTION}
                      initial="hidden"
                      animate="visible"
                      className="space-y-2"
                    >
                      <ThemeToggle variant="drawer" />
                      <div className="flex items-center justify-center gap-1.5 text-[11.5px] text-[#525250] dark:text-[#B8B0A6] pt-0.5">
                        <Clock className="w-3.5 h-3.5 text-[#BF1C2C] shrink-0" />
                        <span>ساعات کاری: {workingHours}</span>
                      </div>
                    </motion.div>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  );
};
