import React, { useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, CheckCircle2 } from 'lucide-react';
import { BranchId } from '../types';
import { useSiteConfig } from '../config/SiteConfigContext';

interface BranchSwitcherProps {
  activeBranch: BranchId;
  onBranchChange: (branch: BranchId) => void;
  khorramshahrCount?: number;
  abadanCount?: number;
  countUnitLabel?: string;
  khorramshahrDescription?: string;
  abadanDescription?: string;
  sectionLabel?: string;
}

export const BranchSwitcher: React.FC<BranchSwitcherProps> = ({
  activeBranch,
  onBranchChange,
  khorramshahrCount,
  abadanCount,
  countUnitLabel = 'مورد',
  khorramshahrDescription,
  abadanDescription,
  sectionLabel = 'دپارتمان‌ها',
}) => {
  const config = useSiteConfig();
  const switchId = useId();

  const currentBranchInfo =
    activeBranch === 'khorramshahr'
      ? config.branches.khorramshahr
      : config.branches.abadan;

  const activeDescription =
    activeBranch === 'khorramshahr'
      ? khorramshahrDescription
      : abadanDescription;

  return (
    <div
      className="mb-8 p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#141110] border-2 border-[#ECEBE8] dark:border-white/15 shadow-[0_8px_24px_-12px_rgba(20,20,20,0.06)] transition-colors"
      role="region"
      aria-label="انتخاب شعبه آموزشگاه"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Two Prominent Branch Switcher Buttons with Shared Sliding Background */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:flex sm:items-center"
          role="tablist"
          aria-label="فیلتر بر اساس شعبه"
        >
          {(['khorramshahr', 'abadan'] as BranchId[]).map((branchId) => {
            const isActive = activeBranch === branchId;
            const label =
              branchId === 'khorramshahr'
                ? config.branches.khorramshahr.name || 'شعبه خرمشهر'
                : config.branches.abadan.name || 'شعبه آبادان';
            const count = branchId === 'khorramshahr' ? khorramshahrCount : abadanCount;

            return (
              <button
                key={branchId}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onBranchChange(branchId)}
                className={`relative flex items-center justify-between sm:justify-start gap-2.5 px-5 py-3.5 rounded-xl text-[14px] sm:text-[15px] font-black transition-colors cursor-pointer overflow-hidden ${
                  isActive
                    ? 'text-white'
                    : 'bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`branch-pill-${switchId}`}
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 bg-[#BF1C2C] rounded-xl shadow-[0_8px_20px_-6px_rgba(191,28,44,0.5)]"
                  />
                )}

                <span className="relative z-10 flex items-center gap-2">
                  <MapPin
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-[#E5C787]' : 'text-[#BF1C2C]'
                    }`}
                  />
                  <span>{label}</span>
                </span>

                <span className="relative z-10 flex items-center gap-1.5">
                  {typeof count === 'number' && (
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-bold tabular-nums transition-colors ${
                        isActive
                          ? 'bg-black/25 text-white'
                          : 'bg-[#ECEBE8]/60 dark:bg-white/10 text-[#525250] dark:text-[#B8B0A6]'
                      }`}
                    >
                      {count.toLocaleString('fa-IR')} {countUnitLabel}
                    </span>
                  )}
                  {isActive && (
                    <CheckCircle2 className="w-4 h-4 text-[#E5C787] shrink-0" />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Branch Info & Description with Smooth Cross-Fade */}
        <div className="text-right min-w-0 lg:max-w-xl border-t lg:border-t-0 pt-3 lg:pt-0 border-[#ECEBE8] dark:border-white/10 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBranch}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="text-[12px] font-extrabold text-[#141414] dark:text-white flex flex-wrap items-center gap-1.5 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#BF1C2C] inline-block shrink-0" />
                <span>
                  در حال نمایش {sectionLabel}{' '}
                  <strong className="text-[#BF1C2C] dark:text-[#E04858]">
                    {currentBranchInfo?.name ||
                      (activeBranch === 'khorramshahr' ? 'شعبه خرمشهر' : 'شعبه آبادان')}
                  </strong>
                </span>
                {currentBranchInfo?.address && (
                  <span className="text-[#525250] dark:text-[#B8B0A6] font-normal">
                    — {currentBranchInfo.address}
                  </span>
                )}
              </div>
              {activeDescription && (
                <p className="text-[12.5px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
                  {activeDescription}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
