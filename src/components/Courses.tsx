import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, CheckCircle2, MapPin, Calendar, UserCheck, Settings2 } from 'lucide-react';
import { BranchId, Course } from '../types';
import { ResponsiveImage } from './ResponsiveImage';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { InstrumentMatcher } from './InstrumentMatcher';
import { BranchSwitcher } from './BranchSwitcher';
import {
  useSiteConfig,
  useSiteConfigActions,
  useBranchData,
} from '../config/SiteConfigContext';
import { filterCoursesByBranch } from '../config/siteConfig';

interface CoursesProps {
  courses?: Course[];
  onSelectCourse: (courseTitle: string) => void;
  onPayTuition: (course: Course) => void;
}

interface CourseCardProps {
  course: Course;
  activeBranch: BranchId;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onConsultationClick: (courseTitle: string) => void;
  onPayTuition: (course: Course) => void;
  priority?: boolean;
}

const CourseCard: React.FC<CourseCardProps> = ({
  course,
  activeBranch,
  isExpanded,
  onToggleExpand,
  onConsultationClick,
  onPayTuition,
  priority = false,
}) => {
  const config = useSiteConfig();
  const milestonesList =
    course.syllabus && course.syllabus.length > 0
      ? course.syllabus
      : course.milestones || [];

  const khName = config.branches.khorramshahr.name || 'شعبه خرمشهر';
  const abName = config.branches.abadan.name || 'شعبه آبادان';

  const branchLabel =
    course.branch === 'abadan'
      ? abName
      : course.branch === 'khorramshahr'
      ? khName
      : activeBranch === 'abadan'
      ? abName
      : khName;

  return (
    <div className="course-card-modern min-w-[82vw] sm:min-w-[320px] md:min-w-0 snap-center shrink-0 active:scale-[0.988] bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]/75 dark:hover:border-[#E04858]/75 rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_8px_24px_-14px_rgba(20,20,20,0.08)] group">
      <div>
        {/* Image Frame */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[#141414]">
          <ResponsiveImage
            src={course.image || './images/course-piano.webp'}
            fallbackSrc="./images/course-piano.webp"
            alt={course.title}
            priority={priority}
            width={480}
            height={300}
            aspectRatio="16/10"
            sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 380px"
            containerClassName="w-full h-full"
            className="course-media-img w-full h-full object-cover"
          />
          <div className="course-media-sheen" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          {/* Top Branch Indicator */}
          <div className="course-branch-pill absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/78 border border-white/15 group-hover:border-[#E5C787]/65 text-[11px] font-bold text-white">
            <MapPin className="w-3 h-3 text-[#E5C787]" />
            <span>{branchLabel}</span>
          </div>

          {/* Clean Unboxed Scrim Metadata */}
          <div className="course-meta-row absolute bottom-3 right-4 left-4 flex items-center justify-between text-[12px] text-white/95 font-medium">
            <span>
              {course.category} <span aria-hidden="true">·</span> {course.ageRange || course.ageGroup || 'همه سنین'}
            </span>
            <span className="text-[#E5C787] font-bold">{course.level || 'مقدماتی تا عالی'}</span>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-4 sm:p-6 text-right">
          <h3 className="text-[18px] sm:text-[20px] font-extrabold text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors leading-[1.45] mb-2">
            {course.title}
          </h3>

          <p className="text-[13.5px] sm:text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-[1.82] sm:leading-relaxed mb-4">
            {course.shortDesc || course.description}
          </p>

          {/* Branch Schedule & Instructor Info */}
          {(course.branchSchedule || course.instructorName) && (
            <div className="mb-4 p-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 space-y-1.5 text-[12px]">
              {course.instructorName && (
                <div className="flex items-center gap-2 text-[#141414] dark:text-[#f5f0ea] font-bold">
                  <UserCheck className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858] shrink-0" />
                  <span>مدرس شعبه: {course.instructorName}</span>
                </div>
              )}
              {course.branchSchedule && (
                <div className="flex items-center gap-2 text-[#525250] dark:text-[#B8B0A6]">
                  <Calendar className="w-3.5 h-3.5 text-[#C29B53] shrink-0" />
                  <span>روزهای تشکیل: {course.branchSchedule}</span>
                </div>
              )}
            </div>
          )}

          {/* Key Bullets */}
          {course.bullets && course.bullets.length > 0 && (
            <ul className="space-y-1.5 mb-4 text-[12.5px] text-[#525250] dark:text-[#B8B0A6]">
              {course.bullets.slice(0, 2).map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#BF1C2C] dark:text-[#E04858] font-bold mt-0.5">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Milestones Toggle */}
          {milestonesList.length > 0 && (
            <div className="border-t border-[#ECEBE8] dark:border-white/10 pt-3">
              <button
                type="button"
                onClick={onToggleExpand}
                className="w-full flex items-center justify-between text-[12px] font-bold text-[#141414] dark:text-[#f5f0ea] hover:text-[#BF1C2C] dark:hover:text-[#E04858] py-1 cursor-pointer transition-colors"
              >
                <span>سرفصل‌های آموزشی دوره ({milestonesList.length.toLocaleString('fa-IR')} مرحله)</span>
                <span className="text-[11px] text-[#BF1C2C] dark:text-[#E04858] underline underline-offset-4">
                  {isExpanded ? 'بستن مراحل' : 'مشاهده سرفصل‌ها'}
                </span>
              </button>

              {isExpanded && (
                <div className="mt-3 space-y-2.5 bg-[#FCFCFB] dark:bg-[#0B0909] p-3.5 rounded-xl border border-[#ECEBE8] dark:border-white/10">
                  {milestonesList.map((m, idx) => (
                    <div key={m.id || idx} className="flex items-start gap-2 text-[12px] text-[#141414] dark:text-[#f5f0ea]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold block">{m.title}</span>
                        {m.desc && (
                          <span className="text-[11px] text-[#525250] dark:text-[#B8B0A6] block mt-0.5">
                            {m.desc}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Card Footer CTA */}
      <div className="p-4 sm:p-5 bg-[#FCFCFB] dark:bg-[#0B0909]/60 border-t border-[#ECEBE8] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="text-right min-w-[120px]">
          <span className="text-[11px] text-[#525250] dark:text-[#B8B0A6] block">
            شهریه هر ترم ({(course.sessionCount || 10).toLocaleString('fa-IR')} جلسه)
          </span>
          <span className="text-[16px] font-black text-[#141414] dark:text-[#f5f0ea] tabular-nums">
            {(course.tuitionFee || 2450000).toLocaleString('fa-IR')}{' '}
            <span className="text-[11px] font-normal text-[#525250] dark:text-[#B8B0A6]">تومان</span>
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap justify-end">
          <button
            type="button"
            onClick={() => onConsultationClick(`${course.title} (${branchLabel})`)}
            className="px-3 py-2 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[12px] font-bold text-[#141414] dark:text-[#f5f0ea] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            مشاوره حضوری
          </button>

          <button
            type="button"
            onClick={() => onPayTuition(course)}
            className="group/cta inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] active:scale-98 text-white text-[12px] font-bold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>ثبت‌نام آنلاین</span>
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover/cta:-translate-x-1" />
          </button>
        </div>
      </div>

      {/* Animated Crimson/Gold Bottom Accent Ribbon */}
      <span className="course-accent-bar" aria-hidden="true" />
    </div>
  );
};

export const Courses: React.FC<CoursesProps> = ({
  courses,
  onSelectCourse,
  onPayTuition,
}) => {
  const config = useSiteConfig();
  const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
  const {
    activeBranch,
    setActiveBranch,
    khorramshahrCourses,
    abadanCourses,
  } = useBranchData();
  const sectionRef = useRevealOnScroll<HTMLElement>();

  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);
  const [activeCourseSlide, setActiveCourseSlide] = useState<number>(0);
  const courseCarouselRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSelectedFilter('all');
    setExpandedCourseId(null);
    setActiveCourseSlide(0);
  }, [activeBranch]);

  useEffect(() => {
    setActiveCourseSlide(0);
  }, [selectedFilter]);

  const allCourses = courses && courses.length > 0 ? courses : config.courses;
  const cms = config.coursesCMS;

  const khorramshahrCount =
    courses && courses.length > 0
      ? filterCoursesByBranch(courses, 'khorramshahr').length
      : khorramshahrCourses.length;
  const abadanCount =
    courses && courses.length > 0
      ? filterCoursesByBranch(courses, 'abadan').length
      : abadanCourses.length;

  const branchFilteredCourses = filterCoursesByBranch(allCourses, activeBranch);

  const filterTabs = [
    { id: 'all', label: 'همه دوره‌های این شعبه' },
    { id: 'keyboard', label: 'پیانو و کیبورد' },
    { id: 'string', label: 'تار، سه‌تار، سنتور و عود' },
    { id: 'guitar', label: 'گیتار' },
    { id: 'violin', label: 'ویولن و زهی' },
    { id: 'vocal', label: 'آواز و سولفژ' },
    { id: 'child', label: 'موسیقی کودک (ارف)' },
    { id: 'percussion', label: 'کوبه‌ای (تنبک و دف)' },
  ];

  const filteredCourses =
    selectedFilter === 'all'
      ? branchFilteredCourses
      : branchFilteredCourses.filter((c) => c.instrumentType === selectedFilter);

  return (
    <section
      ref={sectionRef}
      id="courses"
      className="py-14 lg:py-20 bg-[#FCFCFB] dark:bg-[#0B0909] transition-colors overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6 text-right">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <span className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858]">
                ۰۱ · {cms.eyebrow}
              </span>
              {isAdminLoggedIn && (
                <button
                  type="button"
                  onClick={() => openCmsTab('courses')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer"
                >
                  <Settings2 className="w-3 h-3" />
                  <span>ویرایش دوره‌های شعب در پیشخوان</span>
                </button>
              )}
            </div>
            <h2 className="text-[22px] sm:text-[30px] lg:text-[36px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.42] sm:leading-[1.3] lg:leading-[1.24] [text-wrap:balance]">
              {cms.titleLine1}{' '}
              <span className="text-[#BF1C2C] dark:text-[#E04858]">{cms.titleAccent}</span>
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] mt-2.5 sm:mt-2 max-w-2xl leading-[1.85] sm:leading-[1.72]">
              {cms.description}
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
          >
            <span>مشاوره تعیین سطح رایگان</span>
            <ArrowLeft className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" />
          </a>
        </div>

        {/* ================= BRANCH SWITCHER (ABADAN / KHORRAMSHAHR) ================= */}
        <BranchSwitcher
          activeBranch={activeBranch}
          onBranchChange={(branch) => {
            setActiveBranch(branch);
            setSelectedFilter('all');
          }}
          khorramshahrCount={khorramshahrCount}
          abadanCount={abadanCount}
          countUnitLabel="دوره"
          khorramshahrDescription={cms.khorramshahrBio}
          abadanDescription={cms.abadanBio}
          sectionLabel="سازها و دوره‌های"
        />

        {/* Clean Segmented Instrument Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none select-none">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedFilter === tab.id
                  ? 'bg-[#141414] dark:bg-white text-white dark:text-[#141414]'
                  : 'bg-white dark:bg-[#141110] text-[#525250] dark:text-[#B8B0A6] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] hover:text-[#141414] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <div className="md:hidden flex items-center justify-between text-[11px] font-medium text-[#525250] dark:text-[#B8B0A6] mb-3 px-1">
          <span>برای مشاهده سایر دوره‌ها به طرفین بکشید</span>
          <span className="text-[#BF1C2C] dark:text-[#E04858] font-bold tabular-nums">
            {filteredCourses.length.toLocaleString('fa-IR')} دوره در {activeBranch === 'khorramshahr' ? 'خرمشهر' : 'آبادان'}
          </span>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="p-10 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 text-center">
            <p className="text-[15px] font-bold text-[#141414] dark:text-white mb-2">
              در این دسته‌بندی برای {activeBranch === 'khorramshahr' ? 'شعبه خرمشهر' : 'شعبه آبادان'} دوره‌ای ثبت نشده است.
            </p>
            <button
              type="button"
              onClick={() => setSelectedFilter('all')}
              className="px-4 py-2 rounded-xl bg-[#BF1C2C] text-white text-[13px] font-bold cursor-pointer"
            >
              نمایش همه دوره‌های این شعبه
            </button>
          </div>
        ) : (
          <>
            <div
              ref={courseCarouselRef}
              onScroll={(e) => {
                const el = e.currentTarget;
                const firstCard = el.firstElementChild as HTMLElement | null;
                if (!firstCard || filteredCourses.length <= 1) return;
                const step = Math.max(1, firstCard.offsetWidth + 16);
                const idx = Math.round(Math.abs(el.scrollLeft) / step);
                setActiveCourseSlide(Math.min(filteredCourses.length - 1, Math.max(0, idx)));
              }}
              className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pt-2 pb-4 md:pt-0 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-none"
            >
              {filteredCourses.map((course, idx) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  activeBranch={activeBranch}
                  isExpanded={expandedCourseId === course.id}
                  priority={idx < 6}
                  onToggleExpand={() =>
                    setExpandedCourseId(expandedCourseId === course.id ? null : course.id)
                  }
                  onConsultationClick={onSelectCourse}
                  onPayTuition={onPayTuition}
                />
              ))}
            </div>

            {filteredCourses.length > 1 && (
              <div
                className="md:hidden flex items-center justify-center gap-1.5 mt-1 mb-2"
                aria-label="موقعیت در لیست دوره‌ها"
              >
                {filteredCourses.map((c, i) => {
                  const isCurrent = i === activeCourseSlide;
                  return (
                    <button
                      key={`course-dot-${c.id}`}
                      type="button"
                      aria-label={`رفتن به دوره ${i + 1}`}
                      onClick={() => {
                        const container = courseCarouselRef.current;
                        const card = container?.children[i] as HTMLElement | undefined;
                        if (card) {
                          card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                          setActiveCourseSlide(i);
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
          </>
        )}

        <InstrumentMatcher onSelectCourse={onSelectCourse} />
      </div>
    </section>
  );
};
