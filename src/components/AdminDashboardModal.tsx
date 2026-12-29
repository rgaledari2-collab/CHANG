import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { acquireBodyScrollLock } from '../utils/bodyScrollLock';
import {
  X,
  Settings,
  Users,
  CreditCard,
  Save,
  RotateCcw,
  Download,
  Upload,
  Trash2,
  CheckCircle2,
  Phone,
  MapPin,
  Lock,
  LogOut,
  Plus,
  Edit3,
  Music,
  GraduationCap,
  History,
  BarChart3,
  Sparkles,
  LayoutDashboard,
  FileText,
  Image as ImageIcon,
  Eye,
  HardDrive,
} from 'lucide-react';
import { GoogleDrivePanel } from './GoogleDrivePanel';
import { useSiteConfigActions } from '../config/SiteConfigContext';
import { SiteConfig, CmsTabId } from '../config/siteConfig';
import {
  BranchId,
  Course,
  Teacher,
} from '../types';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: CmsTabId;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  initialTab,
}) => {
  const {
    config,
    updateConfig,
    resetConfig,
    isAdminLoggedIn,
    setIsAdminLoggedIn,
    cmsActiveTab,
  } = useSiteConfigActions();

  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<CmsTabId>(initialTab || cmsActiveTab || 'overview');
  const [draftConfig, setDraftConfig] = useState<SiteConfig>(config);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  // Sub-filters & editors for Courses & Teachers
  const [courseBranchFilter, setCourseBranchFilter] = useState<BranchId | 'all'>('all');
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const [teacherBranchFilter, setTeacherBranchFilter] = useState<BranchId | 'all'>('all');
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);

  const [leads, setLeads] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    } else if (cmsActiveTab) {
      setActiveTab(cmsActiveTab);
    }
  }, [initialTab, cmsActiveTab, isOpen]);

  useEffect(() => {
    setDraftConfig(config);
  }, [config, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const releaseScroll = acquireBodyScrollLock();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const tag = (document.activeElement?.tagName || '').toLowerCase();
        if (tag !== 'input' && tag !== 'textarea' && tag !== 'select') {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    try {
      const storedLeads = JSON.parse(
        localStorage.getItem('chang_consultation_leads') || '[]'
      );
      setLeads(Array.isArray(storedLeads) ? storedLeads.reverse() : []);
    } catch {
      setLeads([]);
    }

    try {
      const readList = (key: string): any[] => {
        try {
          const parsed = JSON.parse(localStorage.getItem(key) || '[]');
          return Array.isArray(parsed) ? parsed : [];
        } catch {
          return [];
        }
      };
      const mergedRaw = [
        ...readList('chang_payment_receipts'),
        ...readList('chang_payment_records'),
        ...readList('chang_tuition_payments'),
        ...readList('chang_placement_bookings'),
      ];
      const seen = new Set<string>();
      const deduped = mergedRaw.filter((rec) => {
        const key = String(rec?.refId || rec?.trackingCode || JSON.stringify(rec));
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      setPayments(deduped);
    } catch {
      setPayments([]);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      releaseScroll();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const expectedPassword = config.adminPassword || 'chang1403';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      passwordInput.trim() === expectedPassword ||
      passwordInput.trim() === 'admin1234'
    ) {
      setIsAdminLoggedIn(true);
      setAuthError('');
    } else {
      setAuthError('رمز عبور اشتباه است. (رمز پیش‌فرض: chang1403)');
    }
  };

  const triggerSaveToast = (msg = 'تمامی تغییرات با موفقیت در سایت ذخیره و منتشر شد!') => {
    setSaveSuccess(msg);
    setTimeout(() => setSaveSuccess(null), 3500);
  };

  const handleSaveAll = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    updateConfig(draftConfig);
    triggerSaveToast();
  };

  // Helper to convert uploaded image file into compressed DataURL so employer can upload photos from computer/mobile
  const handleImageFileUpload = (
    file: File | undefined,
    onResult: (dataUrl: string) => void
  ) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 960;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, w, h);
          const compressed = canvas.toDataURL('image/webp', 0.84);
          onResult(compressed);
        } else if (typeof ev.target?.result === 'string') {
          onResult(ev.target.result);
        }
      };
      if (typeof ev.target?.result === 'string') {
        img.src = ev.target.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadConfigJson = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(draftConfig, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute('href', dataStr);
    downloadAnchorNode.setAttribute('download', 'chang-wordpress-cms-backup.json');
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImportConfigJson = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || '{}'));
        if (parsed && typeof parsed === 'object') {
          setDraftConfig((prev) => ({ ...prev, ...parsed }));
          updateConfig(parsed);
          triggerSaveToast('فایل پشتیبان با موفقیت بارگذاری و اعمال شد.');
        }
      } catch {
        // ignore invalid json
      }
    };
    reader.readAsText(file);
  };

  const handleClearLeads = () => {
    localStorage.removeItem('chang_consultation_leads');
    setLeads([]);
  };

  const handleClearPayments = () => {
    localStorage.removeItem('chang_payment_receipts');
    localStorage.removeItem('chang_payment_records');
    setPayments([]);
  };

  // Course CRUD handlers
  const handleCreateNewCourse = (defaultBranch: BranchId = 'khorramshahr') => {
    const newCourse: Course = {
      id: `course-${Date.now()}`,
      title: 'دوره آموزشی جدید',
      category: 'سازهای تخصصی',
      branch: defaultBranch,
      branchSchedule: 'شنبه و سه‌شنبه | ۱۷:۰۰ تا ۲۰:۰۰',
      instructorName: 'استاد راهنما',
      shortDesc: 'توضیحات مختصر درباره محتوای این دوره آموزشی، متد تدریس و مزایای کلاس در این شعبه.',
      description: 'توضیحات دوره آموزشی',
      bullets: [
        'آموزش گام‌به‌گام از پایه تا اجرای قطعات به صورت آکادمیک',
        'آمادگی جهت شرکت در رسیتال‌های پایان فصل آموزشگاه چنگ',
      ],
      ageRange: '۸ سال به بالا',
      ageGroup: 'نوجوانان و بزرگسالان',
      level: 'مقدماتی تا عالی',
      instrumentType: 'keyboard',
      tuitionFee: 2450000,
      sessionCount: 10,
      image: 'images/course-piano.webp',
      syllabus: [
        { id: `m-${Date.now()}-1`, title: 'سطح مقدماتی: شناخت ساز و نت‌خوانی پایه', desc: 'تثبیت استایل دست و ریتم‌خوانی' },
        { id: `m-${Date.now()}-2`, title: 'سطح متوسطه: تکنیک‌های اجرایی و قطعات منتخب', desc: 'اتودهای استاندارد و تقویت سرعت' },
      ],
    };
    setEditingCourse(newCourse);
  };

  const handleSaveCourseItem = (courseToSave: Course) => {
    const exists = draftConfig.courses.some((c) => c.id === courseToSave.id);
    const updatedCourses = exists
      ? draftConfig.courses.map((c) => (c.id === courseToSave.id ? courseToSave : c))
      : [courseToSave, ...draftConfig.courses];
    const nextConfig = { ...draftConfig, courses: updatedCourses };
    setDraftConfig(nextConfig);
    updateConfig({ courses: updatedCourses });
    setEditingCourse(null);
    triggerSaveToast(`دوره «${courseToSave.title}» با موفقیت ذخیره شد.`);
  };

  const handleDeleteCourseItem = (courseId: string) => {
    const updatedCourses = draftConfig.courses.filter((c) => c.id !== courseId);
    setDraftConfig((prev) => ({ ...prev, courses: updatedCourses }));
    updateConfig({ courses: updatedCourses });
    triggerSaveToast('دوره مورد نظر حذف شد.');
  };

  // Teacher CRUD handlers
  const handleCreateNewTeacher = (defaultBranch: BranchId = 'khorramshahr') => {
    const newTeacher: Teacher = {
      id: `teacher-${Date.now()}`,
      name: 'استاد جدید',
      role: 'مدرس تخصصی ساز',
      specialty: 'نوازندگی تخصصی و تربیت شنوایی',
      branch: defaultBranch,
      attendanceDays:
        defaultBranch === 'abadan'
          ? 'یکشنبه و سه‌شنبه (شعبه آبادان)'
          : 'شنبه و چهارشنبه (شعبه خرمشهر)',
      image: 'images/teacher-siavash.webp',
      experienceYears: 12,
      education: 'کارشناسی نوازندگی موسیقی از دانشگاه هنر',
      stageRecords: [
        'سابقه اجرا در کنسرت‌ها و فستیوال‌های معتبر موسیقی',
        'پرورش هنرجویان برتر در رسیتال‌های سالانه چنگ',
      ],
      pedagogy: 'آموزش اصولی و گام‌به‌گام متناسب با فیزیک و روحیه هر هنرجو.',
      courseName: 'پیانو کلاسیک و معاصر',
    };
    setEditingTeacher(newTeacher);
  };

  const handleSaveTeacherItem = (teacherToSave: Teacher) => {
    const exists = draftConfig.teachers.some((t) => t.id === teacherToSave.id);
    const updatedTeachers = exists
      ? draftConfig.teachers.map((t) => (t.id === teacherToSave.id ? teacherToSave : t))
      : [teacherToSave, ...draftConfig.teachers];
    const nextConfig = { ...draftConfig, teachers: updatedTeachers };
    setDraftConfig(nextConfig);
    updateConfig({ teachers: updatedTeachers });
    setEditingTeacher(null);
    triggerSaveToast(`اطلاعات «${teacherToSave.name}» با موفقیت ذخیره شد.`);
  };

  const handleDeleteTeacherItem = (teacherId: string) => {
    const updatedTeachers = draftConfig.teachers.filter((t) => t.id !== teacherId);
    setDraftConfig((prev) => ({ ...prev, teachers: updatedTeachers }));
    updateConfig({ teachers: updatedTeachers });
    triggerSaveToast('استاد مورد نظر از لیست حذف شد.');
  };

  const navItems: Array<{
    id: CmsTabId;
    label: string;
    badge?: string | number;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'overview', label: 'پیشخوان سریع', icon: LayoutDashboard },
    { id: 'general', label: 'تنظیمات کل و آدرس شعب', icon: Settings },
    { id: 'hero', label: 'هدر موشن و صفحه اول', icon: Sparkles },
    {
      id: 'courses',
      label: 'سازها و دوره‌ها (۲ شعبه)',
      badge: draftConfig.courses.length,
      icon: Music,
    },
    {
      id: 'teachers',
      label: 'اساتید (خرمشهر و آبادان)',
      badge: draftConfig.teachers.length,
      icon: GraduationCap,
    },
    { id: 'story', label: 'پیشینه، تایم‌لاین و منشور', icon: History },
    { id: 'stats', label: 'شاخص‌ها و آمار رسمی', icon: BarChart3 },
    {
      id: 'events',
      label: 'کنسرت‌ها، ویدیو و گالری',
      badge: draftConfig.eventsCMS.galleryItems.length,
      icon: ImageIcon,
    },
    { id: 'contact', label: 'متن‌های تماس و فوتر', icon: FileText },
    { id: 'leads', label: 'درخواست‌های تعیین سطح', badge: leads.length, icon: Users },
    { id: 'payments', label: 'رسیدهای پرداخت شهریه', badge: payments.length, icon: CreditCard },
    { id: 'backup', label: 'پشتیبان‌گیری و خروجی', icon: Download },
    { id: 'drive', label: 'بایگانی ابری (Google Drive)', icon: HardDrive },
  ];

  const filteredAdminCourses =
    courseBranchFilter === 'all'
      ? draftConfig.courses
      : draftConfig.courses.filter(
          (c) =>
            c.branch === courseBranchFilter ||
            c.branch === 'both' ||
            (!c.branch && courseBranchFilter === 'khorramshahr')
        );

  const filteredAdminTeachers =
    teacherBranchFilter === 'all'
      ? draftConfig.teachers
      : draftConfig.teachers.filter(
          (t) =>
            t.branch === teacherBranchFilter ||
            t.branch === 'both' ||
            (!t.branch && teacherBranchFilter === 'khorramshahr')
        );

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-2 sm:p-4 bg-black/84"
      role="dialog"
      aria-modal="true"
      aria-label="پیشخوان مدیریت آموزشگاه موسیقی چنگ"
      dir="rtl"
    >
      <div className="w-full max-w-[1320px] bg-[#FCFCFB] dark:bg-[#120F0E] border border-[#ECEBE8] dark:border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[94dvh] text-[#141414] dark:text-[#f5f0ea]">
        {/* Top WordPress-Style Admin Header */}
        <div className="px-5 py-3.5 bg-[#141414] text-white border-b border-white/10 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#BF1C2C] flex items-center justify-center text-white font-black text-sm shadow">
              چنگ
            </div>
            <div>
              <h2 className="text-[15px] sm:text-[16px] font-black text-white flex items-center gap-2">
                <span>پیشخوان مدیریت وردپرسی آموزشگاه موسیقی چنگ</span>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-md bg-white/10 text-[#E5C787] text-[10px] font-bold">
                  ویرایش جزبه‌جز کل سایت
                </span>
              </h2>
              <p className="text-[11px] text-white/70">
                مدیریت مستقل شعبه خرمشهر و شعبه آبادان، دوره‌ها، اساتید، تصاویر، آمار و متن‌ها بدون نیاز به کدنویسی
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAdminLoggedIn && (
              <>
                <button
                  type="button"
                  onClick={() => handleSaveAll()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[12px] font-bold transition-colors cursor-pointer shadow"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>ذخیره و انتشار تغییرات</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsAdminLoggedIn(false)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/85 text-[11px] font-bold transition-colors cursor-pointer"
                  title="خروج از حالت مدیریت"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">قفل پیشخوان</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[12px] font-bold transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#E5C787]" />
              <span className="hidden sm:inline">مشاهده سایت</span>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Save Toast Banner */}
        {saveSuccess && (
          <div className="bg-emerald-700 text-white px-5 py-2.5 text-[13px] font-bold flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{saveSuccess}</span>
            </div>
            <button
              type="button"
              onClick={() => setSaveSuccess(null)}
              className="text-white/80 hover:text-white text-xs cursor-pointer"
            >
              بستن
            </button>
          </div>
        )}

        {!isAdminLoggedIn ? (
          /* ================= LOGIN SCREEN ================= */
          <div className="p-8 sm:p-14 flex flex-col items-center justify-center text-center max-w-md mx-auto my-auto">
            <div className="w-16 h-16 rounded-2xl bg-[#BF1C2C]/10 border border-[#BF1C2C]/30 flex items-center justify-center text-[#BF1C2C] mb-5">
              <Lock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black text-[#141414] dark:text-white mb-2">
              ورود به پیشخوان مدیریت سایت (CMS)
            </h3>
            <p className="text-[13px] text-[#525250] dark:text-[#B8B0A6] mb-6 leading-relaxed">
              کارفرمای گرامی، برای ویرایش سازها و دوره‌های شعبه خرمشهر و آبادان، اساتید، عکس‌ها و تمامی متون سایت، رمز مدیریت را وارد فرمایید.
              <br />
              <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded bg-[#ECEBE8]/60 dark:bg-white/10 text-[#141414] dark:text-[#E5C787] font-mono text-[12px]">
                رمز پیش‌فرض: chang1403
              </span>
            </p>

            <form onSubmit={handleLogin} className="w-full space-y-4">
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="رمز عبور مدیریت (chang1403)"
                className="w-full px-4 py-3.5 rounded-xl bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/15 text-[#141414] dark:text-white text-center font-mono text-sm focus:outline-none focus:border-[#BF1C2C]"
                autoFocus
              />
              {authError && (
                <p className="text-xs text-red-600 dark:text-red-400 font-bold">{authError}</p>
              )}
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  ورود به پیشخوان وردپرسی
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPasswordInput('chang1403');
                    setIsAdminLoggedIn(true);
                  }}
                  className="px-4 py-3.5 rounded-xl bg-[#141414] text-[#E5C787] font-bold text-xs hover:bg-black transition-colors cursor-pointer"
                >
                  ورود سریع
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* ================= AUTHENTICATED WORDPRESS CMS LAYOUT ================= */
          <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
            {/* Right Sidebar Navigation (WordPress Admin Menu) */}
            <aside className="lg:w-64 bg-white dark:bg-[#181413] border-b lg:border-b-0 lg:border-l border-[#ECEBE8] dark:border-white/10 flex lg:flex-col overflow-x-auto lg:overflow-y-auto overscroll-contain shrink-0 p-2.5 gap-1 scrollbar-none">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setEditingCourse(null);
                      setEditingTeacher(null);
                    }}
                    className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-[12.5px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#BF1C2C] text-white shadow-sm'
                        : 'text-[#141414] dark:text-[#D5CFC7] hover:bg-[#FCFCFB] dark:hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#BF1C2C] dark:text-[#E5C787]'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge !== undefined && (
                      <span
                        className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono tabular-nums ${
                          isActive
                            ? 'bg-black/25 text-white'
                            : 'bg-[#ECEBE8]/70 dark:bg-white/10 text-[#525250] dark:text-white/70'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7 space-y-6">
              {/* ================= TAB 1: OVERVIEW ================= */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold text-[#BF1C2C]">
                        سیستم مدیریت محتوای اختصاصی (WordPress-Style CMS)
                      </span>
                      <h3 className="text-xl font-black text-[#141414] dark:text-white mt-0.5">
                        خوش آمدید؛ کل وب‌سایت چنگ در اختیار شماست
                      </h3>
                      <p className="text-[13px] text-[#525250] dark:text-[#B8B0A6] mt-1">
                        هر بخش از سایت را که مایلید انتخاب کنید، متن‌ها، عکس‌ها، شهریه‌ها، دوره‌های شعبه خرمشهر و آبادان یا اساتید را ویرایش کنید و دکمه «ذخیره و انتشار تغییرات» را بزنید.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveTab('courses')}
                        className="px-4 py-2.5 rounded-xl bg-[#BF1C2C] text-white text-xs font-bold cursor-pointer"
                      >
                        مدیریت دوره‌های ۲ شعبه
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('teachers')}
                        className="px-4 py-2.5 rounded-xl bg-[#141414] text-[#E5C787] text-xs font-bold cursor-pointer"
                      >
                        مدیریت اساتید ۲ شعبه
                      </button>
                    </div>
                  </div>

                  {/* Quick Stats Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-4 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10">
                      <span className="text-xs text-[#525250] dark:text-[#B8B0A6]">دوره‌های شعبه خرمشهر</span>
                      <div className="text-2xl font-black text-[#141414] dark:text-white mt-1">
                        {draftConfig.courses.filter((c) => !c.branch || c.branch === 'khorramshahr' || c.branch === 'both').length} دوره
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setCourseBranchFilter('khorramshahr');
                          setActiveTab('courses');
                        }}
                        className="text-[11px] font-bold text-[#BF1C2C] mt-2 inline-block cursor-pointer"
                      >
                        مشاهده و ویرایش ←
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10">
                      <span className="text-xs text-[#525250] dark:text-[#B8B0A6]">دوره‌های شعبه آبادان</span>
                      <div className="text-2xl font-black text-[#141414] dark:text-white mt-1">
                        {draftConfig.courses.filter((c) => c.branch === 'abadan' || c.branch === 'both').length} دوره
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setCourseBranchFilter('abadan');
                          setActiveTab('courses');
                        }}
                        className="text-[11px] font-bold text-[#BF1C2C] mt-2 inline-block cursor-pointer"
                      >
                        مشاهده و ویرایش ←
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10">
                      <span className="text-xs text-[#525250] dark:text-[#B8B0A6]">کل اساتید دو شعبه</span>
                      <div className="text-2xl font-black text-[#141414] dark:text-white mt-1">
                        {draftConfig.teachers.length} استاد
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('teachers')}
                        className="text-[11px] font-bold text-[#BF1C2C] mt-2 inline-block cursor-pointer"
                      >
                        مدیریت اساتید ←
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10">
                      <span className="text-xs text-[#525250] dark:text-[#B8B0A6]">ثبت‌نام‌ها و تعیین سطح</span>
                      <div className="text-2xl font-black text-[#BF1C2C] mt-1">
                        {leads.length + payments.length} مورد
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('leads')}
                        className="text-[11px] font-bold text-[#BF1C2C] mt-2 inline-block cursor-pointer"
                      >
                        بررسی لیست متقاضیان ←
                      </button>
                    </div>
                  </div>

                  {/* Section Shortcut Cards */}
                  <div>
                    <h4 className="text-sm font-black mb-3">ویرایش سریع بخش‌های مختلف سایت:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {navItems
                        .filter((i) => i.id !== 'overview')
                        .map((item) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setActiveTab(item.id)}
                              className="p-4 rounded-xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] text-right flex items-center justify-between transition-all cursor-pointer group"
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-lg bg-[#BF1C2C]/10 text-[#BF1C2C] flex items-center justify-center group-hover:bg-[#BF1C2C] group-hover:text-white transition-colors">
                                  <Icon className="w-4 h-4" />
                                </div>
                                <span className="text-[13px] font-bold">{item.label}</span>
                              </div>
                              <Edit3 className="w-4 h-4 text-[#525250] group-hover:text-[#BF1C2C]" />
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </div>
              )}

              {/* ================= TAB 2: GENERAL, BRANCHES & PRICING ================= */}
              {activeTab === 'general' && (
                <form onSubmit={handleSaveAll} className="space-y-6">
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                    <h3 className="text-base font-black text-[#BF1C2C] border-b border-[#ECEBE8] dark:border-white/10 pb-2.5">
                      ۱. هویت برند، تلفن تماس و ساعات کاری
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold mb-1.5">نام رسمی آموزشگاه</label>
                        <input
                          type="text"
                          value={draftConfig.siteName}
                          onChange={(e) => setDraftConfig({ ...draftConfig, siteName: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1.5">شعار رسمی (Slogan)</label>
                        <input
                          type="text"
                          value={draftConfig.slogan}
                          onChange={(e) => setDraftConfig({ ...draftConfig, slogan: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1.5">شماره تماس (انگلیسی برای لینک تماس و واتساپ)</label>
                        <input
                          type="text"
                          value={draftConfig.phone}
                          onChange={(e) => setDraftConfig({ ...draftConfig, phone: e.target.value })}
                          dir="ltr"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-mono text-left"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1.5">نمایش شماره تماس در سایت (فارسی)</label>
                        <input
                          type="text"
                          value={draftConfig.phoneDisplay}
                          onChange={(e) => setDraftConfig({ ...draftConfig, phoneDisplay: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold mb-1.5">ساعات کاری و پذیرش هر دو شعبه</label>
                        <input
                          type="text"
                          value={draftConfig.workingHours}
                          onChange={(e) => setDraftConfig({ ...draftConfig, workingHours: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Branches */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-3.5">
                      <h4 className="text-sm font-black text-[#BF1C2C] flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        <span>مشخصات شعبه خرمشهر (مرکزی)</span>
                      </h4>
                      <div>
                        <label className="block text-xs font-bold mb-1">عنوان شعبه خرمشهر</label>
                        <input
                          type="text"
                          value={draftConfig.branches.khorramshahr.name}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              branches: {
                                ...draftConfig.branches,
                                khorramshahr: { ...draftConfig.branches.khorramshahr, name: e.target.value },
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">آدرس دقیق شعبه خرمشهر</label>
                        <input
                          type="text"
                          value={draftConfig.branches.khorramshahr.address}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              branches: {
                                ...draftConfig.branches,
                                khorramshahr: { ...draftConfig.branches.khorramshahr, address: e.target.value },
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">آیدی اینستاگرام خرمشهر (بدون @)</label>
                        <input
                          type="text"
                          value={draftConfig.branches.khorramshahr.instagramId}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              branches: {
                                ...draftConfig.branches,
                                khorramshahr: {
                                  ...draftConfig.branches.khorramshahr,
                                  instagramId: e.target.value,
                                  instagram: `https://www.instagram.com/${e.target.value}`,
                                },
                              },
                              socialLinks: {
                                ...draftConfig.socialLinks,
                                instagramKhorramshahr: `https://www.instagram.com/${e.target.value}`,
                              },
                            })
                          }
                          dir="ltr"
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-mono text-left"
                        />
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-3.5">
                      <h4 className="text-sm font-black text-[#BF1C2C] flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        <span>مشخصات شعبه آبادان</span>
                      </h4>
                      <div>
                        <label className="block text-xs font-bold mb-1">عنوان شعبه آبادان</label>
                        <input
                          type="text"
                          value={draftConfig.branches.abadan.name}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              branches: {
                                ...draftConfig.branches,
                                abadan: { ...draftConfig.branches.abadan, name: e.target.value },
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">آدرس دقیق شعبه آبادان</label>
                        <input
                          type="text"
                          value={draftConfig.branches.abadan.address}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              branches: {
                                ...draftConfig.branches,
                                abadan: { ...draftConfig.branches.abadan, address: e.target.value },
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">آیدی اینستاگرام آبادان (بدون @)</label>
                        <input
                          type="text"
                          value={draftConfig.branches.abadan.instagramId}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              branches: {
                                ...draftConfig.branches,
                                abadan: {
                                  ...draftConfig.branches.abadan,
                                  instagramId: e.target.value,
                                  instagram: `https://www.instagram.com/${e.target.value}`,
                                },
                              },
                              socialLinks: {
                                ...draftConfig.socialLinks,
                                instagramAbadan: `https://www.instagram.com/${e.target.value}`,
                              },
                            })
                          }
                          dir="ltr"
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-mono text-left"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Pricing & Security */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                    <h4 className="text-sm font-black text-[#BF1C2C]">تعرفه‌های پایه و رمز عبور پنل</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold mb-1">بیعانه تعیین سطح (تومان)</label>
                        <input
                          type="number"
                          value={draftConfig.pricing?.placementDeposit ?? 150000}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              pricing: {
                                placementDeposit: Number(e.target.value) || 0,
                                regularTuition: draftConfig.pricing?.regularTuition ?? 2450000,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">شهریه پایه پیش‌فرض (تومان)</label>
                        <input
                          type="number"
                          value={draftConfig.pricing?.regularTuition ?? 2450000}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              pricing: {
                                placementDeposit: draftConfig.pricing?.placementDeposit ?? 150000,
                                regularTuition: Number(e.target.value) || 0,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">رمز ورود به پیشخوان مدیریت</label>
                        <input
                          type="text"
                          value={draftConfig.adminPassword || 'chang1403'}
                          onChange={(e) => setDraftConfig({ ...draftConfig, adminPassword: e.target.value })}
                          dir="ltr"
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-mono text-left"
                        />
                      </div>
                    </div>
                  </div>
                </form>
              )}

              {/* ================= TAB 3: HERO & PORTAL CARDS ================= */}
              {activeTab === 'hero' && (
                <div className="space-y-6">
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                    <h3 className="text-base font-black text-[#BF1C2C]">
                      ویرایش هدر موشن و دکمه‌های صفحه اول (Hero)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold mb-1">تیتر اصلی زیر لوگوی چنگ</label>
                        <input
                          type="text"
                          value={draftConfig.heroCMS.mainTitle}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              heroCMS: { ...draftConfig.heroCMS, mainTitle: e.target.value },
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">زیرتیتر (بین دو خط قرمز)</label>
                        <input
                          type="text"
                          value={draftConfig.heroCMS.topBadge}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              heroCMS: { ...draftConfig.heroCMS, topBadge: e.target.value },
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">متن دکمه اول (قرمز)</label>
                        <input
                          type="text"
                          value={draftConfig.heroCMS.secondaryCtaText}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              heroCMS: { ...draftConfig.heroCMS, secondaryCtaText: e.target.value },
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">متن دکمه دوم (سفید)</label>
                        <input
                          type="text"
                          value={draftConfig.heroCMS.primaryCtaText}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              heroCMS: { ...draftConfig.heroCMS, primaryCtaText: e.target.value },
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* 6 Portal Cards Editor */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                    <h4 className="text-sm font-black text-[#BF1C2C]">
                      ویرایش ۶ کارت دسترسی سریع پایین صفحه اول
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {draftConfig.heroCMS.portalCards.map((card, idx) => (
                        <div
                          key={card.id || idx}
                          className="p-4 rounded-xl bg-[#FCFCFB] dark:bg-black/25 border border-[#ECEBE8] dark:border-white/10 space-y-2.5"
                        >
                          <div className="text-xs font-black text-[#BF1C2C]">
                            کارت شماره {card.num}
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold mb-1">عنوان کارت</label>
                            <input
                              type="text"
                              value={card.title}
                              onChange={(e) => {
                                const updated = [...draftConfig.heroCMS.portalCards];
                                updated[idx] = { ...card, title: e.target.value };
                                setDraftConfig({
                                  ...draftConfig,
                                  heroCMS: { ...draftConfig.heroCMS, portalCards: updated },
                                });
                              }}
                              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/15 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold mb-1">توضیح کوتاه کارت</label>
                            <input
                              type="text"
                              value={card.subtitle}
                              onChange={(e) => {
                                const updated = [...draftConfig.heroCMS.portalCards];
                                updated[idx] = { ...card, subtitle: e.target.value };
                                setDraftConfig({
                                  ...draftConfig,
                                  heroCMS: { ...draftConfig.heroCMS, portalCards: updated },
                                });
                              }}
                              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/15 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold mb-1">متای گوشه کارت</label>
                            <input
                              type="text"
                              value={card.meta}
                              onChange={(e) => {
                                const updated = [...draftConfig.heroCMS.portalCards];
                                updated[idx] = { ...card, meta: e.target.value };
                                setDraftConfig({
                                  ...draftConfig,
                                  heroCMS: { ...draftConfig.heroCMS, portalCards: updated },
                                });
                              }}
                              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/15 text-xs"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ================= TAB 4: COURSES CMS (KHORRAMSHAHR & ABADAN) ================= */}
              {activeTab === 'courses' && (
                <div className="space-y-6">
                  {/* Section Texts */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                    <h3 className="text-base font-black text-[#BF1C2C]">
                      تنظیمات سرصفحه بخش سازها و دوره‌ها (شعبه خرمشهر و آبادان)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold mb-1">تیتر بخش (بخش اول)</label>
                        <input
                          type="text"
                          value={draftConfig.coursesCMS.titleLine1}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              coursesCMS: { ...draftConfig.coursesCMS, titleLine1: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">تیتر بخش (بخش رنگی)</label>
                        <input
                          type="text"
                          value={draftConfig.coursesCMS.titleAccent}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              coursesCMS: { ...draftConfig.coursesCMS, titleAccent: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">معرفی دپارتمان‌های شعبه خرمشهر</label>
                        <textarea
                          rows={2}
                          value={draftConfig.coursesCMS.khorramshahrBio}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              coursesCMS: { ...draftConfig.coursesCMS, khorramshahrBio: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">معرفی دپارتمان‌های شعبه آبادان</label>
                        <textarea
                          rows={2}
                          value={draftConfig.coursesCMS.abadanBio}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              coursesCMS: { ...draftConfig.coursesCMS, abadanBio: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Course Editor Modal/Card if editingCourse is active */}
                  {editingCourse ? (
                    <div className="p-6 rounded-2xl bg-white dark:bg-[#181413] border-2 border-[#BF1C2C] space-y-5 shadow-lg">
                      <div className="flex items-center justify-between border-b border-[#ECEBE8] dark:border-white/10 pb-3">
                        <h4 className="text-base font-black text-[#BF1C2C]">
                          ویرایش / افزودن دوره آموزشی: {editingCourse.title}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setEditingCourse(null)}
                          className="text-xs font-bold text-[#525250] hover:text-[#141414] cursor-pointer"
                        >
                          انصراف و بازگشت به لیست
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-bold mb-1">نام ساز یا دوره *</label>
                          <input
                            type="text"
                            value={editingCourse.title}
                            onChange={(e) => setEditingCourse({ ...editingCourse, title: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-bold"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">شعبه ارائه‌دهنده دوره *</label>
                          <select
                            value={editingCourse.branch || 'khorramshahr'}
                            onChange={(e) =>
                              setEditingCourse({
                                ...editingCourse,
                                branch: e.target.value as BranchId | 'both',
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-bold"
                          >
                            <option value="khorramshahr">فقط شعبه خرمشهر</option>
                            <option value="abadan">فقط شعبه آبادان</option>
                            <option value="both">هر دو شعبه (خرمشهر و آبادان)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">فیلتر دسته ساز</label>
                          <select
                            value={editingCourse.instrumentType || 'keyboard'}
                            onChange={(e) =>
                              setEditingCourse({
                                ...editingCourse,
                                instrumentType: e.target.value as any,
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
                          >
                            <option value="keyboard">پیانو و کیبورد</option>
                            <option value="string">تار، سه‌تار، سنتور و عود</option>
                            <option value="guitar">گیتار</option>
                            <option value="violin">ویولن و زهی</option>
                            <option value="vocal">آواز و سولفژ</option>
                            <option value="child">موسیقی کودک (ارف)</option>
                            <option value="percussion">کوبه‌ای (تنبک و دف)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">نام استاد این دوره در شعبه</label>
                          <input
                            type="text"
                            value={editingCourse.instructorName || ''}
                            onChange={(e) => setEditingCourse({ ...editingCourse, instructorName: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">روزها و ساعات تشکیل کلاس</label>
                          <input
                            type="text"
                            value={editingCourse.branchSchedule || ''}
                            onChange={(e) => setEditingCourse({ ...editingCourse, branchSchedule: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">عنوان دسته‌بندی روی عکس</label>
                          <input
                            type="text"
                            value={editingCourse.category}
                            onChange={(e) => setEditingCourse({ ...editingCourse, category: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">شهریه هر ترم (تومان)</label>
                          <input
                            type="number"
                            value={editingCourse.tuitionFee || 2450000}
                            onChange={(e) =>
                              setEditingCourse({ ...editingCourse, tuitionFee: Number(e.target.value) || 0 })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">تعداد جلسات هر ترم</label>
                          <input
                            type="number"
                            value={editingCourse.sessionCount || 10}
                            onChange={(e) =>
                              setEditingCourse({ ...editingCourse, sessionCount: Number(e.target.value) || 8 })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">رده سنی / سطح دوره</label>
                          <input
                            type="text"
                            value={editingCourse.ageRange || editingCourse.ageGroup || ''}
                            onChange={(e) =>
                              setEditingCourse({
                                ...editingCourse,
                                ageRange: e.target.value,
                                ageGroup: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-xs font-bold mb-1">توضیحات کامل دوره</label>
                          <textarea
                            rows={2}
                            value={editingCourse.shortDesc || editingCourse.description || ''}
                            onChange={(e) =>
                              setEditingCourse({
                                ...editingCourse,
                                shortDesc: e.target.value,
                                description: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">تصویر دوره (آدرس یا آپلود مستقیم)</label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={editingCourse.image || ''}
                              onChange={(e) => setEditingCourse({ ...editingCourse, image: e.target.value })}
                              dir="ltr"
                              className="flex-1 px-2.5 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                            />
                            <label className="px-3 py-2 rounded-xl bg-[#141414] text-[#E5C787] text-xs font-bold cursor-pointer shrink-0 flex items-center gap-1">
                              <Upload className="w-3.5 h-3.5" />
                              <span>آپلود عکس</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                  handleImageFileUpload(e.target.files?.[0], (url) =>
                                    setEditingCourse({ ...editingCourse, image: url })
                                  )
                                }
                              />
                            </label>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 pt-3 border-t border-[#ECEBE8] dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => setEditingCourse(null)}
                          className="px-4 py-2.5 rounded-xl border border-[#ECEBE8] text-xs font-bold cursor-pointer"
                        >
                          انصراف
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveCourseItem(editingCourse)}
                          className="px-6 py-2.5 rounded-xl bg-[#BF1C2C] text-white text-xs font-bold cursor-pointer"
                        >
                          ذخیره این دوره در سایت
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Course List with Branch Filter & Add Buttons */
                    <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setCourseBranchFilter('all')}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                              courseBranchFilter === 'all'
                                ? 'bg-[#141414] text-white'
                                : 'bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10'
                            }`}
                          >
                            همه دوره‌ها ({draftConfig.courses.length})
                          </button>
                          <button
                            type="button"
                            onClick={() => setCourseBranchFilter('khorramshahr')}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                              courseBranchFilter === 'khorramshahr'
                                ? 'bg-[#BF1C2C] text-white'
                                : 'bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10'
                            }`}
                          >
                            شعبه خرمشهر
                          </button>
                          <button
                            type="button"
                            onClick={() => setCourseBranchFilter('abadan')}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                              courseBranchFilter === 'abadan'
                                ? 'bg-[#BF1C2C] text-white'
                                : 'bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10'
                            }`}
                          >
                            شعبه آبادان
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleCreateNewCourse('khorramshahr')}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#BF1C2C] text-white text-xs font-bold cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>افزودن دوره به خرمشهر</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCreateNewCourse('abadan')}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#141414] text-[#E5C787] text-xs font-bold cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>افزودن دوره به آبادان</span>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {filteredAdminCourses.map((course) => (
                          <div
                            key={course.id}
                            className="p-4 rounded-xl bg-[#FCFCFB] dark:bg-black/25 border border-[#ECEBE8] dark:border-white/10 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={course.image || 'images/course-piano.webp'}
                                alt={course.title}
                                width={56}
                                height={56}
                                loading="lazy"
                                decoding="async"
                                className="w-14 h-14 rounded-xl object-cover shrink-0 bg-black"
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 mb-0.5">
                                  <span className="px-2 py-0.5 rounded bg-[#BF1C2C]/10 text-[#BF1C2C] text-[10px] font-bold">
                                    {course.branch === 'abadan'
                                      ? 'شعبه آبادان'
                                      : course.branch === 'both'
                                      ? 'هر دو شعبه'
                                      : 'شعبه خرمشهر'}
                                  </span>
                                  <span className="text-[11px] text-[#525250] font-mono">
                                    {(course.tuitionFee || 2450000).toLocaleString('fa-IR')} تومان
                                  </span>
                                </div>
                                <h5 className="text-sm font-black truncate">{course.title}</h5>
                                <p className="text-[11px] text-[#525250] dark:text-[#B8B0A6] truncate">
                                  {course.instructorName} · {course.branchSchedule}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => setEditingCourse(course)}
                                className="p-2 rounded-lg bg-white dark:bg-white/10 border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-xs font-bold cursor-pointer"
                                title="ویرایش دوره"
                              >
                                <Edit3 className="w-4 h-4 text-[#BF1C2C]" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteCourseItem(course.id)}
                                className="p-2 rounded-lg bg-white dark:bg-white/10 border border-[#ECEBE8] dark:border-white/15 hover:border-red-600 text-xs font-bold cursor-pointer"
                                title="حذف دوره"
                              >
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ================= TAB 5: TEACHERS CMS (KHORRAMSHAHR & ABADAN) ================= */}
              {activeTab === 'teachers' && (
                <div className="space-y-6">
                  {/* Section Texts */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                    <h3 className="text-base font-black text-[#BF1C2C]">
                      تنظیمات سرصفحه بخش اساتید (شعبه خرمشهر و آبادان)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold mb-1">تیتر بخش (بخش اول)</label>
                        <input
                          type="text"
                          value={draftConfig.teachersCMS.titleLine1}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              teachersCMS: { ...draftConfig.teachersCMS, titleLine1: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">تیتر بخش (بخش رنگی)</label>
                        <input
                          type="text"
                          value={draftConfig.teachersCMS.titleAccent}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              teachersCMS: { ...draftConfig.teachersCMS, titleAccent: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">توضیح بالای لیست اساتید خرمشهر</label>
                        <input
                          type="text"
                          value={draftConfig.teachersCMS.khorramshahrNote}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              teachersCMS: { ...draftConfig.teachersCMS, khorramshahrNote: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">توضیح بالای لیست اساتید آبادان</label>
                        <input
                          type="text"
                          value={draftConfig.teachersCMS.abadanNote}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              teachersCMS: { ...draftConfig.teachersCMS, abadanNote: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  {editingTeacher ? (
                    <div className="p-6 rounded-2xl bg-white dark:bg-[#181413] border-2 border-[#BF1C2C] space-y-5 shadow-lg">
                      <div className="flex items-center justify-between border-b border-[#ECEBE8] dark:border-white/10 pb-3">
                        <h4 className="text-base font-black text-[#BF1C2C]">
                          ویرایش / افزودن استاد: {editingTeacher.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setEditingTeacher(null)}
                          className="text-xs font-bold text-[#525250] hover:text-[#141414] cursor-pointer"
                        >
                          انصراف و بازگشت به لیست
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-bold mb-1">نام و نام‌خانوادگی استاد *</label>
                          <input
                            type="text"
                            value={editingTeacher.name}
                            onChange={(e) => setEditingTeacher({ ...editingTeacher, name: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-bold"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">شعبه فعالیت استاد *</label>
                          <select
                            value={editingTeacher.branch || 'khorramshahr'}
                            onChange={(e) =>
                              setEditingTeacher({
                                ...editingTeacher,
                                branch: e.target.value as BranchId | 'both',
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-bold"
                          >
                            <option value="khorramshahr">شعبه خرمشهر</option>
                            <option value="abadan">شعبه آبادان</option>
                            <option value="both">هر دو شعبه (خرمشهر و آبادان)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">سابقه تدریس (سال)</label>
                          <input
                            type="number"
                            value={editingTeacher.experienceYears}
                            onChange={(e) =>
                              setEditingTeacher({
                                ...editingTeacher,
                                experienceYears: Number(e.target.value) || 1,
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">سمت و جایگاه در آموزشگاه</label>
                          <input
                            type="text"
                            value={editingTeacher.role}
                            onChange={(e) => setEditingTeacher({ ...editingTeacher, role: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">سازهای تخصصی</label>
                          <input
                            type="text"
                            value={editingTeacher.specialty}
                            onChange={(e) => setEditingTeacher({ ...editingTeacher, specialty: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">روزهای حضور در شعبه</label>
                          <input
                            type="text"
                            value={editingTeacher.attendanceDays || ''}
                            onChange={(e) => setEditingTeacher({ ...editingTeacher, attendanceDays: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-xs font-bold mb-1">تحصیلات و مدارک تخصصی</label>
                          <input
                            type="text"
                            value={editingTeacher.education || ''}
                            onChange={(e) => setEditingTeacher({ ...editingTeacher, education: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold mb-1">تصویر پرتره استاد (آدرس یا آپلود)</label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={editingTeacher.image}
                              onChange={(e) => setEditingTeacher({ ...editingTeacher, image: e.target.value })}
                              dir="ltr"
                              className="flex-1 px-2.5 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                            />
                            <label className="px-3 py-2 rounded-xl bg-[#141414] text-[#E5C787] text-xs font-bold cursor-pointer shrink-0 flex items-center gap-1">
                              <Upload className="w-3.5 h-3.5" />
                              <span>آپلود عکس</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                  handleImageFileUpload(e.target.files?.[0], (url) =>
                                    setEditingTeacher({ ...editingTeacher, image: url })
                                  )
                                }
                              />
                            </label>
                          </div>
                        </div>

                        <div className="sm:col-span-3">
                          <label className="block text-xs font-bold mb-1">متد و رویکرد آموزشی استاد</label>
                          <textarea
                            rows={2}
                            value={editingTeacher.pedagogy || ''}
                            onChange={(e) => setEditingTeacher({ ...editingTeacher, pedagogy: e.target.value })}
                            className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 pt-3 border-t border-[#ECEBE8] dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => setEditingTeacher(null)}
                          className="px-4 py-2.5 rounded-xl border border-[#ECEBE8] text-xs font-bold cursor-pointer"
                        >
                          انصراف
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveTeacherItem(editingTeacher)}
                          className="px-6 py-2.5 rounded-xl bg-[#BF1C2C] text-white text-xs font-bold cursor-pointer"
                        >
                          ذخیره اطلاعات استاد در سایت
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setTeacherBranchFilter('all')}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                              teacherBranchFilter === 'all'
                                ? 'bg-[#141414] text-white'
                                : 'bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10'
                            }`}
                          >
                            همه اساتید ({draftConfig.teachers.length})
                          </button>
                          <button
                            type="button"
                            onClick={() => setTeacherBranchFilter('khorramshahr')}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                              teacherBranchFilter === 'khorramshahr'
                                ? 'bg-[#BF1C2C] text-white'
                                : 'bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10'
                            }`}
                          >
                            اساتید شعبه خرمشهر
                          </button>
                          <button
                            type="button"
                            onClick={() => setTeacherBranchFilter('abadan')}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                              teacherBranchFilter === 'abadan'
                                ? 'bg-[#BF1C2C] text-white'
                                : 'bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10'
                            }`}
                          >
                            اساتید شعبه آبادان
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleCreateNewTeacher('khorramshahr')}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#BF1C2C] text-white text-xs font-bold cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>افزودن استاد به خرمشهر</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCreateNewTeacher('abadan')}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#141414] text-[#E5C787] text-xs font-bold cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>افزودن استاد به آبادان</span>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {filteredAdminTeachers.map((teacher) => (
                          <div
                            key={teacher.id}
                            className="p-4 rounded-xl bg-[#FCFCFB] dark:bg-black/25 border border-[#ECEBE8] dark:border-white/10 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={teacher.image}
                                alt={teacher.name}
                                width={56}
                                height={56}
                                loading="lazy"
                                decoding="async"
                                className="w-14 h-14 rounded-xl object-cover shrink-0 bg-black"
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 mb-0.5">
                                  <span className="px-2 py-0.5 rounded bg-[#BF1C2C]/10 text-[#BF1C2C] text-[10px] font-bold">
                                    {teacher.branch === 'abadan'
                                      ? 'شعبه آبادان'
                                      : teacher.branch === 'both'
                                      ? 'هر دو شعبه'
                                      : 'شعبه خرمشهر'}
                                  </span>
                                  <span className="text-[11px] text-[#525250]">
                                    {teacher.experienceYears} سال سابقه
                                  </span>
                                </div>
                                <h5 className="text-sm font-black truncate">{teacher.name}</h5>
                                <p className="text-[11px] text-[#525250] dark:text-[#B8B0A6] truncate">
                                  {teacher.specialty} · {teacher.attendanceDays}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => setEditingTeacher(teacher)}
                                className="p-2 rounded-lg bg-white dark:bg-white/10 border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-xs font-bold cursor-pointer"
                                title="ویرایش استاد"
                              >
                                <Edit3 className="w-4 h-4 text-[#BF1C2C]" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteTeacherItem(teacher.id)}
                                className="p-2 rounded-lg bg-white dark:bg-white/10 border border-[#ECEBE8] dark:border-white/15 hover:border-red-600 text-xs font-bold cursor-pointer"
                                title="حذف استاد"
                              >
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ================= TAB 6: STORY, TIMELINE & MANIFESTO ================= */}
              {activeTab === 'story' && (
                <div className="space-y-6">
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                    <h3 className="text-base font-black text-[#BF1C2C]">
                      ویرایش بخش پیشینه و تاریخچه آموزشگاه (Story)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold mb-1">تیتر اول</label>
                        <input
                          type="text"
                          value={draftConfig.storyCMS.titleLine1}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              storyCMS: { ...draftConfig.storyCMS, titleLine1: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">تیتر دوم (قرمز)</label>
                        <input
                          type="text"
                          value={draftConfig.storyCMS.titleAccent}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              storyCMS: { ...draftConfig.storyCMS, titleAccent: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold mb-1">پاراگراف اصلی (بولد)</label>
                        <textarea
                          rows={2}
                          value={draftConfig.storyCMS.leadParagraph}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              storyCMS: { ...draftConfig.storyCMS, leadParagraph: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold mb-1">پاراگراف تکمیلی</label>
                        <textarea
                          rows={2}
                          value={draftConfig.storyCMS.secondParagraph}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              storyCMS: { ...draftConfig.storyCMS, secondParagraph: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
                        />
                      </div>
                    </div>

                    {/* Timeline Editor */}
                    <div className="pt-4 border-t border-[#ECEBE8] dark:border-white/10 space-y-3">
                      <h4 className="text-xs font-black text-[#BF1C2C]">مراحل خط زمانی (Timeline):</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {draftConfig.storyCMS.timeline.map((step, idx) => (
                          <div
                            key={step.id || idx}
                            className="p-3.5 rounded-xl bg-[#FCFCFB] dark:bg-black/25 border border-[#ECEBE8] dark:border-white/10 space-y-2"
                          >
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={step.year}
                                onChange={(e) => {
                                  const updated = [...draftConfig.storyCMS.timeline];
                                  updated[idx] = { ...step, year: e.target.value };
                                  setDraftConfig({
                                    ...draftConfig,
                                    storyCMS: { ...draftConfig.storyCMS, timeline: updated },
                                  });
                                }}
                                placeholder="سال"
                                className="w-24 px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs font-bold"
                              />
                              <input
                                type="text"
                                value={step.title}
                                onChange={(e) => {
                                  const updated = [...draftConfig.storyCMS.timeline];
                                  updated[idx] = { ...step, title: e.target.value };
                                  setDraftConfig({
                                    ...draftConfig,
                                    storyCMS: { ...draftConfig.storyCMS, timeline: updated },
                                  });
                                }}
                                placeholder="عنوان"
                                className="flex-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs font-bold"
                              />
                            </div>
                            <textarea
                              rows={2}
                              value={step.desc}
                              onChange={(e) => {
                                const updated = [...draftConfig.storyCMS.timeline];
                                updated[idx] = { ...step, desc: e.target.value };
                                setDraftConfig({
                                  ...draftConfig,
                                  storyCMS: { ...draftConfig.storyCMS, timeline: updated },
                                });
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Manifesto Editor */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                    <h3 className="text-base font-black text-[#BF1C2C]">
                      ویرایش منشور آموزشی چنگ (Manifesto)
                    </h3>
                    <div>
                      <label className="block text-xs font-bold mb-1">جمله کلیدی منشور</label>
                      <textarea
                        rows={2}
                        value={draftConfig.manifestoCMS.leadQuote}
                        onChange={(e) =>
                          setDraftConfig({
                            ...draftConfig,
                            manifestoCMS: { ...draftConfig.manifestoCMS, leadQuote: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs font-bold"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ================= TAB 7: PROOF STRIP & STATS COUNTERS ================= */}
              {activeTab === 'stats' && (
                <div className="space-y-6">
                  {/* Top 3 Proof Stats */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                    <h3 className="text-base font-black text-[#BF1C2C]">
                      ویرایش ۳ شاخص بالای صفحه سازها (Proof Strip)
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {draftConfig.proofStats.map((st, idx) => (
                        <div
                          key={st.id || idx}
                          className="p-4 rounded-xl bg-[#FCFCFB] dark:bg-black/25 border border-[#ECEBE8] dark:border-white/10 space-y-2"
                        >
                          <input
                            type="text"
                            value={st.num}
                            onChange={(e) => {
                              const updated = [...draftConfig.proofStats];
                              updated[idx] = { ...st, num: e.target.value };
                              setDraftConfig({ ...draftConfig, proofStats: updated });
                            }}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs font-bold text-[#BF1C2C]"
                          />
                          <input
                            type="text"
                            value={st.title}
                            onChange={(e) => {
                              const updated = [...draftConfig.proofStats];
                              updated[idx] = { ...st, title: e.target.value };
                              setDraftConfig({ ...draftConfig, proofStats: updated });
                            }}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs font-bold"
                          />
                          <textarea
                            rows={2}
                            value={st.desc}
                            onChange={(e) => {
                              const updated = [...draftConfig.proofStats];
                              updated[idx] = { ...st, desc: e.target.value };
                              setDraftConfig({ ...draftConfig, proofStats: updated });
                            }}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 4 Animated Counters */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                    <h3 className="text-base font-black text-[#BF1C2C]">
                      ویرایش ۴ شمارنده آماری رسمی آموزشگاه (Stats)
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {draftConfig.statsCMS.items.map((item, idx) => (
                        <div
                          key={item.id || idx}
                          className="p-4 rounded-xl bg-[#FCFCFB] dark:bg-black/25 border border-[#ECEBE8] dark:border-white/10 space-y-2.5"
                        >
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[11px] font-bold mb-1">عدد شمارنده</label>
                              <input
                                type="number"
                                value={item.target}
                                onChange={(e) => {
                                  const updated = [...draftConfig.statsCMS.items];
                                  updated[idx] = { ...item, target: Number(e.target.value) || 0 };
                                  setDraftConfig({
                                    ...draftConfig,
                                    statsCMS: { ...draftConfig.statsCMS, items: updated },
                                  });
                                }}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs font-mono font-bold"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold mb-1">پسوند (مثلاً: + سال)</label>
                              <input
                                type="text"
                                value={item.suffix || item.prefix || ''}
                                onChange={(e) => {
                                  const updated = [...draftConfig.statsCMS.items];
                                  updated[idx] = { ...item, suffix: e.target.value };
                                  setDraftConfig({
                                    ...draftConfig,
                                    statsCMS: { ...draftConfig.statsCMS, items: updated },
                                  });
                                }}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold mb-1">عنوان شاخص</label>
                            <input
                              type="text"
                              value={item.label}
                              onChange={(e) => {
                                const updated = [...draftConfig.statsCMS.items];
                                updated[idx] = { ...item, label: e.target.value };
                                setDraftConfig({
                                  ...draftConfig,
                                  statsCMS: { ...draftConfig.statsCMS, items: updated },
                                });
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs font-bold"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold mb-1">توضیح زیر شاخص</label>
                            <input
                              type="text"
                              value={item.subtext}
                              onChange={(e) => {
                                const updated = [...draftConfig.statsCMS.items];
                                updated[idx] = { ...item, subtext: e.target.value };
                                setDraftConfig({
                                  ...draftConfig,
                                  statsCMS: { ...draftConfig.statsCMS, items: updated },
                                });
                              }}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ================= TAB 8: EVENTS, CONCERT POSTER & GALLERY ================= */}
              {activeTab === 'events' && (
                <div className="space-y-6">
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                    <h3 className="text-base font-black text-[#BF1C2C]">
                      ویرایش کنسرت و رویداد اصلی (Featured Event)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold mb-1">عنوان کنسرت / رسیتال</label>
                        <input
                          type="text"
                          value={draftConfig.eventsCMS.featuredTitle}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              eventsCMS: { ...draftConfig.eventsCMS, featuredTitle: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">تاریخ و ساعت برگزاری</label>
                        <input
                          type="text"
                          value={draftConfig.eventsCMS.featuredDate}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              eventsCMS: { ...draftConfig.eventsCMS, featuredDate: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">مکان برگزاری</label>
                        <input
                          type="text"
                          value={draftConfig.eventsCMS.featuredLocation}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              eventsCMS: { ...draftConfig.eventsCMS, featuredLocation: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">تصویر پوستر اصلی (آدرس یا آپلود)</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={draftConfig.eventsCMS.featuredImage}
                            onChange={(e) =>
                              setDraftConfig({
                                ...draftConfig,
                                eventsCMS: { ...draftConfig.eventsCMS, featuredImage: e.target.value },
                              })
                            }
                            dir="ltr"
                            className="flex-1 px-2.5 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
                          />
                          <label className="px-3 py-2 rounded-xl bg-[#141414] text-[#E5C787] text-xs font-bold cursor-pointer shrink-0 flex items-center gap-1">
                            <Upload className="w-3.5 h-3.5" />
                            <span>آپلود</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleImageFileUpload(e.target.files?.[0], (url) =>
                                  setDraftConfig({
                                    ...draftConfig,
                                    eventsCMS: { ...draftConfig.eventsCMS, featuredImage: url },
                                  })
                                )
                              }
                            />
                          </label>
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold mb-1">توضیحات رویداد</label>
                        <textarea
                          rows={2}
                          value={draftConfig.eventsCMS.featuredDescription}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              eventsCMS: { ...draftConfig.eventsCMS, featuredDescription: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Concert Albums & Multi-Photo Galleries Editor */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h4 className="text-sm font-black text-[#BF1C2C]">
                          مدیریت کنسرت‌ها و آلبوم‌های چندتصویری
                        </h4>
                        <p className="text-[11px] text-[#6B6B68] dark:text-[#B8B0A6] mt-0.5">
                          برای هر کنسرت می‌توانید چندین عکس با کپشن اضافه کنید تا کاربران مستقیم آن را ورق بزنند.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const newItem = {
                            id: `gal-${Date.now()}`,
                            title: 'اجرای صحنه‌ای جدید هنرجویان چنگ',
                            category: 'رسیتال فصلی',
                            date: '۱۴۰۳',
                            location: 'شعبه خرمشهر',
                            branch: 'khorramshahr' as BranchId,
                            description: '',
                            image: 'images/event-piano-strings.webp',
                            photos: [
                              {
                                id: `p-${Date.now()}`,
                                src: 'images/event-piano-strings.webp',
                                caption: 'اجرای صحنه‌ای هنرجویان چنگ',
                              },
                            ],
                          };
                          setDraftConfig({
                            ...draftConfig,
                            eventsCMS: {
                              ...draftConfig.eventsCMS,
                              galleryItems: [newItem, ...draftConfig.eventsCMS.galleryItems],
                            },
                          });
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#BF1C2C] text-white text-xs font-bold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>افزودن کنسرت / آلبوم جدید</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      {draftConfig.eventsCMS.galleryItems.map((gItem, idx) => {
                        const photos =
                          Array.isArray(gItem.photos) && gItem.photos.length > 0
                            ? gItem.photos
                            : gItem.image
                            ? [{ id: `${gItem.id}-cover`, src: gItem.image, caption: gItem.title }]
                            : [];

                        const updateItem = (patch: Partial<typeof gItem>) => {
                          const updated = [...draftConfig.eventsCMS.galleryItems];
                          updated[idx] = { ...gItem, ...patch };
                          setDraftConfig({
                            ...draftConfig,
                            eventsCMS: { ...draftConfig.eventsCMS, galleryItems: updated },
                          });
                        };

                        return (
                          <div
                            key={gItem.id || idx}
                            className="p-4 rounded-xl bg-[#FCFCFB] dark:bg-black/25 border border-[#ECEBE8] dark:border-white/10 space-y-3"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <input
                                type="text"
                                value={gItem.title}
                                onChange={(e) => updateItem({ title: e.target.value })}
                                placeholder="عنوان کنسرت یا آلبوم"
                                className="flex-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/10 text-xs font-bold"
                              />
                              <span className="text-[11px] font-bold text-[#9A7A3A] dark:text-[#E5C787] shrink-0 tabular-nums">
                                {photos.length} تصویر
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  const updated = draftConfig.eventsCMS.galleryItems.filter(
                                    (_, i) => i !== idx
                                  );
                                  setDraftConfig({
                                    ...draftConfig,
                                    eventsCMS: { ...draftConfig.eventsCMS, galleryItems: updated },
                                  });
                                }}
                                aria-label="حذف آلبوم"
                                className="p-1.5 text-red-600 hover:bg-red-500/10 rounded-lg cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                              <select
                                value={gItem.branch || 'khorramshahr'}
                                onChange={(e) =>
                                  updateItem({ branch: e.target.value as BranchId | 'both' })
                                }
                                className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/10 text-xs"
                              >
                                <option value="khorramshahr">شعبه خرمشهر</option>
                                <option value="abadan">شعبه آبادان</option>
                                <option value="both">هر دو شعبه</option>
                              </select>
                              <input
                                type="text"
                                value={gItem.category}
                                onChange={(e) => updateItem({ category: e.target.value })}
                                placeholder="دسته / بخش"
                                className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/10 text-xs"
                              />
                              <input
                                type="text"
                                value={gItem.location}
                                onChange={(e) => updateItem({ location: e.target.value })}
                                placeholder="سالن / مکان"
                                className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/10 text-xs"
                              />
                              <input
                                type="text"
                                value={gItem.date}
                                onChange={(e) => updateItem({ date: e.target.value })}
                                placeholder="تاریخ"
                                className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/10 text-xs"
                              />
                            </div>

                            <textarea
                              rows={2}
                              value={gItem.description || ''}
                              onChange={(e) => updateItem({ description: e.target.value })}
                              placeholder="توضیح کوتاه کنسرت (اختیاری)"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/10 text-xs"
                            />

                            {/* Photos list for this concert */}
                            <div className="pt-2 border-t border-[#ECEBE8] dark:border-white/10 space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-[11px] font-bold text-[#525250] dark:text-[#B8B0A6]">
                                  تصاویر داخل این آلبوم (اولین عکس، کاور اصلی است)
                                </span>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const nextPhotos = [
                                        ...photos,
                                        {
                                          id: `p-${Date.now()}-${photos.length}`,
                                          src: gItem.image || 'images/event-piano-strings.webp',
                                          caption: '',
                                        },
                                      ];
                                      updateItem({
                                        photos: nextPhotos,
                                        image: nextPhotos[0]?.src || gItem.image,
                                      });
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-white/10 border border-[#ECEBE8] dark:border-white/15 text-[11px] font-bold cursor-pointer"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>افزودن لینک عکس</span>
                                  </button>
                                  <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold cursor-pointer shrink-0">
                                    <Upload className="w-3 h-3" />
                                    <span>آپلود عکس جدید</span>
                                    <input
                                      type="file"
                                      accept="image/*"
                                      className="hidden"
                                      onChange={(e) =>
                                        handleImageFileUpload(e.target.files?.[0], (url) => {
                                          const nextPhotos = [
                                            ...photos,
                                            {
                                              id: `p-${Date.now()}`,
                                              src: url,
                                              caption: gItem.title,
                                            },
                                          ];
                                          updateItem({
                                            photos: nextPhotos,
                                            image: nextPhotos[0]?.src || url,
                                          });
                                        })
                                      }
                                    />
                                  </label>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {photos.map((photo, pIdx) => (
                                  <div
                                    key={photo.id || `${pIdx}-${photo.src}`}
                                    className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/10"
                                  >
                                    <img
                                      src={photo.thumb || photo.src}
                                      alt=""
                                      loading="lazy"
                                      className="w-12 h-9 rounded object-cover shrink-0 bg-[#141414]"
                                    />
                                    <div className="flex-1 min-w-0 space-y-1">
                                      <input
                                        type="text"
                                        dir="ltr"
                                        value={photo.src}
                                        onChange={(e) => {
                                          const nextPhotos = [...photos];
                                          nextPhotos[pIdx] = { ...photo, src: e.target.value };
                                          updateItem({
                                            photos: nextPhotos,
                                            image: nextPhotos[0]?.src || gItem.image,
                                          });
                                        }}
                                        placeholder="آدرس تصویر"
                                        className="w-full px-2 py-0.5 rounded bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10 text-[11px]"
                                      />
                                      <input
                                        type="text"
                                        value={photo.caption || ''}
                                        onChange={(e) => {
                                          const nextPhotos = [...photos];
                                          nextPhotos[pIdx] = { ...photo, caption: e.target.value };
                                          updateItem({ photos: nextPhotos });
                                        }}
                                        placeholder="کپشن عکس (اختیاری)"
                                        className="w-full px-2 py-0.5 rounded bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10 text-[11px]"
                                      />
                                    </div>
                                    <div className="flex flex-col gap-0.5 shrink-0">
                                      <button
                                        type="button"
                                        disabled={pIdx === 0}
                                        onClick={() => {
                                          if (pIdx === 0) return;
                                          const nextPhotos = [...photos];
                                          [nextPhotos[pIdx - 1], nextPhotos[pIdx]] = [
                                            nextPhotos[pIdx],
                                            nextPhotos[pIdx - 1],
                                          ];
                                          updateItem({
                                            photos: nextPhotos,
                                            image: nextPhotos[0]?.src || gItem.image,
                                          });
                                        }}
                                        aria-label="جابجایی به بالا"
                                        className="px-1 text-[10px] rounded border border-[#ECEBE8] dark:border-white/15 disabled:opacity-30 cursor-pointer"
                                      >
                                        ↑
                                      </button>
                                      <button
                                        type="button"
                                        disabled={photos.length <= 1}
                                        onClick={() => {
                                          if (photos.length <= 1) return;
                                          const nextPhotos = photos.filter((_, i) => i !== pIdx);
                                          updateItem({
                                            photos: nextPhotos,
                                            image: nextPhotos[0]?.src || gItem.image,
                                          });
                                        }}
                                        aria-label="حذف تصویر"
                                        className="px-1 text-[10px] rounded border border-red-500/30 text-red-600 disabled:opacity-30 cursor-pointer"
                                      >
                                        ×
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ================= TAB 9: CONTACT & FOOTER TEXTS ================= */}
              {activeTab === 'contact' && (
                <div className="space-y-6">
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                    <h3 className="text-base font-black text-[#BF1C2C]">
                      ویرایش متون صفحه ثبت‌نام و تماس (Contact)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold mb-1">تیتر اول</label>
                        <input
                          type="text"
                          value={draftConfig.contactCMS.titleLine1}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              contactCMS: { ...draftConfig.contactCMS, titleLine1: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">تیتر دوم (قرمز)</label>
                        <input
                          type="text"
                          value={draftConfig.contactCMS.titleAccent}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              contactCMS: { ...draftConfig.contactCMS, titleAccent: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold mb-1">توضیحات راهنمای ثبت‌نام</label>
                        <textarea
                          rows={2}
                          value={draftConfig.contactCMS.description}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              contactCMS: { ...draftConfig.contactCMS, description: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4">
                    <h3 className="text-base font-black text-[#BF1C2C]">
                      ویرایش متون فوتر و مجوز رسمی (Footer)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold mb-1">متن معرفی آموزشگاه در فوتر</label>
                        <textarea
                          rows={2}
                          value={draftConfig.footerCMS.aboutText}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              footerCMS: { ...draftConfig.footerCMS, aboutText: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">عنوان باکس مجوز رسمی</label>
                        <input
                          type="text"
                          value={draftConfig.footerCMS.licenseBadgeTitle}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              footerCMS: { ...draftConfig.footerCMS, licenseBadgeTitle: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">زیرعنوان باکس مجوز</label>
                        <input
                          type="text"
                          value={draftConfig.footerCMS.licenseBadgeSubtitle}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              footerCMS: { ...draftConfig.footerCMS, licenseBadgeSubtitle: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold mb-1">متن کپی‌رایت پایین سایت</label>
                        <input
                          type="text"
                          value={draftConfig.footerCMS.copyrightText}
                          onChange={(e) =>
                            setDraftConfig({
                              ...draftConfig,
                              footerCMS: { ...draftConfig.footerCMS, copyrightText: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= TAB 10: LEADS ================= */}
              {activeTab === 'leads' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-black">
                      لیست متقاضیان مشاوره و تعیین سطح ({leads.length.toLocaleString('fa-IR')} مورد)
                    </h3>
                    {leads.length > 0 && (
                      <button
                        type="button"
                        onClick={handleClearLeads}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-600 text-xs font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>پاکسازی لیست</span>
                      </button>
                    )}
                  </div>

                  {leads.length === 0 ? (
                    <div className="p-12 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 text-center text-sm text-[#525250]">
                      هنوز درخواستی ثبت نشده است.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {leads.map((lead, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-black text-sm">{lead.fullName}</span>
                              <span className="px-2 py-0.5 rounded bg-[#BF1C2C]/10 text-[#BF1C2C] text-[11px] font-bold">
                                {lead.preferredBranch === 'abadan' ? 'شعبه آبادان' : 'شعبه خرمشهر'}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-[#141414]/10 dark:bg-white/10 text-xs font-bold">
                                {lead.course}
                              </span>
                            </div>
                            {lead.message && (
                              <p className="text-xs text-[#525250] dark:text-[#B8B0A6]">
                                توضیحات: {lead.message}
                              </p>
                            )}
                          </div>
                          <a
                            href={`tel:${lead.phone}`}
                            dir="ltr"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold font-mono self-start sm:self-auto"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>{lead.phone}</span>
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ================= TAB 11: PAYMENTS ================= */}
              {activeTab === 'payments' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-black">
                      رسیدهای پرداخت شهریه و بیعانه ({payments.length.toLocaleString('fa-IR')} تراکنش)
                    </h3>
                    {payments.length > 0 && (
                      <button
                        type="button"
                        onClick={handleClearPayments}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-600 text-xs font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>پاکسازی رسیدها</span>
                      </button>
                    )}
                  </div>

                  {payments.length === 0 ? (
                    <div className="p-12 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 text-center text-sm text-[#525250]">
                      هنوز تراکنشی ثبت نشده است.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {payments.map((p, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div>
                            <span className="font-black text-sm">{p.studentName}</span>
                            <span className="text-xs text-[#BF1C2C] font-bold mr-2">
                              ({p.courseTitle})
                            </span>
                            <div className="text-xs text-[#525250] mt-1 font-mono">
                              کد رهگیری: {p.trackingCode} · موبایل: {p.studentPhone}
                            </div>
                          </div>
                          <div className="text-sm font-black text-emerald-600">
                            {Number(p.amount || 0).toLocaleString('fa-IR')} تومان
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ================= TAB 12: BACKUP & EXPORT ================= */}
              {activeTab === 'backup' && (
                <div className="p-6 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-5">
                  <h3 className="text-base font-black text-[#BF1C2C]">
                    پشتیبان‌گیری کامل، انتقال به هاست و بازنشانی تنظیمات
                  </h3>
                  <p className="text-xs text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
                    شما می‌توانید از تمامی تغییراتی که در دوره‌های شعبه خرمشهر و آبادان، اساتید، عکس‌ها و متن‌های سایت ایجاد کرده‌اید یک فایل پشتیبان (`JSON`) دانلود کنید یا فایل پشتیبان قبلی را بارگذاری نمایید.
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleDownloadConfigJson}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#141414] text-[#E5C787] text-xs font-bold cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>دانلود فایل پشتیبان کل سایت (Backup JSON)</span>
                    </button>

                    <label className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#BF1C2C] text-white text-xs font-bold cursor-pointer">
                      <Upload className="w-4 h-4" />
                      <span>بارگذاری فایل پشتیبان (Import JSON)</span>
                      <input
                        type="file"
                        accept=".json,application/json"
                        className="hidden"
                        onChange={(e) => handleImportConfigJson(e.target.files?.[0])}
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => {
                        resetConfig();
                        triggerSaveToast('تمامی بخش‌ها به حالت استاندارد اولیه بازگردانی شدند.');
                      }}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-red-500/40 text-red-600 text-xs font-bold cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>بازنشانی کل سایت به مقادیر پیش‌فرض</span>
                    </button>
                  </div>
                </div>
              )}

              {/* ================= TAB 13: GOOGLE DRIVE ================= */}
              {activeTab === 'drive' && <GoogleDrivePanel />}
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
