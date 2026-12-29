import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CreditCard,
  ShieldCheck,
  ArrowLeft,
  CalendarCheck,
  GraduationCap,
  CheckCircle2,
  Receipt,
  MapPin,
  Clock,
} from 'lucide-react';
import { Course } from '../types';
import { BranchSwitcher } from './BranchSwitcher';
import { useSiteConfig, useBranchData } from '../config/SiteConfigContext';
import type { PaymentFlowMode, PaymentReceipt } from './PaymentModal';

interface PaymentGatewayHallProps {
  onOpenPayment: (course: Course, mode: PaymentFlowMode) => void;
}

export const PaymentGatewayHall: React.FC<PaymentGatewayHallProps> = ({
  onOpenPayment,
}) => {
  const config = useSiteConfig();
  const {
    activeBranch,
    setActiveBranch,
    branchCourses,
    khorramshahrCourses,
    abadanCourses,
    currentBranchInfo,
  } = useBranchData();

  const [gatewayMode, setGatewayMode] = useState<PaymentFlowMode>('tuition');
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [receipts, setReceipts] = useState<PaymentReceipt[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem('chang_payment_receipts') || '[]'
      );
      if (Array.isArray(saved)) {
        setReceipts(saved.slice(0, 5));
      }
    } catch {
      // ignore storage read errors
    }
  }, []);

  useEffect(() => {
    if (branchCourses.length > 0) {
      const existsInBranch = branchCourses.some((c) => c.id === selectedCourseId);
      if (!existsInBranch) {
        setSelectedCourseId(branchCourses[0].id);
      }
    }
  }, [branchCourses, selectedCourseId]);

  const placementFee = config.pricing?.placementDeposit || 150000;
  const branchLabel =
    currentBranchInfo?.name ||
    (activeBranch === 'abadan' ? 'شعبه آبادان' : 'شعبه خرمشهر');
  const payCms = config.paymentCMS;

  const selectedCourse =
    branchCourses.find((c) => c.id === selectedCourseId) || branchCourses[0];

  const handleStartPlacementPayment = () => {
    const targetCourse: Course = selectedCourse || {
      id: `placement-${activeBranch}`,
      title: `تعیین سطح حضوری (${branchLabel})`,
      category: 'مشاوره و تعیین سطح',
      branch: activeBranch,
      shortDesc: `رزرو نوبت تعیین سطح حضوری در ${branchLabel}`,
      description: `رزرو نوبت تعیین سطح حضوری در ${branchLabel}`,
      image: 'images/course-piano.webp',
      tuitionFee: placementFee,
      sessionCount: 1,
      ageGroup: 'همه سنین',
      instrumentType: 'keyboard',
      level: 'تعیین سطح',
      milestones: [],
      bullets: [],
      audience: 'همه سنین',
      instruments: [],
      syllabus: [],
    };
    onOpenPayment(targetCourse, 'placement_deposit');
  };

  return (
    <section
      id="gateway"
      className="py-14 lg:py-20 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] transition-colors overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro & Security Trust Line */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 text-right">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>
                {payCms?.eyebrow || 'پرداخت آنلاین رسمی · دو شعبه آبادان و خرمشهر'}
              </span>
            </div>
            <h2 className="text-[22px] sm:text-[30px] lg:text-[36px] font-black leading-[1.45] sm:leading-[1.32] lg:leading-[1.24] [text-wrap:balance]">
              {payCms?.titleLine1 || 'پرداخت آنلاین'}{' '}
              <span className="text-[#BF1C2C] dark:text-[#E04858] underline decoration-[#C29B53] decoration-[3px] underline-offset-8">
                {payCms?.titleAccent || 'شهریه و رزرو'}
              </span>
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] mt-3.5 leading-[1.85] sm:leading-[1.72]">
              {payCms?.description ||
                'ابتدا شعبه خود را انتخاب کنید، سپس می‌توانید شهریه ترم دوره‌های همان شعبه یا بیعانه رزرو جلسه تعیین سطح را به‌صورت آنلاین پرداخت نمایید.'}
            </p>
          </div>

          <div className="flex items-center gap-2 text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6] bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 px-4 py-2.5 rounded-xl shrink-0">
            <CheckCircle2 className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858] shrink-0" />
            <span>صدور آنی کد پیگیری و رسید رسمی</span>
          </div>
        </div>

        {/* Shared Branch Switcher (Khorramshahr / Abadan) */}
        <BranchSwitcher
          activeBranch={activeBranch}
          onBranchChange={setActiveBranch}
          khorramshahrCount={khorramshahrCourses.length}
          abadanCount={abadanCourses.length}
          countUnitLabel="دوره"
          khorramshahrDescription={config.coursesCMS.khorramshahrBio}
          abadanDescription={config.coursesCMS.abadanBio}
          sectionLabel="پرداخت آنلاین"
        />

        {/* Gateway Mode Tabs */}
        <div className="flex w-full sm:w-auto sm:inline-flex p-1.5 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 mb-8 gap-1.5">
          {[
            {
              id: 'tuition' as PaymentFlowMode,
              label: 'پرداخت شهریه ترم',
              icon: GraduationCap,
            },
            {
              id: 'placement_deposit' as PaymentFlowMode,
              label: 'رزرو تعیین سطح حضوری',
              icon: CalendarCheck,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = gatewayMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGatewayMode(tab.id)}
                className={`relative flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-5 py-2.5 rounded-xl text-[11.5px] sm:text-[14px] font-bold text-center leading-snug transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="gateway-mode-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-[#141414] dark:bg-[#BF1C2C]"
                  />
                )}
                <Icon className="relative z-10 w-4 h-4 shrink-0" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mode Content */}
        <AnimatePresence mode="wait">
          {gatewayMode === 'tuition' ? (
            <motion.div
              key={`tuition-${activeBranch}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
            >
              {branchCourses.map((course) => (
                <div
                  key={course.id}
                  className="bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] dark:hover:border-[#E04858] rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_24px_-12px_rgba(20,20,20,0.06)]"
                >
                  <div className="text-right">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-2">
                      <span>{course.category}</span>
                      <span className="text-[#525250] dark:text-[#B8B0A6]">
                        {branchLabel}
                      </span>
                    </div>
                    <h3 className="text-[18px] font-black text-[#141414] dark:text-[#f5f0ea] mb-1.5">
                      {course.title}
                    </h3>
                    {course.instructorName && (
                      <p className="text-[12.5px] text-[#525250] dark:text-[#B8B0A6]">
                        مدرس: {course.instructorName}
                      </p>
                    )}
                    {course.branchSchedule && (
                      <div className="flex items-center gap-1.5 text-[12px] text-[#525250] dark:text-[#B8B0A6] mt-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#C29B53] shrink-0" />
                        <span>{course.branchSchedule}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#ECEBE8] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-right">
                      <span className="text-[11px] text-[#525250] dark:text-[#B8B0A6] block">
                        شهریه {(course.sessionCount || 10).toLocaleString('fa-IR')} جلسه
                      </span>
                      <span className="text-[17px] font-black text-[#141414] dark:text-[#f5f0ea] tabular-nums">
                        {(course.tuitionFee || 2450000).toLocaleString('fa-IR')}{' '}
                        <span className="text-[11px] font-normal text-[#525250] dark:text-[#B8B0A6]">
                          تومان
                        </span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenPayment(course, 'tuition')}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] active:scale-97 text-white text-[12.5px] font-bold transition-all cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>پرداخت شهریه</span>
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`placement-${activeBranch}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 text-right space-y-4">
                <div className="inline-flex items-center gap-2 text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858]">
                  <MapPin className="w-4 h-4" />
                  <span>{branchLabel} — {currentBranchInfo.address}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#141414] dark:text-[#f5f0ea]">
                  رزرو آنلاین جلسه معارفه و تعیین سطح در {branchLabel}
                </h3>
                <p className="text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
                  {payCms?.placementDesc ||
                    'مبلغ بیعانه تعیین سطح پس از ثبت‌نام قطعی به‌طور کامل از شهریه ترم اول شما کسر می‌شود. ساز یا دوره مدنظرتان را انتخاب کنید و مبلغ را آنلاین پرداخت کنید.'}
                </p>

                <div className="max-w-md pt-1">
                  <label
                    htmlFor="gateway-course-select"
                    className="block text-[12px] font-bold text-[#141414] dark:text-[#f5f0ea] mb-2"
                  >
                    انتخاب دوره یا ساز در {branchLabel}
                  </label>
                  <select
                    id="gateway-course-select"
                    value={selectedCourseId}
                    onChange={(e) => setSelectedCourseId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 focus:border-[#BF1C2C] focus:outline-none text-[14px] font-bold text-[#141414] dark:text-[#f5f0ea]"
                  >
                    {branchCourses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 rounded-2xl p-6 text-right space-y-5">
                <div className="flex items-center justify-between border-b border-[#ECEBE8] dark:border-white/10 pb-4">
                  <span className="text-[13px] font-bold text-[#525250] dark:text-[#B8B0A6]">
                    بیعانه رزرو تعیین سطح
                  </span>
                  <span className="text-2xl font-black text-[#141414] dark:text-[#f5f0ea] tabular-nums">
                    {placementFee.toLocaleString('fa-IR')}{' '}
                    <span className="text-[12px] font-normal text-[#525250] dark:text-[#B8B0A6]">
                      تومان
                    </span>
                  </span>
                </div>

                <ul className="space-y-2 text-[13px] text-[#525250] dark:text-[#B8B0A6]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#BF1C2C] shrink-0" />
                    <span>قابل کسر کامل از شهریه ترم نخست</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#BF1C2C] shrink-0" />
                    <span>ارزیابی شنیداری و فیزیک دست توسط استاد شعبه</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#BF1C2C] shrink-0" />
                    <span>صدور رسید دیجیتال و کد پیگیری آنی</span>
                  </li>
                </ul>

                <button
                  type="button"
                  onClick={handleStartPlacementPayment}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] active:scale-98 text-white text-[14px] font-bold transition-all cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>ادامه و پرداخت آنلاین</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Recent Receipts if any exist */}
        {receipts.length > 0 && (
          <div className="mt-10 pt-8 border-t border-[#ECEBE8] dark:border-white/10">
            <div className="flex items-center gap-2 text-[14px] font-black text-[#141414] dark:text-[#f5f0ea] mb-4">
              <Receipt className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858]" />
              <span>سوابق پرداخت‌های اخیر در این دستگاه</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {receipts.map((rec, idx) => (
                <div
                  key={rec.refId || idx}
                  className="p-4 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 text-right flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-bold text-[#141414] dark:text-[#f5f0ea] truncate">
                      {rec.courseTitle}
                    </span>
                    <span className="text-[#BF1C2C] dark:text-[#E04858] font-mono font-bold tabular-nums shrink-0 mr-2">
                      {rec.trackingCode}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11.5px] text-[#525250] dark:text-[#B8B0A6]">
                    <span>{rec.branch || branchLabel} · {rec.date}</span>
                    <span className="font-bold text-[#141414] dark:text-[#f5f0ea] tabular-nums">
                      {Number(rec.amount || 0).toLocaleString('fa-IR')} تومان
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
