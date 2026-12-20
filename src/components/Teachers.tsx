import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  X,
  Trophy,
  BookOpen,
  Music,
  ZoomIn,
  MapPin,
  Calendar,
  Settings2,
  Search,
  SlidersHorizontal,
  RotateCcw,
} from 'lucide-react';
import { BranchId, Teacher } from '../types';
import { LightboxData } from './Lightbox';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ResponsiveImage } from './ResponsiveImage';
import { BranchSwitcher } from './BranchSwitcher';
import {
  useSiteConfig,
  useSiteConfigActions,
  useBranchData,
} from '../config/SiteConfigContext';

interface TeachersProps {
  onOpenLightbox?: (data: LightboxData) => void;
}

type BranchFilterId = 'all' | BranchId;
type InstrumentFilterId =
  | 'all'
  | 'keyboard'
  | 'string'
  | 'guitar'
  | 'violin'
  | 'vocal'
  | 'child'
  | 'percussion';
type SortOption = 'default' | 'experience';

const INSTRUMENT_CATEGORIES: Array<{
  id: InstrumentFilterId;
  label: string;
  keywords: string[];
}> = [
  { id: 'all', label: 'همه سازها', keywords: [] },
  {
    id: 'keyboard',
    label: 'پیانو و کیبورد',
    keywords: ['پیانو', 'کیبورد', 'کلاویه', 'ارگ'],
  },
  {
    id: 'string',
    label: 'تار، سه‌تار، سنتور و عود',
    keywords: ['تار', 'سه‌تار', 'سه تار', 'سنتور', 'عود', 'بربط', 'کمانچه', 'ایرانی', 'سنتی', 'ردیف'],
  },
  {
    id: 'guitar',
    label: 'گیتار',
    keywords: ['گیتار', 'فلامنکو', 'آکوستیک', 'پاپ', 'الکتریک'],
  },
  {
    id: 'violin',
    label: 'ویولن و زهی',
    keywords: ['ویولن', 'ویولا', 'ویولنسل', 'آرشه', 'زهی'],
  },
  {
    id: 'vocal',
    label: 'آواز و سولفژ',
    keywords: ['آواز', 'صداسازی', 'سولفژ', 'تئوری', 'وکال', 'سرایش'],
  },
  {
    id: 'child',
    label: 'موسیقی کودک (ارف)',
    keywords: ['ارف', 'کودک', 'بلز', 'ریکوردر', 'فلوت ریکوردر'],
  },
  {
    id: 'percussion',
    label: 'کوبه‌ای',
    keywords: ['تنبک', 'تمبک', 'دف', 'کاخن', 'کوبه‌ای', 'کوبه ای', 'پرکاشن', 'ریتم'],
  },
];

function getTeacherSearchBlob(teacher: Teacher): string {
  return [
    teacher.name,
    teacher.role,
    teacher.specialty,
    teacher.courseName || '',
    teacher.attendanceDays || '',
    teacher.education || '',
    ...(teacher.instruments || []),
  ]
    .join(' ')
    .toLowerCase();
}

function matchesInstrumentCategory(
  teacher: Teacher,
  categoryId: InstrumentFilterId
): boolean {
  if (categoryId === 'all') return true;
  const cat = INSTRUMENT_CATEGORIES.find((c) => c.id === categoryId);
  if (!cat) return true;
  const hay = [
    teacher.courseName || '',
    teacher.role || '',
    teacher.specialty || '',
    ...(teacher.instruments || []),
  ]
    .join(' ')
    .toLowerCase();
  return cat.keywords.some((kw) => hay.includes(kw.toLowerCase()));
}

