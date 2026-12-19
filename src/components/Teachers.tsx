import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X, Trophy, BookOpen, Music, ZoomIn, MapPin, Calendar, Settings2 } from 'lucide-react';
import { Teacher } from '../types';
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

export const Teachers: React.FC<TeachersProps> = ({ onOpenLightbox }) => {
  const config = useSiteConfig();
  const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
  const {
    activeBranch,
    setActiveBranch,
    branchTeachers,
    khorramshahrTeachers,
    abadanTeachers,
  } = useBranchData();
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const sectionRef = useRevealOnScroll<HTMLElement>();

  const cms = config.teachersCMS;
  const displayedTeachers = branchTeachers;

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
    const branchTitle =
      activeBranch === 'abadan' ? 'شعبه آبادان' : 'شعبه خرمشهر';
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
      className="py-14 lg:py-20 bg-[#FBF9F6] dark:bg-[#0B0909] border-b border-[#E5DDD2] dark:border-white/10 transition-colors"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 reveal-on-scroll">
          <div className="max-w-2xl text-right">
            <div className="flex items-center gap-3 mb-1.5">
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
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-black text-[#141414] dark:text-[#f5f0ea] leading-tight tracking-[-0.02em] mb-2.5 [text-wrap:balance]">
              {cms.titleLine1}{' '}
              <span className="text-[#BF1C2C] dark:text-[#E04858]">{cms.titleAccent}</span>
            </h2>
            <p className="text-[15px] text-[#5C534B] dark:text-[#B8B0A6] leading-relaxed">
              {cms.description}
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-[#141110] border border-[#E5DDD2] dark:border-white/15 hover:border-[#BF1C2C] text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
          >
            <span>مشاوره و تعیین استاد راهنما</span>
            <ArrowLeft className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" />
          </a>
        </div>

        {/* ================= BRANCH SWITCHER (ABADAN / KHORRAMSHAHR) ================= */}
        <BranchSwitcher
          activeBranch={activeBranch}
          onBranchChange={setActiveBranch}
          khorramshahrCount={khorramshahrTeachers.length}
          abadanCount={abadanTeachers.length}
          countUnitLabel="استاد"
          khorramshahrDescription={cms.khorramshahrNote}
          abadanDescription={cms.abadanNote}
          sectionLabel="اساتید و کادر آموزشی"
        />

        {/* Mobile Swipe Hint */}
        <div className="md:hidden flex items-center justify-between text-[11px] font-medium text-[#5C534B] dark:text-[#B8B0A6] mb-3 px-1">
          <span>ورق بزنید و با اساتید این شعبه آشنا شوید</span>
          <span className="text-[#BF1C2C] dark:text-[#E04858] font-bold tabular-nums">
            {displayedTeachers.length.toLocaleString('fa-IR')} استاد در {activeBranch === 'khorramshahr' ? 'خرمشهر' : 'آبادان'}
          </span>
        </div>

        {/* 4-Column Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBranch}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pt-2 pb-5 md:pt-0 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-none"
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
                  className="teacher-card-modern overflow-hidden min-w-[78vw] sm:min-w-[290px] md:min-w-0 snap-center shrink-0 bg-white dark:bg-[#141110] border border-[#E5DDD2] dark:border-white/10 hover:border-[#BF1C2C]/75 dark:hover:border-[#E04858]/75 rounded-2xl p-4 sm:p-5 flex flex-col justify-between shadow-[0_8px_24px_-14px_rgba(20,20,20,0.08)] group"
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
                        sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 280px"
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
                        className="font-display text-[20px] font-extrabold text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] cursor-pointer transition-colors duration-300 mb-1.5 leading-snug"
                      >
                        {teacher.name}
                      </h3>
                      <p className="text-[13px] text-[#5C534B] dark:text-[#B8B0A6] leading-relaxed line-clamp-2 mb-2.5">
                        {teacher.specialty}
                      </p>
                      {teacher.attendanceDays && (
                        <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#141414] dark:text-[#E5DDD2] bg-[#FBF9F6] dark:bg-[#0B0909] px-2.5 py-1.5 rounded-lg border border-[#E5DDD2] dark:border-white/10 group-hover:border-[#C29B53]/50 transition-colors duration-300">
                          <Calendar className="w-3.5 h-3.5 text-[#C29B53] shrink-0" />
                          <span className="truncate">{teacher.attendanceDays}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Link */}
                  <div className="pt-3.5 border-t border-[#E5DDD2] dark:border-white/10 group-hover:border-[#BF1C2C]/25 mt-4 flex items-center justify-between transition-colors duration-300">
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
        </AnimatePresence>
      </div>

      {/* Teacher Profile Modal — Harmonized Editorial Style */}
      <AnimatePresence>
        {selectedTeacher && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm"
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
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#FBF9F6] dark:bg-[#141110] text-[#141414] dark:text-[#f5f0ea] rounded-2xl border border-[#E5DDD2] dark:border-white/10 shadow-2xl max-w-xl w-full max-h-[92vh] overflow-hidden flex flex-col"
            >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 bg-white dark:bg-[#0B0909] border-b border-[#E5DDD2] dark:border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <ResponsiveImage
                  src={selectedTeacher.image}
                  alt={selectedTeacher.name}
                  width={56}
                  height={56}
                  aspectRatio="1/1"
                  sizes="56px"
                  className="w-13 h-13 rounded-xl object-cover border border-[#E5DDD2] dark:border-white/15 shrink-0"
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
                className="w-9 h-9 rounded-xl bg-[#FBF9F6] dark:bg-[#141110] border border-[#E5DDD2] dark:border-white/15 hover:border-[#BF1C2C] flex items-center justify-center text-[#141414] dark:text-[#f5f0ea] transition-colors cursor-pointer"
                aria-label="بستن"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-right">
              {selectedTeacher.attendanceDays && (
                <div className="p-3.5 rounded-xl bg-white dark:bg-[#0B0909] border border-[#E5DDD2] dark:border-white/10 flex items-center gap-2.5 text-[13px] font-bold">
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
                  <p className="text-[14px] text-[#5C534B] dark:text-[#B8B0A6] leading-relaxed">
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
                  <ul className="space-y-1.5 text-[14px] text-[#5C534B] dark:text-[#B8B0A6]">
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
                  <p className="text-[14px] text-[#5C534B] dark:text-[#B8B0A6] leading-relaxed">
                    {selectedTeacher.pedagogy}
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 bg-white dark:bg-[#0B0909] border-t border-[#E5DDD2] dark:border-white/10 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedTeacher(null);
                  document.body.style.overflow = '';
                }}
                className="px-4 py-2.5 rounded-xl border border-[#E5DDD2] dark:border-white/15 text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] transition-colors cursor-pointer"
              >
                بستن
              </button>
              <button
                type="button"
                onClick={() => handleConsultation(selectedTeacher)}
                className="px-5 py-2.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[13px] font-bold transition-colors cursor-pointer"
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
