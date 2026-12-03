import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function PromoBanner({ badge, title, copy, cta, href, theme = 'yellow' }) {
  const isExternal = href?.startsWith('http');

  const themeClasses = {
    yellow: 'box-yellow bg-[#F9D43A] text-[#0F1F33]',
    navy: 'box-navy bg-[#0F1F33] text-white',
    blue: 'box-blue bg-[#2BA3E6] text-[#0F1F33]'
  }[theme] || 'box-yellow';

  const btnClasses = theme === 'navy'
    ? 'btn-nb bg-[#F9D43A] text-[#0F1F33]'
    : 'btn-nb bg-[#0F1F33] text-white';

  const badgeClasses = theme === 'navy'
    ? 'bg-[#2BA3E6] text-[#0F1F33]'
    : 'bg-white text-[#0F1F33]';

  return (
    <aside
      aria-label={`Propaganda: ${title}`}
      className={`${themeClasses} p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5`}
    >
      <div className="space-y-2 max-w-2xl">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider border-2 border-[#0F1F33] ${badgeClasses}`}>
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          {badge}
        </span>
        <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-snug">
          {title}
        </h3>
        <p className={`text-sm sm:text-base leading-relaxed ${theme === 'navy' ? 'text-slate-200' : 'text-[#162436]'}`}>
          {copy}
        </p>
      </div>

      <a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noreferrer' : undefined}
        className={`${btnClasses} px-6 py-3.5 text-sm inline-flex items-center justify-center gap-2 shrink-0 min-h-[48px]`}
      >
        <span>{cta}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </a>
    </aside>
  );
}
