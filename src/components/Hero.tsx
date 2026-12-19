import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Music,
  ChevronLeft,
  GraduationCap,
  History,
  BarChart3,
  PhoneCall,
  Settings2,
  MapPin,
  CreditCard,
  CheckCircle2,
} from 'lucide-react';
import type { ConservatoryViewId } from './Header';
import type { BranchId } from '../types';
import {
  CHANG_WORDMARK_MASK,
  CHANG_LEFT_NOTE_MASK,
  CHANG_RIGHT_NOTE_MASK,
} from './changMotionMasks';
import {
  useSiteConfig,
  useSiteConfigActions,
  useBranchData,
} from '../config/SiteConfigContext';

interface HeroProps {
  onNavigate?: (view: ConservatoryViewId) => void;
}

const NB = 7;
const SY = [287, 322, 358, 395, 431];
const NP = 90;

const SEA_STAFF_CONFIG = [
  { y: 287, swell: '7.4s', drift: '13.5s', gold: '17.5s', tide: '5.6s', delay: '0s' },
  { y: 322, swell: '8.6s', drift: '15.2s', gold: '19.4s', tide: '6.4s', delay: '-1.8s' },
  { y: 358, swell: '9.8s', drift: '16.8s', gold: '21.0s', tide: '7.2s', delay: '-3.4s' },
  { y: 395, swell: '8.1s', drift: '14.4s', gold: '18.2s', tide: '6.0s', delay: '-5.1s' },
  { y: 431, swell: '9.2s', drift: '16.0s', gold: '20.2s', tide: '6.8s', delay: '-2.6s' },
];

// Seamless 2-period sinusoidal wave paths (viewBox 0..1440 x 0..22, period = 720)
const SEA_PRIMARY_WAVE_PATH =
  'M 0 11 C 180 4.5, 180 4.5, 360 11 C 540 17.5, 540 17.5, 720 11 C 900 4.5, 900 4.5, 1080 11 C 1260 17.5, 1260 17.5, 1440 11';
const SEA_GOLD_CREST_PATH =
  'M 0 11 C 180 16.5, 180 16.5, 360 11 C 540 5.5, 540 5.5, 720 11 C 900 16.5, 900 16.5, 1080 11 C 1260 5.5, 1260 5.5, 1440 11';

interface MotionItem {
  el: HTMLElement;
  o: HTMLElement;
  t: 'b' | 'n';
  k: number;
  p: number;
  v: number;
  on: number;
  s?: number;
}

interface RippleRing {
  x: number;
  y: number;
  r: number;
  a: number;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [titleOn, setTitleOn] = useState(false);

