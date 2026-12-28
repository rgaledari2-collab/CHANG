import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  variant?: 'compact' | 'pill' | 'drawer';
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ variant = 'pill', className = '' }) => {
  const { toggleTheme, isDark } = useTheme();

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'تغییر به حالت روز (روشن)' : 'تغییر به حالت شب (تاریک)'}
        title={isDark ? 'تغییر به حالت روز' : 'تغییر به حالت شب'}
        className={`relative inline-flex items-center justify-center w-9 h-9 rounded-xl transition-colors duration-150 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C] bg-white dark:bg-[#151211] hover:border-[#BF1C2C] border border-[#ECEBE8] dark:border-white/15 text-[#141414] dark:text-[#f5f0ea] cursor-pointer shrink-0 ${className}`}
      >
        {isDark ? (
          <Sun className="w-4 h-4 text-[#C29B53]" />
        ) : (
          <Moon className="w-4 h-4 text-[#141414]" />
        )}
      </button>
    );
  }

  if (variant === 'drawer') {
    return (
      <div
        className={`flex items-center justify-between p-3.5 rounded-xl border transition-colors bg-white dark:bg-[#141110] border-[#ECEBE8] dark:border-white/10 ${className}`}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#FCFCFB] dark:bg-[#1D1816] text-[#BF1C2C] dark:text-[#C29B53] border border-[#ECEBE8] dark:border-white/10">
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </div>
          <div className="text-right">
            <span className="block text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea]">
              پوسته نمایش
            </span>
            <span className="block text-[11px] text-[#525250] dark:text-[#B8B0A6]">
              {isDark ? 'حالت شب (تاریک)' : 'حالت روز (روشن)'}
            </span>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          onClick={toggleTheme}
          aria-label={isDark ? 'خاموش کردن حالت شب' : 'روشن کردن حالت شب'}
          className={`relative inline-flex h-7 w-12 p-0.5 shrink-0 items-center cursor-pointer rounded-full shadow-inner transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#141110] ${
            isDark ? 'bg-[#BF1C2C]' : 'bg-[#D8D2C8]'
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.2)] transition-transform duration-200 ease-in-out ${
              isDark ? '-translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={toggleTheme}
      aria-label={isDark ? 'تغییر به پوسته روشن (روز)' : 'تغییر به پوسته تیره (شب)'}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-[12px] font-bold transition-colors duration-150 border bg-white dark:bg-[#141110] text-[#141414] dark:text-[#f5f0ea] border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] cursor-pointer whitespace-nowrap shrink-0 ${className}`}
    >
      {isDark ? (
        <Sun className="w-3.5 h-3.5 text-[#C29B53]" />
      ) : (
        <Moon className="w-3.5 h-3.5 text-[#141414]" />
      )}
      <span>{isDark ? 'حالت شب' : 'حالت روز'}</span>
    </button>
  );
};
