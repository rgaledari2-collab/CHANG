import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  PhoneCall,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  User,
  Music2,
  Calendar,
  MessageSquare,
  ShieldCheck,
  Building2,
  ArrowLeft,
  Instagram,
  ArrowUpRight,
  CreditCard,
  CalendarCheck,
  Settings2,
} from 'lucide-react';
import { COURSES_DATA } from '../data';
import { Course } from '../types';
import { PaymentFlowMode } from './PaymentModal';
import { useSiteConfig, useSiteConfigActions, useBranchData } from '../config/SiteConfigContext';
import { isWordPressConnected } from '../config/siteConfig';

interface ContactFormProps {
  selectedCourse?: string;
  onOpenPayment?: (course: Course, mode: PaymentFlowMode) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ selectedCourse, onOpenPayment }) => {
  const config = useSiteConfig();
  const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
  const { activeBranch, setActiveBranch, currentBranchInfo } = useBranchData();
  const { phone: configPhone, phoneDisplay, workingHours, branches, contactCMS } = config;
  const availableCourses =
    config.courses && config.courses.length > 0 ? config.courses : COURSES_DATA;

  const [activeTab, setActiveTab] = useState<'consultation' | 'registration'>('registration');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState(selectedCourse || '');
  const [studentAge, setStudentAge] = useState('');
  const [preferredBranch, setPreferredBranch] = useState<'khorramshahr' | 'abadan'>(activeBranch);
  const [message, setMessage] = useState('');
  const [paymentChoice, setPaymentChoice] = useState<'tuition' | 'placement_deposit' | 'none'>('tuition');

  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [formStatus, setFormStatus] = useState<{
    success?: boolean;
    text: string;
    isPaymentTriggered?: boolean;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPreferredBranch(activeBranch);
  }, [activeBranch]);

  useEffect(() => {
    if (selectedCourse) {
      setCourse(selectedCourse);
    }
  }, [selectedCourse]);

  const toEnglishDigits = (str: string): string => {
    return str
      .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d).toString())
      .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d).toString());
  };

  const cleanWaPhone = toEnglishDigits(configPhone).replace(/\D/g, '').replace(/^0/, '98');

  const branchCourses = availableCourses.filter(
    (c) => !c.branch || c.branch === 'both' || c.branch === preferredBranch
  );
  const otherBranchCourses = availableCourses.filter(
    (c) => c.branch && c.branch !== 'both' && c.branch !== preferredBranch
  );

  const selectedCourseObj =
    availableCourses.find((c) => c.title === course) ||
    branchCourses[0] ||
    availableCourses[0];

  const placementDepositAmount = config.pricing?.placementDeposit || 150000;
  const activeTuitionAmount =
    selectedCourseObj?.tuitionFee || config.pricing?.regularTuition || 2450000;
  const activeSessionCount = selectedCourseObj?.sessionCount || 10;

  const handleBranchChange = (branch: 'khorramshahr' | 'abadan') => {
    setPreferredBranch(branch);
    setActiveBranch(branch);
    if (course) {
      const currentObj = availableCourses.find((c) => c.title === course);
      if (currentObj && currentObj.branch && currentObj.branch !== 'both' && currentObj.branch !== branch) {
        setCourse('');
      }
    }
  };

  const orderedBranches: Array<'khorramshahr' | 'abadan'> =
    preferredBranch === 'abadan' ? ['abadan', 'khorramshahr'] : ['khorramshahr', 'abadan'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNameError('');
    setPhoneError('');
    setFormStatus(null);

    let hasError = false;

    if (!fullName.trim()) {
      setNameError('لطفاً نام و نام‌خانوادگی خود را وارد کنید.');
      hasError = true;
      nameInputRef.current?.focus();
    }

    const normalizedPhone = toEnglishDigits(phone.trim()).replace(/\s|-/g, '');
    const phonePattern = /^09\d{9}$/;

    if (!phone.trim()) {
      setPhoneError('لطفاً شماره موبایل را وارد کنید.');
      if (!hasError) {
        hasError = true;
        phoneInputRef.current?.focus();
      }
    } else if (!phonePattern.test(normalizedPhone)) {
      setPhoneError('شماره موبایل نامعتبر است. نمونه صحیح: ۰۹۳۵۹۳۵۲۷۳۸');
      if (!hasError) {
        hasError = true;
        phoneInputRef.current?.focus();
      }
    }

    if (hasError) {
      return;
    }

    setIsSubmitting(true);

    const branchName =
      preferredBranch === 'abadan' ? branches.abadan.name : branches.khorramshahr.name;

    const leadPayload = {
      fullName: fullName.trim(),
      phone: normalizedPhone,
      course: course || 'مشاوره و تعیین سطح کلی',
      studentAge,
      preferredBranch,
      type: activeTab,
      paymentChoice,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const storedLeads = JSON.parse(localStorage.getItem('chang_consultation_leads') || '[]');
      storedLeads.push(leadPayload);
      localStorage.setItem('chang_consultation_leads', JSON.stringify(storedLeads));
    } catch {
      // Ignore localStorage errors
    }

    // Only submit to WordPress REST API when explicitly connected to WordPress
    if (isWordPressConnected()) {
      try {
        const wpLeadsEndpoint =
          typeof window !== 'undefined' && (window as any).CHANG_WP_LEADS_URL
            ? (window as any).CHANG_WP_LEADS_URL
            : '/wp-json/chang/v1/leads';
        fetch(wpLeadsEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(leadPayload),
        }).catch(() => {});
      } catch {
        // Ignore network errors if endpoint is unreachable
      }
    }

    setTimeout(() => {
      setIsSubmitting(false);

      if (paymentChoice !== 'none' && onOpenPayment && selectedCourseObj) {
        setFormStatus({
          success: true,
          text: `اطلاعات هنرجو ${fullName.trim()} با موفقیت ثبت شد. در حال انتقال به صفحه پرداخت آنلاین جهت ${
            paymentChoice === 'tuition' ? 'پرداخت شهریه دوره' : 'واریز بیعانه رزرو نوبت تعیین سطح'
          }...`,
          isPaymentTriggered: true,
        });

        setTimeout(() => {
          onOpenPayment(selectedCourseObj, paymentChoice);
        }, 600);
      } else {
        setFormStatus({
          success: true,
          text: `درخواست ${
            activeTab === 'registration' ? 'رزرو کلاس و پیش‌ثبت‌نام' : 'مشاوره و تعیین سطح'
          } برای ${fullName.trim()} جهت ${branchName} (${
            course || 'تعیین سطح کلی'
          }) با موفقیت ثبت گردید. کارشناسان آموزشگاه به زودی با شما تماس خواهند گرفت.`,
        });
      }

      setFullName('');
      setPhone('');
      setStudentAge('');
      setMessage('');
    }, 600);
  };

  return (
    <section
      id="contact"
      className="py-14 lg:py-20 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] transition-colors overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact Copy & Info */}
          <div className="lg:col-span-5 text-right">
            <div className="flex items-center gap-3 mb-1.5">
              <span className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858]">
                ۰۶ · {contactCMS.eyebrow}
              </span>
              {isAdminLoggedIn && (
                <button
                  type="button"
                  onClick={() => openCmsTab('contact')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer"
                >
                  <Settings2 className="w-3 h-3" />
                  <span>ویرایش بخش تماس و شعب</span>
                </button>
              )}
            </div>

            <h2 className="text-[22px] sm:text-[30px] lg:text-[36px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.42] sm:leading-[1.3] lg:leading-[1.24] mb-3.5 [text-wrap:balance]">
              {contactCMS.titleLine1}{' '}
              <span className="text-[#BF1C2C] dark:text-[#E04858]">{contactCMS.titleAccent}</span>
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85] sm:leading-[1.72] mb-8">
              {contactCMS.description}
            </p>

            <dl className="space-y-4">
              {/* Direct Phone & Quick WhatsApp Row */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 flex flex-col gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858] flex items-center justify-center shrink-0">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <dt className="text-[12px] text-[#525250] dark:text-[#B8B0A6] font-medium mb-0.5">
                      شماره تماس مستقیم و مشاوره
                    </dt>
                    <dd className="text-[17px] sm:text-[18px] font-black text-[#141414] dark:text-white flex flex-wrap items-center justify-between gap-2">
                      <a
                        href={`tel:${configPhone}`}
                        dir="ltr"
                        className="hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors font-mono tabular-nums"
                      >
                        {phoneDisplay}
                      </a>
                      <a
                        href={`tel:${configPhone}`}
                        className="inline-flex items-center gap-1 text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] hover:underline whitespace-nowrap"
                      >
                        <span>تماس تلفنی</span>
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="pt-3.5 border-t border-[#ECEBE8] dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
                  {orderedBranches.map((bKey) => {
                    const branch = branches[bKey];
                    const isSelected = preferredBranch === bKey;
                    return (
                      <a
                        key={bKey}
                        href={`https://wa.me/${cleanWaPhone}?text=${encodeURIComponent(
                          `سلام، برای مشاوره ثبت‌نام و تعیین سطح در آموزشگاه موسیقی چنگ (${branch.name}) پیام می‌دهم.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-[12px] font-bold text-center leading-snug transition-colors ${
                          isSelected
                            ? 'bg-[#BF1C2C]/8 dark:bg-[#BF1C2C]/15 border-[#BF1C2C] text-[#141414] dark:text-white'
                            : 'bg-[#FCFCFB] dark:bg-[#0B0909] border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[#141414] dark:text-white'
                        }`}
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#BF1C2C] shrink-0" />
                        <span>واتساپ مشاور {branch.city}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#525250] shrink-0" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Branch Address Cards (Active Branch Ordered & Highlighted First) */}
              {orderedBranches.map((bKey) => {
                const branch = branches[bKey];
                const isSelected = preferredBranch === bKey;
                const Icon = bKey === 'khorramshahr' ? MapPin : Building2;
                return (
                  <div
                    key={bKey}
                    className={`p-5 rounded-2xl bg-white dark:bg-[#141110] border flex items-start gap-3.5 transition-colors ${
                      isSelected
                        ? 'border-[#BF1C2C] dark:border-[#E04858]'
                        : 'border-[#ECEBE8] dark:border-white/10'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#BF1C2C] text-white'
                          : 'bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <dt className="text-[13px] font-extrabold text-[#BF1C2C] dark:text-[#E04858]">
                          {branch.name}
                        </dt>
                        <span
                          className={`text-[11px] font-bold ${
                            isSelected
                              ? 'text-[#BF1C2C] dark:text-[#E04858]'
                              : 'text-[#525250] dark:text-[#B8B0A6]'
                          }`}
                        >
                          {isSelected ? 'شعبه فعال انتخابی' : branch.isMain ? 'دفتر مرکزی' : 'شعبه فعال'}
                        </span>
                      </div>
                      <dd className="text-[14px] font-bold text-[#141414] dark:text-white leading-relaxed mb-2.5">
                        {branch.address}
                      </dd>
                      {branch.instagram && (
                        <a
                          href={branch.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6] hover:text-[#BF1C2C] dark:hover:text-[#E04858]"
                        >
                          <Instagram className="w-3.5 h-3.5" />
                          <span>
                            اینستاگرام {branch.city} ({branch.instagramId}@)
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Working Hours */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <dt className="text-[12px] text-[#525250] dark:text-[#B8B0A6] font-medium mb-0.5">
                    ساعات فعالیت و پذیرش
                  </dt>
                  <dd className="text-[14px] font-bold text-[#141414] dark:text-white">
                    {workingHours}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7 bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 rounded-2xl p-5 sm:p-8 lg:p-10">
            {/* Header Mode Switcher */}
            <div className="mb-6 p-1.5 bg-[#FCFCFB] dark:bg-[#0B0909] rounded-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 border border-[#ECEBE8] dark:border-white/10">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('registration');
                  setPaymentChoice('tuition');
                }}
                className={`flex-1 py-2.5 px-3 rounded-lg text-[12.5px] sm:text-[14px] font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                  activeTab === 'registration'
                    ? 'bg-[#BF1C2C] text-white'
                    : 'text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white'
                }`}
              >
                <CreditCard className="w-4 h-4 shrink-0" />
                <span>ثبت‌نام دوره و شهریه</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('consultation');
                  setPaymentChoice('placement_deposit');
                }}
                className={`flex-1 py-2.5 px-3 rounded-lg text-[12.5px] sm:text-[14px] font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                  activeTab === 'consultation'
                    ? 'bg-[#141414] dark:bg-[#f5f0ea] text-white dark:text-[#141414]'
                    : 'text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white'
                }`}
              >
                <CalendarCheck className="w-4 h-4 shrink-0" />
                <span>رزرو تعیین سطح و بیعانه</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5 text-right">
              {/* Branch Selection Tabs */}
              <div>
                <label className="block text-[14px] font-bold text-[#141414] dark:text-white mb-2">
                  انتخاب شعبه مورد نظر برای هماهنگی و کلاس <span className="text-[#BF1C2C]">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3" role="radiogroup" aria-label="انتخاب شعبه">
                  {(['abadan', 'khorramshahr'] as const).map((bKey) => {
                    const branch = branches[bKey];
                    const isSelected = preferredBranch === bKey;
                    return (
                      <button
                        key={bKey}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleBranchChange(bKey)}
                        className={`p-3.5 rounded-xl border text-right transition-colors flex flex-col justify-between cursor-pointer ${
                          isSelected
                            ? 'border-[#BF1C2C] bg-[#BF1C2C]/5 dark:bg-[#BF1C2C]/15 text-[#141414] dark:text-white'
                            : 'border-[#ECEBE8] dark:border-white/10 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#525250] dark:text-[#B8B0A6]'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full mb-1">
                          <span className="font-bold text-[14px]">{branch.name}</span>
                          <span
                            className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${
                              isSelected
                                ? 'border-[#BF1C2C] bg-[#BF1C2C]'
                                : 'border-[#525250]'
                            }`}
                          >
                            {isSelected && (
                              <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            )}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#525250] dark:text-[#B8B0A6]">
                          {branch.address}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label htmlFor="full-name" className="block text-[14px] font-bold text-[#141414] dark:text-white mb-1.5">
                  نام و نام‌خانوادگی هنرجو <span className="text-[#BF1C2C]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#525250] dark:text-[#B8B0A6]">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    ref={nameInputRef}
                    id="full-name"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="مثلاً: مریم احمدی"
                    className={`w-full pr-10 pl-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border text-[15px] text-[#141414] dark:text-white transition-colors focus:outline-none focus:ring-2 ${
                      nameError
                        ? 'border-red-500 focus:ring-red-500/20'
                        : 'border-[#ECEBE8] dark:border-white/15 focus:border-[#BF1C2C] focus:ring-[#BF1C2C]/20'
                    }`}
                    required
                  />
                </div>
                {nameError && (
                  <p className="mt-1.5 text-[13px] text-red-600 flex items-center gap-1 font-medium" aria-live="polite">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{nameError}</span>
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-[14px] font-bold text-[#141414] dark:text-white mb-1.5">
                  شماره موبایل برای تماس و هماهنگی <span className="text-[#BF1C2C]">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#525250] dark:text-[#B8B0A6]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    ref={phoneInputRef}
                    id="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    enterKeyHint="next"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09359352738"
                    className={`w-full pr-10 pl-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border text-[15px] text-right text-[#141414] dark:text-white transition-colors focus:outline-none focus:ring-2 ${
                      phoneError
                        ? 'border-red-500 focus:ring-red-500/20'
                        : 'border-[#ECEBE8] dark:border-white/15 focus:border-[#BF1C2C] focus:ring-[#BF1C2C]/20'
                    }`}
                    required
                  />
                </div>
                {phoneError && (
                  <p className="mt-1.5 text-[13px] text-red-600 flex items-center gap-1 font-medium" aria-live="polite">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{phoneError}</span>
                  </p>
                )}
              </div>

              {/* Course & Age row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="course-select" className="block text-[14px] font-bold text-[#141414] dark:text-white mb-1.5">
                    ساز یا دوره مورد نظر
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#525250] dark:text-[#B8B0A6]">
                      <Music2 className="w-4 h-4" />
                    </div>
                    <select
                      id="course-select"
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      className="w-full pr-10 pl-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[14px] text-[#141414] dark:text-white focus:outline-none focus:border-[#BF1C2C] focus:ring-2 focus:ring-[#BF1C2C]/20"
                    >
                      <option value="">هنوز تصمیم نگرفته‌ام (مشاوره کلی {currentBranchInfo.name})</option>
                      {branchCourses.length > 0 && (
                        <optgroup label={`دوره‌های ${preferredBranch === 'abadan' ? branches.abadan.name : branches.khorramshahr.name}`}>
                          {branchCourses.map((c) => (
                            <option key={c.id} value={c.title}>
                              {c.title} (شهریه: {(c.tuitionFee || config.pricing?.regularTuition || 2450000).toLocaleString('fa-IR')} تومان)
                            </option>
                          ))}
                        </optgroup>
                      )}
                      {otherBranchCourses.length > 0 && (
                        <optgroup label={`دوره‌های ${preferredBranch === 'abadan' ? branches.khorramshahr.name : branches.abadan.name}`}>
                          {otherBranchCourses.map((c) => (
                            <option key={c.id} value={c.title}>
                              {c.title} — {c.branch === 'abadan' ? branches.abadan.name : branches.khorramshahr.name} ({(c.tuitionFee || config.pricing?.regularTuition || 2450000).toLocaleString('fa-IR')} تومان)
                            </option>
                          ))}
                        </optgroup>
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="student-age" className="block text-[14px] font-bold text-[#141414] dark:text-white mb-1.5">
                    سن هنرجو (سال)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#525250] dark:text-[#B8B0A6]">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <input
                      id="student-age"
                      type="number"
                      inputMode="numeric"
                      enterKeyHint="next"
                      min="3"
                      max="99"
                      value={studentAge}
                      onChange={(e) => setStudentAge(e.target.value)}
                      placeholder="مثلاً: ۱۲"
                      className="w-full pr-10 pl-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[14px] text-[#141414] dark:text-white focus:outline-none focus:border-[#BF1C2C] focus:ring-2 focus:ring-[#BF1C2C]/20"
                    />
                  </div>
                </div>
              </div>

              {/* Dynamic Payment Option Box */}
              <div className="p-4 rounded-2xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 space-y-2.5">
                <label className="block text-[13px] font-bold text-[#141414] dark:text-white">
                  شیوه ثبت درخواست و پرداخت در شاپرک:
                </label>

                <div className="space-y-2">
                  <label
                    onClick={() => setPaymentChoice('tuition')}
                    className={`cursor-pointer p-3.5 rounded-xl border flex items-center justify-between transition-colors ${
                      paymentChoice === 'tuition'
                        ? 'border-[#BF1C2C] bg-white dark:bg-[#141110]'
                        : 'border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          paymentChoice === 'tuition' ? 'border-[#BF1C2C]' : 'border-[#525250]'
                        }`}
                      >
                        {paymentChoice === 'tuition' && (
                          <div className="w-2 h-2 rounded-full bg-[#BF1C2C]" />
                        )}
                      </div>
                      <div>
                        <span className="text-[13px] font-bold text-[#141414] dark:text-white block">
                          پرداخت مستقیم شهریه دوره (ثبت‌نام قطعی)
                        </span>
                        <span className="text-[11px] text-[#525250] dark:text-[#B8B0A6]">
                          شهریه مصوب ترم {activeSessionCount.toLocaleString('fa-IR')} جلسه‌ای
                        </span>
                      </div>
                    </div>
                    <span className="font-black text-[14px] text-[#BF1C2C] dark:text-[#E04858] tabular-nums">
                      {activeTuitionAmount.toLocaleString('fa-IR')} تومان
                    </span>
                  </label>

                  <label
                    onClick={() => setPaymentChoice('placement_deposit')}
                    className={`cursor-pointer p-3.5 rounded-xl border flex items-center justify-between transition-colors ${
                      paymentChoice === 'placement_deposit'
                        ? 'border-[#BF1C2C] bg-white dark:bg-[#141110]'
                        : 'border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          paymentChoice === 'placement_deposit' ? 'border-[#BF1C2C]' : 'border-[#525250]'
                        }`}
                      >
                        {paymentChoice === 'placement_deposit' && (
                          <div className="w-2 h-2 rounded-full bg-[#BF1C2C]" />
                        )}
                      </div>
                      <div>
                        <span className="text-[13px] font-bold text-[#141414] dark:text-white block">
                          بیعانه رزرو نوبت تعیین سطح تخصصی
                        </span>
                        <span className="text-[11px] text-[#525250] dark:text-[#B8B0A6]">
                          کسر کامل از شهریه پس از ثبت‌نام
                        </span>
                      </div>
                    </div>
                    <span className="font-black text-[14px] text-[#141414] dark:text-white tabular-nums">
                      {placementDepositAmount.toLocaleString('fa-IR')} تومان
                    </span>
                  </label>

                  <label
                    onClick={() => setPaymentChoice('none')}
                    className={`cursor-pointer p-3 rounded-xl border flex items-center gap-2.5 transition-colors ${
                      paymentChoice === 'none'
                        ? 'border-[#141414] dark:border-white bg-white dark:bg-[#141110]'
                        : 'border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]/50'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        paymentChoice === 'none' ? 'border-[#141414] dark:border-white' : 'border-[#525250]'
                      }`}
                    >
                      {paymentChoice === 'none' && (
                        <div className="w-2 h-2 rounded-full bg-[#141414] dark:bg-white" />
                      )}
                    </div>
                    <span className="text-[12px] text-[#525250] dark:text-[#B8B0A6]">
                      فقط تماس تلفنی و هماهنگی حضوری (بدون پرداخت آنلاین در این مرحله)
                    </span>
                  </label>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="user-message" className="block text-[14px] font-bold text-[#141414] dark:text-white mb-1.5">
                  پرسش یا توضیحات تکمیلی (اختیاری)
                </label>
                <textarea
                  id="user-message"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="تجربه قبلی موسیقی، زمان ترجیحی تماس یا کلاس و..."
                  className="w-full px-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[14px] text-[#141414] dark:text-white focus:outline-none focus:border-[#BF1C2C] focus:ring-2 focus:ring-[#BF1C2C]/20 resize-y"
                />
              </div>

              {/* Status Message */}
              {formStatus && (
                <div
                  className="p-4 rounded-xl flex items-start gap-3 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-white border border-[#BF1C2C]"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#BF1C2C] shrink-0 mt-0.5" />
                  <p className="text-[14px] leading-relaxed font-medium">{formStatus.text}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-[15px] font-bold text-white bg-[#BF1C2C] hover:bg-[#9E1523] transition-colors disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? (
                  <span>در حال پردازش و ثبت...</span>
                ) : paymentChoice !== 'none' ? (
                  <>
                    <span>
                      {paymentChoice === 'tuition'
                        ? 'انتقال به صفحه پرداخت زرین‌پال'
                        : `واریز بیعانه ${placementDepositAmount.toLocaleString('fa-IR')} تومانی تعیین سطح در شاپرک`}
                    </span>
                    <ArrowLeft className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span>ثبت درخواست مشاوره و تعیین سطح</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 pt-2 text-[12px] text-[#525250] dark:text-[#B8B0A6]">
                <ShieldCheck className="w-4 h-4 text-[#BF1C2C]" />
                <span>اطلاعات تماس شما به صورت محرمانه نزد آموزشگاه چنگ محفوظ است.</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
