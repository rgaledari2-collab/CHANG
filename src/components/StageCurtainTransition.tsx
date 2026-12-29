import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface StageCurtainTransitionProps {
  isActive: boolean;
  transitionKey: string;
  direction: number;
}

const CURTAIN_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Fast, silky editorial «پرده صحنه» transition rendered only briefly
 * when navigating between conservatory halls. Zero backdrop-blur,
 * pure compositor transform/opacity, pointer-events-none.
 */
export const StageCurtainTransition: React.FC<StageCurtainTransitionProps> = ({
  isActive,
  transitionKey,
  direction,
}) => {
  return (
    <AnimatePresence>
      {isActive && (
        <div
          key={`curtain-${transitionKey}`}
          className="fixed inset-0 z-[52] pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Right silk curtain wing (parts gracefully rightward) */}
          <motion.div
            initial={{ x: '0%', opacity: 0.88 }}
            animate={{ x: '104%', opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{
              x: { duration: 0.56, ease: CURTAIN_EASE, delay: 0.04 },
              opacity: { duration: 0.52, ease: 'easeOut', delay: 0.1 },
            }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#FCFCFB] dark:bg-[#0B0909] border-l border-[#C29B53]/55 dark:border-[#E5C787]/45 will-change-transform"
          >
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#C29B53]/12 to-transparent" />
            <div className="absolute top-0 bottom-0 left-[2px] w-px bg-[#BF1C2C]/35 dark:bg-[#E04858]/35" />
          </motion.div>

          {/* Left silk curtain wing (parts gracefully leftward) */}
          <motion.div
            initial={{ x: '0%', opacity: 0.88 }}
            animate={{ x: '-104%', opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{
              x: { duration: 0.56, ease: CURTAIN_EASE, delay: 0.04 },
              opacity: { duration: 0.52, ease: 'easeOut', delay: 0.1 },
            }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#FCFCFB] dark:bg-[#0B0909] border-r border-[#C29B53]/55 dark:border-[#E5C787]/45 will-change-transform"
          >
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#C29B53]/12 to-transparent" />
            <div className="absolute top-0 bottom-0 right-[2px] w-px bg-[#BF1C2C]/35 dark:bg-[#E04858]/35" />
          </motion.div>

          {/* Center burnished-brass stage seam pulse */}
          <motion.div
            initial={{ scaleY: 0.15, opacity: 0.95 }}
            animate={{ scaleY: 1, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{
              scaleY: { duration: 0.34, ease: CURTAIN_EASE },
              opacity: { duration: 0.42, ease: 'easeOut', delay: 0.12 },
            }}
            style={{ transformOrigin: direction >= 0 ? 'top center' : 'bottom center' }}
            className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-gradient-to-b from-transparent via-[#C29B53] to-transparent"
          />
        </div>
      )}
    </AnimatePresence>
  );
};