export const Teachers: React.FC<TeachersProps> = ({ onOpenLightbox }) => {
  const config = useSiteConfig();
  const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
  const {
    activeBranch,
    setActiveBranch,
    khorramshahrTeachers,
    abadanTeachers,
  } = useBranchData();

  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [branchFilter, setBranchFilter] = useState<BranchFilterId>(activeBranch);
  const [instrumentFilter, setInstrumentFilter] =
    useState<InstrumentFilterId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRevealOnScroll<HTMLElement>();

  // Keep branch filter in sync when global activeBranch changes via BranchSwitcher
  useEffect(() => {
    setBranchFilter(activeBranch);
    setActiveSlideIndex(0);
  }, [activeBranch]);

  useEffect(() => {
    setActiveSlideIndex(0);
  }, [instrumentFilter]);

  const cms = config.teachersCMS;

  const branchScopedTeachers = useMemo(() => {
    if (branchFilter === 'all') return config.teachers;
    if (branchFilter === 'khorramshahr') return khorramshahrTeachers;
    return abadanTeachers;
  }, [branchFilter, config.teachers, khorramshahrTeachers, abadanTeachers]);

  // Compute counts per instrument category based on currently selected branch filter
  const availableCategories = useMemo(() => {
    return INSTRUMENT_CATEGORIES.map((cat) => ({
      ...cat,
      count: branchScopedTeachers.filter((t) =>
        matchesInstrumentCategory(t, cat.id)
      ).length,
    })).filter((cat) => cat.id === 'all' || cat.count > 0);
  }, [branchScopedTeachers]);

  // Reset instrument filter if it becomes empty after changing branch
  useEffect(() => {
    if (
      instrumentFilter !== 'all' &&
      !availableCategories.some((c) => c.id === instrumentFilter)
    ) {
      setInstrumentFilter('all');
    }
  }, [availableCategories, instrumentFilter]);

  const displayedTeachers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = branchScopedTeachers.filter((teacher) => {
      if (!matchesInstrumentCategory(teacher, instrumentFilter)) return false;
      if (!q) return true;
      return getTeacherSearchBlob(teacher).includes(q);
    });

    if (sortBy === 'experience') {
      list = [...list].sort(
        (a, b) => (b.experienceYears || 0) - (a.experienceYears || 0)
      );
    }

    return list;
  }, [branchScopedTeachers, instrumentFilter, searchQuery, sortBy]);

  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    instrumentFilter !== 'all' ||
    sortBy !== 'default' ||
    branchFilter === 'all';

  const handleBranchFilterChange = (next: BranchFilterId) => {
    setBranchFilter(next);
    if (next === 'khorramshahr' || next === 'abadan') {
      setActiveBranch(next);
    }
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setInstrumentFilter('all');
    setSortBy('default');
    setBranchFilter(activeBranch);
  };

  const branchLabelText =
    branchFilter === 'all'
      ? 'هر دو شعبه (خرمشهر و آبادان)'
      : branchFilter === 'abadan'
      ? 'شعبه آبادان'
      : 'شعبه خرمشهر';

  const openTeacherLightbox = (teacher: Teacher) => {
    if (onOpenLightbox) {
      onOpenLightbox({
        src: teacher.image,
        title: teacher.name,
        subtitle: teacher.role,
        badge: `${teacher.experienceYears} سال سابقه تدریس`,
        actionText: 'مشاهده سوابق و رزومه هنری',
        onAction: () => setSelectedTeacher(teacher),
      });
    } else {
      setSelectedTeacher(teacher);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedTeacher) {
        setSelectedTeacher(null);
      }
    };
    if (selectedTeacher) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedTeacher]);

  const handleConsultation = (teacher: Teacher) => {
    const targetBranch: BranchId =
      teacher.branch === 'abadan' || teacher.branch === 'khorramshahr'
        ? teacher.branch
        : activeBranch;
    const branchTitle =
      targetBranch === 'abadan' ? 'شعبه آبادان' : 'شعبه خرمشهر';
    setSelectedTeacher(null);
    document.body.style.overflow = '';
    window.location.hash = '#contact';
    setTimeout(() => {
      const select = document.getElementById('course-select') as HTMLSelectElement | null;
      if (select && teacher.courseName) {
        select.value = teacher.courseName;
      }
      const msg = document.getElementById('user-message') as HTMLTextAreaElement | null;
      if (msg) {
        msg.value = `با سلام، متقاضی تعیین سطح و هماهنگی کلاس با ${teacher.name} در ${branchTitle} هستم.`;
      }
      const nameField = document.getElementById('full-name');
      if (nameField) nameField.focus();
    }, 350);
  };

  return (
    <section
      ref={sectionRef}
      id="teachers"
      className="py-14 lg:py-20 bg-[#FCFCFB] dark:bg-[#0B0909] border-b border-[#ECEBE8] dark:border-white/10 transition-colors overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 reveal-on-scroll">
          <div className="max-w-2xl text-right min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-1.5">
              <span className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858]">
                ۰۲ · {cms.eyebrow}
              </span>
              {isAdminLoggedIn && (
                <button
                  type="button"
                  onClick={() => openCmsTab('teachers')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer"
                >
                  <Settings2 className="w-3 h-3" />
                  <span>مدیریت اساتید شعب در پیشخوان</span>
                </button>
              )}
            </div>
            <h2 className="text-[22px] sm:text-[30px] lg:text-[36px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.42] sm:leading-[1.3] lg:leading-[1.24] mb-3 [text-wrap:balance]">
              {cms.titleLine1}{' '}
              <span className="text-[#BF1C2C] dark:text-[#E04858]">{cms.titleAccent}</span>
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85] sm:leading-[1.72]">
              {cms.description}
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
          >
            <span>مشاوره و تعیین استاد راهنما</span>
            <ArrowLeft className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" />
          </a>
        </div>

        {/* ================= BRANCH SWITCHER (ABADAN / KHORRAMSHAHR) ================= */}
        <BranchSwitcher
          activeBranch={activeBranch}
          onBranchChange={(b) => {
            setActiveBranch(b);
            setBranchFilter(b);
          }}
          khorramshahrCount={khorramshahrTeachers.length}
          abadanCount={abadanTeachers.length}
          countUnitLabel="استاد"
          khorramshahrDescription={cms.khorramshahrNote}
          abadanDescription={cms.abadanNote}
          sectionLabel="اساتید و کادر آموزشی"
        />

        {/* ================= SEARCH & ADVANCED FILTER BAR ================= */}
        <div
          className="mb-7 p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 shadow-[0_8px_24px_-16px_rgba(20,20,20,0.08)]"
          role="search"
          aria-label="جستجو و فیلتر پیشرفته اساتید"
        >
          {/* Row 1: Search + Mobile Filters Toggle + Desktop Branch/Sort */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* Search Input + Mobile Filter Toggle */}
            <div className="md:col-span-5 lg:col-span-6 min-w-0 flex items-center gap-2">
              <div className="relative flex-1 min-w-0">
                <Search
                  className="w-4 h-4 text-[#525250] dark:text-[#B8B0A6] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  enterKeyHint="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setActiveSlideIndex(0);
                  }}
                  placeholder="جستجوی نام استاد، ساز یا روز حضور..."
                  aria-label="جستجو در بین اساتید"
                  className="w-full h-11 pr-10 pl-9 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 focus:border-[#BF1C2C] dark:focus:border-[#E04858] focus:outline-none text-[13.5px] text-[#141414] dark:text-[#f5f0ea] placeholder:text-[#786E65] dark:placeholder:text-[#8E867E] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveSlideIndex(0);
                    }}
                    aria-label="پاک کردن متن جستجو"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-lg hover:bg-[#ECEBE8]/70 dark:hover:bg-white/10 flex items-center justify-center text-[#525250] dark:text-[#B8B0A6] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Compact Mobile Filters Toggle Button */}
              <button
                type="button"
                onClick={() => setShowAdvancedFilters((prev) => !prev)}
                aria-expanded={showAdvancedFilters}
                aria-label="نمایش فیلترهای شعبه و مرتب‌سازی"
                className={`md:hidden relative h-11 px-3 rounded-xl border text-[12px] font-bold inline-flex items-center gap-1.5 shrink-0 transition-all active:scale-95 cursor-pointer ${
                  showAdvancedFilters || sortBy !== 'default' || branchFilter === 'all'
                    ? 'bg-[#BF1C2C] border-[#BF1C2C] text-white'
                    : 'bg-[#FCFCFB] dark:bg-[#0B0909] border-[#ECEBE8] dark:border-white/15 text-[#141414] dark:text-[#f5f0ea]'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4 shrink-0" />
                <span>فیلترها</span>
                {(sortBy !== 'default' || branchFilter === 'all') && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E5C787]" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Branch & Sort Selects (Always visible on md+, collapsible on mobile) */}
            <div
              className={`${
                showAdvancedFilters ? 'grid' : 'hidden'
              } md:contents grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 md:pt-0`}
            >
              {/* Branch Filter Select */}
              <div className="md:col-span-4 lg:col-span-3 min-w-0 relative">
                <MapPin
                  className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  value={branchFilter}
                  onChange={(e) => {
                    handleBranchFilterChange(e.target.value as BranchFilterId);
                    setActiveSlideIndex(0);
                  }}
                  aria-label="فیلتر بر اساس شعبه"
                  className="w-full h-11 pr-10 pl-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 focus:border-[#BF1C2C] dark:focus:border-[#E04858] focus:outline-none text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] cursor-pointer transition-colors"
                >
                  <option value="all">
                    هر دو شعبه ({config.teachers.length.toLocaleString('fa-IR')} استاد)
                  </option>
                  <option value="khorramshahr">
                    شعبه خرمشهر ({khorramshahrTeachers.length.toLocaleString('fa-IR')} استاد)
                  </option>
                  <option value="abadan">
                    شعبه آبادان ({abadanTeachers.length.toLocaleString('fa-IR')} استاد)
                  </option>
                </select>
              </div>

              {/* Sort Select */}
              <div className="md:col-span-3 lg:col-span-3 min-w-0 relative">
                <SlidersHorizontal
                  className="w-4 h-4 text-[#C29B53] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value as SortOption);
                    setActiveSlideIndex(0);
                  }}
                  aria-label="مرتب‌سازی اساتید"
                  className="w-full h-11 pr-10 pl-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 focus:border-[#BF1C2C] dark:focus:border-[#E04858] focus:outline-none text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] cursor-pointer transition-colors"
                >
                  <option value="default">مرتب‌سازی پیش‌فرض</option>
                  <option value="experience">بیشترین سابقه تدریس</option>
                </select>
              </div>
            </div>
          </div>

          {/* Row 2: Instrument Filter Chips */}
          <div className="mt-3 pt-3 border-t border-[#ECEBE8]/80 dark:border-white/10 flex flex-col gap-2.5">
            <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible pb-1 sm:pb-0 -mx-1 px-1 scrollbar-none">
              <span className="text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6] shrink-0 ml-1">
                ساز تخصصی:
              </span>
              {availableCategories.map((cat) => {
                const isSelected = instrumentFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setInstrumentFilter(cat.id)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#BF1C2C] border-[#BF1C2C] text-white shadow-[0_6px_16px_-8px_rgba(191,28,44,0.6)]'
                        : 'bg-[#FCFCFB] dark:bg-[#0B0909] border-[#ECEBE8] dark:border-white/15 text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] dark:hover:border-[#E04858]'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[10.5px] px-1.5 py-0.5 rounded tabular-nums ${
                        isSelected
                          ? 'bg-black/20 text-white'
                          : 'bg-[#ECEBE8]/60 dark:bg-white/10 text-[#525250] dark:text-[#B8B0A6]'
                      }`}
                    >
                      {cat.count.toLocaleString('fa-IR')}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Result Summary */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <div className="text-[#525250] dark:text-[#B8B0A6] font-medium">
                نمایش{' '}
                <strong className="text-[#BF1C2C] dark:text-[#E04858] font-black tabular-nums">
                  {displayedTeachers.length.toLocaleString('fa-IR')}
                </strong>{' '}
                استاد در <strong className="text-[#141414] dark:text-white">{branchLabelText}</strong>
              </div>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] hover:bg-[#BF1C2C]/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>پاک کردن فیلترها</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Swipe Hint */}
        {displayedTeachers.length > 0 && (
          <div className="md:hidden flex items-center justify-between text-[11px] font-medium text-[#525250] dark:text-[#B8B0A6] mb-3 px-1">
            <span>ورق بزنید و با اساتید آشنا شوید</span>
            <span className="text-[#BF1C2C] dark:text-[#E04858] font-bold tabular-nums">
              {displayedTeachers.length.toLocaleString('fa-IR')} استاد
            </span>
          </div>
        )}

        {/* 4-Column Grid or Empty State */}
        <AnimatePresence mode="wait">
          {displayedTeachers.length === 0 ? (
            <motion.div
              key="empty-teachers"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 p-8 sm:p-12 text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858] flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-display text-[20px] font-extrabold text-[#141414] dark:text-[#f5f0ea] mb-2">
                استادی با این فیلترها پیدا نشد
              </h3>
              <p className="text-[14px] text-[#525250] dark:text-[#B8B0A6] max-w-md mx-auto mb-5 leading-relaxed">
                می‌توانید فیلتر ساز را تغییر دهید، جستجو را در «هر دو شعبه» انجام دهید یا همه فیلترها را بازنشانی کنید.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
                {branchFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => handleBranchFilterChange('all')}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#141414] dark:bg-[#f5f0ea] text-white dark:text-[#141414] text-[13px] font-bold hover:bg-[#BF1C2C] dark:hover:bg-[#BF1C2C] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    جستجو در هر دو شعبه
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[13px] font-bold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>پاک کردن فیلترها</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              ref={carouselRef}
              key={`${branchFilter}-${instrumentFilter}-${sortBy}`}
              onScroll={(e) => {
                const el = e.currentTarget;
                const firstCard = el.firstElementChild as HTMLElement | null;
                if (!firstCard || displayedTeachers.length <= 1) return;
                const step = Math.max(1, firstCard.offsetWidth + 16);
                const idx = Math.round(Math.abs(el.scrollLeft) / step);
                setActiveSlideIndex(Math.min(displayedTeachers.length - 1, Math.max(0, idx)));
              }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pt-2 pb-4 md:pt-0 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-none"
            >
              {displayedTeachers.map((teacher, idx) => {
                const branchBadge =
                  teacher.branch === 'abadan'
                    ? 'شعبه آبادان'
                    : teacher.branch === 'khorramshahr'
                    ? 'شعبه خرمشهر'
                    : 'خرمشهر و آبادان';

                return (
                  <motion.article
                    key={teacher.id}
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.42,
                      delay: Math.min(idx * 0.055, 0.32),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="teacher-card-modern overflow-hidden w-[78vw] max-w-[310px] sm:w-auto sm:max-w-none md:min-w-0 snap-center shrink-0 active:scale-[0.985] bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]/75 dark:hover:border-[#E04858]/75 rounded-2xl p-4 sm:p-5 flex flex-col justify-between shadow-[0_8px_24px_-14px_rgba(20,20,20,0.08)] group"
                  >
                  <div>
                    {/* Portrait */}
                    <div
                      className="aspect-[4/5] relative rounded-xl overflow-hidden bg-[#141414] cursor-zoom-in mb-4 ring-1 ring-inset ring-black/5 dark:ring-white/10 group-hover:ring-[#C29B53]/50 transition-all duration-300"
                      onClick={() => openTeacherLightbox(teacher)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openTeacherLightbox(teacher);
                        }
                      }}
                      title={`بزرگ‌نمایی پرتره ${teacher.name}`}
                    >
                      <ResponsiveImage
                        src={teacher.image}
                        alt={teacher.name}
                        width={400}
                        height={500}
                        aspectRatio="4/5"
                        sizes="(max-width: 640px) 310px, (max-width: 1024px) 45vw, 280px"
                        containerClassName="w-full h-full"
                        className="teacher-portrait-img w-full h-full object-cover"
                      />
                      <div className="teacher-portrait-sheen" aria-hidden="true" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                      {/* Top Branch Badge */}
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 group-hover:border-[#E5C787]/65 transition-colors duration-300 text-[11px] font-bold text-white">
                        <MapPin className="w-3 h-3 text-[#E5C787]" />
                        <span>{branchBadge}</span>
                      </div>

                      <div className="absolute bottom-2.5 right-3 left-3 flex items-center justify-between text-[11px] text-white/95 font-medium">
                        <span className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                          {teacher.experienceYears.toLocaleString('fa-IR')} سال سابقه تدریس
                        </span>
                        <span className="w-7 h-7 rounded-lg bg-black/45 group-hover:bg-[#BF1C2C] border border-white/15 flex items-center justify-center transition-all duration-300 ease-out group-hover:scale-110">
                          <ZoomIn className="w-3.5 h-3.5 text-[#E5C787] group-hover:text-white transition-colors" />
                        </span>
                      </div>
                    </div>

                    {/* Metadata & Copy */}
                    <div className="text-right">
                      <div className="text-[12px] text-[#BF1C2C] dark:text-[#E04858] font-bold mb-1 transition-transform duration-300 ease-out">
                        {teacher.role}
                      </div>
                      <h3
                        onClick={() => setSelectedTeacher(teacher)}
                        className="font-display text-[18.5px] sm:text-[20px] font-extrabold text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] cursor-pointer transition-colors duration-300 mb-1.5 leading-[1.45]"
                      >
                        {teacher.name}
                      </h3>
                      <p className="text-[13px] sm:text-[13.5px] text-[#525250] dark:text-[#B8B0A6] leading-[1.78] sm:leading-relaxed line-clamp-2 mb-2.5">
                        {teacher.specialty}
                      </p>
                      {teacher.attendanceDays && (
                        <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#141414] dark:text-[#ECEBE8] bg-[#FCFCFB] dark:bg-[#0B0909] px-2.5 py-1.5 rounded-lg border border-[#ECEBE8] dark:border-white/10 group-hover:border-[#C29B53]/50 transition-colors duration-300">
                          <Calendar className="w-3.5 h-3.5 text-[#C29B53] shrink-0" />
                          <span className="truncate">{teacher.attendanceDays}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Link */}
                  <div className="pt-3.5 border-t border-[#ECEBE8] dark:border-white/10 group-hover:border-[#BF1C2C]/25 mt-4 flex items-center justify-between transition-colors duration-300">
                    <button
                      type="button"
                      onClick={() => setSelectedTeacher(teacher)}
                      className="relative text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors duration-300 flex items-center gap-1.5 cursor-pointer py-0.5"
                    >
                      <span className="relative">
                        رزومه و هماهنگی کلاس
                        <span className="absolute right-0 -bottom-0.5 h-[1.5px] w-full bg-[#BF1C2C] dark:bg-[#E04858] origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
                      </span>
                      <ArrowLeft className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858] transition-transform duration-300 ease-out group-hover:-translate-x-1.5" />
                    </button>
                  </div>

                  {/* Animated Crimson/Gold Bottom Accent Ribbon */}
                  <span className="teacher-accent-bar" aria-hidden="true" />
                </motion.article>
              );
            })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Carousel Pagination Dots */}
        {displayedTeachers.length > 1 && (
          <div
            className="md:hidden flex items-center justify-center gap-1.5 mt-1"
            aria-label="موقعیت در لیست اساتید"
          >
            {displayedTeachers.map((t, i) => {
              const isCurrent = i === activeSlideIndex;
              return (
                <button
                  key={`dot-${t.id}`}
                  type="button"
                  aria-label={`رفتن به استاد ${i + 1}`}
                  onClick={() => {
                    const container = carouselRef.current;
                    const card = container?.children[i] as HTMLElement | undefined;
                    if (card) {
                      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                      setActiveSlideIndex(i);
                    }
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? 'w-6 bg-[#BF1C2C] dark:bg-[#E04858]'
                      : 'w-1.5 bg-[#ECEBE8] dark:bg-white/25'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Teacher Profile Modal — Harmonized Editorial Style */}
      <AnimatePresence>
        {selectedTeacher && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4 bg-black/70 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-teacher-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedTeacher(null);
                document.body.style.overflow = '';
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 48, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.99 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#FCFCFB] dark:bg-[#141110] text-[#141414] dark:text-[#f5f0ea] rounded-t-3xl sm:rounded-2xl border-t sm:border border-[#ECEBE8] dark:border-white/10 mobile-bottom-sheet-shadow sm:shadow-2xl max-w-xl w-full max-h-[88vh] sm:max-h-[92vh] overflow-hidden flex flex-col"
            >
            {/* Mobile Bottom Sheet Grab Handle */}
            <div className="sm:hidden bg-white dark:bg-[#0B0909] pt-3 pb-1 flex justify-center shrink-0" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-[#ECEBE8] dark:bg-white/20" />
            </div>

            {/* Modal Header */}
            <div className="px-5 py-4 sm:p-6 bg-white dark:bg-[#0B0909] border-b border-[#ECEBE8] dark:border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <ResponsiveImage
                  src={selectedTeacher.image}
                  alt={selectedTeacher.name}
                  width={56}
                  height={56}
                  aspectRatio="1/1"
                  sizes="56px"
                  priority={true}
                  containerClassName="w-13 h-13 rounded-xl border border-[#ECEBE8] dark:border-white/15 shrink-0"
                  className="w-full h-full object-cover"
                />
                <div className="text-right">
                  <h3
                    id="modal-teacher-title"
                    className="text-[18px] sm:text-[20px] font-black text-[#141414] dark:text-[#f5f0ea]"
                  >
                    {selectedTeacher.name}
                  </h3>
                  <p className="text-[13px] text-[#BF1C2C] dark:text-[#E04858] font-bold mt-0.5">
                    {selectedTeacher.role} · {selectedTeacher.experienceYears.toLocaleString('fa-IR')} سال سابقه تدریس
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedTeacher(null);
                  document.body.style.overflow = '';
                }}
                className="w-9 h-9 rounded-xl bg-[#FCFCFB] dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] flex items-center justify-center text-[#141414] dark:text-[#f5f0ea] transition-colors cursor-pointer"
                aria-label="بستن"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-right">
              {selectedTeacher.attendanceDays && (
                <div className="p-3.5 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 flex items-center gap-2.5 text-[13px] font-bold">
                  <Calendar className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858] shrink-0" />
                  <span>برنامه حضور: {selectedTeacher.attendanceDays}</span>
                </div>
              )}

              {selectedTeacher.education && (
                <div>
                  <h4 className="text-[14px] font-extrabold text-[#141414] dark:text-white mb-1.5 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858]" />
                    <span>تحصیلات و مدارک تخصصی</span>
                  </h4>
                  <p className="text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
                    {selectedTeacher.education}
                  </p>
                </div>
              )}

              {selectedTeacher.stageRecords && selectedTeacher.stageRecords.length > 0 && (
                <div>
                  <h4 className="text-[14px] font-extrabold text-[#141414] dark:text-white mb-2 flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858]" />
                    <span>سوابق صحنه‌ای و فعالیت‌های اجرایی</span>
                  </h4>
                  <ul className="space-y-1.5 text-[14px] text-[#525250] dark:text-[#B8B0A6]">
                    {selectedTeacher.stageRecords.map((rec, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#BF1C2C] dark:text-[#E04858] font-bold">·</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedTeacher.pedagogy && (
                <div>
                  <h4 className="text-[14px] font-extrabold text-[#141414] dark:text-white mb-1.5 flex items-center gap-2">
                    <Music className="w-4 h-4 text-[#BF1C2C] dark:text-[#E04858]" />
                    <span>متد و رویکرد آموزشی</span>
                  </h4>
                  <p className="text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
                    {selectedTeacher.pedagogy}
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-4 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-5 bg-white dark:bg-[#0B0909] border-t border-[#ECEBE8] dark:border-white/10 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSelectedTeacher(null);
                  document.body.style.overflow = '';
                }}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[#ECEBE8] dark:border-white/15 text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] transition-colors cursor-pointer"
              >
                بستن
              </button>
              <button
                type="button"
                onClick={() => handleConsultation(selectedTeacher)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[13px] font-bold transition-colors cursor-pointer"
              >
                هماهنگی کلاس با این استاد
              </button>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
