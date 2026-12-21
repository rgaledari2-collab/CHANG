import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  CreditCard,
  ShieldCheck,
  X,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  Sparkles,
  Key,
  Printer,
  CalendarCheck,
  GraduationCap,
  Clock,
  UserCheck,
} from 'lucide-react';
import { Course } from '../types';
import { ZarinPalGatewaySimulator } from './ZarinPalGatewaySimulator';
import { ConfettiCelebration } from './ConfettiCelebration';
import { useSiteConfig, useBranchData } from '../config/SiteConfigContext';
import { acquireBodyScrollLock, normalizeDigits } from '../utils/bodyScrollLock';

export type PaymentFlowMode = 'tuition' | 'placement_deposit';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: Course | null;
  mode?: PaymentFlowMode;
  onSuccess: (receipt: PaymentReceipt) => void;
}

export interface PaymentReceipt {
  refId: string;
  trackingCode: string;
  cardPan?: string;
  courseTitle: string;
  amount: number;
  date: string;
  studentName: string;
  phone: string;
  gateway: 'zarinpal' | 'zibal' | 'shaparak';
  flowType: 'tuition' | 'placement_deposit';
  branch?: string;
  preferredTime?: string;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  course,
  mode = 'tuition',
  onSuccess,
}) => {
  const config = useSiteConfig();
  const { activeBranch } = useBranchData();
  const [currentMode, setCurrentMode] = useState<PaymentFlowMode>(mode);
  const [step, setStep] = useState<'info' | 'gateway' | 'result'>('info');
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [branch, setBranch] = useState<'خرمشهر' | 'آبادان'>(
    activeBranch === 'abadan' ? 'آبادان' : 'خرمشهر'
  );
  const [preferredDate, setPreferredDate] = useState('عصر (۱۷:۰۰ تا ۲۱:۰۰)');
  const [selectedGateway, setSelectedGateway] = useState<'zarinpal' | 'zibal'>('zarinpal');
  const [merchantCode, setMerchantCode] = useState('');
  const [showConfig, setShowConfig] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<PaymentReceipt | null>(null);

  useEffect(() => {
    setCurrentMode(mode);
  }, [mode]);

  useEffect(() => {
    if (isOpen) {
      setBranch(activeBranch === 'abadan' ? 'آبادان' : 'خرمشهر');
      setStep('info');
      setError(null);
      setReceipt(null);
    }
  }, [isOpen, activeBranch]);

  useEffect(() => {
    if (!isOpen) return;
    const releaseScroll = acquireBodyScrollLock();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (step === 'gateway') {
          setStep('info');
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      releaseScroll();
    };
  }, [isOpen, onClose, step]);

  if (!isOpen) return null;

  const fullTuition = course?.tuitionFee || config.pricing?.regularTuition || 1650000;
  const placementDepositFee = config.pricing?.placementDeposit || 150000;
  const payableAmount = currentMode === 'tuition' ? fullTuition : placementDepositFee;
  const sessions = course?.sessionCount || 8;
  const targetTitle = course?.title || 'مشاوره و تعیین سطح تخصصی موسیقی';
  const gatewayLabel = selectedGateway === 'zibal' ? 'زیبال / سداد' : 'زرین‌پال شاپرک';

  const handleStartPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || studentName.trim().length < 3) {
      setError('لطفاً نام و نام خانوادگی هنرجو را وارد نمایید.');
      return;
    }
    const cleanPhone = normalizeDigits(phone).replace(/[^0-9]/g, '');
    if (!cleanPhone.startsWith('09') || cleanPhone.length !== 11) {
      setError('شماره موبایل وارد شده باید ۱۱ رقمی باشد (مانند ۰۹۳۵۹۳۵۲۷۳۸).');
      return;
    }

    setError(null);
    setStep('gateway');
  };

  const handleGatewaySuccess = (details: {
    refId: string;
    cardPan: string;
    trackingCode: string;
  }) => {
    const cleanPhone = normalizeDigits(phone).replace(/[^0-9]/g, '');
    const generatedReceipt: PaymentReceipt = {
      refId: details.refId,
      trackingCode: details.trackingCode,
      cardPan: details.cardPan,
      courseTitle: targetTitle,
      amount: payableAmount,
      date: new Intl.DateTimeFormat('fa-IR', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date()),
      studentName: studentName.trim(),
      phone: cleanPhone || phone.trim(),
      gateway: selectedGateway,
      flowType: currentMode,
      branch,
      preferredTime: currentMode === 'placement_deposit' ? preferredDate : undefined,
    };

    try {
      const storageKey =
        currentMode === 'tuition' ? 'chang_tuition_payments' : 'chang_placement_bookings';
      const records = JSON.parse(localStorage.getItem(storageKey) || '[]');
      const nextRecords = Array.isArray(records) ? [...records, generatedReceipt] : [generatedReceipt];
      localStorage.setItem(storageKey, JSON.stringify(nextRecords));

      const unified = JSON.parse(localStorage.getItem('chang_payment_receipts') || '[]');
      const nextUnified = Array.isArray(unified) ? [generatedReceipt, ...unified] : [generatedReceipt];
      localStorage.setItem('chang_payment_receipts', JSON.stringify(nextUnified));
    } catch {
      // Ignore storage quota errors
    }

    setReceipt(generatedReceipt);
    setStep('result');
    onSuccess(generatedReceipt);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      dir="rtl"
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center sm:p-4 bg-black/78 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={
        currentMode === 'tuition'
          ? 'پرداخت قطعی شهریه ترم'
          : 'رزرو نوبت تعیین سطح حضوری و بیعانه'
      }
      onClick={(e) => {
        if (e.target === e.currentTarget && step !== 'gateway') {
          onClose();
        }
      }}
    >
      <div
        className={`relative bg-[#FCFCFB] dark:bg-[#141110] text-[#141414] dark:text-[#f5f0ea] rounded-t-3xl sm:rounded-2xl border-t sm:border border-[#ECEBE8] dark:border-white/10 shadow-2xl w-full max-h-[92dvh] overflow-hidden flex flex-col transition-all ${
          step === 'gateway' ? 'sm:max-w-2xl' : 'sm:max-w-xl'
        }`}
      >
        {step === 'result' && <ConfettiCelebration />}

        {/* Header */}
        {step !== 'gateway' && (
          <div className="px-5 py-4 sm:p-5 bg-white dark:bg-[#0B0909] border-b border-[#ECEBE8] dark:border-white/10 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl text-white flex items-center justify-center shrink-0 ${
                  currentMode === 'tuition' ? 'bg-[#BF1C2C]' : 'bg-[#19407e]'
                }`}
              >
                {currentMode === 'tuition' ? (
                  <GraduationCap className="w-5 h-5" />
                ) : (
                  <CalendarCheck className="w-5 h-5" />
                )}
              </div>
              <div className="text-right min-w-0">
                <h3 className="text-[16px] sm:text-[18px] font-black text-[#141414] dark:text-white leading-snug truncate">
                  {currentMode === 'tuition'
                    ? 'پرداخت آنلاین شهریه ترم'
                    : 'رزرو تعیین سطح و پرداخت بیعانه'}
                </h3>
                <p className="text-[12px] text-[#BF1C2C] dark:text-[#E04858] font-bold truncate">
                  {targetTitle}{' '}
                  {currentMode === 'tuition'
                    ? `· دوره ${sessions.toLocaleString('fa-IR')} جلسه‌ای`
                    : '· خرمشهر و آبادان'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-[#FCFCFB] dark:bg-[#141110] hover:border-[#BF1C2C] border border-[#ECEBE8] dark:border-white/15 flex items-center justify-center text-[#141414] dark:text-white transition-colors shrink-0 cursor-pointer"
              aria-label="بستن پنجره پرداخت"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Mode Selector */}
        {step === 'info' && (
          <div className="px-5 sm:px-6 pt-4 pb-1 bg-[#FCFCFB] dark:bg-[#141110] shrink-0">
            <div className="grid grid-cols-2 p-1 bg-white dark:bg-[#0B0909] rounded-xl border border-[#ECEBE8] dark:border-white/10 text-[12px] sm:text-[13px] font-bold">
              <button
                type="button"
                onClick={() => setCurrentMode('tuition')}
                className={`py-2 px-2.5 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  currentMode === 'tuition'
                    ? 'bg-[#BF1C2C] text-white'
                    : 'text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white'
                }`}
              >
                <CreditCard className="w-3.5 h-3.5 shrink-0" />
                <span>شهریه کامل ترم</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentMode('placement_deposit')}
                className={`py-2 px-2.5 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  currentMode === 'placement_deposit'
                    ? 'bg-[#19407e] text-white'
                    : 'text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white'
                }`}
              >
                <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
                <span>بیعانه تعیین سطح</span>
              </button>
            </div>
          </div>
        )}

        {/* Scrollable Content Body */}
        <div
          className={`flex-1 min-h-0 overflow-y-auto overscroll-contain text-right ${
            step === 'gateway' ? 'p-0' : 'px-5 py-4 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))]'
          }`}
        >
          {step === 'info' && (
            <form onSubmit={handleStartPayment} className="space-y-4">
              {/* Fee summary */}
              <div className="p-4 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[12px] text-[#525250] dark:text-[#B8B0A6] block">
                    {currentMode === 'tuition'
                      ? 'مبلغ شهریه دوره انتخابی:'
                      : 'مبلغ بیعانه تثبیت وقت ارزیابی:'}
                  </span>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span className="text-[22px] font-black text-[#BF1C2C] dark:text-[#E04858] tabular-nums">
                      {payableAmount.toLocaleString('fa-IR')}
                    </span>
                    <span className="text-[12.5px] text-[#525250] dark:text-[#B8B0A6]">تومان</span>
                  </div>
                </div>

                <span
                  className={`text-[11.5px] font-bold ${
                    currentMode === 'tuition'
                      ? 'text-[#BF1C2C] dark:text-[#E04858]'
                      : 'text-[#19407e] dark:text-sky-300'
                  }`}
                >
                  {currentMode === 'tuition'
                    ? `دوره ${sessions.toLocaleString('fa-IR')} جلسه‌ای · ثبت‌نام نهایی`
                    : 'کسر کامل از شهریه پس از ثبت‌نام'}
                </span>
              </div>

              {/* Explanatory note */}
              {currentMode === 'placement_deposit' ? (
                <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/40 text-[12px] text-blue-900 dark:text-blue-200 flex items-start gap-2 leading-relaxed">
                  <UserCheck className="w-4 h-4 text-blue-600 dark:text-sky-300 shrink-0 mt-0.5" />
                  <p>
                    این مبلغ جهت <strong>رزرو قطعی وقت استاد و اتاق آزمون تعیین سطح</strong> است و در صورت ثبت‌نام در دوره‌های چنگ، تماماً از شهریه شما کسر می‌شود.
                  </p>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 text-[12px] text-emerald-900 dark:text-emerald-200 flex items-start gap-2 leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <p>
                    ثبت‌نام رسمی در دپارتمان {targetTitle}. بلافاصله پس از پرداخت رسید صادر شده و کارشناس آموزش هماهنگی جلسات را با شما انجام می‌دهد.
                  </p>
                </div>
              )}

              {/* Branch & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12.5px] font-bold text-[#141414] dark:text-[#f5f0ea] mb-1.5">
                    شعبه مورد نظر *
                  </label>
                  <select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value as 'خرمشهر' | 'آبادان')}
                    className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[13px] text-[#141414] dark:text-white focus:outline-none focus:border-[#BF1C2C]"
                  >
                    <option value="خرمشهر">{config.branches.khorramshahr.name}</option>
                    <option value="آبادان">{config.branches.abadan.name}</option>
                  </select>
                </div>

                {currentMode === 'placement_deposit' && (
                  <div>
                    <label className="block text-[12.5px] font-bold text-[#141414] dark:text-[#f5f0ea] mb-1.5 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#19407e] dark:text-sky-300" />
                      <span>بازه زمانی ترجیحی حضور</span>
                    </label>
                    <select
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[13px] text-[#141414] dark:text-white focus:outline-none focus:border-[#19407e]"
                    >
                      <option value="عصر (۱۷:۰۰ تا ۲۱:۰۰)">شیفت عصر (۱۷:۰۰ تا ۲۱:۰۰)</option>
                      <option value="صبح (۱۰:۰۰ تا ۱۳:۰۰)">شیفت صبح (۱۰:۰۰ تا ۱۳:۰۰)</option>
                      <option value="پنج‌شنبه‌ها">روزهای پنج‌شنبه</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Name & Phone */}
              <div>
                <label className="block text-[12.5px] font-bold text-[#141414] dark:text-[#f5f0ea] mb-1.5">
                  نام و نام خانوادگی هنرجو *
                </label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="مثال: پارسا ناصری"
                  className="w-full h-11 px-4 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[14px] text-[#141414] dark:text-white focus:outline-none focus:border-[#BF1C2C]"
                />
              </div>

              <div>
                <label className="block text-[12.5px] font-bold text-[#141414] dark:text-[#f5f0ea] mb-1.5">
                  شماره موبایل جهت ارسال تایید و رسید *
                </label>
                <input
                  type="tel"
                  required
                  inputMode="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09359352738"
                  className="w-full h-11 px-4 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[14px] text-[#141414] dark:text-white focus:outline-none focus:border-[#BF1C2C] text-right font-mono tabular-nums"
                />
              </div>

              {/* Payment Provider Selector */}
              <div>
                <label className="block text-[12.5px] font-bold text-[#141414] dark:text-[#f5f0ea] mb-2">
                  انتخاب سرویس پرداخت آنلاین شاپرک:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedGateway('zarinpal')}
                    className={`cursor-pointer p-3 rounded-xl border flex items-center justify-between transition-all ${
                      selectedGateway === 'zarinpal'
                        ? 'border-[#F39200] bg-amber-500/10 ring-1 ring-[#F39200]/30'
                        : 'border-[#ECEBE8] dark:border-white/10 bg-white dark:bg-[#0B0909]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full border border-[#F39200] flex items-center justify-center shrink-0">
                        {selectedGateway === 'zarinpal' && (
                          <span className="w-2 h-2 rounded-full bg-[#F39200]" />
                        )}
                      </span>
                      <span className="text-[12.5px] font-bold text-[#141414] dark:text-white">
                        زرین‌پال
                      </span>
                    </div>
                    <span className="text-[10.5px] text-amber-700 dark:text-amber-300 font-mono font-bold">
                      ZarinPal
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedGateway('zibal')}
                    className={`cursor-pointer p-3 rounded-xl border flex items-center justify-between transition-all ${
                      selectedGateway === 'zibal'
                        ? 'border-[#BF1C2C] bg-[#BF1C2C]/8 ring-1 ring-[#BF1C2C]/30'
                        : 'border-[#ECEBE8] dark:border-white/10 bg-white dark:bg-[#0B0909]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full border border-[#BF1C2C] flex items-center justify-center shrink-0">
                        {selectedGateway === 'zibal' && (
                          <span className="w-2 h-2 rounded-full bg-[#BF1C2C]" />
                        )}
                      </span>
                      <span className="text-[12.5px] font-bold text-[#141414] dark:text-white">
                        زیبال / سداد
                      </span>
                    </div>
                    <span className="text-[10.5px] text-[#19407e] dark:text-sky-300 font-mono font-bold">
                      Zibal
                    </span>
                  </button>
                </div>
              </div>

              {/* Optional Merchant Config */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowConfig(!showConfig)}
                  className="text-[11.5px] text-[#525250] dark:text-[#B8B0A6] hover:text-[#BF1C2C] flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <Key className="w-3 h-3" />
                  <span>تنظیم مرچنت‌کد پرداخت آموزشگاه (اختیاری)</span>
                </button>
                {showConfig && (
                  <div className="mt-2">
                    <input
                      type="text"
                      dir="ltr"
                      value={merchantCode}
                      onChange={(e) => setMerchantCode(e.target.value)}
                      placeholder="e.g. 71839201-4920-4102-9901"
                      className="w-full h-10 px-3 rounded-lg border border-[#ECEBE8] dark:border-white/15 bg-white dark:bg-[#0B0909] font-mono text-[12px] text-right"
                    />
                  </div>
                )}
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/40 text-red-700 dark:text-red-300 text-[12.5px] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className={`w-full py-3.5 px-6 rounded-xl active:scale-[0.99] text-white text-[14.5px] font-bold transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer ${
                  currentMode === 'tuition'
                    ? 'bg-[#BF1C2C] hover:bg-[#9E1523]'
                    : 'bg-[#19407e] hover:bg-[#133263]'
                }`}
              >
                <span>ادامه و انتقال به صفحه پرداخت {gatewayLabel}</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </form>
          )}

          {step === 'gateway' && (
            <ZarinPalGatewaySimulator
              amount={payableAmount}
              courseTitle={
                currentMode === 'tuition'
                  ? targetTitle
                  : `بیعانه نوبت تعیین سطح (${targetTitle})`
              }
              studentName={studentName}
              phone={normalizeDigits(phone).replace(/[^0-9]/g, '') || phone}
              branchName={`آموزشگاه موسیقی چنگ — شعبه ${branch}`}
              providerName={gatewayLabel}
              onSuccess={handleGatewaySuccess}
              onCancel={() => setStep('info')}
            />
          )}

          {step === 'result' && receipt && (
            <div className="space-y-5 text-center py-2 relative z-10 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center ring-4 ring-emerald-500/20">
                <CheckCircle className="w-9 h-9" />
              </div>

              <div>
                <h4 className="text-[19px] sm:text-[21px] font-black text-emerald-700 dark:text-emerald-400 mb-1">
                  {receipt.flowType === 'tuition'
                    ? 'پرداخت شهریه با موفقیت انجام شد'
                    : 'رزرو نوبت تعیین سطح قطعی شد'}
                </h4>
                <p className="text-[13px] text-[#525250] dark:text-[#B8B0A6]">
                  رسید دیجیتال ثبت‌نام در سیستم آموزشگاه چنگ صادر گردید.
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 text-right space-y-2.5 text-[13px]">
                <div className="flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5">
                  <span className="text-[#525250] dark:text-[#B8B0A6]">نوع تراکنش:</span>
                  <span className="font-bold text-[#141414] dark:text-white">
                    {receipt.flowType === 'tuition'
                      ? 'پرداخت کامل شهریه ترم'
                      : 'بیعانه رزرو تعیین سطح'}
                  </span>
                </div>

                <div className="flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5">
                  <span className="text-[#525250] dark:text-[#B8B0A6]">عنوان دوره / ارزیابی:</span>
                  <span className="font-bold text-[#BF1C2C] dark:text-[#E04858]">
                    {receipt.courseTitle}
                  </span>
                </div>

                <div className="flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5">
                  <span className="text-[#525250] dark:text-[#B8B0A6]">شماره پیگیری (RRN):</span>
                  <span className="font-mono font-bold text-[#141414] dark:text-white tabular-nums" dir="ltr">
                    {receipt.trackingCode}
                  </span>
                </div>

                <div className="flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5">
                  <span className="text-[#525250] dark:text-[#B8B0A6]">شناسه مرجع (RefId):</span>
                  <span className="font-mono font-bold text-[#19407e] dark:text-sky-300 tabular-nums" dir="ltr">
                    {receipt.refId}
                  </span>
                </div>

                {receipt.branch && (
                  <div className="flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5">
                    <span className="text-[#525250] dark:text-[#B8B0A6]">شعبه آموزشگاه:</span>
                    <span className="font-bold text-[#141414] dark:text-white">
                      شعبه {receipt.branch}
                    </span>
                  </div>
                )}

                {receipt.preferredTime && (
                  <div className="flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5">
                    <span className="text-[#525250] dark:text-[#B8B0A6]">بازه زمانی:</span>
                    <span className="text-[#141414] dark:text-white">{receipt.preferredTime}</span>
                  </div>
                )}

                <div className="flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5">
                  <span className="text-[#525250] dark:text-[#B8B0A6]">هنرجو:</span>
                  <span className="font-bold text-[#141414] dark:text-white">
                    {receipt.studentName} ({receipt.phone})
                  </span>
                </div>

                <div className="flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5">
                  <span className="text-[#525250] dark:text-[#B8B0A6]">مبلغ پرداخت شده:</span>
                  <span className="font-black text-[15.5px] text-[#BF1C2C] dark:text-[#E04858] tabular-nums">
                    {receipt.amount.toLocaleString('fa-IR')} تومان
                  </span>
                </div>

                <div className="flex justify-between items-center gap-3">
                  <span className="text-[#525250] dark:text-[#B8B0A6]">زمان ثبت تراکنش:</span>
                  <span className="text-[#141414] dark:text-white font-mono text-[12px] tabular-nums">
                    {receipt.date}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handlePrintReceipt}
                  className="px-4 py-2.5 rounded-xl border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>چاپ / ذخیره رسید</span>
                </button>

                <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="py-2.5 px-5 rounded-xl bg-[#BF1C2C] text-white font-bold text-[13px] hover:bg-[#9E1523] transition-colors cursor-pointer"
                  >
                    تایید و بستن
                  </button>

                  <a
                    href="#contact"
                    onClick={onClose}
                    className="py-2.5 px-4 rounded-xl bg-[#141414] dark:bg-white text-white dark:text-[#141414] font-bold text-[13px] hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>هماهنگی زمان کلاس</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
