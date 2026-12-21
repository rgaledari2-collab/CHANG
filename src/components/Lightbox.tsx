import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ArrowLeft } from 'lucide-react';
import { ResponsiveImage } from './ResponsiveImage';
import { acquireBodyScrollLock } from '../utils/bodyScrollLock';

export interface LightboxData {
  src: string;
  title: string;
  subtitle?: string;
  badge?: string;
  actionText?: string;
  onAction?: () => void;
}

interface LightboxProps {
  data: LightboxData | null;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ data, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!data) return;

    const releaseScroll = acquireBodyScrollLock();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      releaseScroll();
    };
  }, [data, onClose]);

  if (!data || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      dir="rtl"
      aria-label={`نمایش بزرگ‌نمایی تصویر ${data.title}`}
      className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6 bg-black/94 transition-opacity duration-200 cursor-zoom-out select-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative max-w-[94vw] max-h-[94dvh] flex flex-col items-center cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Accessible Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="بستن پنجره بزرگ‌نمایی تصویر"
          title="بستن (Esc)"
          className="absolute top-2.5 left-2.5 sm:-top-4 sm:-left-4 z-50 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/85 sm:bg-[#141414] hover:bg-white text-white hover:text-[#141414] border border-white/30 shadow-2xl flex items-center justify-center active:scale-95 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* High-Resolution Image Frame */}
        <div className="relative rounded-xl overflow-hidden shadow-2xl border border-white/15 bg-black max-h-[70dvh] sm:max-h-[78dvh] flex items-center justify-center">
          <ResponsiveImage
            src={data.src}
            alt={data.title}
            priority={true}
            width={1200}
            height={800}
            sizes="(max-width: 640px) 94vw, (max-width: 1024px) 90vw, 1200px"
            className="w-auto h-auto max-w-[92vw] max-h-[70dvh] sm:max-h-[78dvh] object-contain select-none"
          />
        </div>

        {/* Crisp Editorial Caption Bar */}
        <div className="mt-3 sm:mt-4 w-full max-w-2xl bg-[#141414]/96 border border-white/15 rounded-xl p-4 text-[#FCFCFB] shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-right">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h3 className="text-[16px] sm:text-[17px] font-bold text-white leading-snug">
                {data.title}
              </h3>
              {data.badge && (
                <span className="text-[12px] text-[#E5C787] font-bold">
                  · {data.badge}
                </span>
              )}
            </div>
            {data.subtitle && (
              <p className="text-[13px] sm:text-[14px] text-[#D8D3CC] leading-relaxed">
                {data.subtitle}
              </p>
            )}
          </div>

          {data.actionText && data.onAction && (
            <button
              type="button"
              onClick={() => {
                const action = data.onAction;
                onClose();
                action?.();
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#BF1C2C] hover:bg-[#9E1523] active:scale-95 text-white text-[13px] font-bold rounded-lg transition-all shrink-0 cursor-pointer"
            >
              <span>{data.actionText}</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
