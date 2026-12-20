import React, { useState, useEffect, useRef } from 'react';
import { History, GraduationCap, Music, Sparkles, CheckCircle2, Settings2 } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useSiteConfig, useSiteConfigActions } from '../config/SiteConfigContext';

interface StatDisplayItem {
  id: string;
  targetValue: number;
  suffix: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  stepNumber: string;
  detail: string;
}

function formatPersianNumber(value: number): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return Math.floor(value)
    .toLocaleString('en-US')
    .replace(/\d/g, (d) => persianDigits[parseInt(d, 10)])
    .replace(/,/g, '،');
}

interface CounterCardProps {
  item: StatDisplayItem;
  index: number;
}

const CounterCard: React.FC<CounterCardProps> = ({ item, index }) => {
  const [currentValue, setCurrentValue] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef<boolean>(false);

  useEffect(() => {
    const cardEl = cardRef.current;
    if (!cardEl) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      setCurrentValue(item.targetValue);
      return;
    }

    const startCounterAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      setIsVisible(true);

      const duration = 1800;
      let startTimestamp: number | null = null;
      const endValue = item.targetValue;
      const startDelay = index * 90;

      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp + startDelay;
        if (timestamp < startTimestamp) {
          requestAnimationFrame(step);
          return;
        }
        const elapsed = timestamp - startTimestamp;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 4);
        const next = Math.floor(endValue * easeOut);
        setCurrentValue(next);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setCurrentValue(endValue);
        }
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            startCounterAnimation();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(cardEl);
    return () => observer.disconnect();
  }, [item.targetValue, index]);

  const progressPercent = Math.min((currentValue / Math.max(1, item.targetValue)) * 100, 100);

  return (
    <div
      ref={cardRef}
      className={`bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] dark:hover:border-[#E04858] rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 select-none ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="w-10 h-10 rounded-xl bg-[#BF1C2C]/10 flex items-center justify-center">
            {item.icon}
          </div>
          <span className="font-mono tabular-nums text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6]">
            {item.stepNumber}
          </span>
        </div>

        <div className="mb-3 flex items-baseline gap-1.5 flex-wrap">
          <span
            className="text-4xl sm:text-[44px] font-black font-brand-title text-[#141414] dark:text-[#f5f0ea] tabular-nums"
            aria-live="polite"
          >
            {formatPersianNumber(currentValue)}
          </span>
          <span className="text-lg sm:text-xl font-black text-[#BF1C2C] dark:text-[#E04858]">
            {item.suffix}
          </span>
        </div>

        <div
          className="w-full h-1 bg-[#FCFCFB] dark:bg-white/10 rounded-full overflow-hidden mb-4"
          aria-hidden="true"
        >
          <div
            className="h-full bg-gradient-to-l from-[#BF1C2C] to-[#C29B53] rounded-full transition-all duration-75"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <h3 className="text-[17px] font-extrabold text-[#141414] dark:text-[#f5f0ea] mb-1.5 leading-snug">
          {item.title}
        </h3>

        <p className="text-[13.5px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed">
          {item.description}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#ECEBE8] dark:border-white/10 flex items-center justify-between text-[12px] text-[#525250] dark:text-[#B8B0A6]">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#141414] dark:text-[#f5f0ea]">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858] shrink-0" />
          <span>{item.detail}</span>
        </span>
      </div>
    </div>
  );
};

export const Stats: React.FC = () => {
  const config = useSiteConfig();
  const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
  const cms = config.statsCMS;
  const sectionRef = useRevealOnScroll<HTMLElement>();

  const icons = [
    <History key="i1" className="w-5 h-5 text-[#BF1C2C] dark:text-[#E04858]" />,
    <GraduationCap key="i2" className="w-5 h-5 text-[#BF1C2C] dark:text-[#E04858]" />,
    <Music key="i3" className="w-5 h-5 text-[#BF1C2C] dark:text-[#E04858]" />,
    <Sparkles key="i4" className="w-5 h-5 text-[#BF1C2C] dark:text-[#E04858]" />,
  ];

  const displayItems: StatDisplayItem[] = cms.items.map((item, idx) => ({
    id: item.id || `stat-${idx}`,
    targetValue: Number(item.target) || 10,
    suffix: item.suffix || item.prefix || '+',
    title: item.label,
    description: item.subtext,
    icon: icons[idx % icons.length],
    stepNumber: `۰${idx + 1}`,
    detail: 'ثبت‌شده در کارنامه رسمی چنگ',
  }));

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="py-14 lg:py-20 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] transition-colors overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-right mb-10 sm:mb-12 reveal-on-scroll">
          <div className="flex items-center gap-3 mb-1.5">
            <span className="text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858]">
              ۰۴ · {cms.eyebrow}
            </span>
            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={() => openCmsTab('stats')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer"
              >
                <Settings2 className="w-3 h-3" />
                <span>ویرایش اعداد و آمار در پیشخوان</span>
              </button>
            )}
          </div>

          <h2 className="text-[22px] sm:text-[30px] lg:text-[36px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.42] sm:leading-[1.3] lg:leading-[1.24] mb-3 [text-wrap:balance]">
            {cms.title}
          </h2>

          <p className="text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85] sm:leading-[1.72]">
            {cms.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayItems.map((item, index) => (
            <CounterCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
