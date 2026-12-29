import React, { useState, useEffect, useCallback, useRef, Suspense, lazy } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import {
  Home,
  ChevronRight,
  ChevronLeft,
  Music,
  GraduationCap,
  History,
  BarChart3,
  Sparkles,
  PhoneCall,
  CreditCard,
} from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import {
  SiteConfigProvider,
  useSiteConfig,
  useSiteConfigActions,
} from './config/SiteConfigContext';
import { Header, type ConservatoryViewId } from './components/Header';
import { Hero } from './components/Hero';
import { Courses } from './components/Courses';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { QuickActionBar } from './components/QuickActionBar';
import { MusicalScrollProgress } from './components/MusicalScrollProgress';
import { StageCurtainTransition } from './components/StageCurtainTransition';
import type { LightboxData } from './components/Lightbox';
import type { PaymentReceipt, PaymentFlowMode } from './components/PaymentModal';
import { Course } from './types';

import {
  loadStory,
  loadStats,
  loadTeachers,
  loadManifesto,
  loadEvents,
  loadContactForm,
  loadPaymentGatewayHall,
  preloadHall,
  prefetchPrimaryHallsOnIdle,
} from './utils/hallPreloaders';

const Story = lazy(loadStory);
const Stats = lazy(loadStats);
const Teachers = lazy(loadTeachers);
const Manifesto = lazy(loadManifesto);
const Events = lazy(loadEvents);
const ContactForm = lazy(loadContactForm);
const Lightbox = lazy(() =>
  import('./components/Lightbox').then((m) => ({ default: m.Lightbox }))
);
const PaymentModal = lazy(() =>
  import('./components/PaymentModal').then((m) => ({ default: m.PaymentModal }))
);
const AdminDashboardModal = lazy(() =>
  import('./components/AdminDashboardModal').then((m) => ({ default: m.AdminDashboardModal }))
);
const GoogleDriveModal = lazy(() =>
  import('./components/GoogleDrivePanel').then((m) => ({ default: m.GoogleDriveModal }))
);
const PaymentGatewayHall = lazy(loadPaymentGatewayHall);

function SectionFallback() {
  return (
    <div
      className="w-full py-28 flex flex-col items-center justify-center gap-3 bg-[#FCFCFB] dark:bg-[#0B0909]"
      aria-hidden="true"
    >
      <div className="w-8 h-8 rounded-full border-2 border-[#ECEBE8] dark:border-white/15 border-t-[#BF1C2C] animate-spin" />
      <span className="text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6]">
        در حال بارگذاری بخش...
      </span>
    </div>
  );
}

