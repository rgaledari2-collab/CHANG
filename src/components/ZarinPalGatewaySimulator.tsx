import React, { useState, useEffect, useRef } from 'react';
import {
  CreditCard,
  ShieldCheck,
  Lock,
  X,
  Clock,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  Eye,
  EyeOff,
} from 'lucide-react';
import { normalizeDigits } from '../utils/bodyScrollLock';

interface ZarinPalGatewaySimulatorProps {
  amount: number;
  courseTitle: string;
  studentName: string;
  phone: string;
  branchName?: string;
  providerName?: string;
  onSuccess: (details: { refId: string; cardPan: string; trackingCode: string }) => void;
  onCancel: () => void;
}

export const ZarinPalGatewaySimulator: React.FC<ZarinPalGatewaySimulatorProps> = ({
  amount,
  courseTitle,
  studentName,
  phone,
  branchName = 'آموزشگاه موسیقی چنگ',
  providerName = 'زرین‌پال شاپرک',
  onSuccess,
  onCancel,
}) => {
  const [cardNumber, setCardNumber] = useState('');
  const [cvv2, setCvv2] = useState('');
  const [expMonth, setExpMonth] = useState('');
  const [expYear, setExpYear] = useState('');
  const [pin2, setPin2] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaCode, setCaptchaCode] = useState('74281');
  const [showPin, setShowPin] = useState(false);
  const [isRequestingOtp, setIsRequestingOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpTimer, setOtpTimer] = useState(120);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [remainingTime, setRemainingTime] = useState(600);

  const otpTimeoutRef = useRef<number | null>(null);
  const processTimeoutRef = useRef<number | null>(null);

  // Clean up any pending simulated async callbacks on unmount
  useEffect(() => {
    return () => {
      if (otpTimeoutRef.current !== null) window.clearTimeout(otpTimeoutRef.current);
      if (processTimeoutRef.current !== null) window.clearTimeout(processTimeoutRef.current);
    };
  }, []);

  // 10 minutes session countdown
  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          onCancel();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [onCancel]);

  // Dynamic OTP timer
  useEffect(() => {
    if (!otpSent || otpTimer <= 0) return;
    const timer = window.setInterval(() => {
      setOtpTimer((t) => Math.max(0, t - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [otpSent, otpTimer]);

  const generateCaptcha = () => {
    const rand = Math.floor(10000 + Math.random() * 90000).toString();
    setCaptchaCode(rand);
    setCaptchaInput('');
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = normalizeDigits(e.target.value).replace(/\D/g, '').slice(0, 16);
    const parts = raw.match(/.{1,4}/g);
    setCardNumber(parts ? parts.join(' - ') : raw);
  };

  const handleRequestOtp = () => {
    if (normalizeDigits(cardNumber).replace(/\D/g, '').length < 16) {
      setErrorMsg('ابتدا شماره کارت ۱۶ رقمی را به صورت کامل وارد کنید.');
      return;
    }
    setIsRequestingOtp(true);
    setErrorMsg(null);
    if (otpTimeoutRef.current !== null) window.clearTimeout(otpTimeoutRef.current);
    otpTimeoutRef.current = window.setTimeout(() => {
      otpTimeoutRef.current = null;
      setIsRequestingOtp(false);
      setOtpSent(true);
      setOtpTimer(120);
      setPin2('492815');
    }, 850);
  };

  const fillQuickDemoCard = () => {
    setCardNumber('6037 - 9919 - 8452 - 1928');
    setCvv2('384');
    setExpMonth('08');
    setExpYear('06');
    setPin2('492815');
    setCaptchaInput(captchaCode);
    setErrorMsg(null);
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCard = normalizeDigits(cardNumber).replace(/\D/g, '');
    const cleanCvv = normalizeDigits(cvv2).replace(/\D/g, '');
    const cleanMonth = normalizeDigits(expMonth).replace(/\D/g, '');
    const cleanYear = normalizeDigits(expYear).replace(/\D/g, '');
    const cleanPin = normalizeDigits(pin2).replace(/\D/g, '');
    const cleanCaptcha = normalizeDigits(captchaInput).trim();

    if (cleanCard.length !== 16) {
      setErrorMsg('شماره کارت بانکی نامعتبر است (باید ۱۶ رقم باشد).');
      return;
    }
    if (cleanCvv.length < 3 || cleanCvv.length > 4) {
      setErrorMsg('کد CVV2 را به‌درستی وارد نمایید (۳ یا ۴ رقم).');
      return;
    }
    const monthNum = parseInt(cleanMonth, 10);
    if (!cleanMonth || Number.isNaN(monthNum) || monthNum < 1 || monthNum > 12) {
      setErrorMsg('ماه انقضای کارت باید عددی بین ۰۱ تا ۱۲ باشد.');
      return;
    }
    if (cleanYear.length !== 2) {
      setErrorMsg('سال انقضای کارت را ۲ رقمی وارد نمایید (مثال: ۰۶).');
      return;
    }
    if (cleanPin.length < 5) {
      setErrorMsg('رمز پویا / دوم اینترنتی نامعتبر است.');
      return;
    }
    if (cleanCaptcha !== captchaCode) {
      setErrorMsg('کد امنیتی تصویر به درستی وارد نشده است.');
      generateCaptcha();
      return;
    }

    setErrorMsg(null);
    setIsProcessing(true);

    if (processTimeoutRef.current !== null) window.clearTimeout(processTimeoutRef.current);
    processTimeoutRef.current = window.setTimeout(() => {
      processTimeoutRef.current = null;
      setIsProcessing(false);
      const maskedCard = `${cleanCard.slice(0, 4)}***${cleanCard.slice(12)}`;
      const refId = 'ZP-' + Math.floor(100000000 + Math.random() * 900000000).toString();
      const trackingCode = 'TRK-' + Math.floor(100000 + Math.random() * 900000).toString();
      onSuccess({ refId, cardPan: maskedCard, trackingCode });
    }, 1400);
  };

  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;

  return (
    <div className="bg-[#F8F9FA] text-[#212529] overflow-hidden font-sans text-right select-none">
      {/* Header Bar */}
      <div className="bg-gradient-to-l from-[#19407e] to-[#12284c] text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 border-b-4 border-[#F39200]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#F39200] text-white font-extrabold flex items-center justify-center text-[18px] shrink-0">
            Z
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-[15px] sm:text-[17px] font-black text-white">
                صفحه پرداخت اینترنتی {providerName}
              </h3>
              <span className="text-[11px] font-bold text-amber-300">شاپرک امن</span>
            </div>
            <p className="text-[11px] sm:text-[12px] text-gray-300 truncate">
              شبیه‌ساز آموزشی پرداخت الکترونیک · بدون کسر وجه واقعی
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex items-center gap-1.5 bg-black/30 px-3 py-1.5 rounded-lg text-[12px] font-mono text-amber-300 tabular-nums" dir="ltr">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="انصراف و بازگشت"
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            title="انصراف و بازگشت"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Merchant Info Banner */}
      <div className="bg-white border-b border-[#E9ECEF] p-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <div>
            <span className="text-gray-500 ml-1">پذیرنده:</span>
            <strong className="text-gray-900">{branchName}</strong>
          </div>
          <div>
            <span className="text-gray-500 ml-1">دوره:</span>
            <strong className="text-[#19407e]">{courseTitle}</strong>
          </div>
          <div>
            <span className="text-gray-500 ml-1">هنرجو:</span>
            <span className="text-gray-800">
              {studentName} ({phone})
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-[#FFF8E7] text-[#9A6700] border border-[#FFE8A3] px-3 py-1.5 rounded-xl">
          <span className="text-[11.5px]">مبلغ:</span>
          <span className="text-[16px] font-black text-[#BF1C2C] font-mono tabular-nums">
            {amount.toLocaleString('fa-IR')}
          </span>
          <span className="text-[11.5px]">تومان</span>
        </div>
      </div>

      {/* Main Form */}
      <div className="p-4 sm:p-6 max-w-xl mx-auto">
        <div className="mb-5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[12px] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <span>محیط آزمایشی پرداخت؛ می‌توانید از کارت نمونه استفاده کنید:</span>
          </div>
          <button
            type="button"
            onClick={fillQuickDemoCard}
            className="px-3 py-1.5 rounded-lg bg-[#F39200] hover:bg-[#DE8400] text-white font-bold text-[11px] shrink-0 transition-colors cursor-pointer"
          >
            تکمیل خودکار کارت تست
          </button>
        </div>

        <form onSubmit={handleSubmitPayment} className="space-y-4">
          {/* Card Number */}
          <div>
            <label className="block text-[13px] font-bold text-gray-700 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#19407e]" />
                <span>شماره کارت ۱۶ رقمی بانکی *</span>
              </span>
              <span className="text-[11px] text-gray-400 font-normal">عضو شتاب</span>
            </label>
            <div className="relative">
              <input
                type="text"
                inputMode="numeric"
                required
                dir="ltr"
                maxLength={25}
                value={cardNumber}
                onChange={handleCardChange}
                placeholder="____ - ____ - ____ - ____"
                className="w-full h-11 px-4 rounded-xl bg-white border border-gray-300 focus:border-[#19407e] focus:ring-2 focus:ring-[#19407e]/20 text-[15px] font-mono font-bold tracking-widest text-center text-gray-800"
              />
              <Lock className="w-4 h-4 text-gray-400 absolute right-3 top-3.5 pointer-events-none" />
            </div>
          </div>

          {/* CVV2 & Expiry */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-bold text-gray-700 mb-1.5 flex items-center justify-between">
                <span>کد CVV2 *</span>
                <span className="text-[11px] text-gray-400">۳ یا ۴ رقم</span>
              </label>
              <input
                type="password"
                inputMode="numeric"
                required
                dir="ltr"
                maxLength={4}
                value={cvv2}
                onChange={(e) =>
                  setCvv2(normalizeDigits(e.target.value).replace(/\D/g, '').slice(0, 4))
                }
                placeholder="•••"
                className="w-full h-11 px-3 rounded-xl bg-white border border-gray-300 focus:border-[#19407e] focus:ring-2 focus:ring-[#19407e]/20 text-[15px] font-mono text-center"
              />
            </div>

            <div>
              <label className="block text-[13px] font-bold text-gray-700 mb-1.5">
                تاریخ انقضای کارت (ماه / سال) *
              </label>
              <div className="flex items-center gap-2" dir="ltr">
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  maxLength={2}
                  value={expMonth}
                  onChange={(e) =>
                    setExpMonth(normalizeDigits(e.target.value).replace(/\D/g, '').slice(0, 2))
                  }
                  placeholder="MM"
                  className="w-1/2 h-11 px-3 rounded-xl bg-white border border-gray-300 focus:border-[#19407e] text-[14px] font-mono text-center"
                />
                <span className="text-gray-400 font-bold">/</span>
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  maxLength={2}
                  value={expYear}
                  onChange={(e) =>
                    setExpYear(normalizeDigits(e.target.value).replace(/\D/g, '').slice(0, 2))
                  }
                  placeholder="YY"
                  className="w-1/2 h-11 px-3 rounded-xl bg-white border border-gray-300 focus:border-[#19407e] text-[14px] font-mono text-center"
                />
              </div>
            </div>
          </div>

          {/* OTP */}
          <div>
            <label className="block text-[13px] font-bold text-gray-700 mb-1.5 flex items-center justify-between">
              <span>رمز اینترنتی / رمز پویا (OTP) *</span>
              {otpSent && (
                <span className="text-[11px] text-emerald-700 font-mono tabular-nums">
                  اعتبار رمز: {otpTimer} ثانیه
                </span>
              )}
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type={showPin ? 'text' : 'password'}
                  inputMode="numeric"
                  required
                  dir="ltr"
                  maxLength={8}
                  value={pin2}
                  onChange={(e) =>
                    setPin2(normalizeDigits(e.target.value).replace(/\D/g, '').slice(0, 8))
                  }
                  placeholder="رمز پویا"
                  className="w-full h-11 px-3 pl-9 rounded-xl bg-white border border-gray-300 focus:border-[#19407e] focus:ring-2 focus:ring-[#19407e]/20 text-[15px] font-mono text-center"
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  aria-label={showPin ? 'مخفی کردن رمز' : 'نمایش رمز'}
                  className="absolute left-3 top-3 text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <button
                type="button"
                disabled={isRequestingOtp}
                onClick={handleRequestOtp}
                className="h-11 px-4 rounded-xl bg-[#19407e] hover:bg-[#133263] text-white text-[12px] font-bold shrink-0 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {isRequestingOtp ? 'در حال ارسال...' : otpSent ? 'ارسال مجدد' : 'دریافت رمز پویا'}
              </button>
            </div>
          </div>

          {/* Captcha */}
          <div>
            <label className="block text-[13px] font-bold text-gray-700 mb-1.5">
              کد امنیتی *
            </label>
            <div className="flex items-center gap-3">
              <input
                type="text"
                inputMode="numeric"
                required
                dir="ltr"
                maxLength={6}
                value={captchaInput}
                onChange={(e) => setCaptchaInput(normalizeDigits(e.target.value).slice(0, 6))}
                placeholder="کد تصویر"
                className="flex-1 h-11 px-3 rounded-xl bg-white border border-gray-300 focus:border-[#19407e] text-[14px] font-mono text-center"
              />

              <button
                type="button"
                onClick={generateCaptcha}
                className="w-32 h-11 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-xl border border-gray-300 flex items-center justify-center cursor-pointer select-none relative overflow-hidden group"
                title="کلیک برای تولید کد جدید"
                aria-label="تولید کد امنیتی جدید"
              >
                <span className="font-mono text-[19px] font-black tracking-widest text-[#19407e] line-through italic">
                  {captchaCode}
                </span>
                <RefreshCw className="w-3.5 h-3.5 text-gray-500 absolute right-1.5 bottom-1.5 group-hover:text-gray-800" />
              </button>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[12px] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            <button
              type="submit"
              disabled={isProcessing}
              className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[14px] transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>در حال پردازش...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>تکمیل پرداخت آزمایشی</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={isProcessing}
              onClick={onCancel}
              className="py-3 px-4 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold text-[14px] transition-colors cursor-pointer"
            >
              بازگشت و انصراف
            </button>
          </div>
        </form>

        <div className="mt-5 pt-4 border-t border-gray-200 flex items-center gap-2 text-[11px] text-gray-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>شبیه‌ساز امن محیط پرداخت آنلاین — هیچ اطلاعات بانکی واقعی ارسال یا ذخیره نمی‌شود.</span>
        </div>
      </div>
    </div>
  );
};
