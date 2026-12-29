import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import type { ConservatoryViewId } from './Header';
import { preloadHall } from '../utils/hallPreloaders';

interface MusicalScrollProgressProps {
  activeView: ConservatoryViewId;
  onNavigate: (view: ConservatoryViewId) => void;
  hallEntries: Array<{
    id: ConservatoryViewId;
    num: string;
    label: string;
  }>;
}

/**
 * 1) Delicate top-edge 5-line musical staff scroll progress bar (GPU scaleX via useSpring).
 * 2) Desktop-only compact bottom-left «پارتیتور تالارها» score pill showing hall index (۰۰–۰۷)
 *    with a quick-jump popover. Zero layout shift, zero per-frame React re-renders.
 */
export const MusicalScrollProgress: React.FC<MusicalScrollProgressProps> = ({
  activeView,
  onNavigate,
  hallEntries,
}) => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const [isScoreOpen, setIsScoreOpen] = useState(false);
  const scoreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isScoreOpen) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (
        scoreRef.current &&
        e.target instanceof Node &&
        !scoreRef.current.contains(e.target)
      ) {
        setIsScoreOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsScoreOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isScoreOpen]);

  const activeEntry =
    hallEntries.find((h) => h.id === activeView) || hallEntries[0];
  const subHallTotalFa = (hallEntries.length - 1).toLocaleString('fa-IR');

  return (
    <>
      {/* Top 5-line Musical Staff Scroll Progress Rail */}
      <div
        className="fixed top-0 left-0 right-0 h-[11px] z-[55] pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        {/* Whisper-thin 5 horizontal staff lines */}
        <div className="absolute inset-x-0 top-0 bottom-0 flex flex-col justify-between py-[1.5px] opacity-35 dark:opacity-25">
          <span className="block h-px w-full bg-[#C29B53]/70" />
          <span className="block h-px w-full bg-[#C29B53]/45" />
          <span className="block h-px w-full bg-[#BF1C2C]/45" />
          <span className="block h-px w-full bg-[#C29B53]/45" />
          <span className="block h-px w-full bg-[#C29B53]/70" />
        </div>

        {/* 7 subtle brass bar-measure ticks */}
        <div className="absolute inset-0 flex justify-evenly">
          {[1, 2, 3, 4, 5, 6].map((tick) => (
            <span
              key={tick}
              className="block w-px h-full bg-[#C29B53]/35 dark:bg-[#E5C787]/25"
            />
          ))}
        </div>

        {/* GPU-composited golden-crimson melody fill (flows RTL) */}
        <motion.div
          style={{
            scaleX: smoothProgress,
            transformOrigin: 'right center',
          }}
          className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-l from-[#BF1C2C] via-[#C29B53] to-[#E5C787] shadow-[0_0_8px_rgba(194,155,83,0.45)]"
        />

        {/* Soft lower harmony line trailing along staff center */}
        <motion.div
          style={{
            scaleX: smoothProgress,
            transformOrigin: 'right center',
          }}
          className="absolute inset-x-0 top-[5px] h-[1px] bg-gradient-to-l from-[#C29B53]/85 via-[#BF1C2C]/65 to-transparent"
        />
      </div>

      {/* Desktop Compact Musical Score (پارتیتور تالارها) Indicator */}
      <div
        ref={scoreRef}
        className="hidden lg:flex fixed bottom-6 left-[4.75rem] z-30 flex-col items-start gap-2 select-none"
      >
        <AnimatePresence>
          {isScoreOpen && (
            <motion.nav
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.19, 1, 0.22, 1] }}
              aria-label="فهرست پارتیتور تالارها"
              className="w-56 bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 shadow-[0_18px_40px_-18px_rgba(20,20,20,0.28)] dark:shadow-[0_22px_44px_-18px_rgba(0,0,0,0.72)] p-2 text-right"
            >
              <div className="px-2.5 pt-1 pb-2 mb-1 border-b border-[#ECEBE8] dark:border-white/10 flex items-center justify-between text-[11px] font-bold text-[#9A7A3A] dark:text-[#E5C787]">
                <span>پارتیتور تالارهای چنگ</span>
                <span className="tabular-nums opacity-80">۰۱–۰۷</span>
              </div>
              <div className="space-y-0.5">
                {hallEntries.map((hall) => {
                  const isCurrent = hall.id === activeView;
                  return (
                    <button
                      key={hall.id}
                      type="button"
                      onMouseEnter={() => preloadHall(hall.id)}
                      onFocus={() => preloadHall(hall.id)}
                      onClick={() => {
                        setIsScoreOpen(false);
                        onNavigate(hall.id);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 text-[12px] font-bold transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#BF1C2C]/8 dark:bg-[#E04858]/15 text-[#BF1C2C] dark:text-[#E04858]'
                          : 'text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white hover:bg-[#FCFCFB] dark:hover:bg-white/5'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 truncate">
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                            isCurrent
                              ? 'bg-[#BF1C2C] dark:bg-[#E04858]'
                              : 'bg-[#C29B53]/50'
                          }`}
                        />
                        <span className="truncate">{hall.label}</span>
                      </span>
                      <span className="text-[11px] font-mono tabular-nums text-[#9A7A3A] dark:text-[#E5C787] shrink-0">
                        {hall.num}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setIsScoreOpen((prev) => !prev)}
          aria-expanded={isScoreOpen}
          aria-label="پارتیتور و موقعیت تالار فعلی"
          className="group relative h-11 px-3.5 bg-white/95 dark:bg-[#141110]/95 hover:border-[#C29B53] border border-[#ECEBE8] dark:border-white/15 shadow-[0_8px_24px_-12px_rgba(20,20,20,0.18)] flex items-center gap-3 transition-colors cursor-pointer overflow-hidden"
        >
          {/* Mini 5-line musical staff watermark inside button */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-1.5 bottom-1.5 flex flex-col justify-between opacity-20 pointer-events-none"
          >
            <span className="block h-px bg-[#C29B53]" />
            <span className="block h-px bg-[#C29B53]" />
            <span className="block h-px bg-[#C29B53]" />
            <span className="block h-px bg-[#C29B53]" />
            <span className="block h-px bg-[#C29B53]" />
          </span>

          {/* Active bar fill along bottom of score badge */}
          <motion.span
            aria-hidden="true"
            style={{
              scaleX: smoothProgress,
              transformOrigin: 'right center',
            }}
            className="absolute right-0 left-0 bottom-0 h-[2px] bg-gradient-to-l from-[#BF1C2C] to-[#C29B53] pointer-events-none"
          />

          <span className="relative z-10 inline-flex items-center gap-1 font-mono text-[12px] font-black text-[#BF1C2C] dark:text-[#E5C787] tabular-nums">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activeEntry.num}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeEntry.num}
              </motion.span>
            </AnimatePresence>
            <span className="text-[#9A7A3A]/70 dark:text-[#E5C787]/60 text-[10.5px]">
              / ۰{subHallTotalFa}
            </span>
          </span>

          <span
            aria-hidden="true"
            className="relative z-10 w-px h-4 bg-[#ECEBE8] dark:bg-white/15"
          />

          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={activeEntry.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 text-[11.5px] font-bold text-[#141414] dark:text-[#f5f0ea] whitespace-nowrap"
            >
              {activeEntry.label}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
    </>
  );
};
