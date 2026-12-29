import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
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
import { acquireBodyScrollLock } from '../utils/bodyScrollLock';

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
type SearchScope = 'all' | 'teacher' | 'instrument';

const PERSIAN_INDICES = ['۰۱', '۰۲', '۰۳', '۰۴', '۰۵', '۰۶', '۰۷', '۰۸', '۰۹', '۱۰'];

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

function normalizePersian(input: string): string {
  return input
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ى/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ة/g, 'ه')
    .replace(/[أإآ]/g, 'ا')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[\u200c\u200f\u200e\-_/،,()]+/g, ' ')
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/\s+/g, ' ')
    .trim();
}

function getTeacherSearchBlob(teacher: Teacher, scope: SearchScope = 'all'): string {
  if (scope === 'teacher') {
    return normalizePersian(teacher.name);
  }
  if (scope === 'instrument') {
    return normalizePersian(
      [
        teacher.courseName || '',
        teacher.specialty || '',
        teacher.role || '',
        ...(teacher.instruments || []),
      ].join(' ')
    );
  }
  return normalizePersian(
    [
      teacher.name,
      teacher.role,
      teacher.specialty,
      teacher.courseName || '',
      teacher.attendanceDays || '',
      teacher.education || '',
      ...(teacher.instruments || []),
    ].join(' ')
  );
}