  const motionStageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const bandOuterRefs = useRef<Array<HTMLDivElement | null>>([]);
  const bandInnerRefs = useRef<Array<HTMLElement | null>>([]);
  const nlOuterRef = useRef<HTMLDivElement | null>(null);
  const nlInnerRef = useRef<HTMLElement | null>(null);
  const nrOuterRef = useRef<HTMLDivElement | null>(null);
  const nrInnerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 40);
    return () => clearTimeout(timer);
  }, []);

  // Lightweight 1D string pluck physics, ripple rings & 7-band wordmark entrance
  // Continuous calm-sea staff wave runs on the GPU via CSS @keyframes (.hero-sea-staff-*)
  useEffect(() => {
    const stageEl = motionStageRef.current;
    const cv = canvasRef.current;
    const logo = logoRef.current;
    const nlOuter = nlOuterRef.current;
    const nlInner = nlInnerRef.current;
    const nrOuter = nrOuterRef.current;
    const nrInner = nrInnerRef.current;

    if (!stageEl || !cv || !logo || !nlOuter || !nlInner || !nrOuter || !nrInner) {
      return;
    }

    const cx = cv.getContext('2d');
    if (!cx) return;

    const rm =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const items: MotionItem[] = [];
    for (let i = 0; i < NB; i++) {
      const outer = bandOuterRefs.current[i];
      const inner = bandInnerRefs.current[i];
      if (outer && inner) {
        items.push({
          el: inner,
          o: outer,
          t: 'b',
          k: Math.round((i * 4) / (NB - 1)),
          p: 1,
          v: 0,
          on: 0,
        });
      }
    }

    items.push({
      el: nlInner,
      o: nlOuter,
      t: 'n',
      k: 1,
      p: 1,
      v: 0,
      on: 0,
      s: -1,
    });
    items.push({
      el: nrInner,
      o: nrOuter,
      t: 'n',
      k: 3,
      p: 1,
      v: 0,
      on: 0,
      s: 1,
    });

    const U: Float32Array[] = [];
    const V: Float32Array[] = [];
    const EK = [0, 0, 0, 0, 0];
    const rings: RippleRing[] = [];

    for (let k = 0; k < 5; k++) {
      U.push(new Float32Array(NP));
      V.push(new Float32Array(NP));
    }

    let W = 0;
    let H = 0;
    let stageLeft = 0;
    let stageTop = 0;
    let logoTop = 0;
    let logoHeight = 320;
    let dpr = 1;
    let px = 0;
    let lx = -1;
    let ly = -1;
    let rafId = 0;
    let introComplete = false;
    const timeouts: number[] = [];

    const updateMetrics = () => {
      const stageRect = stageEl.getBoundingClientRect();
      const b = logo.getBoundingClientRect();
      stageLeft = stageRect.left;
      stageTop = stageRect.top;
      W = Math.max(1, stageRect.width || window.innerWidth);
      H = Math.max(1, stageRect.height || 420);
      logoTop = b.top - stageRect.top;
      logoHeight = Math.max(1, b.height);
    };

    const rs = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      updateMetrics();
      cv.width = W * dpr;
      cv.height = H * dpr;
    };

    rs();
    window.addEventListener('resize', rs, { passive: true });
    window.addEventListener('scroll', updateMetrics, { passive: true });

    const by = (k: number) => logoTop + (SY[k] / 450) * logoHeight;

    const wakeLoop = () => {
      if (!rafId && !rm) {
        rafId = window.requestAnimationFrame(fr);
      }
    };

    const pluck = (k: number, f: number, a: number, y: number) => {
      const c = f * (NP - 1);
      for (let j = 1; j < NP - 1; j++) {
        const d = (j - c) / 6;
        U[k][j] += a * Math.exp(-d * d);
      }
      rings.push({ x: f * W, y, r: 4, a: 1 });
      const now = performance.now();
      items.forEach((it, ix) => {
        if (it.k === k) {
          if (!it.on) {
            it.on = now + ix * 90;
          } else {
            it.v -= 0.012;
          }
        }
      });
      wakeLoop();
    };

    const strum = (first?: boolean) => {
      updateMetrics();
      for (let k = 0; k < 5; k++) {
        const tid = window.setTimeout(() => {
          pluck(k, 0.3 + Math.random() * 0.4, (k % 2 ? -1 : 1) * 14, by(k));
        }, k * 210);
        timeouts.push(tid);
      }
      if (first) {
        const tid = window.setTimeout(() => {
          setTitleOn(true);
        }, 1500);
        timeouts.push(tid);
        const doneId = window.setTimeout(() => {
          introComplete = true;
        }, 4200);
        timeouts.push(doneId);
      }
    };

    if (rm) {
      items.forEach((it) => {
        it.el.style.opacity = '1';
      });
      setTitleOn(true);
    } else {
      const firstId = window.setTimeout(() => strum(true), 550);
      timeouts.push(firstId);
    }

    const fr = (now: number) => {
      rafId = 0;
      const T = now / 1000;
      const sc = logoHeight / 450;

      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx.clearRect(0, 0, W, H);
      cx.lineCap = 'round';

      let totalEnergy = 0;

      for (let k = 0; k < 5; k++) {
        const u = U[k];
        const v = V[k];
        const y0 = logoTop + SY[k] * sc;
        let en = 0;

        for (let s = 0; s < 3; s++) {
          for (let j = 1; j < NP - 1; j++) {
            v[j] = (v[j] + (u[j - 1] + u[j + 1] - 2 * u[j]) * 0.22 - u[j] * 0.0012) * 0.99;
          }
          for (let j = 1; j < NP - 1; j++) {
            u[j] += v[j];
          }
        }

        for (let j = 1; j < NP; j++) {
          en += Math.abs(v[j]) + Math.abs(u[j]) * 0.08;
        }
        EK[k] = EK[k] * 0.88 + Math.min(1, (en / NP) * 5) * 0.12;
        totalEnergy += EK[k];

        // Only draw plucked string harmonic overlay when actively vibrating
        if (EK[k] > 0.004) {
          cx.save();
          cx.globalAlpha = Math.min(0.9, EK[k] * 2.2);
          cx.strokeStyle = k % 2 === 0 ? '#BF1C2C' : '#C29B53';
          cx.lineWidth = Math.max(1.6, sc * 2.8);
          cx.beginPath();
          cx.moveTo(0, y0);
          for (let j = 1; j < NP; j++) {
            cx.lineTo((W * j) / (NP - 1), y0 + u[j]);
          }
          cx.stroke();
          cx.restore();
        }
      }

      cx.lineWidth = Math.max(1.5, sc * 2);
      for (let r = rings.length - 1; r >= 0; r--) {
        const g = rings[r];
        g.r += sc * 3;
        g.a *= 0.95;
        if (g.a < 0.03) {
          rings.splice(r, 1);
          continue;
        }
        cx.globalAlpha = g.a;
        cx.strokeStyle = r % 2 === 0 ? '#BF1C2C' : '#C29B53';
        cx.beginPath();
        cx.arc(g.x, g.y, g.r, 0, 6.283);
        cx.stroke();
      }
      cx.globalAlpha = 1;

      let settlingBands = false;
      if (!rm) {
        items.forEach((it, ix) => {
          if (it.on && now >= it.on) {
            for (let s = 0; s < 2; s++) {
              it.v += -it.p * 0.0012;
              it.v *= 0.945;
              it.p += it.v;
            }
            if (Math.abs(it.p) > 0.002 || Math.abs(it.v) > 0.0005) {
              settlingBands = true;
            } else {
              it.p = 0;
              it.v = 0;
            }
          } else {
            settlingBands = true;
          }
          const e = EK[it.k];
          const o = it.on && now >= it.on ? Math.max(0, Math.min(1, (1 - it.p) * 1.8)) : 0;
          it.el.style.opacity = String(o);

          if (it.t === 'b') {
            const m = Math.sin(T * 0.7) * 0.25 + px * 0.6;
            const od = ix - (NB - 1) / 2;
            const wob = U[it.k][45] * 0.25;
            it.el.style.transform = `translate3d(${it.p * 16}%, 0, 0)`;
            it.o.style.transform = `translate3d(${
              m * od * 10 * sc
            }px, ${wob}px, 0)`;
          } else {
            const bob = e * 14 * sc;
            it.el.style.transform = `scale(${1 - 0.7 * it.p})`;
            it.o.style.transform = `translate3d(0, ${-bob}px, 0) rotate(${(it.s || 1) * e * 4}deg)`;
          }
        });
      }

      // Automatically pause RAF loop when pluck energy & entrance settle to keep CPU at 0%
      if (!introComplete || settlingBands || totalEnergy > 0.012 || rings.length > 0) {
        rafId = window.requestAnimationFrame(fr);
      }
    };

    wakeLoop();

    return () => {
      window.removeEventListener('resize', rs);
      window.removeEventListener('scroll', updateMetrics);
      if (rafId) window.cancelAnimationFrame(rafId);
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const handlePortalClick = (e: React.MouseEvent, view: ConservatoryViewId) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(view);
    }
  };

  const config = useSiteConfig();
  const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
  const {
    activeBranch,
    setActiveBranch,
    khorramshahrCourses,
    abadanCourses,
    khorramshahrTeachers,
    abadanTeachers,
  } = useBranchData();
  const heroCMS = config.heroCMS;

  const branchCards: Array<{
    id: BranchId;
    title: string;
    address: string;
    coursesCount: number;
    teachersCount: number;
  }> = [
    {
      id: 'abadan',
      title: config.branches.abadan.name || 'شعبه آبادان',
      address: config.branches.abadan.address,
      coursesCount: abadanCourses.length,
      teachersCount: abadanTeachers.length,
    },
    {
      id: 'khorramshahr',
      title: config.branches.khorramshahr.name || 'شعبه خرمشهر',
      address: config.branches.khorramshahr.address,
      coursesCount: khorramshahrCourses.length,
      teachersCount: khorramshahrTeachers.length,
    },
  ];

  const activeBranchTitle =
    activeBranch === 'abadan'
      ? config.branches.abadan.name || 'شعبه آبادان'
      : config.branches.khorramshahr.name || 'شعبه خرمشهر';

  const activeCourseCount =
    activeBranch === 'abadan' ? abadanCourses.length : khorramshahrCourses.length;
  const activeTeacherCount =
    activeBranch === 'abadan' ? abadanTeachers.length : khorramshahrTeachers.length;

  const secondaryPortals: Array<{
    id: ConservatoryViewId;
    title: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'story', title: 'پیشینه چنگ', icon: History },
    { id: 'stats', title: 'شاخص‌ها و آمار', icon: BarChart3 },
    { id: 'events', title: 'کنسرت‌ها و اجراها', icon: Sparkles },
    { id: 'contact', title: 'مشاوره و تماس', icon: PhoneCall },
  ];

  return (
    <section
      id="top"
      role="region"
      aria-labelledby="hero-heading"
      className="stage-3d-home relative w-full max-w-full min-h-[calc(100vh-74px)] flex flex-col justify-between bg-[#FBF9F6] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] pb-8 lg:pb-10 overflow-hidden select-none transition-colors"
    >
      {isAdminLoggedIn && (
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-3 flex justify-end relative z-30">
          <button
            type="button"
            onClick={() => openCmsTab('hero')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer shadow-sm"
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>ویرایش هدر و کارت‌های صفحه اول در پیشخوان</span>
          </button>
        </div>
      )}

      {/* =========================================================================
          FULL-WIDTH FRAMELESS CHANG MOTION HEADER (چنگ | هدر موشن ۳ — بدون کادر)
          ========================================================================= */}
      <div
        ref={motionStageRef}
        aria-label={config.siteName}
        className="relative w-full min-h-[350px] sm:min-h-[420px] lg:min-h-[460px] grid place-items-center overflow-hidden pt-2 pb-3"
      >
        {/* Shared SVG Gradient Definition for the 5 Calm-Sea Staff Lines (#BF1C2C & #C29B53) */}
        <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
          <defs>
            <linearGradient id="chang-sea-staff-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#BF1C2C" stopOpacity="0.92" />
              <stop offset="25%" stopColor="#C29B53" stopOpacity="0.88" />
              <stop offset="50%" stopColor="#BF1C2C" stopOpacity="0.95" />
              <stop offset="75%" stopColor="#C29B53" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#BF1C2C" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="chang-sea-crest-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C29B53" stopOpacity="0.15" />
              <stop offset="30%" stopColor="#C29B53" stopOpacity="0.78" />
              <stop offset="50%" stopColor="#BF1C2C" stopOpacity="0.55" />
              <stop offset="70%" stopColor="#C29B53" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#C29B53" stopOpacity="0.15" />
            </linearGradient>
          </defs>
        </svg>

        {/* Edge-to-edge full-width transparent canvas for interactive pluck ripples */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />

        {/* Frameless Centered Logo & Title Stack */}
        <div className="relative z-10 grid justify-items-center gap-[clamp(6px,1.5vw,16px)] w-full px-[4vw]">
          {/* 1080/450 Chang Calligraphy Wordmark (5 calm-sea staff lines + 7 wave bands + 2 dancing notes) */}
          <div
            ref={logoRef}
            role="img"
            aria-label="لوگوی چنگ"
            className="relative w-[min(92vw,960px,calc(40vh*2.4))] aspect-[1080/450]"
          >
            {/* 5 GPU-Accelerated Calm-Sea Musical Staff Lines (#BF1C2C & #C29B53) */}
            <div
              dir="ltr"
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
            >
              {SEA_STAFF_CONFIG.map((cfg, idx) => (
                <div
                  key={idx}
                  className="hero-sea-staff-row"
                  style={
                    {
                      top: `${(cfg.y / 450) * 100}%`,
                      '--sea-swell-duration': cfg.swell,
                      '--sea-drift-duration': cfg.drift,
                      '--sea-gold-duration': cfg.gold,
                      '--sea-tide-duration': cfg.tide,
                      '--sea-delay': cfg.delay,
                    } as React.CSSProperties
                  }
                >
                  <svg
                    viewBox="0 0 1440 22"
                    preserveAspectRatio="none"
                    className="hero-sea-staff-track"
                  >
                    <path
                      d={SEA_PRIMARY_WAVE_PATH}
                      fill="none"
                      stroke="url(#chang-sea-staff-grad)"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  <svg
                    viewBox="0 0 1440 22"
                    preserveAspectRatio="none"
                    className="hero-sea-staff-track-gold"
                  >
                    <path
                      d={SEA_GOLD_CREST_PATH}
                      fill="none"
                      stroke="url(#chang-sea-crest-grad)"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>
              ))}
            </div>

            {Array.from({ length: NB }).map((_, i) => {
              const aPct = `${(i * 100) / NB}%`;
              const bPct = `${100 - ((i + 1) * 100) / NB + 0.3}%`;
              return (
                <div
                  key={i}
                  ref={(el) => {
                    bandOuterRefs.current[i] = el;
                  }}
                  style={{
                    clipPath: `inset(${aPct} 0 ${bPct} 0)`,
                  }}
                  className="absolute inset-0 will-change-transform z-10"
                >
                  <i
                    ref={(el) => {
                      bandInnerRefs.current[i] = el;
                    }}
                    style={{
                      WebkitMask: `${CHANG_WORDMARK_MASK} center / 100% 100% no-repeat`,
                      mask: `${CHANG_WORDMARK_MASK} center / 100% 100% no-repeat`,
                      opacity: 0,
                    }}
                    className="absolute inset-0 block bg-[#141414] dark:bg-[#f5f0ea]"
                  />
                </div>
              );
            })}

            {/* Left Musical Note (.p.nl) */}
            <div
              ref={nlOuterRef}
              className="absolute inset-0 will-change-transform z-10"
            >
              <i
                ref={nlInnerRef}
                style={{
                  WebkitMask: `${CHANG_LEFT_NOTE_MASK} center / 100% 100% no-repeat`,
                  mask: `${CHANG_LEFT_NOTE_MASK} center / 100% 100% no-repeat`,
                  transformOrigin: '15% 90%',
                  opacity: 0,
                }}
                className="absolute inset-0 block bg-[#141414] dark:bg-[#f5f0ea]"
              />
            </div>

            {/* Right Musical Note (.p.nr) */}
            <div
              ref={nrOuterRef}
              className="absolute inset-0 will-change-transform z-10"
            >
              <i
                ref={nrInnerRef}
                style={{
                  WebkitMask: `${CHANG_RIGHT_NOTE_MASK} center / 100% 100% no-repeat`,
                  mask: `${CHANG_RIGHT_NOTE_MASK} center / 100% 100% no-repeat`,
                  transformOrigin: '85% 90%',
                  opacity: 0,
                }}
                className="absolute inset-0 block bg-[#141414] dark:bg-[#f5f0ea]"
              />
            </div>
          </div>

          {/* Motion Header Title & Subtitle (.t, .t1, .t2) */}
          <div
            className={`grid justify-items-center gap-1.5 text-center transition-all duration-[1600ms] ease-[cubic-bezier(.2,.9,.2,1)] ${
              titleOn
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-[22px]'
            }`}
          >
            <h1
              id="hero-heading"
              className="font-black text-[clamp(26px,5.5vw,60px)] leading-[1.18] tracking-[-0.02em] text-[#141414] dark:text-[#f5f0ea]"
            >
              {heroCMS.mainTitle || 'آموزشگاه موسیقی'}
            </h1>
            <p className="flex items-center justify-center gap-3.5 font-medium text-[clamp(13px,2vw,21px)] text-[#141414] dark:text-[#f5f0ea]">
              <b className="w-[clamp(24px,5vw,60px)] h-[3px] bg-[#BF1C2C] dark:bg-[#E04858] inline-block" />
              <span>{heroCMS.topBadge || 'خرمشهر و آبادان · نزدیک به نیم‌قرن آموزش موسیقی'}</span>
              <b className="w-[clamp(24px,5vw,60px)] h-[3px] bg-[#BF1C2C] dark:bg-[#E04858] inline-block" />
            </p>
          </div>
        </div>
      </div>

      {/* =========================================================================
          LOWER SECTION (MATCHING SKETCH):
          1) Framed Branch Selector Box (شعبه آبادان / شعبه خرمشهر)
          2) سازها و دوره‌ها (دو شعبه) · اساتید (دو شعبه) · درگاه (زیرخط‌دار و برجسته)
          3) Quiet Secondary Hall Links
          ========================================================================= */}
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col gap-5 sm:gap-6">
        {/* 1) Framed Branch Selection Box */}
        <div
          className={`rounded-3xl bg-white/95 dark:bg-[#141110]/95 border-2 border-[#141414]/15 dark:border-white/15 p-3 sm:p-4 shadow-[0_14px_38px_-18px_rgba(20,20,20,0.14)] hero-reveal-base ${
            isVisible ? 'hero-reveal-active' : ''
          }`}
          style={{ transitionDelay: '0.1s' }}
          role="region"
          aria-label="انتخاب شعبه در صفحه اصلی"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {branchCards.map((branch) => {
              const isActive = activeBranch === branch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setActiveBranch(branch.id)}
                  aria-pressed={isActive}
                  className={`relative rounded-2xl p-4 sm:p-5 text-right transition-colors cursor-pointer overflow-hidden flex flex-col justify-between gap-2 ${
                    isActive
                      ? 'text-white'
                      : 'bg-[#FBF9F6] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] border border-[#E5DDD2] dark:border-white/10 hover:border-[#BF1C2C]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="hero-branch-selector-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#BF1C2C] rounded-2xl shadow-[0_10px_24px_-8px_rgba(191,28,44,0.55)]"
                    />
                  )}

                  <div className="relative z-10 flex items-center justify-between gap-2 w-full">
                    <span className="flex items-center gap-2 text-[19px] sm:text-[22px] font-black tracking-tight">
                      <MapPin
                        className={`w-5 h-5 shrink-0 ${
                          isActive ? 'text-[#E5C787]' : 'text-[#BF1C2C] dark:text-[#E04858]'
                        }`}
                      />
                      <span>{branch.title}</span>
                    </span>
                    {isActive ? (
                      <CheckCircle2 className="w-5 h-5 text-[#E5C787] shrink-0" />
                    ) : (
                      <span className="text-[11px] font-bold text-[#5C534B] dark:text-[#B8B0A6]">
                        انتخاب شعبه
                      </span>
                    )}
                  </div>

                  <p
                    className={`relative z-10 text-[12px] sm:text-[13px] truncate ${
                      isActive
                        ? 'text-white/90'
                        : 'text-[#5C534B] dark:text-[#B8B0A6]'
                    }`}
                  >
                    {branch.address}
                  </p>

                  <div
                    className={`relative z-10 flex items-center gap-3 text-[11.5px] font-bold tabular-nums pt-1 ${
                      isActive
                        ? 'text-[#E5C787]'
                        : 'text-[#5C534B] dark:text-[#B8B0A6]'
                    }`}
                  >
                    <span>{branch.coursesCount.toLocaleString('fa-IR')} دوره آموزشی</span>
                    <span aria-hidden="true">·</span>
                    <span>{branch.teachersCount.toLocaleString('fa-IR')} استاد فعال</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2) Sketch Primary Actions: سازها و دوره‌ها (دو شعبه) · اساتید (دو شعبه) · درگاه */}
        <div
          className={`space-y-3 hero-reveal-base ${
            isVisible ? 'hero-reveal-active' : ''
          }`}
          style={{ transitionDelay: '0.18s' }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* سازها و دوره‌ها — دو شعبه */}
            <button
              type="button"
              onClick={(e) => handlePortalClick(e, 'courses')}
              className="group p-5 rounded-2xl bg-white dark:bg-[#141110] border border-[#E5DDD2] dark:border-white/10 hover:border-[#BF1C2C] dark:hover:border-[#E04858] flex items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_24px_-12px_rgba(20,20,20,0.08)] cursor-pointer text-right"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[#BF1C2C]/10 dark:bg-[#E04858]/15 text-[#BF1C2C] dark:text-[#E04858] group-hover:bg-[#BF1C2C] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                  <Music className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[17px] sm:text-[18px] font-black text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors">
                      سازها و دوره‌ها
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#FBF9F6] dark:bg-white/5 border border-[#E5DDD2] dark:border-white/10 text-[11px] font-bold text-[#5C534B] dark:text-[#B8B0A6]">
                      دو شعبه
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#5C534B] dark:text-[#B8B0A6] mt-0.5 truncate tabular-nums">
                    مشاهده {activeCourseCount.toLocaleString('fa-IR')} دوره فعال {activeBranchTitle}
                  </p>
                </div>
              </div>
              <ChevronLeft className="w-5 h-5 text-[#BF1C2C] dark:text-[#E04858] group-hover:-translate-x-1 transition-transform shrink-0" />
            </button>

            {/* اساتید — دو شعبه */}
            <button
              type="button"
              onClick={(e) => handlePortalClick(e, 'teachers')}
              className="group p-5 rounded-2xl bg-white dark:bg-[#141110] border border-[#E5DDD2] dark:border-white/10 hover:border-[#BF1C2C] dark:hover:border-[#E04858] flex items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_24px_-12px_rgba(20,20,20,0.08)] cursor-pointer text-right"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[#BF1C2C]/10 dark:bg-[#E04858]/15 text-[#BF1C2C] dark:text-[#E04858] group-hover:bg-[#BF1C2C] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[17px] sm:text-[18px] font-black text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors">
                      اساتید
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#FBF9F6] dark:bg-white/5 border border-[#E5DDD2] dark:border-white/10 text-[11px] font-bold text-[#5C534B] dark:text-[#B8B0A6]">
                      دو شعبه
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#5C534B] dark:text-[#B8B0A6] mt-0.5 truncate tabular-nums">
                    آشنایی با {activeTeacherCount.toLocaleString('fa-IR')} استاد مستقر در {activeBranchTitle}
                  </p>
                </div>
              </div>
              <ChevronLeft className="w-5 h-5 text-[#BF1C2C] dark:text-[#E04858] group-hover:-translate-x-1 transition-transform shrink-0" />
            </button>
          </div>

          {/* درگاه (Underlined / Highlighted Centered Payment Gateway Row matching the sketch) */}
          <button
            type="button"
            onClick={(e) => handlePortalClick(e, 'gateway')}
            className="w-full group p-4 sm:p-5 rounded-2xl bg-[#141414] dark:bg-[#1A1413] hover:bg-[#1F1918] border border-[#141414] dark:border-[#C29B53]/40 text-white flex flex-col sm:flex-row items-center justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_12px_28px_-14px_rgba(20,20,20,0.45)] cursor-pointer"
          >
            <div className="flex items-center gap-3.5 text-right">
              <div className="w-11 h-11 rounded-xl bg-[#C29B53]/20 text-[#E5C787] flex items-center justify-center shrink-0">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <span className="inline-block text-[18px] sm:text-[20px] font-black text-white underline decoration-[#C29B53] decoration-[3px] underline-offset-[6px]">
                  درگاه
                </span>
                <span className="block text-[12px] sm:text-[13px] text-white/75 mt-1">
                  پرداخت آنلاین شهریه ترم و رزرو تعیین سطح ({activeBranchTitle})
                </span>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#BF1C2C] group-hover:bg-[#A11624] text-white text-[13px] font-bold transition-colors whitespace-nowrap shrink-0">
              <span>ورود به درگاه پرداخت</span>
              <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </span>
          </button>
        </div>

        {/* 3) Quiet Editorial Links for Remaining Sections */}
        <div
          className={`pt-3 border-t border-[#141414]/10 dark:border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 hero-reveal-base ${
            isVisible ? 'hero-reveal-active' : ''
          }`}
          style={{ transitionDelay: '0.24s' }}
        >
          {secondaryPortals.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => handlePortalClick(e, item.id)}
                className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#5C534B] dark:text-[#B8B0A6] hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors cursor-pointer"
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
