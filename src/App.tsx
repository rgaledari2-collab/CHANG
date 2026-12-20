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
import type { LightboxData } from './components/Lightbox';
import type { PaymentReceipt, PaymentFlowMode } from './components/PaymentModal';
import { Course } from './types';

const Story = lazy(() =>
  import('./components/Story').then((m) => ({ default: m.Story }))
);
const Stats = lazy(() =>
  import('./components/Stats').then((m) => ({ default: m.Stats }))
);
const Teachers = lazy(() =>
  import('./components/Teachers').then((m) => ({ default: m.Teachers }))
);
const Manifesto = lazy(() =>
  import('./components/Manifesto').then((m) => ({ default: m.Manifesto }))
);
const Events = lazy(() =>
  import('./components/Events').then((m) => ({ default: m.Events }))
);
const ContactForm = lazy(() =>
  import('./components/ContactForm').then((m) => ({ default: m.ContactForm }))
);
const Lightbox = lazy(() =>
  import('./components/Lightbox').then((m) => ({ default: m.Lightbox }))
);
const PaymentModal = lazy(() =>
  import('./components/PaymentModal').then((m) => ({ default: m.PaymentModal }))
);
const AdminDashboardModal = lazy(() =>
  import('./components/AdminDashboardModal').then((m) => ({ default: m.AdminDashboardModal }))
);
const PaymentGatewayHall = lazy(() =>
  import('./components/PaymentGatewayHall').then((m) => ({ default: m.PaymentGatewayHall }))
);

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
    subtitle: string;
    kicker: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  courses: {
    title: 'سازها و دوره‌های آموزشی (شعبه خرمشهر و آبادان)',
    subtitle: 'دپارتمان‌های تخصصی سازهای ایرانی، جهانی، ارف کودکان و آواز به تفکیک شعبه خرمشهر و آبادان',
    kicker: 'بخش ۰۱ از ۰۶ · دپارتمان‌های آموزشی',
    icon: Music,
  },
  teachers: {
    title: 'اساتید و کادر علمی (شعبه خرمشهر و آبادان)',
    subtitle: 'آشنایی با اساتید برجسته هر دو شعبه، روزهای حضور، سوابق کنسرواتواری و منشور آموزشی چنگ',
    kicker: 'بخش ۰۲ از ۰۷ · کادر علمی و هنری',
    icon: GraduationCap,
  },
  gateway: {
    title: 'درگاه پرداخت شهریه و رزرو تعیین سطح',
    subtitle: 'پرداخت آنلاین و مستقیم شهریه ترم و بیعانه تعیین سطح به تفکیک شعبه آبادان و شعبه خرمشهر',
    kicker: 'بخش ۰۳ از ۰۷ · درگاه پرداخت رسمی',
    icon: CreditCard,
  },
  story: {
    title: 'پیشینه و رسالت فرهنگی چنگ',
    subtitle: 'روایت اصالت و پداگوژی موسیقی در خرمشهر و آبادان از سال ۱۳۸۵ تا امروز',
    kicker: 'بخش ۰۴ از ۰۷ · میراث و تاریخچه',
    icon: History,
  },
  stats: {
    title: 'شاخص‌ها و کارنامه رسمی آموزشگاه',
    subtitle: 'گزارش آماری هنرجویان، فارغ‌التحصیلان و اجراهای صحنه‌ای در دو شعبه خرمشهر و آبادان',
    kicker: 'بخش ۰۵ از ۰۷ · کارنامه عملکردی',
    icon: BarChart3,
  },
  events: {
    title: 'کنسرت‌ها، رسیتال‌ها و صحنه اجرا',
    subtitle: 'آرشیو تصویری اجراهای زنده هنرجویی، ارکسترها و تقویم رویدادهای آموزشگاه',
    kicker: 'بخش ۰۶ از ۰۷ · استیج زنده',
    icon: Sparkles,
  },
  contact: {
    title: 'مشاوره، تعیین سطح حضوری و ثبت‌نام',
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
  const activeViewRef = useRef<ConservatoryViewId>(activeView);
  const navPulseTimeoutRef = useRef<number | null>(null);
  const [selectedCourseForConsultation, setSelectedCourseForConsultation] = useState<string>('');
  const [payingCourse, setPayingCourse] = useState<Course | null>(null);
  const [paymentFlowMode, setPaymentFlowMode] = useState<PaymentFlowMode>('tuition');
  const [lightboxData, setLightboxData] = useState<LightboxData | null>(null);

  useEffect(() => {
    activeViewRef.current = activeView;
  }, [activeView]);

  useEffect(() => {
    return () => {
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
    setIsNavigating(true);
    if (navPulseTimeoutRef.current !== null) {
      window.clearTimeout(navPulseTimeoutRef.current);
    }
    navPulseTimeoutRef.current = window.setTimeout(() => {
      setIsNavigating(false);
    }, 520);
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
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [computeDirection, triggerNavPulse]);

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
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
  }, [handleNavigate, openCmsTab, computeDirection, triggerNavPulse]);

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

      {/* Top Subtle Stage Transition Progress Sweep */}
      <AnimatePresence>
        {isNavigating && (
          <motion.div
            key="nav-sweep"
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              scaleX: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.25, ease: 'easeOut' },
            }}
            style={{ transformOrigin: 'right center' }}
            className="fixed top-0 left-0 right-0 h-[2.5px] z-[80] pointer-events-none bg-gradient-to-l from-[#BF1C2C] via-[#C29B53] to-[#BF1C2C]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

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
                  y: dir === 0 ? 12 : -10,
                  scale: 0.992,
                  filter: 'blur(4px)',
                }),
                animate: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: 'blur(0px)',
                  transition: {
                    duration: 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
                exit: {
                  opacity: 0,
                  y: -14,
                  scale: 0.99,
                  filter: 'blur(3px)',
                  transition: {
                    duration: 0.22,
                    ease: [0.4, 0, 1, 1],
                  },
                },
              }}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full will-change-[transform,opacity,filter]"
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
                  // RTL-aware directional glide: forward moves from left (-x) toward center
                  x: dir > 0 ? -28 : dir < 0 ? 28 : 0,
                  y: 12,
                  scale: 0.994,
                  filter: 'blur(4px)',
                }),
                animate: {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                  filter: 'blur(0px)',
                  transition: {
                    duration: 0.46,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
                exit: (dir: number) => ({
                  opacity: 0,
                  x: dir > 0 ? 22 : dir < 0 ? -22 : 0,
                  y: -8,
                  scale: 0.992,
                  filter: 'blur(3px)',
                  transition: {
                    duration: 0.22,
                    ease: [0.4, 0, 1, 1],
                  },
                }),
              }}
              initial="initial"
              animate="animate"
              exit="exit"
              className="stage-3d-portal w-full will-change-[transform,opacity,filter]"
            >
              {/* Frameless Editorial Sub-Hall Header Strip */}
              <div className="relative border-b border-[#ECEBE8] dark:border-white/10 bg-[#FCFCFB] dark:bg-[#0B0909]">
                {/* Animated Hall Progress Line */}
                <div className="absolute bottom-[-1px] right-0 left-0 h-[2px] bg-transparent overflow-hidden pointer-events-none" aria-hidden="true">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: (currentSubIndex + 1) / SUB_HALL_ORDER.length }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
                    style={{ transformOrigin: 'right center' }}
                    className="h-full w-full bg-gradient-to-l from-[#BF1C2C] via-[#C29B53] to-[#BF1C2C]/40"
                  />
                </div>

                <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="text-right"
                  >
                    <div className="text-[12px] font-medium text-[#BF1C2C] dark:text-[#E04858] mb-1.5">
                      {HALL_METADATA[activeView].kicker}
                    </div>
                    <h1 className="font-black text-2xl sm:text-3xl lg:text-[34px] text-[#141414] dark:text-[#f5f0ea] leading-tight">
                      {HALL_METADATA[activeView].title}
                    </h1>
                    <p className="text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] mt-1.5 max-w-2xl">
                      {HALL_METADATA[activeView].subtitle}
                    </p>
                  </motion.div>

                  {/* Clean Navigation Controls */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-wrap items-center gap-2 shrink-0"
                  >
                    <button
                      type="button"
                      onClick={() => handleNavigate('home')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-all active:scale-97 cursor-pointer whitespace-nowrap"
                    >
                      <Home className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858]" />
                      <span>بازگشت به صفحه اصلی</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleNavigate(prevHall)}
                        className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-all active:scale-97 cursor-pointer whitespace-nowrap"
                        title={`بخش قبلی: ${HALL_METADATA[prevHall].title}`}
                      >
                        <ChevronRight className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858]" />
                        <span className="hidden sm:inline">بخش قبلی</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleNavigate(nextHall)}
                        className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-all active:scale-97 cursor-pointer whitespace-nowrap"
                        title={`بخش بعدی: ${HALL_METADATA[nextHall].title}`}
                      >
                        <span className="hidden sm:inline">بخش بعدی</span>
                        <ChevronLeft className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858]" />
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Unboxed Full-Width Sub-Hall Content */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.44, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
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

                  {activeView === 'story' && <Story />}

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
                <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => handleNavigate('home')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[13px] font-bold transition-all active:scale-97 cursor-pointer whitespace-nowrap"
                  >
                    <Home className="w-4 h-4" />
                    <span>بازگشت به صفحه اصلی</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleNavigate(prevHall)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#141110] text-[#141414] dark:text-[#f5f0ea] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[12px] font-bold transition-all active:scale-97 cursor-pointer whitespace-nowrap"
                    >
                      <ChevronRight className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858]" />
                      <span>{HALL_METADATA[prevHall].title}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavigate(nextHall)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#141110] text-[#141414] dark:text-[#f5f0ea] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[12px] font-bold transition-all active:scale-97 cursor-pointer whitespace-nowrap"
                    >
                      <span>{HALL_METADATA[nextHall].title}</span>
                      <ChevronLeft className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858]" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onOpenAdmin={() => openCmsTab('overview')} />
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
