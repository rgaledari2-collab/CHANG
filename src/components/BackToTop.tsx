import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset || document.documentElement.scrollTop;
      setIsVisible(scrolled > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: isReduced ? 'auto' : 'smooth',
    });
    const heading = document.querySelector('h1') || document.querySelector('header');
    if (heading && typeof (heading as HTMLElement).focus === 'function') {
      (heading as HTMLElement).setAttribute('tabindex', '-1');
      (heading as HTMLElement).focus({ preventScroll: true });
    }
  };

  return (
    <div
      className={`fixed bottom-[calc(5.1rem+env(safe-area-inset-bottom))] right-4 md:bottom-6 md:left-6 md:right-auto z-30 transition-all duration-300 pointer-events-none group ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto scale-100'
          : 'opacity-0 translate-y-4 scale-90'
      }`}
    >
      {/* Circular control button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="بازگشت به بالای صفحه"
        title="بازگشت به ابتدای صفحه"
        className="w-11 h-11 rounded-full bg-[#FCF8F8]/95 dark:bg-[#1A1D24] hover:bg-[#F3C7CA]/40 dark:hover:bg-[#B92B3A]/30 active:scale-95 text-[#202124] dark:text-white hover:text-[#B92B3A] dark:hover:text-[#FFB3BA] hover:border-[#B92B3A] dark:hover:border-[#B92B3A] border border-[#E8DFE0] dark:border-white/15 shadow-md flex items-center justify-center transition-all duration-150 backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B92B3A]"
      >
        <ChevronUp className="w-5 h-5 transition-transform duration-150 group-hover:-translate-y-0.5" />
      </button>

      {/* Micro Tooltip */}
      <span
        aria-hidden="true"
        className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-[#3B1720] text-[#FCF8F8] text-[11px] font-medium rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none border border-white/20"
      >
        بالای صفحه
      </span>
    </div>
  );
};