const HALL_METADATA: Record<
  Exclude<ConservatoryViewId, 'home'>,
  {
    title: string;
    shortTitle: string;
    subtitle: string;
    kicker: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  courses: {
    title: 'سازها و دوره‌های آموزشی (شعبه خرمشهر و آبادان)',
    shortTitle: 'سازها و دوره‌های آموزشی',
    subtitle: 'دپارتمان‌های تخصصی سازهای ایرانی، جهانی، ارف کودکان و آواز به تفکیک شعبه خرمشهر و آبادان',
    kicker: 'بخش ۰۱ از ۰۷ · دپارتمان‌های آموزشی',
    icon: Music,
  },
  teachers: {
    title: 'اساتید و کادر علمی (شعبه خرمشهر و آبادان)',
    shortTitle: 'اساتید و کادر علمی',
    subtitle: 'آشنایی با اساتید برجسته هر دو شعبه، روزهای حضور، سوابق کنسرواتواری و منشور آموزشی چنگ',
    kicker: 'بخش ۰۲ از ۰۷ · کادر علمی و هنری',
    icon: GraduationCap,
  },
  gateway: {
    title: 'پرداخت آنلاین شهریه و رزرو تعیین سطح',
    shortTitle: 'پرداخت آنلاین شهریه',
    subtitle: 'پرداخت آنلاین و مستقیم شهریه ترم و بیعانه تعیین سطح به تفکیک شعبه آبادان و شعبه خرمشهر',
    kicker: 'بخش ۰۳ از ۰۷ · پرداخت آنلاین رسمی',
    icon: CreditCard,
  },
  story: {
    title: 'پیشینه و رسالت فرهنگی چنگ',
    shortTitle: 'پیشینه و رسالت چنگ',
    subtitle: 'روایت اصالت و پداگوژی موسیقی در خرمشهر و آبادان از سال ۱۳۸۵ تا امروز',
    kicker: 'بخش ۰۴ از ۰۷ · میراث و تاریخچه',
    icon: History,
  },
  stats: {
    title: 'شاخص‌ها و کارنامه رسمی آموزشگاه',
    shortTitle: 'شاخص‌ها و آمار رسمی',
    subtitle: 'گزارش آماری هنرجویان، فارغ‌التحصیلان و اجراهای صحنه‌ای در دو شعبه خرمشهر و آبادان',
    kicker: 'بخش ۰۵ از ۰۷ · کارنامه عملکردی',
    icon: BarChart3,
  },
  events: {
    title: 'کنسرت‌ها، رسیتال‌ها و صحنه اجرا',
    shortTitle: 'کنسرت‌ها و صحنه اجرا',
    subtitle: 'آرشیو تصویری اجراهای زنده هنرجویی، ارکسترها و تقویم رویدادهای آموزشگاه',
    kicker: 'بخش ۰۶ از ۰۷ · استیج زنده',
    icon: Sparkles,
  },
  contact: {
    title: 'مشاوره، تعیین سطح حضوری و ثبت‌نام',
    shortTitle: 'مشاوره و تعیین سطح',
    subtitle: 'رزرو نوبت تعیین سطح در دو شعبه خرمشهر و آبادان و پرداخت آنلاین شهریه',
    kicker: 'بخش ۰۷ از ۰۷ · پذیرش و ارتباط',
    icon: PhoneCall,
  },
};

const SUB_HALL_ORDER: Array<Exclude<ConservatoryViewId, 'home'>> = [
  'courses',
  'teachers',
  'gateway',
  'story',
  'stats',
  'events',
  'contact',
];

const GALLERY_EASE = [0.22, 1, 0.36, 1] as const;
const GALLERY_EXIT_EASE = [0.4, 0, 0.2, 1] as const;

