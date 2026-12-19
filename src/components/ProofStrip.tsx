import React from 'react';
import { Settings2 } from 'lucide-react';
import { DEFAULT_PROOF_STATS } from '../data';
import { useSiteConfig, useSiteConfigActions } from '../config/SiteConfigContext';

export const ProofStrip: React.FC = () => {
  const config = useSiteConfig();
  const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
  const stats =
    config.proofStats && config.proofStats.length > 0
      ? config.proofStats
      : DEFAULT_PROOF_STATS;

  return (
    <section className="bg-[#FBF9F6] dark:bg-[#0B0909] border-b border-[#E5DDD2] dark:border-white/10 py-10 sm:py-12 transition-colors">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {isAdminLoggedIn && (
          <div className="flex justify-end mb-4">
            <button
              type="button"
              onClick={() => openCmsTab('stats')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer"
            >
              <Settings2 className="w-3 h-3" />
              <span>ویرایش شاخص‌های بالایی در پیشخوان</span>
            </button>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#E5DDD2] dark:divide-white/10">
          {stats.map((stat, idx) => (
            <div
              key={stat.id || idx}
              className="py-5 md:py-0 md:px-8 first:pt-0 last:pb-0 md:first:pr-0 md:last:pl-0 text-right"
            >
              <div className="text-[12px] font-mono tabular-nums font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1.5">
                {stat.num || `۰${idx + 1}`} · شاخص آموزشی
              </div>
              <h3 className="text-[19px] sm:text-[21px] font-black text-[#141414] dark:text-[#f5f0ea] leading-tight mb-2">
                {stat.title}
              </h3>
              <p className="text-[14px] sm:text-[15px] text-[#5C534B] dark:text-[#B8B0A6] leading-relaxed">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