function matchesSearchTokens(blob: string, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  if (blob.includes(normalizedQuery)) return true;
  const compactBlob = blob.replace(/\s+/g, '');
  const compactQuery = normalizedQuery.replace(/\s+/g, '');
  if (compactQuery.length >= 2 && compactBlob.includes(compactQuery)) return true;
  const tokens = normalizedQuery.split(' ').filter(Boolean);
  return tokens.every((tok) => blob.includes(tok));
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightMatch(text: string, query: string): React.ReactNode {
  const trimmed = query.trim();
  if (!trimmed || !text) return text;
  const parts = trimmed
    .split(/\s+/)
    .filter((p) => p.length >= 1)
    .map((p) => {
      // Allow flexible ی/ي, ک/ك, and optional ZWNJ/space matching inside display text
      return escapeRegExp(p)
        .replace(/ی|ي/g, '[ییي]')
        .replace(/ک|ك/g, '[کك]')
        .replace(/ا|آ|أ|إ/g, '[اآأإ]');
    });
  if (parts.length === 0) return text;
  try {
    const regex = new RegExp(`(${parts.join('|')})`, 'gi');
    const chunks = text.split(regex);
    if (chunks.length === 1) return text;
    return chunks.map((chunk, i) =>
      i % 2 === 1 ? (
        <mark
          key={i}
          className="bg-[#C29B53]/25 dark:bg-[#E5C787]/28 text-inherit rounded-[2px] px-0.5"
        >
          {chunk}
        </mark>
      ) : (
        <React.Fragment key={i}>{chunk}</React.Fragment>
      )
    );
  } catch {
    return text;
  }
}

function matchesInstrumentCategory(
  teacher: Teacher,
  categoryId: InstrumentFilterId
): boolean {
  if (categoryId === 'all') return true;
  const cat = INSTRUMENT_CATEGORIES.find((c) => c.id === categoryId);
  if (!cat) return true;
  const hay = normalizePersian(
    [
      teacher.courseName || '',
      teacher.role || '',
      teacher.specialty || '',
      ...(teacher.instruments || []),
    ].join(' ')
  );
  const compactHay = hay.replace(/\s+/g, '');
  return cat.keywords.some((kw) => {
    const nKw = normalizePersian(kw);
    return hay.includes(nKw) || compactHay.includes(nKw.replace(/\s+/g, ''));
  });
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
  const [searchScope, setSearchScope] = useState<SearchScope>('all');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [branchFilter, setBranchFilter] = useState<BranchFilterId>(activeBranch);
  const [instrumentFilter, setInstrumentFilter] =
    useState<InstrumentFilterId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRevealOnScroll<HTMLElement>();

  useEffect(() => {
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (
        searchBoxRef.current &&
        e.target instanceof Node &&
        !searchBoxRef.current.contains(e.target)
      ) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, []);

  useEffect(() => {
    setBranchFilter(activeBranch);
    setActiveSlideIndex(0);
  }, [activeBranch]);

  useEffect(() => {
    setActiveSlideIndex(0);
  }, [instrumentFilter, searchScope]);

  const cms = config.teachersCMS;

  const branchScopedTeachers = useMemo(() => {
    if (branchFilter === 'all') return config.teachers;
    if (branchFilter === 'khorramshahr') return khorramshahrTeachers;
    return abadanTeachers;
  }, [branchFilter, config.teachers, khorramshahrTeachers, abadanTeachers]);

  const availableCategories = useMemo(() => {
    return INSTRUMENT_CATEGORIES.map((cat) => ({
      ...cat,
      count: branchScopedTeachers.filter((t) =>
        matchesInstrumentCategory(t, cat.id)
      ).length,
    })).filter((cat) => cat.id === 'all' || cat.count > 0);
  }, [branchScopedTeachers]);

  useEffect(() => {
    if (
      instrumentFilter !== 'all' &&
      !availableCategories.some((c) => c.id === instrumentFilter)
    ) {
      setInstrumentFilter('all');
    }
  }, [availableCategories, instrumentFilter]);

  const normalizedQuery = useMemo(() => normalizePersian(searchQuery), [searchQuery]);

  const displayedTeachers = useMemo(() => {
    let list = branchScopedTeachers.filter((teacher) => {
      if (!matchesInstrumentCategory(teacher, instrumentFilter)) return false;
      if (!normalizedQuery) return true;
      return matchesSearchTokens(
        getTeacherSearchBlob(teacher, searchScope),
        normalizedQuery
      );
    });

    if (sortBy === 'experience') {
      list = [...list].sort(
        (a, b) => (b.experienceYears || 0) - (a.experienceYears || 0)
      );
    }

    return list;
  }, [branchScopedTeachers, instrumentFilter, normalizedQuery, searchScope, sortBy]);

  // Instant autocomplete suggestions (matching instruments + teachers)
  const searchSuggestions = useMemo(() => {
    if (!normalizedQuery) return { instruments: [], teachers: [] };

    const matchingInstruments = availableCategories
      .filter((cat) => cat.id !== 'all')
      .filter((cat) => {
        const labelMatch = matchesSearchTokens(normalizePersian(cat.label), normalizedQuery);
        const keywordMatch = cat.keywords.some((kw) =>
          matchesSearchTokens(normalizePersian(kw), normalizedQuery)
        );
        return labelMatch || keywordMatch;
      })
      .slice(0, 4);

    const matchingTeachers = branchScopedTeachers
      .filter((t) =>
        matchesSearchTokens(getTeacherSearchBlob(t, searchScope), normalizedQuery)
      )
      .slice(0, 5);

    return {
      instruments: searchScope === 'teacher' ? [] : matchingInstruments,
      teachers: matchingTeachers,
    };
  }, [availableCategories, branchScopedTeachers, normalizedQuery, searchScope]);

  const hasSuggestions =
    searchSuggestions.instruments.length > 0 || searchSuggestions.teachers.length > 0;

  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    searchScope !== 'all' ||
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
    setSearchScope('all');
    setInstrumentFilter('all');
    setSortBy('default');
    setBranchFilter(activeBranch);
    setIsSearchFocused(false);
  };

  const activeDepartmentLabel =
    availableCategories.find((c) => c.id === instrumentFilter)?.label || '';

  const searchPlaceholder =
    searchScope === 'teacher'
      ? 'نام استاد را تایپ کنید (مثلاً سهراب یا مهسا)...'
      : searchScope === 'instrument'
      ? 'نام ساز را تایپ کنید (مثلاً پیانو، تار، سنتور)...'
      : 'جستجوی زنده نام استاد، ساز یا روز حضور...';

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
        badge: `${teacher.experienceYears.toLocaleString('fa-IR')} سال سابقه تدریس`,
        actionText: 'مشاهده سوابق و رزومه هنری',
        onAction: () => setSelectedTeacher(teacher),
      });
    } else {
      setSelectedTeacher(teacher);
    }
  };

  useEffect(() => {
    if (!selectedTeacher) return;
    const releaseScroll = acquireBodyScrollLock();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTeacher(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      releaseScroll();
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
      className="py-14 sm:py-20 lg:py-24 bg-[#FCFCFB] dark:bg-[#0B0909] border-b border-[#ECEBE8] dark:border-white/10 transition-colors overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Masthead Band */}
        <header className="reveal-on-scroll pb-8 sm:pb-10 lg:pb-12 mb-10 sm:mb-12 border-b border-[#ECEBE8] dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] tabular-nums">
                ۰۲ · کادر آموزشی
              </span>
              <span className="editorial-rule reveal-delay-1 hidden sm:inline-block w-10 h-px bg-[#C29B53]/70" />
              <span className="hidden sm:inline text-[12px] text-[#525250] dark:text-[#B8B0A6]">
                {cms.eyebrow}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {isAdminLoggedIn && (
                <button
                  type="button"
                  onClick={() => openCmsTab('teachers')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer"
                >
                  <Settings2 className="w-3.5 h-3.5" />
                  <span>مدیریت اساتید</span>
                </button>
              )}
              <a
                href="#contact"
                className="hidden md:inline-flex items-center gap-2 text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] hover:text-[#BF1C2C] dark:hover:text-[#E04858] border-b border-[#ECEBE8] dark:border-white/20 hover:border-[#BF1C2C] pb-1 transition-colors whitespace-nowrap"
              >
                <span>مشاوره و تعیین استاد راهنما</span>
                <ArrowLeft className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-8 text-right">
              <h2 className="text-[26px] sm:text-[36px] lg:text-[46px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.35] sm:leading-[1.22] lg:leading-[1.18] [text-wrap:balance]">
                {cms.titleLine1}{' '}
                <span className="text-[#BF1C2C] dark:text-[#E04858]">{cms.titleAccent}</span>
              </h2>
            </div>

            <div className="lg:col-span-4 text-right">
              <p className="text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85] sm:leading-[1.78]">
                {cms.description}
              </p>
            </div>
          </div>
        </header>

        {/* Branch Switcher */}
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

        {/* Editorial Hairline Search & Filter Strip (Single Surface, Unboxed Rhythm) */}
        <div
          className="mb-10 pt-5 pb-5 border-t border-b border-[#ECEBE8] dark:border-white/10"
          role="search"
          aria-label="جستجو و فیلتر پیشرفته اساتید"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-5 lg:col-span-6 min-w-0 flex items-center gap-2">
              <div ref={searchBoxRef} className="relative flex-1 min-w-0">
                <Search
                  className="w-4 h-4 text-[#525250] dark:text-[#B8B0A6] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  enterKeyHint="search"
                  value={searchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchFocused(true);
                    setActiveSlideIndex(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      if (isSearchFocused && searchQuery) {
                        setIsSearchFocused(false);
                      } else if (searchQuery) {
                        setSearchQuery('');
                      }
                    }
                  }}
                  placeholder={searchPlaceholder}
                  aria-label="جستجوی زنده بر اساس نام استاد یا ساز"
                  aria-autocomplete="list"
                  aria-expanded={isSearchFocused && Boolean(normalizedQuery)}
                  className="w-full h-11 pr-10 pl-9 bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 focus:border-[#BF1C2C] dark:focus:border-[#E04858] focus:outline-none text-[13.5px] text-[#141414] dark:text-[#f5f0ea] placeholder:text-[#786E65] dark:placeholder:text-[#8E867E] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setIsSearchFocused(false);
                      setActiveSlideIndex(0);
                    }}
                    aria-label="پاک کردن متن جستجو"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 w-6 h-6 hover:bg-[#ECEBE8]/70 dark:hover:bg-white/10 flex items-center justify-center text-[#525250] dark:text-[#B8B0A6] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}

                {/* Instant Autocomplete Suggestions Dropdown */}
                <AnimatePresence>
                  {isSearchFocused && normalizedQuery && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                      role="listbox"
                      aria-label="پیشنهادهای جستجوی زنده"
                      className="absolute top-[calc(100%+6px)] right-0 left-0 z-30 bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 shadow-[0_18px_42px_-16px_rgba(20,20,20,0.28)] max-h-[340px] overflow-y-auto overscroll-contain text-right"
                    >
                      {!hasSuggestions ? (
                        <div className="px-4 py-4 text-[12.5px] text-[#525250] dark:text-[#B8B0A6] text-center">
                          نتیجه‌ای برای «<strong className="text-[#141414] dark:text-white">{searchQuery}</strong>» در {branchLabelText} یافت نشد.
                        </div>
                      ) : (
                        <>
                          {searchSuggestions.instruments.length > 0 && (
                            <div className="p-2 border-b border-[#ECEBE8] dark:border-white/10">
                              <div className="px-2 py-1 text-[10.5px] font-bold text-[#9A7A3A] dark:text-[#E5C787]">
                                سازها و دپارتمان‌های مرتبط
                              </div>
                              {searchSuggestions.instruments.map((cat) => (
                                <button
                                  key={`sug-cat-${cat.id}`}
                                  type="button"
                                  onClick={() => {
                                    setInstrumentFilter(cat.id);
                                    setSearchQuery('');
                                    setIsSearchFocused(false);
                                    setActiveSlideIndex(0);
                                  }}
                                  className="w-full flex items-center justify-between px-2.5 py-2 hover:bg-[#FCFCFB] dark:hover:bg-white/5 text-[12.5px] font-bold text-[#141414] dark:text-[#f5f0ea] transition-colors cursor-pointer"
                                >
                                  <span className="inline-flex items-center gap-2">
                                    <Music className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858] shrink-0" />
                                    <span>{highlightMatch(cat.label, searchQuery)}</span>
                                  </span>
                                  <span className="text-[11px] font-bold text-[#525250] dark:text-[#B8B0A6] tabular-nums">
                                    {cat.count.toLocaleString('fa-IR')} استاد
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}

                          {searchSuggestions.teachers.length > 0 && (
                            <div className="p-2">
                              <div className="px-2 py-1 text-[10.5px] font-bold text-[#9A7A3A] dark:text-[#E5C787]">
                                اساتید منطبق
                              </div>
                              {searchSuggestions.teachers.map((teacher) => (
                                <button
                                  key={`sug-t-${teacher.id}`}
                                  type="button"
                                  onClick={() => {
                                    setIsSearchFocused(false);
                                    setSelectedTeacher(teacher);
                                  }}
                                  className="w-full flex items-center gap-3 px-2.5 py-2 hover:bg-[#FCFCFB] dark:hover:bg-white/5 text-right transition-colors cursor-pointer"
                                >
                                  <ResponsiveImage
                                    src={teacher.image || './images/teacher-siavash.webp'}
                                    fallbackSrc="./images/teacher-siavash.webp"
                                    alt={teacher.name}
                                    width={36}
                                    height={36}
                                    aspectRatio="1/1"
                                    sizes="36px"
                                    priority={true}
                                    containerClassName="w-9 h-9 border border-[#ECEBE8] dark:border-white/10 shrink-0 overflow-hidden"
                                    className="w-full h-full object-cover object-top"
                                  />
                                  <div className="min-w-0 flex-1">
                                    <div className="text-[13px] font-extrabold text-[#141414] dark:text-[#f5f0ea] truncate">
                                      {highlightMatch(teacher.name, searchQuery)}
                                    </div>
                                    <div className="text-[11px] text-[#525250] dark:text-[#B8B0A6] truncate">
                                      {highlightMatch(teacher.role, searchQuery)}
                                    </div>
                                  </div>
                                  <span className="text-[10.5px] font-bold text-[#BF1C2C] dark:text-[#E04858] shrink-0">
                                    مشاهده رزومه
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => setShowAdvancedFilters((prev) => !prev)}
                aria-expanded={showAdvancedFilters}
                aria-label="نمایش فیلترهای شعبه و مرتب‌سازی"
                className={`md:hidden relative h-11 px-3 border text-[12px] font-bold inline-flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
                  showAdvancedFilters || sortBy !== 'default' || branchFilter === 'all'
                    ? 'bg-[#BF1C2C] border-[#BF1C2C] text-white'
                    : 'bg-white dark:bg-[#141110] border-[#ECEBE8] dark:border-white/15 text-[#141414] dark:text-[#f5f0ea]'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4 shrink-0" />
                <span>فیلترها</span>
              </button>
            </div>

            <div
              className={`${
                showAdvancedFilters ? 'grid' : 'hidden'
              } md:contents grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 md:pt-0`}
            >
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
                  className="w-full h-11 pr-10 pl-3 bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 focus:border-[#BF1C2C] dark:focus:border-[#E04858] focus:outline-none text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] cursor-pointer transition-colors"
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

              <div className="md:col-span-3 lg:col-span-3 min-w-0 relative">
                <SlidersHorizontal
                  className="w-4 h-4 text-[#9A7A3A] dark:text-[#E5C787] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value as SortOption);
                    setActiveSlideIndex(0);
                  }}
                  aria-label="مرتب‌سازی اساتید"
                  className="w-full h-11 pr-10 pl-3 bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 focus:border-[#BF1C2C] dark:focus:border-[#E04858] focus:outline-none text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] cursor-pointer transition-colors"
                >
                  <option value="default">مرتب‌سازی پیش‌فرض</option>
                  <option value="experience">بیشترین سابقه تدریس</option>
                </select>
              </div>
            </div>
          </div>

          {/* Search Scope Selector + Typographic Instrument Filter Underline Tabs */}
          <div className="mt-4 pt-3.5 border-t border-[#ECEBE8]/70 dark:border-white/10 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                className="inline-flex items-center gap-1 border border-[#ECEBE8] dark:border-white/15 bg-white dark:bg-[#141110] p-1"
                role="group"
                aria-label="محدوده جستجو"
              >
                {(
                  [
                    { id: 'all', label: 'جستجو در همه' },
                    { id: 'teacher', label: 'نام استاد' },
                    { id: 'instrument', label: 'نام ساز' },
                  ] as Array<{ id: SearchScope; label: string }>
                ).map((item) => {
                  const isActive = searchScope === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSearchScope(item.id)}
                      aria-pressed={isActive}
                      className={`px-2.5 py-1 text-[11.5px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#BF1C2C] text-white'
                          : 'text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="text-[12px] text-[#525250] dark:text-[#B8B0A6]">
                نمایش{' '}
                <strong className="text-[#BF1C2C] dark:text-[#E04858] font-black tabular-nums">
                  {displayedTeachers.length.toLocaleString('fa-IR')}
                </strong>{' '}
                استاد در <strong className="text-[#141414] dark:text-white">{branchLabelText}</strong>
              </div>
            </div>

            <div className="flex items-center gap-5 overflow-x-auto sm:flex-wrap sm:overflow-visible pb-1 sm:pb-0 scrollbar-none">
              <span className="text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6] shrink-0">
                دپارتمان / ساز:
              </span>
              {availableCategories.map((cat) => {
                const isSelected = instrumentFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setInstrumentFilter(cat.id)}
                    aria-pressed={isSelected}
                    className={`relative pb-1.5 text-[12.5px] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'text-[#BF1C2C] dark:text-[#E04858]'
                        : 'text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="mr-1 text-[11px] tabular-nums opacity-75">
                      ({cat.count.toLocaleString('fa-IR')})
                    </span>
                    {isSelected && (
                      <motion.span
                        layoutId="teacher-dept-underline"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        aria-hidden="true"
                        className="absolute right-0 left-0 bottom-0 h-[2px] bg-[#BF1C2C] dark:bg-[#E04858]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {hasActiveFilter && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11.5px]">
                <div className="flex flex-wrap items-center gap-1.5">
                  {searchQuery.trim() !== '' && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[#141414] dark:text-[#f5f0ea] font-bold cursor-pointer transition-colors"
                    >
                      <span>جستجو: {searchQuery.trim()}</span>
                      <X className="w-3 h-3 text-[#BF1C2C] dark:text-[#E04858]" />
                    </button>
                  )}
                  {searchScope !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setSearchScope('all')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[#141414] dark:text-[#f5f0ea] font-bold cursor-pointer transition-colors"
                    >
                      <span>
                        فقط {searchScope === 'teacher' ? 'نام استاد' : 'نام ساز'}
                      </span>
                      <X className="w-3 h-3 text-[#BF1C2C] dark:text-[#E04858]" />
                    </button>
                  )}
                  {instrumentFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setInstrumentFilter('all')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[#141414] dark:text-[#f5f0ea] font-bold cursor-pointer transition-colors"
                    >
                      <span>ساز: {activeDepartmentLabel}</span>
                      <X className="w-3 h-3 text-[#BF1C2C] dark:text-[#E04858]" />
                    </button>
                  )}
                  {branchFilter === 'all' && (
                    <button
                      type="button"
                      onClick={() => setBranchFilter(activeBranch)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[#141414] dark:text-[#f5f0ea] font-bold cursor-pointer transition-colors"
                    >
                      <span>هر دو شعبه</span>
                      <X className="w-3 h-3 text-[#BF1C2C] dark:text-[#E04858]" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>پاک کردن فیلترها</span>
                </button>
              </div>
            )}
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

        {/* Editorial Monograph Portrait Grid */}
        <AnimatePresence mode="wait">
          {displayedTeachers.length === 0 ? (
            <motion.div
              key="empty-teachers"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="border border-[#ECEBE8] dark:border-white/10 bg-white dark:bg-[#141110] p-8 sm:p-12 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858] flex items-center justify-center mx-auto mb-4">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="font-display text-[20px] font-extrabold text-[#141414] dark:text-[#f5f0ea] mb-2">
                استادی با این فیلترها پیدا نشد
              </h3>
              <p className="text-[14px] text-[#525250] dark:text-[#B8B0A6] max-w-md mx-auto mb-5 leading-relaxed">
                می‌توانید دپارتمان را تغییر دهید، جستجو را در «هر دو شعبه» انجام دهید یا همه فیلترها را بازنشانی کنید.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
                {branchFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => handleBranchFilterChange('all')}
                    className="w-full sm:w-auto px-5 py-2.5 bg-[#141414] dark:bg-[#f5f0ea] text-white dark:text-[#141414] text-[13px] font-bold hover:bg-[#BF1C2C] dark:hover:bg-[#BF1C2C] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    جستجو در هر دو شعبه
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[13px] font-bold transition-colors cursor-pointer"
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
                const step = Math.max(1, firstCard.offsetWidth + 24);
                const idx = Math.round(Math.abs(el.scrollLeft) / step);
                setActiveSlideIndex(Math.min(displayedTeachers.length - 1, Math.max(0, idx)));
              }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: [0.19, 1, 0.22, 1] }}
              className="teacher-gallery-grid flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-x-7 lg:gap-y-12 overflow-x-auto md:overflow-visible snap-x snap-mandatory pt-2 pb-4 md:pt-1 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-none"
            >
              {displayedTeachers.map((teacher, idx) => {
                const branchBadge =
                  teacher.branch === 'abadan'
                    ? 'شعبه آبادان'
                    : teacher.branch === 'khorramshahr'
                    ? 'شعبه خرمشهر'
                    : 'خرمشهر و آبادان';
                const plateIdx = PERSIAN_INDICES[idx] || String(idx + 1);

                return (
                  <motion.article
                    key={teacher.id}
                    initial={{ opacity: 0, y: 22, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.58,
                      delay: Math.min(idx * 0.06, 0.36),
                      ease: [0.19, 1, 0.22, 1],
                    }}
                    className="teacher-monograph w-[78vw] max-w-[310px] sm:w-auto sm:max-w-none md:min-w-0 snap-center shrink-0 flex flex-col justify-between group text-right"
                  >
                    <div>
                      {/* Framed Editorial Portrait Plate */}
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.985 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                        onClick={() => openTeacherLightbox(teacher)}
                        className="teacher-card-modern block w-full bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 p-2 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C]"
                        aria-label={`بزرگ‌نمایی پرتره ${teacher.name}`}
                      >
                        <div className="relative aspect-[3/4] overflow-hidden bg-[#1C1814]">
                          <ResponsiveImage
                            src={teacher.image || './images/teacher-siavash.webp'}
                            fallbackSrc="./images/teacher-siavash.webp"
                            alt={`پرتره ${teacher.name} — ${teacher.role}`}
                            priority={idx < 8}
                            width={600}
                            height={800}
                            aspectRatio="3/4"
                            sizes="(max-width: 640px) 310px, (max-width: 1024px) 45vw, 300px"
                            containerClassName="w-full h-full"
                            className="teacher-portrait-img w-full h-full object-cover object-top"
                          />
                          <div className="teacher-portrait-sheen" aria-hidden="true" />
                          <span className="teacher-corner teacher-corner-tr" aria-hidden="true" />
                          <span className="teacher-corner teacher-corner-bl" aria-hidden="true" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/58 via-transparent to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-500 pointer-events-none" />
                          <span
                            className="teacher-zoom-badge absolute bottom-2.5 left-2.5 w-7 h-7 rounded-full bg-[#141414]/82 text-[#FCFCFB] flex items-center justify-center shadow-sm"
                            aria-hidden="true"
                          >
                            <ZoomIn className="w-3.5 h-3.5" />
                          </span>
                          <span className="teacher-accent-bar" aria-hidden="true" />
                        </div>
                      </motion.button>

                      {/* Unboxed Monograph Caption & Metadata */}
                      <div className="teacher-caption mt-4">
                        <div className="flex items-baseline justify-between gap-2 text-[11px] font-bold mb-1.5 tabular-nums">
                          <span className="text-[#9A7A3A] dark:text-[#E5C787]">
                            {branchBadge}
                          </span>
                          <span className="teacher-index-pill text-[#525250] dark:text-[#B8B0A6]">
                            استاد {plateIdx} · {teacher.experienceYears.toLocaleString('fa-IR')} سال سابقه
                          </span>
                        </div>

                        <h3
                          onClick={() => setSelectedTeacher(teacher)}
                          className="teacher-title text-[19px] sm:text-[20px] font-black text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] cursor-pointer leading-[1.4] mb-1"
                        >
                          {highlightMatch(teacher.name, searchQuery)}
                        </h3>

                        <div className="teacher-role text-[12.5px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-2 leading-relaxed">
                          {searchScope === 'teacher'
                            ? teacher.role
                            : highlightMatch(teacher.role, searchQuery)}
                        </div>

                        <p className="text-[13.5px] text-[#525250] dark:text-[#B8B0A6] leading-[1.82] line-clamp-2 mb-3">
                          {searchScope === 'teacher'
                            ? teacher.specialty
                            : highlightMatch(teacher.specialty, searchQuery)}
                        </p>

                        {teacher.attendanceDays && (
                          <div className="teacher-schedule-row flex items-center gap-1.5 text-[12px] text-[#525250] dark:text-[#B8B0A6]">
                            <Calendar className="w-3.5 h-3.5 text-[#C29B53] shrink-0" />
                            <span className="truncate">{teacher.attendanceDays}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Hairline Action Footer */}
                    <div className="relative mt-4 pt-3.5 border-t border-[#ECEBE8] dark:border-white/10">
                      <span className="teacher-footer-rule" aria-hidden="true" />
                      <button
                        type="button"
                        onClick={() => setSelectedTeacher(teacher)}
                        className="w-full flex items-center justify-between text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors duration-300 cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          <span>مشاهده رزومه و هماهنگی کلاس</span>
                          <span
                            className="teacher-cta-dot w-1.5 h-1.5 rounded-full bg-[#C29B53] shrink-0"
                            aria-hidden="true"
                          />
                        </span>
                        <ArrowLeft className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-x-1.5" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Carousel Pagination */}
        {displayedTeachers.length > 1 && (
          <div
            className="md:hidden flex items-center justify-center gap-1.5 mt-3"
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

      {/* Teacher Profile Modal — Portaled to body so viewport centering & z-index always win */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedTeacher && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                dir="rtl"
                className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-4 bg-black/74"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-teacher-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedTeacher(null);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 48, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.99 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#FCFCFB] dark:bg-[#141110] text-[#141414] dark:text-[#f5f0ea] rounded-t-3xl sm:rounded-lg border-t sm:border border-[#ECEBE8] dark:border-white/10 mobile-bottom-sheet-shadow sm:shadow-2xl max-w-xl w-full max-h-[88dvh] sm:max-h-[92dvh] overflow-hidden flex flex-col"
            >
              <div className="sm:hidden bg-white dark:bg-[#0B0909] pt-3 pb-1 flex justify-center shrink-0" aria-hidden="true">
                <span className="w-10 h-1 rounded-full bg-[#ECEBE8] dark:bg-white/20" />
              </div>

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
                    containerClassName="w-14 h-14 border border-[#ECEBE8] dark:border-white/15 shrink-0 overflow-hidden"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="text-right">
                    <h3
                      id="modal-teacher-title"
                      className="text-[18px] sm:text-[20px] font-black text-[#141414] dark:text-[#f5f0ea]"
                    >
                      {selectedTeacher.name}
                    </h3>
                    <p className="text-[13px] text-[#BF1C2C] dark:text-[#E04858] font-bold mt-0.5 tabular-nums">
                      {selectedTeacher.role} · {selectedTeacher.experienceYears.toLocaleString('fa-IR')} سال سابقه تدریس
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedTeacher(null);
                  }}
                  className="w-9 h-9 border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] flex items-center justify-center text-[#141414] dark:text-[#f5f0ea] transition-colors cursor-pointer"
                  aria-label="بستن"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto overscroll-contain space-y-5 text-right">
                {selectedTeacher.attendanceDays && (
                  <div className="pb-4 border-b border-[#ECEBE8] dark:border-white/10 flex items-center gap-2.5 text-[13px] font-bold">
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

              <div className="px-4 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-5 bg-white dark:bg-[#0B0909] border-t border-[#ECEBE8] dark:border-white/10 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTeacher(null);
                  }}
                  className="w-full sm:w-auto px-4 py-2.5 border border-[#ECEBE8] dark:border-white/15 text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] transition-colors cursor-pointer"
                >
                  بستن
                </button>
                <button
                  type="button"
                  onClick={() => handleConsultation(selectedTeacher)}
                  className="w-full sm:w-auto px-5 py-2.5 bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[13px] font-bold transition-colors cursor-pointer"
                >
                  هماهنگی کلاس با این استاد
                </button>
              </div>
              </motion.div>
            </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