function mapHashToView(hash: string): ConservatoryViewId | null {
  const clean = hash.replace(/^#/, '').trim().toLowerCase();
  if (!clean || clean === 'top' || clean === 'home') return 'home';
  if (clean === 'courses' || clean === 'instruments-preview') return 'courses';
  if (clean === 'teachers') return 'teachers';
  if (clean === 'gateway' || clean === 'payment' || clean === 'pay') return 'gateway';
  if (clean === 'story' || clean === 'about') return 'story';
  if (clean === 'stats') return 'stats';
  if (clean === 'events') return 'events';
  if (clean === 'contact') return 'contact';
  return null;
}

function MainApp() {
  const config = useSiteConfig();
  const {
    isCmsModalOpen,
    cmsActiveTab,
    openCmsTab,
    closeCmsModal,
  } = useSiteConfigActions();

  const [activeView, setActiveView] = useState<ConservatoryViewId>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return mapHashToView(window.location.hash) || 'home';
    }
    return 'home';
  });
  const [navDirection, setNavDirection] = useState<number>(0);
  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const [curtainKey, setCurtainKey] = useState<number>(0);
  const activeViewRef = useRef<ConservatoryViewId>(activeView);
  const navPulseTimeoutRef = useRef<number | null>(null);
  const [selectedCourseForConsultation, setSelectedCourseForConsultation] = useState<string>('');
  const [payingCourse, setPayingCourse] = useState<Course | null>(null);
  const [paymentFlowMode, setPaymentFlowMode] = useState<PaymentFlowMode>('tuition');
  const [lightboxData, setLightboxData] = useState<LightboxData | null>(null);
  const [isDriveModalOpen, setIsDriveModalOpen] = useState<boolean>(false);

  useEffect(() => {
    activeViewRef.current = activeView;
  }, [activeView]);

  useEffect(() => {
    const cancelPrefetch = prefetchPrimaryHallsOnIdle();
    return () => {
      cancelPrefetch();
      if (navPulseTimeoutRef.current !== null) {
        window.clearTimeout(navPulseTimeoutRef.current);
      }
    };
  }, []);

  const computeDirection = useCallback((from: ConservatoryViewId, to: ConservatoryViewId): number => {
    if (from === to) return 0;
    if (to === 'home') return -1;
    if (from === 'home') return 1;
    const fromIdx = SUB_HALL_ORDER.indexOf(from);
    const toIdx = SUB_HALL_ORDER.indexOf(to);
    if (fromIdx === -1 || toIdx === -1) return 1;
    return toIdx > fromIdx ? 1 : -1;
  }, []);

  const triggerNavPulse = useCallback(() => {
    setCurtainKey((prev) => prev + 1);
    setIsNavigating(true);
    if (navPulseTimeoutRef.current !== null) {
      window.clearTimeout(navPulseTimeoutRef.current);
    }
    navPulseTimeoutRef.current = window.setTimeout(() => {
      setIsNavigating(false);
    }, 640);
  }, []);

  const scrollToTopClean = useCallback(() => {
    if (typeof window === 'undefined') return;
    const isFarDown = window.scrollY > 520;
    window.scrollTo({ top: 0, behavior: isFarDown ? 'auto' : 'smooth' });
  }, []);

  const handleNavigate = useCallback((view: ConservatoryViewId) => {
    const prev = activeViewRef.current;
    if (view !== prev) {
      setNavDirection(computeDirection(prev, view));
      triggerNavPulse();
      setActiveView(view);
    }
    if (typeof window !== 'undefined') {
      const newHash = view === 'home' ? '#home' : `#${view}`;
      if (window.location.hash !== newHash) {
        window.history.pushState(null, '', newHash);
      }
      scrollToTopClean();
    }
  }, [computeDirection, triggerNavPulse, scrollToTopClean]);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        openCmsTab('overview');
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        return;
      }
      const mapped = mapHashToView(window.location.hash);
      if (mapped && mapped !== activeViewRef.current) {
        setNavDirection(computeDirection(activeViewRef.current, mapped));
        triggerNavPulse();
        setActiveView(mapped);
        scrollToTopClean();
      }
    };

    const handleGlobalAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#main-content') return;
      if (href === '#admin') {
        e.preventDefault();
        openCmsTab('overview');
        return;
      }
      const mapped = mapHashToView(href);
      if (mapped) {
        e.preventDefault();
        handleNavigate(mapped);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    document.addEventListener('click', handleGlobalAnchorClick);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      document.removeEventListener('click', handleGlobalAnchorClick);
    };
  }, [handleNavigate, openCmsTab, computeDirection, triggerNavPulse, scrollToTopClean]);

  const handleSelectCourseForConsultation = useCallback(
    (courseTitle: string) => {
      setSelectedCourseForConsultation(courseTitle);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  const handleOpenPayment = (course: Course, mode: PaymentFlowMode = 'tuition') => {
    setPaymentFlowMode(mode);
    setPayingCourse(course);
  };

  const handlePaymentSuccess = (receipt: PaymentReceipt) => {
    try {
      const existing = JSON.parse(
        localStorage.getItem('chang_payment_receipts') ||
          localStorage.getItem('chang_payment_records') ||
          '[]'
      );
      const updated = [receipt, ...existing];
      localStorage.setItem('chang_payment_receipts', JSON.stringify(updated));
      localStorage.setItem('chang_payment_records', JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const currentSubIndex =
    activeView === 'home' ? -1 : SUB_HALL_ORDER.indexOf(activeView);
  const prevHall =
    currentSubIndex > 0
      ? SUB_HALL_ORDER[currentSubIndex - 1]
      : SUB_HALL_ORDER[SUB_HALL_ORDER.length - 1];
  const nextHall =
    currentSubIndex >= 0 && currentSubIndex < SUB_HALL_ORDER.length - 1
      ? SUB_HALL_ORDER[currentSubIndex + 1]
      : SUB_HALL_ORDER[0];

  const hallScoreEntries: Array<{
    id: ConservatoryViewId;
    num: string;
    label: string;
  }> = [
    { id: 'home', num: '۰۰', label: 'تالار اصلی' },
    { id: 'courses', num: '۰۱', label: 'سازها و دوره‌ها' },
    { id: 'teachers', num: '۰۲', label: 'اساتید و کادر علمی' },
    { id: 'gateway', num: '۰۳', label: 'پرداخت شهریه' },
    { id: 'story', num: '۰۴', label: 'پیشینه چنگ' },
    { id: 'stats', num: '۰۵', label: 'شاخص‌ها و آمار' },
    { id: 'events', num: '۰۶', label: 'کنسرت‌ها و صحنه' },
    { id: 'contact', num: '۰۷', label: 'تماس و تعیین سطح' },
  ];

  return (
    <div
      dir="rtl"
      className="min-h-screen w-full max-w-[100vw] overflow-x-hidden flex flex-col bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] selection:bg-[#BF1C2C] selection:text-white transition-colors"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-[100] focus:px-5 focus:py-3 focus:rounded-xl focus:bg-[#BF1C2C] focus:text-white focus:font-bold focus:shadow-lg"
      >
        پرش به محتوای اصلی
      </a>

      <Header activeView={activeView} onNavigate={handleNavigate} />

      {/* 1. Musical Staff Scroll Progress Rail & Desktop Hall Score Indicator */}
      <MusicalScrollProgress
        activeView={activeView}
        onNavigate={handleNavigate}
        hallEntries={hallScoreEntries}
      />

      {/* 3. Cinematic Silk Stage Curtain Transition between halls */}
      <StageCurtainTransition
        isActive={isNavigating}
        transitionKey={String(curtainKey)}
        direction={navDirection}
      />

      <main
        id="main-content"
        className="flex-1 overflow-x-clip w-full max-w-full relative"
      >
        <AnimatePresence mode="wait" initial={false} custom={navDirection}>
          {activeView === 'home' ? (
            <motion.div
              key="stage-home"
              custom={navDirection}
              variants={{
                initial: (dir: number) => ({
                  opacity: 0,
                  y: dir === 0 ? 14 : -10,
                  scale: 0.996,
                }),
                animate: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.56,
                    ease: GALLERY_EASE,
                  },
                },
                exit: {
                  opacity: 0,
                  y: -10,
                  scale: 0.996,
                  transition: {
                    duration: 0.24,
                    ease: GALLERY_EXIT_EASE,
                  },
                },
              }}
              initial="initial"
              animate="animate"
              exit="exit"
              className="stage-3d-home w-full"
            >
              <Hero onNavigate={handleNavigate} />
            </motion.div>
          ) : (
            <motion.div
              key={`stage-${activeView}`}
              custom={navDirection}
              variants={{
                initial: (dir: number) => ({
                  opacity: 0,
                  // RTL-aware calm exhibition folio glide (zero blur for crisp typography)
                  x: dir > 0 ? -24 : dir < 0 ? 24 : 0,
                  y: 10,
                }),
                animate: {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  transition: {
                    duration: 0.52,
                    ease: GALLERY_EASE,
                  },
                },
                exit: (dir: number) => ({
                  opacity: 0,
                  x: dir > 0 ? 18 : dir < 0 ? -18 : 0,
                  y: -6,
                  transition: {
                    duration: 0.22,
                    ease: GALLERY_EXIT_EASE,
                  },
                }),
              }}
              initial="initial"
              animate="animate"
              exit="exit"
              className="stage-3d-portal w-full"
            >
              {/* Frameless Editorial Sub-Hall Header Strip */}
              <div className="relative border-b border-[#ECEBE8] dark:border-white/10 bg-[#FCFCFB] dark:bg-[#0B0909]">
                {/* Animated Hall Progress Line */}
                <div className="absolute bottom-[-1px] right-0 left-0 h-[2px] bg-transparent overflow-hidden pointer-events-none" aria-hidden="true">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: (currentSubIndex + 1) / SUB_HALL_ORDER.length }}
                    transition={{ duration: 0.78, ease: GALLERY_EASE, delay: 0.08 }}
                    style={{ transformOrigin: 'right center' }}
                    className="h-full w-full bg-gradient-to-l from-[#BF1C2C] via-[#C29B53] to-[#BF1C2C]/35"
                  />
                </div>

                <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
                  <div className="text-right">
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.42, delay: 0.04, ease: GALLERY_EASE }}
                      className="text-[12px] font-medium text-[#BF1C2C] dark:text-[#E04858] mb-1.5 tabular-nums"
                    >
                      {HALL_METADATA[activeView].kicker}
                    </motion.div>
                    <motion.h1
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.09, ease: GALLERY_EASE }}
                      className="font-black text-2xl sm:text-3xl lg:text-[34px] text-[#141414] dark:text-[#f5f0ea] leading-tight"
                    >
                      {HALL_METADATA[activeView].title}
                    </motion.h1>
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.48, delay: 0.15, ease: GALLERY_EASE }}
                      className="text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] mt-1.5 max-w-2xl"
                    >
                      {HALL_METADATA[activeView].subtitle}
                    </motion.p>
                  </div>

                  {/* Clean Navigation Controls */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.16, ease: GALLERY_EASE }}
                    className="flex flex-wrap items-center gap-2 shrink-0"
                  >
                    <button
                      type="button"
                      onClick={() => handleNavigate('home')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-colors active:scale-97 cursor-pointer whitespace-nowrap"
                    >
                      <Home className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858]" />
                      <span>بازگشت به صفحه اصلی</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onMouseEnter={() => preloadHall(prevHall)}
                        onFocus={() => preloadHall(prevHall)}
                        onClick={() => handleNavigate(prevHall)}
                        className="group inline-flex items-center gap-1 px-3 py-2.5 rounded-xl text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-colors active:scale-97 cursor-pointer whitespace-nowrap"
                        title={`بخش قبلی: ${HALL_METADATA[prevHall].shortTitle}`}
                      >
                        <ChevronRight className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858] transition-transform duration-300 group-hover:translate-x-0.5" />
                        <span className="hidden sm:inline">بخش قبلی</span>
                      </button>

                      <button
                        type="button"
                        onMouseEnter={() => preloadHall(nextHall)}
                        onFocus={() => preloadHall(nextHall)}
                        onClick={() => handleNavigate(nextHall)}
                        className="group inline-flex items-center gap-1 px-3 py-2.5 rounded-xl text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-colors active:scale-97 cursor-pointer whitespace-nowrap"
                        title={`بخش بعدی: ${HALL_METADATA[nextHall].shortTitle}`}
                      >
                        <span className="hidden sm:inline">بخش بعدی</span>
                        <ChevronLeft className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858] transition-transform duration-300 group-hover:-translate-x-0.5" />
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Unboxed Full-Width Sub-Hall Content */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.54, delay: 0.1, ease: GALLERY_EASE }}
                className="w-full"
              >
                {activeView === 'courses' && (
                  <Courses
                    courses={config.courses}
                    onSelectCourse={handleSelectCourseForConsultation}
                    onPayTuition={(course) => handleOpenPayment(course, 'tuition')}
                  />
                )}

                <Suspense fallback={<SectionFallback />}>
                  {activeView === 'teachers' && (
                    <>
                      <Teachers onOpenLightbox={setLightboxData} />
                      <Manifesto />
                    </>
                  )}

                  {activeView === 'gateway' && (
                    <PaymentGatewayHall
                      onOpenPayment={(course, mode) => handleOpenPayment(course, mode)}
                    />
                  )}

                  {activeView === 'story' && <Story onOpenLightbox={setLightboxData} />}

                  {activeView === 'stats' && <Stats />}

                  {activeView === 'events' && (
                    <Events onOpenLightbox={setLightboxData} />
                  )}

                  {activeView === 'contact' && (
                    <ContactForm
                      selectedCourse={selectedCourseForConsultation}
                      onOpenPayment={(course, mode) => handleOpenPayment(course, mode)}
                    />
                  )}
                </Suspense>
              </motion.div>

              {/* Clean Bottom Editorial Chapter Switcher */}
              <div className="border-t border-[#ECEBE8] dark:border-white/10 bg-[#FCFCFB] dark:bg-[#0B0909]">
                <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => handleNavigate('home')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[13px] font-bold transition-colors active:scale-97 cursor-pointer whitespace-nowrap self-start md:self-auto"
                  >
                    <Home className="w-4 h-4" />
                    <span>بازگشت به صفحه اصلی</span>
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full md:w-auto">
                    <button
                      type="button"
                      onMouseEnter={() => preloadHall(prevHall)}
                      onFocus={() => preloadHall(prevHall)}
                      onClick={() => handleNavigate(prevHall)}
                      className="group flex items-center justify-start gap-3 px-4 py-3 bg-white dark:bg-[#141110] text-right border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-colors active:scale-[0.99] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858] shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                      <div className="min-w-0">
                        <span className="block text-[10.5px] font-bold text-[#9A7A3A] dark:text-[#E5C787]">
                          بخش قبلی
                        </span>
                        <span className="block text-[13px] font-extrabold text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors leading-snug whitespace-normal">
                          {HALL_METADATA[prevHall].shortTitle}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onMouseEnter={() => preloadHall(nextHall)}
                      onFocus={() => preloadHall(nextHall)}
                      onClick={() => handleNavigate(nextHall)}
                      className="group flex items-center justify-between gap-3 px-4 py-3 bg-white dark:bg-[#141110] text-right border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-colors active:scale-[0.99] cursor-pointer"
                    >
                      <div className="min-w-0">
                        <span className="block text-[10.5px] font-bold text-[#9A7A3A] dark:text-[#E5C787]">
                          بخش بعدی
                        </span>
                        <span className="block text-[13px] font-extrabold text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors leading-snug whitespace-normal">
                          {HALL_METADATA[nextHall].shortTitle}
                        </span>
                      </div>
                      <ChevronLeft className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858] shrink-0 transition-transform duration-300 group-hover:-translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer
        onOpenAdmin={() => openCmsTab('overview')}
        onOpenDrive={() => setIsDriveModalOpen(true)}
      />
      <BackToTop />
      <QuickActionBar
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenConsultation={() => handleNavigate('contact')}
      />

      <Suspense fallback={null}>
        {Boolean(payingCourse) && (
          <PaymentModal
            isOpen={Boolean(payingCourse)}
            course={payingCourse}
            mode={paymentFlowMode}
            onClose={() => setPayingCourse(null)}
            onSuccess={handlePaymentSuccess}
          />
        )}

        {Boolean(lightboxData) && (
          <Lightbox
            data={lightboxData}
            onClose={() => setLightboxData(null)}
          />
        )}

        {isCmsModalOpen && (
          <AdminDashboardModal
            isOpen={isCmsModalOpen}
            initialTab={cmsActiveTab}
            onClose={closeCmsModal}
          />
        )}

        {isDriveModalOpen && (
          <GoogleDriveModal
            isOpen={isDriveModalOpen}
            onClose={() => setIsDriveModalOpen(false)}
          />
        )}
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <SiteConfigProvider>
          <MainApp />
        </SiteConfigProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
